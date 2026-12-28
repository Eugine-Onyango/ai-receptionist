const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const defaultClinicProfile = require('./clinic-profile');

function generateId(prefix) {
  return `${prefix}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
}

const IS_VERCEL = Boolean(process.env.VERCEL);
const DATA_DIR = IS_VERCEL ? os.tmpdir() : path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'clinic-db.json');

const ALL_SLOTS = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];
const CLINIC_TIMEZONE = 'Africa/Nairobi';

function getSupabaseConfig() {
  const url = (process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const key = (
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    ''
  ).trim();
  return url && key ? { url, key } : null;
}

function getStorageMode() {
  return getSupabaseConfig() ? 'supabase' : 'local-json';
}

// Compute YYYY-MM-DD strictly in East Africa Time (Africa/Nairobi, UTC+3)
function getDateOffset(offsetDays = 0) {
  const nairobiToday = new Intl.DateTimeFormat('en-CA', {
    timeZone: CLINIC_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date());
  const [y, m, d] = nairobiToday.split('-').map(Number);
  const shifted = new Date(Date.UTC(y, m - 1, d + offsetDays));
  return shifted.toISOString().split('T')[0];
}

// Resolve relative date words ("today", "tomorrow") to YYYY-MM-DD in Nairobi time
function normalizeDateInput(dateInput) {
  const raw = String(dateInput || '').trim();
  const lower = raw.toLowerCase();
  if (!raw || lower === 'tomorrow') return getDateOffset(1);
  if (lower === 'today') return getDateOffset(0);
  return raw;
}

// Normalize & validate booking date and clinic slot time
function validateBookingSlot(dateInput, timeInput) {
  const date = normalizeDateInput(dateInput);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return { error: 'Please provide a valid date in YYYY-MM-DD format.' };
  }
  const [y, m, d] = date.split('-').map(Number);
  const check = new Date(Date.UTC(y, m - 1, d));
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== m - 1 || check.getUTCDate() !== d) {
    return { error: `Sorry, ${date} is not a valid calendar date.` };
  }
  const todayNairobi = getDateOffset(0);
  if (date < todayNairobi) {
    return { error: `Sorry, ${date} is in the past. Please choose today (${todayNairobi}) or a future date.` };
  }

  // Normalize flexible inputs: "9 AM", "9 a.m.", "09:00", "14:00", "2pm", "2:00 pm", "9" -> "09:00 AM" / "02:00 PM"
  const rawTime = String(timeInput || '').trim();
  const cleaned = rawTime.replace(/\./g, '').replace(/\s+/g, ' ').trim();
  let normalizedTime = cleaned.toUpperCase();

  const ampmMatch = cleaned.match(/^(\d{1,2})(?::(\d{2}))?(?::\d{2})?\s*(am|pm)$/i);
  const h24Match = cleaned.match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);
  const bareHourMatch = cleaned.match(/^(\d{1,2})$/);

  if (ampmMatch) {
    const hh = String(parseInt(ampmMatch[1], 10)).padStart(2, '0');
    const mm = ampmMatch[2] || '00';
    const period = ampmMatch[3].toUpperCase();
    normalizedTime = `${hh}:${mm} ${period}`;
  } else if (h24Match) {
    let hour = parseInt(h24Match[1], 10);
    const mm = h24Match[2];
    if (hour >= 0 && hour <= 23) {
      const period = hour >= 12 ? 'PM' : 'AM';
      if (hour === 0) hour = 12;
      else if (hour > 12) hour -= 12;
      // Treat clinic afternoon hours 2:00, 3:00, 4:00 without AM/PM as PM
      const finalPeriod = (hour >= 2 && hour <= 4 && period === 'AM') ? 'PM' : period;
      normalizedTime = `${String(hour).padStart(2, '0')}:${mm} ${finalPeriod}`;
    }
  } else if (bareHourMatch) {
    const hour = parseInt(bareHourMatch[1], 10);
    if (hour >= 9 && hour <= 11) {
      normalizedTime = `${String(hour).padStart(2, '0')}:00 AM`;
    } else if (hour >= 2 && hour <= 4) {
      normalizedTime = `${String(hour).padStart(2, '0')}:00 PM`;
    } else if (hour >= 14 && hour <= 16) {
      normalizedTime = `${String(hour - 12).padStart(2, '0')}:00 PM`;
    }
  }

  const matchedSlot = ALL_SLOTS.find((s) => s.toUpperCase() === normalizedTime);
  if (!matchedSlot) {
    return {
      error: `Sorry, ${rawTime || 'that time'} is outside our clinic hours. Available slots are: ${ALL_SLOTS.join(', ')}.`
    };
  }

  return { date, time: matchedSlot };
}

// --- Supabase REST Helper (uses Node native fetch, zero extra packages) ---
async function sbFetch(tablePath, { method = 'GET', body, prefer } = {}) {
  const cfg = getSupabaseConfig();
  if (!cfg) throw new Error('Supabase not configured');

  const headers = {
    apikey: cfg.key,
    Authorization: `Bearer ${cfg.key}`,
    'Content-Type': 'application/json'
  };
  if (prefer) headers.Prefer = prefer;

  const res = await fetch(`${cfg.url}/rest/v1/${tablePath}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined
  });

  const text = await res.text();
  let json = null;
  if (text) {
    try { json = JSON.parse(text); } catch { json = text; }
  }

  if (!res.ok) {
    const err = new Error(json?.message || `Supabase error (${res.status})`);
    err.status = res.status;
    err.code = json?.code;
    throw err;
  }
  return json;
}

// Map DB snake_case rows <-> App camelCase objects
const mapClinicFromRow = (r) => ({
  name: r.name,
  receptionistName: r.receptionist_name,
  location: r.location,
  phone: r.phone,
  hours: r.hours,
  insurance: r.insurance,
  requireApproval: Boolean(r.require_approval),
  doctors: Array.isArray(r.doctors) ? r.doctors : [],
  services: Array.isArray(r.services) ? r.services : []
});

const mapAptFromRow = (r) => ({
  id: r.id,
  patientName: r.patient_name,
  phone: r.phone,
  service: r.service,
  date: r.date,
  time: r.time,
  status: r.status,
  source: r.source,
  notes: r.notes,
  insuranceProvider: r.insurance_provider || '',
  assignedDoctor: r.assigned_doctor || '',
  reminderSent: Boolean(r.reminder_sent),
  createdAt: r.created_at
});

const mapCallFromRow = (r) => ({
  id: r.id,
  callerName: r.caller_name,
  callerPhone: r.caller_phone,
  outcome: r.outcome,
  durationSeconds: r.duration_seconds,
  summary: r.summary,
  transcript: Array.isArray(r.transcript) ? r.transcript : [],
  timestamp: r.created_at
});

const mapAlertFromRow = (r) => ({
  id: r.id,
  callerName: r.caller_name,
  phone: r.phone,
  symptom: r.symptom,
  severity: r.severity,
  status: r.status,
  createdAt: r.created_at
});

// --- Local JSON Fallback Helpers ---
function getDefaultData() {
  const today = getDateOffset(0);
  const tomorrow = getDateOffset(1);
  return {
    clinic: defaultClinicProfile,
    appointments: [
      {
        id: 'APT-1001',
        patientName: 'Mercy Wambui',
        phone: '0722 418 902',
        service: 'Teeth Cleaning & Polishing',
        date: today,
        time: '11:00 AM',
        status: 'Confirmed',
        source: 'AI Receptionist',
        notes: 'First-time visit, using Jubilee insurance',
        insuranceProvider: 'Jubilee',
        reminderSent: false,
        createdAt: new Date(Date.now() - 3600 * 1000 * 2).toISOString()
      },
      {
        id: 'APT-1002',
        patientName: 'David Mutua',
        phone: '0711 893 210',
        service: 'Dental Checkup & Consultation',
        date: tomorrow,
        time: '10:00 AM',
        status: 'Confirmed',
        source: 'AI Receptionist',
        notes: 'Routine 6-month checkup',
        insuranceProvider: 'Cash / M-Pesa',
        reminderSent: false,
        createdAt: new Date(Date.now() - 3600 * 1000).toISOString()
      }
    ],
    callLogs: [],
    urgentAlerts: []
  };
}

function readLocalDb() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(getDefaultData(), null, 2), 'utf8');
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
    if (!Array.isArray(parsed.urgentAlerts)) parsed.urgentAlerts = [];
    if (!Array.isArray(parsed.callLogs)) parsed.callLogs = [];
    if (!Array.isArray(parsed.appointments)) parsed.appointments = [];
    return parsed;
  } catch {
    const fresh = getDefaultData();
    writeLocalDb(fresh);
    return fresh;
  }
}

function writeLocalDb(data) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

// --- Public Async Data API ---
async function getDb() {
  if (getSupabaseConfig()) {
    const [clinics, apts, calls, alerts] = await Promise.all([
      sbFetch('clinic_profiles?id=eq.default&select=*'),
      sbFetch('appointments?select=*&order=created_at.desc'),
      sbFetch('call_logs?select=*&order=created_at.desc&limit=50'),
      sbFetch('urgent_alerts?select=*&order=created_at.desc&limit=50')
    ]);
    return {
      clinic: clinics && clinics[0] ? mapClinicFromRow(clinics[0]) : defaultClinicProfile,
      appointments: (apts || []).map(mapAptFromRow),
      callLogs: (calls || []).map(mapCallFromRow),
      urgentAlerts: (alerts || []).map(mapAlertFromRow)
    };
  }
  return readLocalDb();
}

async function getAvailableSlots(dateStr) {
  const db = await getDb();
  const booked = db.appointments
    .filter((a) => a.date === dateStr && a.status !== 'Cancelled')
    .map((a) => a.time.toUpperCase());
  return ALL_SLOTS.filter((slot) => !booked.includes(slot.toUpperCase()));
}

async function createAppointment(input) {
  const validated = validateBookingSlot(input.date || getDateOffset(1), input.time || '10:00 AM');
  if (validated.error) return { error: validated.error };
  const insuranceProvider = typeof input.insuranceProvider === 'string'
    ? input.insuranceProvider.trim().slice(0, 80)
    : '';
  const { date, time } = validated;
  const id = generateId('APT');
  const { clinic } = await getDb();
  const initialStatus = input.status || (clinic.requireApproval ? 'Pending' : 'Confirmed');

  if (getSupabaseConfig()) {
    try {
      const rows = await sbFetch('appointments', {
        method: 'POST',
        prefer: 'return=representation',
        body: {
          id,
          patient_name: (input.patientName || '').trim() || 'Walk-in Caller',
          phone: (input.phone || '').trim() || 'Not provided',
          service: (input.service || '').trim() || 'Dental Checkup & Consultation',
          date,
          time,
          status: initialStatus,
          source: input.source || 'AI Receptionist',
          notes: (input.notes || '').trim() || 'Booked via AI Receptionist',
          insurance_provider: insuranceProvider
        }
      });
      return { appointment: mapAptFromRow(rows[0]) };
    } catch (err) {
      if (err.code === '23505' || err.status === 409) {
        return { error: `Sorry, ${date} at ${time} is already booked.` };
      }
      throw err;
    }
  }

  const db = readLocalDb();
  const conflict = db.appointments.find(
    (a) => a.date === date && a.time.toUpperCase() === time.toUpperCase() && a.status !== 'Cancelled'
  );
  if (conflict) return { error: `Sorry, ${date} at ${time} is already booked.` };

  const appointment = {
    id,
    patientName: (input.patientName || '').trim() || 'Walk-in Caller',
    phone: (input.phone || '').trim() || 'Not provided',
    service: (input.service || '').trim() || 'Dental Checkup & Consultation',
    date,
    time,
    status: initialStatus,
    source: input.source || 'AI Receptionist',
    notes: (input.notes || '').trim() || 'Booked via AI Receptionist',
    insuranceProvider,
    assignedDoctor: (input.assignedDoctor || '').trim(),
    reminderSent: false,
    createdAt: new Date().toISOString()
  };
  db.appointments.unshift(appointment);
  writeLocalDb(db);
  return { appointment };
}

async function updateAppointment(id, { status, assignedDoctor, insuranceProvider, notes } = {}) {
  const hasStatus = typeof status === 'string' && status.length > 0;
  const hasDoctor = typeof assignedDoctor === 'string';
  const hasInsuranceProvider = typeof insuranceProvider === 'string';
  const hasNotes = typeof notes === 'string';

  if (getSupabaseConfig()) {
    const body = {};
    if (hasStatus) body.status = status;
    if (hasDoctor) body.assigned_doctor = assignedDoctor.trim().slice(0, 120);
    if (hasInsuranceProvider) body.insurance_provider = insuranceProvider.trim().slice(0, 80);
    if (hasNotes) body.notes = notes.trim().slice(0, 500);
    const rows = await sbFetch(`appointments?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH',
      prefer: 'return=representation',
      body
    });
    return rows && rows[0] ? mapAptFromRow(rows[0]) : null;
  }

  const db = readLocalDb();
  const apt = db.appointments.find((a) => a.id === id);
  if (!apt) return null;
  if (hasStatus) apt.status = status;
  if (hasDoctor) apt.assignedDoctor = assignedDoctor.trim().slice(0, 120);
  if (hasInsuranceProvider) apt.insuranceProvider = insuranceProvider.trim().slice(0, 80);
  if (hasNotes) apt.notes = notes.trim().slice(0, 500);
  writeLocalDb(db);
  return apt;
}

async function updateAppointmentStatus(id, status) {
  return updateAppointment(id, { status });
}

async function deleteAppointment(id) {
  if (getSupabaseConfig()) {
    const rows = await sbFetch(`appointments?id=eq.${encodeURIComponent(id)}`, {
      method: 'DELETE',
      prefer: 'return=representation'
    });
    return Array.isArray(rows) && rows.length > 0;
  }

  const db = readLocalDb();
  const before = db.appointments.length;
  db.appointments = db.appointments.filter((a) => a.id !== id);
  if (db.appointments.length === before) return false;
  writeLocalDb(db);
  return true;
}

function findActiveAppointment(appointments, identity) {
  const isLegacyId = typeof identity === 'string';
  const appointmentId = (isLegacyId ? identity : identity?.appointmentId || '').trim().toUpperCase();
  const phoneDigits = isLegacyId ? '' : String(identity?.phone || '').replace(/\D/g, '');
  const phoneSuffix = phoneDigits.length >= 6 ? phoneDigits.slice(-6) : '';
  const hasAppointmentId = /^APT-[A-Z0-9]+$/.test(appointmentId);

  if (hasAppointmentId) {
    const appointment = appointments.find(
      (a) => a.status !== 'Cancelled' && a.status !== 'Completed' &&
        String(a.id || '').toUpperCase() === appointmentId
    );
    if (appointment) return appointment;
  }

  if (!phoneSuffix) return null;
  const matches = appointments.filter(
    (a) => a.status !== 'Cancelled' && a.status !== 'Completed' &&
      String(a.phone || '').replace(/\D/g, '').endsWith(phoneSuffix)
  );
  return matches.length === 1 ? matches[0] : null;
}

async function findAppointmentByCaller(identity) {
  const db = await getDb();
  return findActiveAppointment(db.appointments, identity);
}

async function rescheduleAppointment(identity, newDate, newTime) {
  const db = await getDb();
  const target = findActiveAppointment(db.appointments, identity);

  if (!target) {
    return { error: 'I could not verify that appointment. Please provide the exact Appointment ID or the phone number on the booking.' };
  }

  const validated = validateBookingSlot(newDate || target.date, newTime || target.time);
  if (validated.error) return { error: validated.error };

  const finalDate = validated.date;
  const finalTime = validated.time;
  const oldSlot = `${target.date} at ${target.time}`;
  const notes = `Rescheduled from ${oldSlot} via AI Voice Call`;

  if (getSupabaseConfig()) {
    try {
      const rows = await sbFetch(`appointments?id=eq.${encodeURIComponent(target.id)}`, {
        method: 'PATCH',
        prefer: 'return=representation',
        body: { date: finalDate, time: finalTime, notes, reminder_sent: false }
      });
      return { appointment: mapAptFromRow(rows[0]) };
    } catch (err) {
      if (err.code === '23505' || err.status === 409) {
        return { error: `Sorry, ${finalDate} at ${finalTime} is already taken.` };
      }
      throw err;
    }
  }

  const conflict = db.appointments.find(
    (a) =>
      a.id !== target.id &&
      a.date === finalDate &&
      a.time.toUpperCase() === finalTime.toUpperCase() &&
      a.status !== 'Cancelled'
  );
  if (conflict) return { error: `Sorry, ${finalDate} at ${finalTime} is already taken.` };

  const realTarget = db.appointments.find((a) => a.id === target.id);
  realTarget.date = finalDate;
  realTarget.time = finalTime;
  realTarget.notes = notes;
  realTarget.reminderSent = false;
  writeLocalDb(db);
  return { appointment: realTarget };
}

async function cancelAppointmentByCaller(identity, reason = '') {
  const db = await getDb();
  const target = findActiveAppointment(db.appointments, identity);

  if (!target) {
    return { error: 'I could not verify that appointment. Please provide the exact Appointment ID or the phone number on the booking.' };
  }

  const notes = reason ? `Cancelled via AI Voice Call: ${reason}` : target.notes;

  if (getSupabaseConfig()) {
    const rows = await sbFetch(`appointments?id=eq.${encodeURIComponent(target.id)}`, {
      method: 'PATCH',
      prefer: 'return=representation',
      body: { status: 'Cancelled', notes }
    });
    return { appointment: mapAptFromRow(rows[0]) };
  }

  const realTarget = db.appointments.find((a) => a.id === target.id);
  realTarget.status = 'Cancelled';
  realTarget.notes = notes;
  writeLocalDb(db);
  return { appointment: realTarget };
}

async function createUrgentAlert(input) {
  const id = generateId('URG');
  const callerName = (input.callerName || '').trim() || 'Emergency Caller';
  const phone = (input.phone || '').trim() || 'Not provided yet';
  const symptom = (input.symptom || '').trim() || 'Dental emergency reported on call';

  if (getSupabaseConfig()) {
    const rows = await sbFetch('urgent_alerts', {
      method: 'POST',
      prefer: 'return=representation',
      body: { id, caller_name: callerName, phone, symptom, severity: 'HIGH', status: 'Open' }
    });
    return mapAlertFromRow(rows[0]);
  }

  const db = readLocalDb();
  const alert = { id, callerName, phone, symptom, severity: 'HIGH', status: 'Open', createdAt: new Date().toISOString() };
  db.urgentAlerts.unshift(alert);
  writeLocalDb(db);
  return alert;
}

async function resolveUrgentAlert(id) {
  if (getSupabaseConfig()) {
    const rows = await sbFetch(`urgent_alerts?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH',
      prefer: 'return=representation',
      body: { status: 'Resolved' }
    });
    return rows && rows[0] ? mapAlertFromRow(rows[0]) : null;
  }

  const db = readLocalDb();
  const alert = db.urgentAlerts.find((a) => a.id === id);
  if (!alert) return null;
  alert.status = 'Resolved';
  writeLocalDb(db);
  return alert;
}

async function deleteUrgentAlert(id) {
  if (getSupabaseConfig()) {
    const rows = await sbFetch(`urgent_alerts?id=eq.${encodeURIComponent(id)}`, {
      method: 'DELETE',
      prefer: 'return=representation'
    });
    return Array.isArray(rows) && rows.length > 0;
  }

  const db = readLocalDb();
  const before = db.urgentAlerts.length;
  db.urgentAlerts = db.urgentAlerts.filter((a) => a.id !== id);
  if (db.urgentAlerts.length === before) return false;
  writeLocalDb(db);
  return true;
}

async function saveCallLog(log) {
  const id = generateId('CALL');
  const callerName = log.callerName || 'Unknown Caller';
  const callerPhone = log.callerPhone || 'Browser Call';
  const outcome = log.outcome || 'General Inquiry';
  const durationSeconds = Number(log.durationSeconds) || 0;
  const summary = log.summary || 'Caller spoke with AI Receptionist.';
  const transcript = Array.isArray(log.transcript) ? log.transcript : [];

  if (getSupabaseConfig()) {
    const rows = await sbFetch('call_logs', {
      method: 'POST',
      prefer: 'return=representation',
      body: {
        id,
        caller_name: callerName,
        caller_phone: callerPhone,
        outcome,
        duration_seconds: durationSeconds,
        summary,
        transcript
      }
    });
    return mapCallFromRow(rows[0]);
  }

  const db = readLocalDb();
  const entry = {
    id,
    callerName,
    callerPhone,
    outcome,
    durationSeconds,
    summary,
    timestamp: new Date().toISOString(),
    transcript
  };
  db.callLogs.unshift(entry);
  writeLocalDb(db);
  return entry;
}

async function updateClinicProfile(updates) {
  const current = (await getDb()).clinic;
  const merged = { ...current, ...updates };

  if (getSupabaseConfig()) {
    const rows = await sbFetch('clinic_profiles?id=eq.default', {
      method: 'PATCH',
      prefer: 'return=representation',
      body: {
        name: merged.name,
        receptionist_name: merged.receptionistName,
        location: merged.location,
        phone: merged.phone,
        hours: merged.hours,
        insurance: merged.insurance,
        require_approval: Boolean(merged.requireApproval),
        doctors: merged.doctors,
        services: merged.services,
        updated_at: new Date().toISOString()
      }
    });
    return rows && rows[0] ? mapClinicFromRow(rows[0]) : merged;
  }

  const db = readLocalDb();
  db.clinic = merged;
  writeLocalDb(db);
  return db.clinic;
}

async function getAppointmentsDueForReminder(dateStr) {
  if (getSupabaseConfig()) {
    const rows = await sbFetch(
      `appointments?date=eq.${encodeURIComponent(dateStr)}&status=eq.Confirmed&reminder_sent=eq.false&select=*`
    );
    return (rows || []).map(mapAptFromRow);
  }
  const db = readLocalDb();
  return db.appointments.filter(
    (a) => a.date === dateStr && a.status === 'Confirmed' && !a.reminderSent
  );
}

async function markReminderSent(id) {
  if (getSupabaseConfig()) {
    const rows = await sbFetch(`appointments?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH',
      prefer: 'return=representation',
      body: { reminder_sent: true }
    });
    return rows && rows[0] ? mapAptFromRow(rows[0]) : null;
  }
  const db = readLocalDb();
  const apt = db.appointments.find((a) => a.id === id);
  if (!apt) return null;
  apt.reminderSent = true;
  writeLocalDb(db);
  return apt;
}

module.exports = {
  ALL_SLOTS,
  getDb,
  getStorageMode,
  getDateOffset,
  normalizeDateInput,
  validateBookingSlot,
  getAvailableSlots,
  createAppointment,
  updateAppointment,
  updateAppointmentStatus,
  deleteAppointment,
  findAppointmentByCaller,
  rescheduleAppointment,
  cancelAppointmentByCaller,
  createUrgentAlert,
  resolveUrgentAlert,
  deleteUrgentAlert,
  saveCallLog,
  updateClinicProfile,
  getAppointmentsDueForReminder,
  markReminderSent
};
