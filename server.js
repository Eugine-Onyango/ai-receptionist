require('dotenv').config();
const crypto = require('crypto');
const express = require('express');
const path = require('path');
const {
  getDb,
  getStorageMode,
  getDateOffset,
  normalizeDateInput,
  getAvailableSlots,
  createAppointment,
  updateAppointment,
  updateAppointmentStatus,
  deleteAppointment,
  resolveUrgentAlert,
  deleteUrgentAlert,
  saveCallLog,
  updateClinicProfile,
  getAppointmentsDueForReminder,
  markReminderSent
} = require('./db');
const { handleCallerMessage, resetSession } = require('./ai-brain');
const { getSmsMode, sendAutoSms } = require('./sms');

const app = express();
const PORT = process.env.PORT || 3000;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const rateLimitAttempts = new Map();

let runtimeGeminiKey = process.env.GEMINI_API_KEY || '';

function getClientIp(req) {
  return req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.ip || 'unknown';
}

function getRecentRateLimitAttempts(key, now) {
  const recent = (rateLimitAttempts.get(key) || []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length) rateLimitAttempts.set(key, recent);
  else rateLimitAttempts.delete(key);
  return recent;
}

function isRateLimited(req, res, action, limit, message) {
  const now = Date.now();
  const key = `${action}:${getClientIp(req)}`;
  const attempts = getRecentRateLimitAttempts(key, now);
  if (attempts.length < limit) return false;

  const retryAfterSeconds = Math.max(
    1,
    Math.ceil((attempts[0] + RATE_LIMIT_WINDOW_MS - now) / 1000)
  );
  const retryAfterMinutes = Math.ceil(retryAfterSeconds / 60);
  res.setHeader('Retry-After', String(retryAfterSeconds));
  res.status(429).json({
    error: `${message} Please try again in about ${retryAfterMinutes} minute${retryAfterMinutes === 1 ? '' : 's'}.`
  });
  return true;
}

function recordRateLimitAttempt(req, action) {
  const now = Date.now();
  const key = `${action}:${getClientIp(req)}`;
  const attempts = getRecentRateLimitAttempts(key, now);
  attempts.push(now);
  rateLimitAttempts.set(key, attempts);
}

function clearRateLimitAttempts(req, action) {
  rateLimitAttempts.delete(`${action}:${getClientIp(req)}`);
}

// --- Sprint 9: Staff Authentication (Stateless HMAC-SHA256 HttpOnly Cookie) ---
const STAFF_PASSWORD = (process.env.STAFF_PASSWORD || 'amani2026').trim();
const SESSION_SECRET =
  process.env.SESSION_SECRET ||
  crypto.createHash('sha256').update(`amani-session-v1:${STAFF_PASSWORD}`).digest('hex');
const COOKIE_NAME = 'amani_staff_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const out = {};
  header.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      out[k] = decodeURIComponent(v);
    }
  });
  return out;
}

function signSessionToken() {
  const payload = Buffer.from(
    JSON.stringify({ role: 'staff', exp: Date.now() + SESSION_TTL_MS })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function isValidStaffSession(req) {
  try {
    const cookies = parseCookies(req);
    const token = cookies[COOKIE_NAME];
    if (!token || !token.includes('.')) return false;
    const [payload, sig] = token.split('.');
    const expected = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return decoded.role === 'staff' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function safeComparePasswords(provided, expected) {
  const a = crypto.createHash('sha256').update(String(provided || '')).digest();
  const b = crypto.createHash('sha256').update(String(expected || '')).digest();
  return crypto.timingSafeEqual(a, b);
}

function requireStaff(req, res, next) {
  if (!isValidStaffSession(req)) {
    return res.status(401).json({ error: 'Staff login required.' });
  }
  next();
}

function setSessionCookie(res, token) {
  const isProd = Boolean(process.env.VERCEL || process.env.NODE_ENV === 'production');
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`
  ];
  if (isProd) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

function clearSessionCookie(res) {
  const isProd = Boolean(process.env.VERCEL || process.env.NODE_ENV === 'production');
  const parts = [`${COOKIE_NAME}=`, 'Path=/', 'HttpOnly', 'SameSite=Lax', 'Max-Age=0'];
  if (isProd) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// ============================================================================
// PUBLIC ROUTES (Safe for Patients — Zero Patient PII Exposed!)
// ============================================================================

app.get('/api/health', wrap(async (req, res) => {
  const { clinic } = await getDb();
  res.json({
    status: 'ok',
    clinic: clinic.name,
    sprint: '19',
    storageMode: getStorageMode(),
    smsMode: getSmsMode(),
    aiMode: runtimeGeminiKey ? 'gemini' : 'built-in',
    timestamp: new Date().toISOString()
  });
}));

// Public state for the Patient "Call Grace" screen (clinic profile + open slots ONLY)
app.get('/api/public/state', wrap(async (req, res) => {
  const db = await getDb();
  const today = getDateOffset(0);
  const tomorrow = getDateOffset(1);
  const [todaySlots, tomorrowSlots] = await Promise.all([
    getAvailableSlots(today),
    getAvailableSlots(tomorrow)
  ]);
  res.json({
    clinic: db.clinic,
    slots: {
      today: { date: today, available: todaySlots },
      tomorrow: { date: tomorrow, available: tomorrowSlots }
    },
    storageMode: getStorageMode(),
    smsMode: getSmsMode(),
    aiMode: runtimeGeminiKey ? 'gemini' : 'built-in',
    isStaff: isValidStaffSession(req)
  });
}));

// Staff Auth Endpoints
app.get('/api/auth/me', (req, res) => {
  res.json({ authenticated: isValidStaffSession(req) });
});

app.post('/api/auth/login', (req, res) => {
  if (isRateLimited(req, res, 'login', 5, 'Too many unsuccessful login attempts.')) return;
  const { password = '' } = req.body || {};
  if (!safeComparePasswords(password.trim(), STAFF_PASSWORD)) {
    recordRateLimitAttempt(req, 'login');
    return res.status(401).json({ error: 'Incorrect staff password.' });
  }
  clearRateLimitAttempts(req, 'login');
  const token = signSessionToken();
  setSessionCookie(res, token);
  res.json({ ok: true, authenticated: true });
});

app.post('/api/auth/logout', (req, res) => {
  clearSessionCookie(res);
  res.json({ ok: true, authenticated: false });
});

// Public Clinic Info & Open Slots (no patient PII)
app.get('/api/clinic', wrap(async (req, res) => {
  const db = await getDb();
  res.json(db.clinic);
}));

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

// Public Voice AI Call Endpoints (Patients talk to Grace & log their own call)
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
  if (result.appointment) {
    const { notes, insuranceProvider, ...publicAppointment } = result.appointment;
    return res.json({ ...result, appointment: publicAppointment });
  }
  res.json(result);
}));

app.post('/api/chat/reset', (req, res) => {
  const { sessionId = 'default' } = req.body || {};
  resetSession(sessionId);
  res.json({ ok: true });
});

app.post('/api/calls', wrap(async (req, res) => {
  if (isRateLimited(req, res, 'calls', 15, 'Too many call log submissions.')) return;
  const raw = req.body || {};

  // Validate and sanitise transcript: max 50 messages, each capped at 500 chars
  let transcript = Array.isArray(raw.transcript) ? raw.transcript : [];
  if (transcript.length > 50) {
    return res.status(400).json({ error: 'transcript must not exceed 50 messages.' });
  }
  transcript = transcript.map((entry) => {
    if (typeof entry !== 'object' || entry === null) return null;
    const role = String(entry.role || '').slice(0, 20);
    const text = String(entry.text || '').slice(0, 500);
    return { role, text };
  }).filter(Boolean);

  // Cap summary and other string fields
  const summary = String(raw.summary || '').slice(0, 400);
  const callerName = String(raw.callerName || '').slice(0, 100);
  const callerPhone = String(raw.callerPhone || '').slice(0, 30);
  const outcome = String(raw.outcome || '').slice(0, 100);
  const durationSeconds = Number(raw.durationSeconds) || 0;

  recordRateLimitAttempt(req, 'calls');
  const log = await saveCallLog({ callerName, callerPhone, outcome, durationSeconds, summary, transcript });
  res.status(201).json({ ok: true, id: log.id });
}));

// Cross-Device MP3 Voice Stream
function splitTtsChunks(text, maxLen = 180) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];

  const chunks = [];
  let remaining = clean;
  while (remaining.length > maxLen) {
    const slice = remaining.slice(0, maxLen);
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

function detectTtsLang(text, requestedLang) {
  const allowed = ['en', 'de', 'sw'];
  const cleanReq = String(requestedLang || '').trim().toLowerCase().slice(0, 2);
  if (allowed.includes(cleanReq)) return cleanReq;
  if (/[äöüßÄÖÜ]/.test(text) || /\b(hallo|guten|termin|zahnarzt|zahnreinigung|schmerzen|bitte|danke|gerne|möchte|moechte|können|heute|morgen|uhr|praxis|telefonnummer|willkommen|entschuldigung)\b/i.test(text)) {
    return 'de';
  }
  if (/\b(habari|jambo|asante|karibu|tafadhali|miadi|meno|daktari|kesho|sawa)\b/i.test(text)) {
    return 'sw';
  }
  return 'en';
}

app.get('/api/tts', wrap(async (req, res) => {
  const text = String(req.query.text || '').trim().slice(0, 900);
  if (!text) {
    return res.status(400).json({ error: 'text query parameter is required.' });
  }

  const tl = detectTtsLang(text, req.query.lang);
  const chunks = splitTtsChunks(text, 180);
  const buffers = [];

  for (const chunk of chunks) {
    const ttsUrl =
      `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${tl}&q=${encodeURIComponent(chunk)}`;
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

// ============================================================================
// STAFF-ONLY PROTECTED ROUTES (Returns 401 Unauthorized Without Staff Login!)
// ============================================================================

app.get('/api/state', requireStaff, wrap(async (req, res) => {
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
    smsMode: getSmsMode(),
    aiMode: runtimeGeminiKey ? 'gemini' : 'built-in',
    isStaff: true
  });
}));

app.put('/api/clinic', requireStaff, wrap(async (req, res) => {
  const updated = await updateClinicProfile(req.body || {});
  res.json(updated);
}));

app.get('/api/appointments', requireStaff, wrap(async (req, res) => {
  const db = await getDb();
  res.json(db.appointments);
}));

function isValidCsvDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;
}

function csvCell(value) {
  let text = String(value ?? '');
  if (/^[\t\r\n ]*[=+\-@]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

app.get('/api/appointments/export', requireStaff, wrap(async (req, res) => {
  const requestedDate = String(req.query.date || 'today').trim().toLowerCase();
  let exportDate = requestedDate;
  if (requestedDate === 'today') exportDate = getDateOffset(0);
  else if (requestedDate === 'tomorrow') exportDate = getDateOffset(1);
  else if (requestedDate !== 'all' && !isValidCsvDate(requestedDate)) {
    return res.status(400).json({ error: 'Date must be today, tomorrow, all, or a valid YYYY-MM-DD date.' });
  }

  const db = await getDb();
  const appointments = (exportDate === 'all'
    ? db.appointments
    : db.appointments.filter((appointment) => appointment.date === exportDate)
  ).slice().sort((a, b) =>
    String(a.date || '').localeCompare(String(b.date || '')) ||
    String(a.time || '').localeCompare(String(b.time || ''))
  );
  const rows = [
    ['ID', 'Date', 'Time', 'Patient', 'Phone', 'Service', 'Doctor', 'Insurance', 'Status', 'Notes', 'Reminder Sent'],
    ...appointments.map((appointment) => [
      appointment.id,
      appointment.date,
      appointment.time,
      appointment.patientName,
      appointment.phone,
      appointment.service,
      appointment.assignedDoctor,
      appointment.insuranceProvider,
      appointment.status,
      appointment.notes,
      appointment.reminderSent ? 'Yes' : 'No'
    ])
  ];

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="clinic-worklist-${exportDate}.csv"`);
  res.send(`${rows.map((row) => row.map(csvCell).join(',')).join('\r\n')}\r\n`);
}));

app.post('/api/appointments', requireStaff, wrap(async (req, res) => {
  const { patientName, phone, service, date, time, notes, insuranceProvider } = req.body || {};
  if (!patientName || !service) {
    return res.status(400).json({ error: 'patientName and service are required.' });
  }
  if (insuranceProvider !== undefined && typeof insuranceProvider !== 'string') {
    return res.status(400).json({ error: 'insuranceProvider must be a string.' });
  }
  const result = await createAppointment({ patientName, phone, service, date, time, notes, insuranceProvider });
  if (result.error) return res.status(409).json({ error: result.error });
  res.status(201).json(result.appointment);
}));

const VALID_APPOINTMENT_STATUSES = ['Pending', 'Confirmed', 'Checked In', 'Completed', 'No-Show', 'Cancelled'];

app.patch('/api/appointments/:id', requireStaff, wrap(async (req, res) => {
  const { status, assignedDoctor, insuranceProvider, notes } = req.body || {};
  const hasStatus = status !== undefined;
  const hasDoctor = typeof assignedDoctor === 'string';
  const hasInsuranceProvider = insuranceProvider !== undefined;
  const hasNotes = notes !== undefined;

  if (!hasStatus && !hasDoctor && !hasInsuranceProvider && !hasNotes) {
    return res.status(400).json({ error: 'Provide at least one appointment field to update.' });
  }
  if (hasInsuranceProvider && typeof insuranceProvider !== 'string') {
    return res.status(400).json({ error: 'insuranceProvider must be a string.' });
  }
  if (hasNotes && typeof notes !== 'string') {
    return res.status(400).json({ error: 'notes must be a string.' });
  }
  if (hasStatus && !VALID_APPOINTMENT_STATUSES.includes(status)) {
    return res.status(400).json({
      error: `Status must be one of: ${VALID_APPOINTMENT_STATUSES.join(', ')}.`
    });
  }
  const updated = await updateAppointment(req.params.id, { status, assignedDoctor, insuranceProvider, notes });
  if (!updated) return res.status(404).json({ error: 'Appointment not found.' });
  res.json(updated);
}));

app.delete('/api/appointments/:id', requireStaff, wrap(async (req, res) => {
  const ok = await deleteAppointment(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Appointment not found.' });
  res.json({ ok: true });
}));

app.get('/api/calls', requireStaff, wrap(async (req, res) => {
  const db = await getDb();
  res.json(db.callLogs);
}));

app.patch('/api/alerts/:id/resolve', requireStaff, wrap(async (req, res) => {
  const updated = await resolveUrgentAlert(req.params.id);
  if (!updated) return res.status(404).json({ error: 'Alert not found.' });
  res.json(updated);
}));

app.delete('/api/alerts/:id', requireStaff, wrap(async (req, res) => {
  const ok = await deleteUrgentAlert(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Alert not found.' });
  res.json({ ok: true });
}));

app.post('/api/config/gemini', requireStaff, (req, res) => {
  const { apiKey = '' } = req.body || {};
  runtimeGeminiKey = apiKey.trim();
  res.json({ ok: true, aiMode: runtimeGeminiKey ? 'gemini' : 'built-in' });
});

// Sprint 11: Staff-Only Test SMS Endpoint (Africa's Talking)
app.post('/api/sms/test', requireStaff, wrap(async (req, res) => {
  const { phone = '', message = '' } = req.body || {};
  if (!phone.trim()) {
    return res.status(400).json({ error: 'Phone number is required (e.g. 0722123456).' });
  }
  const { clinic } = await getDb();
  const bodyText =
    message.trim() ||
    `Test SMS from ${clinic.name}: Grace's automatic 24/7 SMS confirmation via Africa's Talking is active!`;
  const delivery = await sendAutoSms(phone.trim(), bodyText);
  res.json({ ok: delivery.status === 'sent', delivery });
}));

// ============================================================================
// SPRINT 13: Appointment Reminder Runner (shared by cron & manual staff trigger)
// ============================================================================

async function runReminders() {
  const targetDate = getDateOffset(1); // Always remind for tomorrow's appointments
  const due = await getAppointmentsDueForReminder(targetDate);
  const { clinic } = await getDb();

  const results = [];
  let sent = 0;
  let previewOnly = 0;

  for (const apt of due) {
    const body =
      `Reminder: Hi ${apt.patientName}, your ${apt.service} at ${clinic.name} is TOMORROW ` +
      `(${apt.date} at ${apt.time}). Location: ${clinic.location}. ` +
      `Need to reschedule? Call ${clinic.phone}.`;

    const delivery = await sendAutoSms(apt.phone, body);

    // Sprint 16: Only mark reminder_sent=true when a real SMS was actually delivered (never in preview-only mode!)
    if (delivery.status === 'sent') {
      await markReminderSent(apt.id);
      sent++;
    } else if (delivery.status === 'preview-only') {
      previewOnly++;
    }

    results.push({
      id: apt.id,
      patientName: apt.patientName,
      phone: apt.phone,
      smsStatus: delivery.status,
      smsNote: delivery.note || delivery.error || ''
    });
  }

  return {
    date: targetDate,
    checked: due.length,
    sent,
    previewOnly,
    results
  };
}

// GET /api/cron/reminders — Vercel Cron job (daily at 05:00 UTC = 08:00 EAT)
// Protected by CRON_SECRET if set, OR valid staff session
app.get('/api/cron/reminders', wrap(async (req, res) => {
  const cronSecret = (process.env.CRON_SECRET || '').trim();
  if (cronSecret) {
    const authHeader = req.headers['authorization'] || '';
    const tokenMatch = authHeader.match(/^Bearer\s+(.+)$/i);
    const providedToken = tokenMatch ? tokenMatch[1].trim() : '';
    // Constant-time comparison to prevent timing attacks
    const a = Buffer.from(
      crypto.createHash('sha256').update(providedToken).digest('hex')
    );
    const b = Buffer.from(
      crypto.createHash('sha256').update(cronSecret).digest('hex')
    );
    const tokenValid = a.length === b.length && crypto.timingSafeEqual(a, b);
    if (!tokenValid && !isValidStaffSession(req)) {
      return res.status(401).json({ error: 'Unauthorized. Provide CRON_SECRET Bearer token or staff session.' });
    }
  }
  const summary = await runReminders();
  res.json({ ok: true, ...summary });
}));

// POST /api/reminders/run — Staff-triggered manual reminder run from Dashboard
app.post('/api/reminders/run', requireStaff, wrap(async (req, res) => {
  const summary = await runReminders();
  res.json({ ok: true, ...summary });
}));

// Helper: Extract arguments from Vapi (toolCallList), Retell ({ args }), or flat JSON
function parsePhoneToolRequest(body = {}) {
  // Vapi native tool-calls format
  const vapiCalls = body?.message?.toolCallList || body?.message?.toolCalls;
  if (Array.isArray(vapiCalls) && vapiCalls.length > 0) {
    const first = vapiCalls[0];
    let args = first?.function?.arguments || first?.arguments || {};
    if (typeof args === 'string') {
      try { args = JSON.parse(args); } catch { args = {}; }
    }
    return { provider: 'vapi', toolCallId: first.id || 'tool_1', args };
  }
  // Retell AI native tool format
  if (body && typeof body.args === 'object' && body.args !== null) {
    return { provider: 'retell', toolCallId: null, args: body.args };
  }
  // Flat JSON (Twilio / Zapier / direct test)
  return { provider: 'flat', toolCallId: null, args: body || {} };
}

function sendPhoneToolResponse(res, { provider, toolCallId, status = 200, ok = true, message, extra = {} }) {
  if (provider === 'vapi') {
    return res.status(200).json({
      results: [{ toolCallId: toolCallId || 'tool_1', result: message }]
    });
  }
  if (provider === 'retell') {
    return res.status(status).json({ ok, result: message, ...extra });
  }
  return res.status(status).json({ ok, spokenConfirmation: message, ...extra });
}

function verifyWebhookSecret(req, res) {
  const webhookSecret = (process.env.WEBHOOK_SECRET || '').trim();
  if (webhookSecret && req.headers['x-webhook-secret'] !== webhookSecret) {
    res.status(401).json({ ok: false, message: 'Invalid webhook secret.' });
    return false;
  }
  return true;
}

// Sprint 10: Real Phone Webhook — Check Live Supabase Open Slots (Vapi / Retell / Twilio)
app.post('/api/webhooks/check-slots', wrap(async (req, res) => {
  if (!verifyWebhookSecret(req, res)) return;
  const { provider, toolCallId, args } = parsePhoneToolRequest(req.body);
  const today = getDateOffset(0);
  const date = normalizeDateInput(args.date);
  const available = await getAvailableSlots(date);
  const { clinic } = await getDb();
  const morningSlot = available.find((s) => s.endsWith('AM'));
  const afternoonSlot = available.find((s) => s.endsWith('PM'));
  const suggestedPair = morningSlot && afternoonSlot
    ? [morningSlot, afternoonSlot]
    : available.slice(0, 2);
  const suggestedText = suggestedPair.join(' or ');
  const message = available.length
    ? `Today is ${today} (Nairobi time). On ${date}, suggest ONLY 2 slots first: "${suggestedText} — which works better?" (Full open list if caller asks for other times: ${available.join(', ')}). Use exact date ${date} and exact time (e.g. ${suggestedPair[0]}) when calling book_appointment.`
    : `Today is ${today} (Nairobi time). Sorry, ${clinic.name} is fully booked on ${date}. Please check another day.`;

  return sendPhoneToolResponse(res, {
    provider,
    toolCallId,
    ok: true,
    message,
    extra: { date, available }
  });
}));

// Real Phone Webhook — Book Appointment (Supports Vapi, Retell AI & Flat JSON)
app.post('/api/webhooks/phone-booking', wrap(async (req, res) => {
  if (!verifyWebhookSecret(req, res)) return;
  const { provider, toolCallId, args } = parsePhoneToolRequest(req.body);
  const { patientName, phone, service, date, time, notes } = args;

  if (!patientName || !service) {
    return sendPhoneToolResponse(res, {
      provider,
      toolCallId,
      status: 400,
      ok: false,
      message: 'Please ask the caller for their full name and the service they need before booking.'
    });
  }

  const result = await createAppointment({
    patientName,
    phone: phone || 'Phone Caller',
    service,
    date: date || getDateOffset(1),
    time: time || '10:00 AM',
    source: 'Live Phone Call',
    notes: notes || `Booked via ${provider.toUpperCase()} Phone Webhook`
  });

  if (result.error) {
    return sendPhoneToolResponse(res, {
      provider,
      toolCallId,
      status: 409,
      ok: false,
      message: `${result.error} Ask the caller to pick another open slot.`
    });
  }

  const { clinic } = await getDb();
  const isPending = result.appointment.status === 'Pending';
  const spoken = isPending
    ? `Request received! I've logged ${result.appointment.patientName}'s request at ${clinic.name} for ${result.appointment.service} on ${result.appointment.date} at ${result.appointment.time}. Our front desk will confirm shortly.`
    : `Confirmed! ${result.appointment.patientName} is booked at ${clinic.name} for ${result.appointment.service} on ${result.appointment.date} at ${result.appointment.time}.`;
  const smsBody = isPending
    ? `Hi ${result.appointment.patientName}, we received your request at ${clinic.name} for ${result.appointment.service} on ${result.appointment.date} at ${result.appointment.time}. Our front desk will confirm shortly.`
    : `Hi ${result.appointment.patientName}, your appointment at ${clinic.name} for ${result.appointment.service} is CONFIRMED for ${result.appointment.date} at ${result.appointment.time}. Location: ${clinic.location}. Need changes? Call ${clinic.phone}.`;
  const smsDelivery = await sendAutoSms(result.appointment.phone, smsBody);

  return sendPhoneToolResponse(res, {
    provider,
    toolCallId,
    status: 201,
    ok: true,
    message: spoken,
    extra: { appointment: result.appointment, smsDelivery }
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
      console.log(`Storage: ${getStorageMode()} | AI Mode: ${runtimeGeminiKey ? 'Google Gemini (Live AI)' : 'Built-in Smart Receptionist'} | Staff Lock: ENABLED`);
    } catch (err) {
      console.log(`Server listening on http://localhost:${PORT} (DB startup note: ${err.message})`);
    }
  });
}

module.exports = app;
