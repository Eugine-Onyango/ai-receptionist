require('dotenv').config();
const express = require('express');
const path = require('path');
const {
  getDb,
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

// Health check endpoint
app.get('/api/health', (req, res) => {
  const { clinic } = getDb();
  res.json({
    status: 'ok',
    clinic: clinic.name,
    sprint: '7B',
    aiMode: runtimeGeminiKey ? 'gemini' : 'built-in',
    timestamp: new Date().toISOString()
  });
});

// Combined dashboard state endpoint
app.get('/api/state', (req, res) => {
  const db = getDb();
  const today = getDateOffset(0);
  const tomorrow = getDateOffset(1);
  res.json({
    clinic: db.clinic,
    appointments: db.appointments,
    callLogs: db.callLogs,
    urgentAlerts: db.urgentAlerts || [],
    slots: {
      today: { date: today, available: getAvailableSlots(today) },
      tomorrow: { date: tomorrow, available: getAvailableSlots(tomorrow) }
    },
    aiMode: runtimeGeminiKey ? 'gemini' : 'built-in'
  });
});

// Urgent Triage Alerts (Sprint 7A)
app.patch('/api/alerts/:id/resolve', (req, res) => {
  const updated = resolveUrgentAlert(req.params.id);
  if (!updated) return res.status(404).json({ error: 'Alert not found.' });
  res.json(updated);
});

app.delete('/api/alerts/:id', (req, res) => {
  const ok = deleteUrgentAlert(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Alert not found.' });
  res.json({ ok: true });
});

// Clinic profile endpoints
app.get('/api/clinic', (req, res) => {
  res.json(getDb().clinic);
});

app.put('/api/clinic', (req, res) => {
  const updated = updateClinicProfile(req.body || {});
  res.json(updated);
});

// Open slots endpoint
app.get('/api/slots', (req, res) => {
  if (req.query.date) {
    return res.json({ date: req.query.date, available: getAvailableSlots(req.query.date) });
  }
  const today = getDateOffset(0);
  const tomorrow = getDateOffset(1);
  res.json({
    today: { date: today, available: getAvailableSlots(today) },
    tomorrow: { date: tomorrow, available: getAvailableSlots(tomorrow) }
  });
});

// Appointments CRUD
app.get('/api/appointments', (req, res) => {
  res.json(getDb().appointments);
});

app.post('/api/appointments', (req, res) => {
  const { patientName, phone, service, date, time, notes } = req.body || {};
  if (!patientName || !service) {
    return res.status(400).json({ error: 'patientName and service are required.' });
  }
  const result = createAppointment({ patientName, phone, service, date, time, notes });
  if (result.error) return res.status(409).json({ error: result.error });
  res.status(201).json(result.appointment);
});

app.patch('/api/appointments/:id', (req, res) => {
  const { status } = req.body || {};
  if (!['Confirmed', 'Completed', 'Cancelled'].includes(status)) {
    return res.status(400).json({ error: 'Status must be Confirmed, Completed, or Cancelled.' });
  }
  const updated = updateAppointmentStatus(req.params.id, status);
  if (!updated) return res.status(404).json({ error: 'Appointment not found.' });
  res.json(updated);
});

app.delete('/api/appointments/:id', (req, res) => {
  const ok = deleteAppointment(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Appointment not found.' });
  res.json({ ok: true });
});

// AI Receptionist Chat Endpoint (Sprint 3)
app.post('/api/chat', async (req, res) => {
  try {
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
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to process caller message.' });
  }
});

app.post('/api/chat/reset', (req, res) => {
  const { sessionId = 'default' } = req.body || {};
  resetSession(sessionId);
  res.json({ ok: true });
});

// Call Logs
app.get('/api/calls', (req, res) => {
  res.json(getDb().callLogs);
});

app.post('/api/calls', (req, res) => {
  const log = saveCallLog(req.body || {});
  res.status(201).json(log);
});

// Optional runtime Gemini API key configuration (kept in memory, never saved to git)
app.post('/api/config/gemini', (req, res) => {
  const { apiKey = '' } = req.body || {};
  runtimeGeminiKey = apiKey.trim();
  res.json({ ok: true, aiMode: runtimeGeminiKey ? 'gemini' : 'built-in' });
});

// Sprint 6: Real Phone Webhook (ready for Vapi / Retell AI / Twilio tool calls)
app.post('/api/webhooks/phone-booking', (req, res) => {
  const payload = req.body || {};
  const { patientName, phone, service, date, time, notes } = payload;

  if (!patientName || !service) {
    return res.status(400).json({
      ok: false,
      message: 'Please provide patientName and service to book an appointment.'
    });
  }

  const result = createAppointment({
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

  const { clinic } = getDb();
  res.status(201).json({
    ok: true,
    appointment: result.appointment,
    spokenConfirmation: `Confirmed! ${result.appointment.patientName} is booked at ${clinic.name} for ${result.appointment.service} on ${result.appointment.date} at ${result.appointment.time}.`
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    const { clinic } = getDb();
    console.log(`${clinic.name} server listening on http://localhost:${PORT}`);
    console.log(`AI Mode: ${runtimeGeminiKey ? 'Google Gemini (Live AI)' : 'Built-in Smart Receptionist'}`);
  });
}

module.exports = app;
