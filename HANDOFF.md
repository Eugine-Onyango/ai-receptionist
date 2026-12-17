# AI Receptionist — Project Handoff

## Current Status
- **Git Branch:** `main` (`https://github.com/Eugine-Onyango/ai-receptionist`)
- **Live Production URL:** `https://ai-receptionist-phi-bay.vercel.app` (Public `200 OK` Patient Call View; Staff Dashboard & private APIs locked `401 Unauthorized` behind `STAFF_PASSWORD`).
- **Database:** Supabase Postgres (`eu-central-1`, tables: `clinic_profiles`, `appointments`, `call_logs`, `urgent_alerts` with RLS + partial unique slot index; `appointments.reminder_sent` boolean column added).
- **Stage:** Sprints 0–14a complete. Ready for live demos, multi-IDE code review, and pitching local clinics.

## What's Done
- **Sprints 0–6:** Express backend, single-source clinic profile, appointment diary with double-booking guard, browser voice call screen, clinic dashboard, white-label settings, and Vapi/Retell webhook stub.
- **Gemini AI + Voice Fix:** Connected `gemini-3.5-flash-lite` (English, Swahili, Sheng) with alternating-role history sanitizer + added `/api/tts` server-side MP3 voice stream and mobile-unlocked HTML5 `<audio>` playback for reliable laptop & phone audio.
- **Sprints 7A–7C:** Voice reschedule/cancel, Emergency Triage Red Alerts, 1-click Kenyan WhatsApp confirmations (`wa.me/254...`), `.ics` calendar invites, editable services/KES prices, 4 industry presets (Dental, Salon, Garage, Airbnb), and permanent Supabase Postgres storage.
- **Sprint 8 (8.1–8.4 UI Upgrade):** `Plus Jakarta Sans` typography, vector SVG icons, 1-click Clinical Light/Dark Mode (`localStorage`), 7-bar live soundwave equalizer, animated thinking dots, Replay voice button, Live Open Slots strip, Today vs. Tomorrow Visual Day Schedule, instant search & status filters, floating Toast notifications, and mobile responsive polish.
- **Sprints 9–11 (Commercial Readiness):** Stateless HMAC-SHA256 `HttpOnly` Staff Password Lock (`requireStaff`), native Vapi & Retell AI webhooks (`/api/webhooks/check-slots` & `/api/webhooks/phone-booking`), Staff Go-Live Copy Kit (WhatsApp auto-reply, prompts, Safaricom/Airtel forwarding codes), and Africa's Talking Automatic Kenyan SMS (`sms.js` + `/api/sms/test`).
- **Multi-IDE Sync:** Added `AGENTS.md`, `.github/copilot-instructions.md`, and `HANDOFF.md` inside `ai-receptionist/`.
- **Sprint 14a (Appointments Table Actions Polish):**
  - `public/app.js`: Replaced the 5-button inline action stack (Done, Cancel, WA, .ics, Del) with two always-visible buttons — Done (inline) and WA (inline) — plus a `•••` overflow menu holding Download .ics, Cancel, and Delete. Menu closes on outside click, toggles correctly on re-click, and includes `aria-expanded` for accessibility.
  - `public/styles.css`: Added `.apt-menu-btn`, `.apt-menu-dropdown`, `.apt-menu-item`, `.apt-menu-item-danger`, and `.apt-menu-divider` styles. Dropdown animates in with the existing `toastSlideIn` keyframe and positions right-aligned to avoid viewport overflow.
  - `db.js`: `mapAptFromRow` now maps `reminderSent: Boolean(r.reminder_sent)`; local JSON fallback defaults it to `false` on all appointments. Added `getAppointmentsDueForReminder(dateStr)` (queries `Confirmed` + `reminderSent=false` for a given date) and `markReminderSent(id)` (sets `reminder_sent=true` in Supabase or local JSON).
  - `server.js`: Added shared `runReminders()` logic (loops due appointments, sends reminder SMS via Africa's Talking, marks each one sent). Exposed as `GET /api/cron/reminders` (guarded by `CRON_SECRET` Bearer token or valid staff session) and `POST /api/reminders/run` (staff only). Returns clean `{ date, checked, sent, previewOnly, results }` summary.
  - `vercel.json`: Added Vercel Cron job running `GET /api/cron/reminders` daily at `0 5 * * *` (05:00 UTC = 08:00 EAT).
  - `public/index.html`: Added "Send Tomorrow's Reminders" button in the Booked Appointments panel header; added "SMS" column to appointments table.
  - `public/app.js`: "Send Tomorrow's Reminders" button calls `POST /api/reminders/run`, shows a Toast with sent/preview count. Appointments table now renders a green "Reminded" badge when `apt.reminderSent === true`.
  - `db.js`: Replaced all three sequential/random ID generators with `crypto.randomBytes(3).toString('hex').toUpperCase()` — 16.7M unique values per prefix, zero collision risk, no extra package.
  - `server.js`: Added input validation on public `POST /api/calls` — max 50 transcript messages, each capped at 500 chars, summary capped at 400 chars, all string fields sanitised before hitting the DB.
  - `ai-brain.js`: Tightened the built-in receptionist time regex — now requires explicit `am`/`pm`, a `:mm` component, or `at <hour>` phrasing, so bare numbers ("2 fillings", "45 minutes") are never mistaken for appointment times. `parseTime()` updated to handle new multi-group match.

## Next Steps
- **Before onboarding Client #1 (deferred until a real clinic signs up):**
  1. Rotate/update `STAFF_PASSWORD` and `GEMINI_API_KEY` in Vercel Environment Variables (and optionally add `AT_USERNAME`, `AT_API_KEY`, `WEBHOOK_SECRET`, and `CRON_SECRET`).
  2. Switch `db.js` to use a server-only Supabase Secret Key and lock down public `anon` reads on `appointments`, `call_logs`, and `urgent_alerts` in Supabase RLS for strict medical privacy.
- **Sprint 14b (optional next):** Settings tab accordion / section tabs so the long single-column scroll is broken into Profile / AI & Services / Go-Live Kit sections.
- **Sprint 14c (optional):** Supabase RLS lockdown + security badge in dashboard footer.
- **Optional:** Collect review feedback from other AI IDEs, demo to local clinics, and draft a LinkedIn showcase post.
