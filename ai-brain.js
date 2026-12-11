const { getDb, getDateOffset, getAvailableSlots, createAppointment } = require('./db');

// In-memory state per call session for the Built-in Smart Receptionist mode
const builtInSessions = new Map();

function buildSmsPreview(clinic, appointment) {
  return (
    `Hi ${appointment.patientName}, your appointment at ${clinic.name} for ` +
    `${appointment.service} is CONFIRMED for ${appointment.date} at ${appointment.time}. ` +
    `Location: ${clinic.location}. Need to reschedule? Call ${clinic.phone}.`
  );
}

function buildSystemPrompt(clinic) {
  const today = getDateOffset(0);
  const tomorrow = getDateOffset(1);
  const todaySlots = getAvailableSlots(today).join(', ') || 'Fully booked';
  const tomorrowSlots = getAvailableSlots(tomorrow).join(', ') || 'Fully booked';
  const serviceList = clinic.services
    .map((s) => `- ${s.name}: ${s.price} (${s.duration})`)
    .join('\n');

  return `You are ${clinic.receptionistName}, the warm, polite, and efficient AI voice receptionist for ${clinic.name}.
Keep replies short (1-3 sentences) so they sound natural when spoken aloud on a phone call. You understand English, Swahili, and Kenyan Sheng smoothly.

STRICT CLINIC FACTS (Never invent prices, hours, or doctors):
- Name: ${clinic.name}
- Location: ${clinic.location}
- Phone: ${clinic.phone}
- Working Hours: ${clinic.hours}
- Insurance Accepted: ${clinic.insurance}
- Doctors: ${clinic.doctors.join(', ')}
- Services & Prices:
${serviceList}

LIVE OPEN SLOTS:
- Today (${today}): ${todaySlots}
- Tomorrow (${tomorrow}): ${tomorrowSlots}

BOOKING RULES:
1. Answer any clinic question accurately from the facts above.
2. If the caller wants to book an appointment, collect:
   - Service needed
   - Preferred date (today ${today} or tomorrow ${tomorrow}) and an open time slot
   - Caller's full name
   - Caller's phone number (for SMS confirmation)
3. Ask for only 1 or 2 details at a time.
4. Once all 5 details are collected, confirm warmly and include the "booking" object in your JSON output.

OUTPUT FORMAT (Respond ONLY with valid JSON, no markdown fences):
{
  "reply": "Your short spoken reply",
  "booking": null
}
OR when confirming a completed booking:
{
  "reply": "Warm confirmation mentioning name, service, date, and time",
  "booking": {
    "patientName": "Full Name",
    "phone": "Phone Number",
    "service": "Service Name",
    "date": "YYYY-MM-DD",
    "time": "10:00 AM",
    "notes": "Short note"
  }
}`;
}

async function askGemini(apiKey, history, userMessage, clinic) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`;

  // Build clean alternating user/model turns (Gemini requires starting with 'user' and no duplicate trailing user turn)
  const rawTurns = Array.isArray(history) ? history.slice(-12) : [];
  const cleaned = [];
  for (const item of rawTurns) {
    const role = item.role === 'assistant' ? 'model' : 'user';
    const text = String(item.text || '').trim();
    if (!text) continue;
    // Skip any leading model greeting before the first user turn
    if (cleaned.length === 0 && role === 'model') continue;
    // Merge consecutive same-role messages so roles strictly alternate
    if (cleaned.length > 0 && cleaned[cleaned.length - 1].role === role) {
      cleaned[cleaned.length - 1].parts[0].text += '\n' + text;
    } else {
      cleaned.push({ role, parts: [{ text }] });
    }
  }

  const trimmedUser = String(userMessage || '').trim();
  if (
    cleaned.length === 0 ||
    cleaned[cleaned.length - 1].role !== 'user' ||
    !cleaned[cleaned.length - 1].parts[0].text.endsWith(trimmedUser)
  ) {
    if (cleaned.length > 0 && cleaned[cleaned.length - 1].role === 'user') {
      cleaned[cleaned.length - 1].parts[0].text += '\n' + trimmedUser;
    } else {
      cleaned.push({ role: 'user', parts: [{ text: trimmedUser }] });
    }
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: buildSystemPrompt(clinic) }] },
      contents: cleaned,
      generationConfig: {
        temperature: 0.4,
        responseMimeType: 'application/json'
      }
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API error (${response.status}): ${errText.slice(0, 180)}`);
  }

  const data = await response.json();
  const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const cleanedJson = raw.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  return JSON.parse(cleanedJson);
}

// Built-in Smart Receptionist so you can test full calls + bookings with zero API keys
function runBuiltInReceptionist(sessionId, userMessage, clinic) {
  const msg = (userMessage || '').trim();
  const lower = msg.toLowerCase();

  if (!builtInSessions.has(sessionId)) {
    builtInSessions.set(sessionId, { bookingActive: false, step: null, draft: {} });
  }
  const state = builtInSessions.get(sessionId);

  const matchService = () => {
    for (const s of clinic.services) {
      const keywords = s.name.toLowerCase().split(/\s+/).filter((w) => w.length > 3);
      if (keywords.some((w) => lower.includes(w))) return s;
    }
    if (/\b(pain|ache|meno|emergency|swollen)\b/i.test(lower)) {
      return clinic.services.find((s) => s.name.toLowerCase().includes('emergency')) || clinic.services[0];
    }
    if (/\b(clean|wash|polish)\b/i.test(lower)) {
      return clinic.services.find((s) => s.name.toLowerCase().includes('clean')) || clinic.services[0];
    }
    if (/\b(check|consult)\b/i.test(lower)) {
      return clinic.services[0];
    }
    return null;
  };

  const phoneMatch = msg.match(/(?:\+?254|0)\s*[17]\d{2}[\s-]?\d{3}[\s-]?\d{3}|\b\d{9,12}\b/);
  const timeMatch = msg.match(/\b(9|10|11|12|1|2|3|4|5)(?::(\d{2}))?\s*(am|pm)?\b/i);

  if (state.bookingActive) {
    if (/\b(cancel|never mind|stop)\b/i.test(lower)) {
      state.bookingActive = false;
      state.step = null;
      state.draft = {};
      return { reply: 'No problem at all! Let me know if you have any other questions about our clinic.', booking: null };
    }

    if (state.step === 'service') {
      const found = matchService();
      state.draft.service = found ? found.name : msg;
      state.step = 'datetime';
      const tomorrow = getDateOffset(1);
      const slots = getAvailableSlots(tomorrow).slice(0, 3).join(', ');
      return {
        reply: `Great! For ${state.draft.service}, we have open slots tomorrow at ${slots}. What day and time works best for you?`,
        booking: null
      };
    }

    if (state.step === 'datetime') {
      const isToday = /\b(today|leo)\b/i.test(lower);
      const chosenDate = isToday ? getDateOffset(0) : getDateOffset(1);
      const openSlots = getAvailableSlots(chosenDate);

      let chosenTime;
      if (timeMatch) {
        const hour = parseInt(timeMatch[1], 10);
        const mins = timeMatch[2] || '00';
        const period = timeMatch[3] ? timeMatch[3].toUpperCase() : hour >= 8 && hour <= 11 ? 'AM' : 'PM';
        chosenTime = `${hour.toString().padStart(2, '0')}:${mins} ${period}`;
      } else {
        chosenTime = openSlots[0] || '02:00 PM';
      }

      if (!openSlots.map((s) => s.toUpperCase()).includes(chosenTime.toUpperCase())) {
        return {
          reply: `Sorry, ${chosenTime} on ${chosenDate} is already taken. Open slots that day are ${openSlots.join(', ')}. Which one would you prefer?`,
          booking: null
        };
      }

      state.draft.date = chosenDate;
      state.draft.time = chosenTime;
      state.step = 'name';
      return {
        reply: `Perfect, I've held ${chosenDate} at ${chosenTime} for you. May I have your full name, please?`,
        booking: null
      };
    }

    if (state.step === 'name') {
      const cleanedName = msg.replace(/^(my name is|i am|i'm|it's|ni|mimi ni)\s+/i, '').trim();
      state.draft.patientName = cleanedName || 'Valued Patient';
      state.step = 'phone';
      return {
        reply: `Nice to meet you, ${state.draft.patientName}! Lastly, what phone number should we send your SMS confirmation to?`,
        booking: null
      };
    }

    if (state.step === 'phone') {
      state.draft.phone = phoneMatch ? phoneMatch[0] : msg;
      const booking = {
        patientName: state.draft.patientName,
        phone: state.draft.phone,
        service: state.draft.service,
        date: state.draft.date,
        time: state.draft.time,
        notes: 'Booked via AI Voice Call'
      };
      state.bookingActive = false;
      state.step = null;
      state.draft = {};
      return {
        reply: `You're all set, ${booking.patientName}! Your ${booking.service} is confirmed for ${booking.date} at ${booking.time}. We've prepared an SMS confirmation for ${booking.phone}. See you at ${clinic.name}!`,
        booking
      };
    }
  }

  // Booking intent
  if (/\b(book|appointment|schedule|visit|slot|reserve|come in|see a doctor|see the dentist|nataka kuja)\b/i.test(lower)) {
    state.bookingActive = true;
    const foundService = matchService();
    if (foundService) {
      state.draft.service = foundService.name;
      state.step = 'datetime';
      const tomorrow = getDateOffset(1);
      const slots = getAvailableSlots(tomorrow).slice(0, 3).join(', ');
      return {
        reply: `I'd love to book your ${foundService.name} (${foundService.price}). We have open slots tomorrow at ${slots}. What day and time works best for you?`,
        booking: null
      };
    }
    state.step = 'service';
    return {
      reply: 'I would be happy to book an appointment for you! Which service do you need — for example, a dental checkup, teeth cleaning, tooth filling, or emergency care?',
      booking: null
    };
  }

  // FAQs
  if (/\b(price|cost|how much|fee|bei|service|charge|charges)\b/i.test(lower)) {
    const found = matchService();
    if (found) {
      return {
        reply: `${found.name} is ${found.price} and takes about ${found.duration}. Would you like to book an appointment?`,
        booking: null
      };
    }
    const topThree = clinic.services.slice(0, 3).map((s) => `${s.name} is ${s.price}`).join(', ');
    return {
      reply: `Our popular services are: ${topThree}. Would you like to book a visit?`,
      booking: null
    };
  }

  if (/\b(where|location|located|address|direction|wapi|find you)\b/i.test(lower)) {
    return { reply: `We are located at ${clinic.location}. Would you like to book a visit?`, booking: null };
  }

  if (/\b(hour|hours|open|close|time|when|saa|weekend|saturday|sunday)\b/i.test(lower)) {
    return { reply: `Our hours are ${clinic.hours}. Would you like me to check open slots for you?`, booking: null };
  }

  if (/\b(insurance|sha|nhif|jubilee|aar|britam|cic|apa|cover)\b/i.test(lower)) {
    return { reply: `Yes! We accept ${clinic.insurance}. Would you like to book an appointment?`, booking: null };
  }

  if (/\b(doctor|dentist|daktari|who)\b/i.test(lower)) {
    return { reply: `Our clinic is led by ${clinic.doctors.join(' and ')}. Would you like to book a consultation?`, booking: null };
  }

  if (/\b(hello|hi|hey|mambo|habari|niaje|sasa|good morning|good afternoon)\b/i.test(lower)) {
    return {
      reply: `Habari! Welcome to ${clinic.name}. I can help with prices, hours, insurance, or booking an appointment right now. How can I help?`,
      booking: null
    };
  }

  if (/\b(thank|asante|bye|goodbye|kwaheri)\b/i.test(lower)) {
    return { reply: `You're very welcome! Thank you for calling ${clinic.name}, and have a lovely day!`, booking: null };
  }

  return {
    reply: `I can help with prices, location, insurance, opening hours, or booking an appointment at ${clinic.name}. Would you like to book a visit?`,
    booking: null
  };
}

async function handleCallerMessage({ sessionId, message, history = [], apiKey }) {
  const { clinic } = getDb();
  let result;
  let mode = 'built-in';
  let warning = null;

  if (apiKey && apiKey.trim()) {
    try {
      result = await askGemini(apiKey.trim(), history, message, clinic);
      mode = 'gemini';
    } catch (err) {
      warning = `Gemini fallback used: ${err.message}`;
      result = runBuiltInReceptionist(sessionId, message, clinic);
      mode = 'built-in';
    }
  } else {
    result = runBuiltInReceptionist(sessionId, message, clinic);
  }

  let appointment = null;
  let smsPreview = null;

  if (result.booking && result.booking.patientName) {
    const saved = createAppointment(result.booking);
    if (saved.appointment) {
      appointment = saved.appointment;
      smsPreview = buildSmsPreview(clinic, appointment);
    } else if (saved.error) {
      result.reply = `${saved.error} Please pick another open time slot.`;
    }
  }

  return {
    reply: result.reply,
    appointment,
    smsPreview,
    mode,
    warning
  };
}

function resetSession(sessionId) {
  builtInSessions.delete(sessionId);
}

module.exports = { handleCallerMessage, resetSession };
