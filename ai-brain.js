const {
  getDb,
  getDateOffset,
  getAvailableSlots,
  createAppointment,
  findAppointmentByCaller,
  rescheduleAppointment,
  cancelAppointmentByCaller,
  createUrgentAlert
} = require('./db');
const { sendAutoSms } = require('./sms');

// In-memory state per call session for the Built-in Smart Receptionist mode
const builtInSessions = new Map();

function buildSmsPreview(clinic, appointment, kind = 'confirmed') {
  if (kind === 'rescheduled') {
    return (
      `Hi ${appointment.patientName}, your ${appointment.service} at ${clinic.name} ` +
      `has been RESCHEDULED to ${appointment.date} at ${appointment.time}. ` +
      `Location: ${clinic.location}. Call ${clinic.phone} if you need changes.`
    );
  }
  if (kind === 'cancelled') {
    return (
      `Hi ${appointment.patientName}, your ${appointment.service} appointment (${appointment.date} at ${appointment.time}) ` +
      `at ${clinic.name} has been CANCELLED as requested. Call ${clinic.phone} anytime to rebook.`
    );
  }
  return (
    `Hi ${appointment.patientName}, your appointment at ${clinic.name} for ` +
    `${appointment.service} is CONFIRMED for ${appointment.date} at ${appointment.time}. ` +
    `Location: ${clinic.location}. Need to reschedule? Call ${clinic.phone}.`
  );
}

async function buildSystemPrompt(clinic) {
  const today = getDateOffset(0);
  const tomorrow = getDateOffset(1);
  const [todayArr, tomorrowArr] = await Promise.all([
    getAvailableSlots(today),
    getAvailableSlots(tomorrow)
  ]);
  const todaySlots = todayArr.join(', ') || 'Fully booked';
  const tomorrowSlots = tomorrowArr.join(', ') || 'Fully booked';
  const serviceList = clinic.services
    .map((s) => `- ${s.name}: ${s.price} (${s.duration})`)
    .join('\n');

  return `You are ${clinic.receptionistName}, the warm, polite, and efficient AI voice receptionist for ${clinic.name}.
Keep replies short (1-3 sentences) so they sound natural when spoken aloud on a phone call. You fluently understand and reply in English, Swahili, Kenyan Sheng, and German (Deutsch) — always reply in the same language the caller uses.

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

YOUR CAPABILITIES & RULES:
1. CLINIC FAQs: Answer questions accurately from the facts above.
2. NEW BOOKING: Collect service, date (${today} or ${tomorrow}), open time slot, patient full name, and phone number (1-2 questions at a time). When suggesting open times, offer ONLY 2 slots at a time (e.g., "We have 10:00 AM or 02:00 PM — which works better?") and only share other times if the caller asks. BEFORE returning "booking", ALWAYS read back the full summary (name, service, date, time, and phone number) and ask "Shall I confirm this booking?" — ONLY return "booking" after the caller says yes/confirms.
3. RESCHEDULE BY VOICE: Never identify an appointment by name alone. Ask the caller for their full name and either the exact Appointment ID or the phone number on the booking. Do not return "reschedule" until they provide one of those verification details. Check that their requested new date/time is in LIVE OPEN SLOTS.
4. CANCEL BY VOICE: Never identify an appointment by name alone. Ask the caller for their full name and either the exact Appointment ID or the phone number on the booking. Do not return "cancel" until they provide one of those verification details.
5. EMERGENCY TRIAGE (CRITICAL): If a caller reports bleeding, a broken or knocked-out tooth, facial swelling, fever, trouble breathing/swallowing, trauma, or unbearable/severe pain:
   - Stay calm, show warm empathy, and if they report facial swelling, fever, uncontrolled bleeding, or trouble breathing/swallowing, immediately instruct them to seek urgent emergency care or call 999/112 right away.
   - Reassure them that you are alerting the dentist on duty immediately for an urgent callback/walk-in, and immediately include "urgentAlert" in your JSON output (even if you don't have their phone yet — ask for their name and phone number so the doctor can call back right away).
6. STRICT MEDICAL & PRIVACY GUARDRAIL (NEVER BREAK):
   - NEVER diagnose conditions or recommend any medication, painkillers (e.g., ibuprofen, paracetamol, panadol), antibiotics, or dosages. Politely say you are not a clinician and cannot advise on medication, then offer to book an appointment or have the dentist call back.
   - NEVER guess missing prices/policies or confirm/reveal anything about other patients.

OUTPUT FORMAT (Respond ONLY with valid JSON, no markdown fences):
{
  "reply": "Your short spoken reply",
  "booking": null,
  "reschedule": null,
  "cancel": null,
  "urgentAlert": null
}

Field shapes when non-null:
- "booking": { "patientName": "Full Name", "phone": "Phone", "service": "Service Name", "date": "YYYY-MM-DD", "time": "10:00 AM", "notes": "Short note" }
- "reschedule": { "appointmentId": "APT-1001", "patientName": "Full Name", "phone": "Phone", "newDate": "YYYY-MM-DD", "newTime": "03:00 PM" }
- "cancel": { "appointmentId": "APT-1001", "patientName": "Full Name", "phone": "Phone", "reason": "Short reason" }
- "urgentAlert": { "callerName": "Name or Emergency Caller", "phone": "Phone or Not provided yet", "symptom": "Short clinical summary of emergency" }`;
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
    if (cleaned.length === 0 && role === 'model') continue;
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

  const systemPrompt = await buildSystemPrompt(clinic);

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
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

// Built-in Smart Receptionist fallback (supports FAQs, Booking, Reschedule, Cancel, and Emergency Triage)
async function runBuiltInReceptionist(sessionId, userMessage, clinic) {
  const msg = (userMessage || '').trim();
  const lower = msg.toLowerCase();

  if (!builtInSessions.has(sessionId)) {
    builtInSessions.set(sessionId, { bookingActive: false, step: null, draft: {} });
  }
  const state = builtInSessions.get(sessionId);

  const phoneMatch = msg.match(/(?:\+?254|0)\s*[17]\d{2}[\s-]?\d{3}[\s-]?\d{3}|\b\d{9,12}\b/);
  const appointmentIdMatch = msg.match(/\bAPT-[A-Z0-9]+\b/i);
  // Time match: require explicit am/pm, a :mm component, or "at <hour>" to avoid
  // matching bare numbers like "2 fillings" or "45 minutes" as appointment times.
  const timeMatch = msg.match(
    /\bat\s+(1[0-2]|[1-9])(?::(\d{2}))?\s*(am|pm)\b|\b(1[0-2]|[1-9]):(\d{2})\s*(am|pm)?\b|\b(1[0-2]|[1-9])\s*(am|pm)\b/i
  );

  const parseTime = () => {
    if (!timeMatch) return null;
    // Groups vary by which alternative matched; find the first defined hour group.
    // Alt 1 (at H am/pm):   groups[1]=hour, groups[2]=mins?, groups[3]=period
    // Alt 2 (H:MM am/pm?):  groups[4]=hour, groups[5]=mins,  groups[6]=period?
    // Alt 3 (H am/pm):      groups[7]=hour, groups[8]=period
    const hour = parseInt(timeMatch[1] || timeMatch[4] || timeMatch[7], 10);
    const mins = timeMatch[2] || timeMatch[5] || '00';
    const rawPeriod = (timeMatch[3] || timeMatch[6] || timeMatch[8] || '').toUpperCase();
    const period = rawPeriod || (hour >= 8 && hour <= 11 ? 'AM' : 'PM');
    return `${hour.toString().padStart(2, '0')}:${mins} ${period}`;
  };

  // 1. Emergency Triage Detection (highest priority)
  if (/\b(bleed|bleeding|broke|broken|knocked out|swollen|swelling|severe pain|unbearable|accident|trauma|damu|vunjika)\b/i.test(lower)) {
    return {
      reply: `I am so sorry you're going through that! I have flagged an URGENT alert for our dentist on duty right now. Please tell me your name and phone number so the doctor can call you back immediately, or head straight to ${clinic.location}.`,
      booking: null,
      reschedule: null,
      cancel: null,
      urgentAlert: {
        callerName: 'Emergency Caller',
        phone: phoneMatch ? phoneMatch[0] : 'Not provided yet',
        symptom: msg
      }
    };
  }

  // 2. Reschedule Existing Appointment
  if (/\b(reschedule|move my|change my|postpone|shift my)\b/i.test(lower)) {
    const existing = await findAppointmentByCaller({
      appointmentId: appointmentIdMatch?.[0],
      phone: phoneMatch?.[0]
    });
    if (existing) {
      const newDate = /\b(tomorrow|kesho)\b/i.test(lower) ? getDateOffset(1) : existing.date;
      const openSlots = await getAvailableSlots(newDate);
      const newTime = parseTime() || openSlots[0] || '03:00 PM';
      return {
        reply: `Done, ${existing.patientName}! I have moved your ${existing.service} to ${newDate} at ${newTime} and prepared an updated SMS confirmation.`,
        booking: null,
        reschedule: {
          appointmentId: existing.id,
          patientName: existing.patientName,
          phone: phoneMatch?.[0] || '',
          newDate,
          newTime
        },
        cancel: null,
        urgentAlert: null
      };
    }
    return {
      reply: 'I would be happy to reschedule your appointment! Please tell me your full name and either the exact Appointment ID or the phone number on the booking, plus your preferred new time.',
      booking: null,
      reschedule: null,
      cancel: null,
      urgentAlert: null
    };
  }

  // 3. Cancel Existing Appointment
  if (/\b(cancel my|cancel appointment|won't make it|cannot make it)\b/i.test(lower)) {
    const existing = await findAppointmentByCaller({
      appointmentId: appointmentIdMatch?.[0],
      phone: phoneMatch?.[0]
    });
    if (existing) {
      return {
        reply: `No problem, ${existing.patientName}. I have cancelled your ${existing.service} on ${existing.date} at ${existing.time}. Feel free to call us anytime to rebook.`,
        booking: null,
        reschedule: null,
        cancel: {
          appointmentId: existing.id,
          patientName: existing.patientName,
          phone: phoneMatch?.[0] || '',
          reason: 'Caller requested cancellation'
        },
        urgentAlert: null
      };
    }
    return {
      reply: 'I can help cancel your appointment. Please share your full name and either the exact Appointment ID or the phone number on the booking.',
      booking: null,
      reschedule: null,
      cancel: null,
      urgentAlert: null
    };
  }

  const matchService = () => {
    for (const s of clinic.services) {
      const keywords = s.name.toLowerCase().split(/\s+/).filter((w) => w.length > 3);
      if (keywords.some((w) => lower.includes(w))) return s;
    }
    if (/\b(pain|ache|meno|emergency)\b/i.test(lower)) {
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
      const open = await getAvailableSlots(tomorrow);
      const two = open.slice(0, 2).join(' or ');
      return {
        reply: two
          ? `Great! For ${state.draft.service}, we have ${two} tomorrow — which works better for you?`
          : `Great! For ${state.draft.service}, tomorrow is fully booked. Would another day work for you?`,
        booking: null
      };
    }

    if (state.step === 'datetime') {
      const isToday = /\b(today|leo)\b/i.test(lower);
      const chosenDate = isToday ? getDateOffset(0) : getDateOffset(1);
      const openSlots = await getAvailableSlots(chosenDate);
      const chosenTime = parseTime() || openSlots[0] || '02:00 PM';

      if (!openSlots.map((s) => s.toUpperCase()).includes(chosenTime.toUpperCase())) {
        const two = openSlots.slice(0, 2).join(' or ');
        return {
          reply: two
            ? `Sorry, ${chosenTime} on ${chosenDate} is already taken. We have ${two} — which works better for you?`
            : `Sorry, ${chosenDate} is fully booked. Would another day work for you?`,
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

  if (/\b(book|appointment|schedule|visit|slot|reserve|come in|see a doctor|see the dentist|nataka kuja)\b/i.test(lower)) {
    state.bookingActive = true;
    const foundService = matchService();
    if (foundService) {
      state.draft.service = foundService.name;
      state.step = 'datetime';
      const tomorrow = getDateOffset(1);
      const open = await getAvailableSlots(tomorrow);
      const two = open.slice(0, 2).join(' or ');
      return {
        reply: two
          ? `I'd love to book your ${foundService.name} (${foundService.price}). We have ${two} tomorrow — which works better for you?`
          : `I'd love to book your ${foundService.name} (${foundService.price}). Tomorrow is fully booked — what other day works for you?`,
        booking: null
      };
    }
    state.step = 'service';
    return {
      reply: 'I would be happy to book an appointment for you! Which service do you need — for example, a dental checkup, teeth cleaning, tooth filling, or emergency care?',
      booking: null
    };
  }

  if (/\b(painkiller|painkillers|ibuprofen|paracetamol|panadol|antibiotic|antibiotics|amoxicillin|dosage|dose|medicine|medication|prescribe|prescription|tablets?|pills?)\b/i.test(lower)) {
    return {
      reply: `I'm not a clinician, so I can't recommend painkillers, antibiotics, or dosages — and if you have facial swelling, fever, or trouble swallowing, please seek urgent emergency care or call 999/112 right away. Would you like me to book you with our dentist or arrange a callback?`,
      booking: null
    };
  }

  if (/\b(price|cost|how much|fee|bei|service|charge|charges)\b/i.test(lower)) {
    const found = matchService();
    if (found) {
      return {
        reply: `${found.name} is ${found.price} and takes about ${found.duration}. Would you like to book an appointment?`,
        booking: null
      };
    }
    const topThree = clinic.services.slice(0, 3).map((s) => `${s.name} is ${s.price}`).join(', ');
    return { reply: `Our popular services are: ${topThree}. Would you like to book a visit?`, booking: null };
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
      reply: `Habari! Welcome to ${clinic.name}. I can help with prices, hours, insurance, booking, or rescheduling an appointment. How can I help?`,
      booking: null
    };
  }

  if (/\b(thank|asante|bye|goodbye|kwaheri)\b/i.test(lower)) {
    return { reply: `You're very welcome! Thank you for calling ${clinic.name}, and have a lovely day!`, booking: null };
  }

  return {
    reply: `I can help with prices, location, insurance, booking, rescheduling, or urgent dental care at ${clinic.name}. How can I assist you?`,
    booking: null
  };
}

async function handleCallerMessage({ sessionId, message, history = [], apiKey }) {
  const { clinic } = await getDb();
  let result;
  let mode = 'built-in';
  let warning = null;

  if (apiKey && apiKey.trim()) {
    try {
      result = await askGemini(apiKey.trim(), history, message, clinic);
      mode = 'gemini';
    } catch (err) {
      warning = `Gemini fallback used: ${err.message}`;
      result = await runBuiltInReceptionist(sessionId, message, clinic);
      mode = 'built-in';
    }
  } else {
    result = await runBuiltInReceptionist(sessionId, message, clinic);
  }

  let appointment = null;
  let smsPreview = null;
  let actionType = null;
  let urgentAlert = null;

  // Handle New Booking
  if (result.booking && result.booking.patientName) {
    const saved = await createAppointment(result.booking);
    if (saved.appointment) {
      appointment = saved.appointment;
      actionType = 'booked';
      smsPreview = buildSmsPreview(clinic, appointment, 'confirmed');
    } else if (saved.error) {
      result.reply = `${saved.error} Please pick another open time slot.`;
    }
  }

  // Handle Voice Reschedule
  if (result.reschedule && (result.reschedule.appointmentId || result.reschedule.patientName)) {
    const identity = {
      appointmentId: result.reschedule.appointmentId,
      patientName: result.reschedule.patientName,
      phone: result.reschedule.phone
    };
    const moved = await rescheduleAppointment(identity, result.reschedule.newDate, result.reschedule.newTime);
    if (moved.appointment) {
      appointment = moved.appointment;
      actionType = 'rescheduled';
      smsPreview = buildSmsPreview(clinic, appointment, 'rescheduled');
    } else if (moved.error) {
      result.reply = moved.error.includes('could not verify')
        ? moved.error
        : `${moved.error} Please tell me another open time.`;
    }
  }

  // Handle Voice Cancel
  if (result.cancel && (result.cancel.appointmentId || result.cancel.patientName)) {
    const identity = {
      appointmentId: result.cancel.appointmentId,
      patientName: result.cancel.patientName,
      phone: result.cancel.phone
    };
    const cancelled = await cancelAppointmentByCaller(identity, result.cancel.reason || '');
    if (cancelled.appointment) {
      appointment = cancelled.appointment;
      actionType = 'cancelled';
      smsPreview = buildSmsPreview(clinic, appointment, 'cancelled');
    } else if (cancelled.error) {
      result.reply = cancelled.error;
    }
  }

  // Handle Emergency Triage Red Alert
  if (result.urgentAlert && result.urgentAlert.symptom) {
    urgentAlert = await createUrgentAlert(result.urgentAlert);
  }

  // Sprint 11: Automatically fire Kenyan SMS confirmation via Africa's Talking (if configured)
  let smsDelivery = null;
  if (appointment && smsPreview) {
    smsDelivery = await sendAutoSms(appointment.phone, smsPreview);
  }

  return {
    reply: result.reply,
    appointment,
    actionType,
    smsPreview,
    smsDelivery,
    urgentAlert,
    mode,
    warning
  };
}

function resetSession(sessionId) {
  builtInSessions.delete(sessionId);
}

module.exports = { handleCallerMessage, resetSession };
