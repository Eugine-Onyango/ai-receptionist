const fs = require('fs');
const os = require('os');
const path = require('path');
const defaultClinicProfile = require('./clinic-profile');

const IS_VERCEL = Boolean(process.env.VERCEL);
const DATA_DIR = IS_VERCEL ? os.tmpdir() : path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'clinic-db.json');

const ALL_SLOTS = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];

function getDateOffset(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}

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
        createdAt: new Date(Date.now() - 3600 * 1000).toISOString()
      }
    ],
    callLogs: []
  };
}

function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(getDefaultData(), null, 2), 'utf8');
  }
}

function getDb() {
  ensureDb();
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
  } catch {
    const fresh = getDefaultData();
    saveDb(fresh);
    return fresh;
  }
}

function saveDb(data) {
  ensureDb();
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

function getAvailableSlots(dateStr) {
  const db = getDb();
  const booked = db.appointments
    .filter((a) => a.date === dateStr && a.status !== 'Cancelled')
    .map((a) => a.time.toUpperCase());
  return ALL_SLOTS.filter((slot) => !booked.includes(slot.toUpperCase()));
}

function createAppointment(input) {
  const db = getDb();
  const date = input.date || getDateOffset(1);
  const time = (input.time || '10:00 AM').trim();

  // Prevent double-booking the exact same date & time
  const conflict = db.appointments.find(
    (a) => a.date === date && a.time.toUpperCase() === time.toUpperCase() && a.status !== 'Cancelled'
  );
  if (conflict) {
    return { error: `Sorry, ${date} at ${time} is already booked.` };
  }

  const id = `APT-${1001 + db.appointments.length + Math.floor(Math.random() * 90)}`;
  const appointment = {
    id,
    patientName: (input.patientName || '').trim() || 'Walk-in Caller',
    phone: (input.phone || '').trim() || 'Not provided',
    service: (input.service || '').trim() || 'Dental Checkup & Consultation',
    date,
    time,
    status: 'Confirmed',
    source: input.source || 'AI Receptionist',
    notes: (input.notes || '').trim() || 'Booked via AI Receptionist',
    createdAt: new Date().toISOString()
  };

  db.appointments.unshift(appointment);
  saveDb(db);
  return { appointment };
}

function updateAppointmentStatus(id, status) {
  const db = getDb();
  const apt = db.appointments.find((a) => a.id === id);
  if (!apt) return null;
  apt.status = status;
  saveDb(db);
  return apt;
}

function deleteAppointment(id) {
  const db = getDb();
  const before = db.appointments.length;
  db.appointments = db.appointments.filter((a) => a.id !== id);
  if (db.appointments.length === before) return false;
  saveDb(db);
  return true;
}

function saveCallLog(log) {
  const db = getDb();
  const entry = {
    id: `CALL-${501 + db.callLogs.length + Math.floor(Math.random() * 90)}`,
    callerName: log.callerName || 'Unknown Caller',
    callerPhone: log.callerPhone || 'Browser Call',
    outcome: log.outcome || 'General Inquiry',
    durationSeconds: log.durationSeconds || 0,
    summary: log.summary || 'Caller spoke with AI Receptionist.',
    timestamp: new Date().toISOString(),
    transcript: Array.isArray(log.transcript) ? log.transcript : []
  };
  db.callLogs.unshift(entry);
  saveDb(db);
  return entry;
}

function updateClinicProfile(updates) {
  const db = getDb();
  db.clinic = { ...db.clinic, ...updates };
  saveDb(db);
  return db.clinic;
}

module.exports = {
  getDb,
  getDateOffset,
  getAvailableSlots,
  createAppointment,
  updateAppointmentStatus,
  deleteAppointment,
  saveCallLog,
  updateClinicProfile
};
