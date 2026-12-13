require('dotenv').config();
const express = require('express');
const path = require('path');
const {
  getDb,
  getStorageMode,
  getDateOffset,
  getAvailableSlots,
  createAppointment,
  updateAppointmentStatus,
  deleteAppointment,
  resolveUrgentAlert,
  deleteUrgentAlert,
  saveCallLog,
  updateClinicProfile
} = require('./db');
const { handleCallerMessage, resetSession } = require('./ai-brain');

const app = express();
const PORT = process.env.PORT || 3000;

let runtimeGeminiKey = process.env.GEMINI_API_KEY || '';

app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Helper to catch async route errors cleanly
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// Health check endpoint
app.get('/api/health', wrap(async (req, res) => {
  const { clinic } = await getDb();
  res.json({
    status: 'ok',
    clinic: clinic.name,
    sprint: '8.4',
    storageMode: getStorageMode(),
    aiMode: runtimeGeminiKey ? 'gemini' : 'built-in',
    timestamp: new Date().toISOString()
  });
}));

// Combined dashboard state endpoint
app.get('/api/state', wrap(async (req, res) => {
  const db = await getDb();
  const today = getDateOffset(0);
  const tomorrow = getDateOffset(1);
  const [todaySlots, tomorrowSlots] = await Promise.all([
    getAvailableSlots(today),
    getAvailableSlots(tomorrow)
  ]);
  res.json({
    clinic: db.clinic,
    appointments: db.appointments,
    callLogs: db.callLogs,
    urgentAlerts: db.urgentAlerts || [],
    slots: {
      today: { date: today, available: todaySlots },
      tomorrow: { date: tomorrow, available: tomorrowSlots }
    },
    storageMode: getStorageMode(),
    aiMode: runtimeGeminiKey ? 'gemini' : 'built-in'
  });
}));

// Urgent Triage Alerts
app.patch('/api/alerts/:id/resolve', wrap(async (req, res) => {
  const updated = await resolveUrgentAlert(req.params.id);
  if (!updated) return res.status(404).json({ error: 'Alert not found.' });
  res.json(updated);
}));

app.delete('/api/alerts/:id', wrap(async (req, res) => {
  const ok = await deleteUrgentAlert(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Alert not found.' });
  res.json({ ok: true });
}));

// Clinic profile endpoints
app.get('/api/clinic', wrap(async (req, res) => {
  const db = await getDb();
  res.json(db.clinic);
}));

app.put('/api/clinic', wrap(async (req, res) => {
  const updated = await updateClinicProfile(req.body || {});
  res.json(updated);
}));

// Open slots endpoint
app.get('/api/slots', wrap(async (req, res) => {
  if (req.query.date) {
    return res.json({ date: req.query.date, available: await getAvailableSlots(req.query.date) });
  }
  const today = getDateOffset(0);
  const tomorrow = getDateOffset(1);
  const [todaySlots, tomorrowSlots] = await Promise.all([
    getAvailableSlots(today),
    getAvailableSlots(tomorrow)
  ]);
  res.json({
    today: { date: today, available: todaySlots },
    tomorrow: { date: tomorrow, available: tomorrowSlots }
  });
}));

// Appointments CRUD
app.get('/api/appointments', wrap(async (req, res) => {
  const db = await getDb();
  res.json(db.appointments);
}));

app.post('/api/appointments', wrap(async (req, res) => {
  const { patientName, phone, service, date, time, notes } = req.body || {};
  if (!patientName || !service) {
    return res.status(400).json({ error: 'patientName and service are required.' });
  }
  const result = await createAppointment({ patientName, phone, service, date, time, notes });
  if (result.error) return res.status(409).json({ error: result.error });
  res.status(201).json(result.appointment);
}));

app.patch('/api/appointments/:id', wrap(async (req, res) => {
  const { status } = req.body || {};
  if (!['Confirmed', 'Completed', 'Cancelled'].includes(status)) {
    return res.status(400).json({ error: 'Status must be Confirmed, Completed, or Cancelled.' });
  }
  const updated = await updateAppointmentStatus(req.params.id, status);
  if (!updated) return res.status(404).json({ error: 'Appointment not found.' });
  res.json(updated);
}));

app.delete('/api/appointments/:id', wrap(async (req, res) => {
  const ok = await deleteAppointment(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Appointment not found.' });
  res.json({ ok: true });
}));

// AI Receptionist Chat Endpoint
app.post('/api/chat', wrap(async (req, res) => {
  const { sessionId = 'default', message = '', history = [] } = req.body || {};
  if (!message.trim()) {
    return res.status(400).json({ error: 'message is required.' });
  }
  const result = await handleCallerMessage({
    sessionId,
    message,
    history,
    apiKey: runtimeGeminiKey
  });
  res.json(result);
}));

app.post('/api/chat/reset', (req, res) => {
  const { sessionId = 'default' } = req.body || {};
  resetSession(sessionId);
  res.json({ ok: true });
});

// Call Logs
app.get('/api/calls', wrap(async (req, res) => {
  const db = await getDb();
  res.json(db.callLogs);
}));

app.post('/api/calls', wrap(async (req, res) => {
  const log = await saveCallLog(req.body || {});
  res.status(201).json(log);
}));

// Optional runtime Gemini API key configuration (kept in memory, never saved to git)
app.post('/api/config/gemini', (req, res) => {
  const { apiKey = '' } = req.body || {};
  runtimeGeminiKey = apiKey.trim();
  res.json({ ok: true, aiMode: runtimeGeminiKey ? 'gemini' : 'built-in' });
});

// Helper: Split text into <= 180-char chunks at sentence/word boundaries for smooth MP3 TTS
function splitTtsChunks(text, maxLen = 180) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];

  const chunks = [];
  let remaining = clean;
  while (remaining.length > maxLen) {
    let slice = remaining.slice(0, maxLen);
    let cut = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('! '), slice.lastIndexOf('? '), slice.lastIndexOf(', '));
    if (cut < 40) cut = slice.lastIndexOf(' ');
    if (cut <= 0) cut = maxLen;
    else cut += 1;
    chunks.push(remaining.slice(0, cut).trim());
    remaining = remaining.slice(cut).trim();
  }
  if (remaining) chunks.push(remaining);
  return chunks;
}

// Cross-Device MP3 Voice Stream (works reliably on Android, iPhone, Edge & Chrome!)
app.get('/api/tts', wrap(async (req, res) => {
  const text = String(req.query.text || '').trim().slice(0, 900);
  if (!text) {
    return res.status(400).json({ error: 'text query parameter is required.' });
  }

  const chunks = splitTtsChunks(text, 180);
  const buffers = [];

  for (const chunk of chunks) {
    const ttsUrl =
      `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q=${encodeURIComponent(chunk)}`;
    const response = await fetch(ttsUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    if (!response.ok) {
      throw new Error(`Upstream TTS returned ${response.status}`);
    }
    buffers.push(Buffer.from(await response.arrayBuffer()));
  }

  const combined = Buffer.concat(buffers);
  res.setHeader('Content-Type', 'audio/mpeg');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(combined);
}));

// Real Phone Webhook (Vapi / Retell AI / Twilio)
app.post('/api/webhooks/phone-booking', wrap(async (req, res) => {
  const payload = req.body || {};
  const { patientName, phone, service, date, time, notes } = payload;

  if (!patientName || !service) {
    return res.status(400).json({
      ok: false,
      message: 'Please provide patientName and service to book an appointment.'
    });
  }

  const result = await createAppointment({
    patientName,
    phone: phone || 'Phone Caller',
    service,
    date: date || getDateOffset(1),
    time: time || '10:00 AM',
    source: 'Live Phone Call',
    notes: notes || 'Booked via Live Phone Webhook'
  });

  if (result.error) {
    return res.status(409).json({ ok: false, message: result.error });
  }

  const { clinic } = await getDb();
  res.status(201).json({
    ok: true,
    appointment: result.appointment,
    spokenConfirmation: `Confirmed! ${result.appointment.patientName} is booked at ${clinic.name} for ${result.appointment.service} on ${result.appointment.date} at ${result.appointment.time}.`
  });
}));

// Clean JSON error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

if (require.main === module) {
  app.listen(PORT, async () => {
    try {
      const { clinic } = await getDb();
      console.log(`${clinic.name} server listening on http://localhost:${PORT}`);
      console.log(`Storage: ${getStorageMode()} | AI Mode: ${runtimeGeminiKey ? 'Google Gemini (Live AI)' : 'Built-in Smart Receptionist'}`);
    } catch (err) {
      console.log(`Server listening on http://localhost:${PORT} (DB startup note: ${err.message})`);
    }
  });
}

module.exports = app;
