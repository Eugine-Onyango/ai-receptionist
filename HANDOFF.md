# AI Receptionist — Project Handoff

## Current Status
- **Git Branch:** `main` (`https://github.com/Eugine-Onyango/ai-receptionist`)
- **Live Production URL:** `https://ai-receptionist-phi-bay.vercel.app` (Public `200 OK` Patient Call View; Staff Dashboard & private APIs locked `401 Unauthorized` behind `STAFF_PASSWORD`).
- **Database:** Supabase Postgres (`eu-central-1`, tables: `clinic_profiles`, `appointments`, `call_logs`, `urgent_alerts` with locked-down RLS — zero public `anon` policies; server uses `SUPABASE_SECRET_KEY`).
- **Stage:** Sprints 0–24 complete. Sprints 21–24 deliver the visual makeover across the ambient background, frosted-glass surfaces, Live Voice Call screen, and staff dashboard.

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

- **Sprint 14b (Remaining UI Polish — Settings Sub-Tabs, Clean Header, AI Avatar & Friendly Labels):**
  - `public/index.html` + `public/styles.css` + `public/app.js`: Split the long Clinic Settings tab into 3 clean sub-tabs (`Clinic Profile & Presets` / `AI Brain & Services` / `Go-Live Kit`) with a 2-column profile form grid.
  - Turned `Staff Login / Lock Desk` into a clean icon-only lock button with dynamic tooltip/aria-label, and demoted the `Supabase Live` storage badge into a quiet `.app-footer`.
  - Replaced the plain letter avatar circle (`G`) with a crisp vector AI microphone + sparkle emblem (`.avatar-ai-icon`) and renamed `"Quick test phrases"` to dynamic `"Try asking Grace:"` (updates automatically per industry preset).
  - Verified Reminders (`btn-primary`) vs Refresh (`btn-ghost`) hierarchy.
- **Sprint 15 (Patient Privacy & Anti-Spoofing):**
  - Removed the active appointments list from Gemini's system prompt so other patients' names and phone numbers are not included in AI context.
  - Updated AI and built-in receptionist instructions to require an exact Appointment ID or the phone number on the booking before rescheduling or cancelling.
  - `db.js`: Appointment lookup now accepts exact active appointment IDs or an unambiguous match on the last six or more phone digits; names alone cannot authorize an action. String appointment IDs remain supported.
  - Updated the Reschedule demo chip with Mercy Wambui's `APT-1001` ID.
  - Verified locally that name-only requests are rejected, ID and phone requests work, Gemini context contains no fixture patient PII, and required JavaScript syntax checks pass.
- **Sprint 16 (Kenya Timezone, Honest Reminders & Real Slot Validation):**
  - `db.js`: Switched `getDateOffset()` to `Africa/Nairobi` (EAT, UTC+3) so dates never lag behind midnight–3 AM Kenyan time.
  - `db.js`: Added `validateBookingSlot()` enforcing valid non-past `YYYY-MM-DD` dates and normalizing/validating times against `ALL_SLOTS` in both `createAppointment()` and `rescheduleAppointment()`.
  - `db.js`: Rescheduling an appointment now automatically resets `reminder_sent = false` so moved visits still receive a 24-hour reminder.
  - `server.js`: Updated `runReminders()` so `reminder_sent = true` is only marked when `delivery.status === 'sent'` (never in `preview-only` mode).
- **Sprint 17 (Rate Limiting, Supabase Secret-Key Support & Privacy Trust Signal):**
  - `server.js`: Added 15-minute per-IP limits: five failed staff logins and 15 call-log submissions, with `429` responses and `Retry-After`; successful login clears prior failures.
  - `db.js`: Supabase configuration now prefers `SUPABASE_SECRET_KEY`, then `SUPABASE_SERVICE_ROLE_KEY`, before publishable/anon fallbacks. `.env.example` documents the server-only key.
  - `public/index.html` + `public/styles.css`: Added the subtle “Staff-Protected Records • Encrypted Transit • Kenya DPA Ready” footer trust signal beside the storage badge.
  - Verified locally with login threshold/reset tests, call-log cap tests, Supabase key-priority/fallback tests, and required JavaScript syntax checks.
- **Sprint 18 (Clinic Operating Workflow — Check-In, No-Show, Assigned Doctor & Monthly ROI Summary):**
  - Applied Supabase migration `add_clinic_workflow_columns` adding `assigned_doctor` and expanding status constraint to `Confirmed`, `Checked In`, `Completed`, `No-Show`, `Cancelled`.
  - `db.js` + `server.js`: Added `updateAppointment(id, { status, assignedDoctor })` supporting all 5 workflow statuses and doctor assignment via `PATCH /api/appointments/:id`.
  - `public/index.html` + `public/styles.css` + `public/app.js`: Added Clinic Operations Summary Strip (Today's Visits, Checked In Now, This Month's Bookings, No-Show Rate), `Checked In` / `No-Show` filter pills & overflow menu actions, and inline Doctor Assignment dropdown on every appointment row.
  - Verified live against Supabase Postgres (Check-In + Doctor Assignment + No-Show + cleanup).
- **Sprint 19 (Insurance & Clinical Notes + Morning Worklist CSV Export):**
  - `db.js`: Added `insuranceProvider` mapping, seeded local examples, optional trimmed/capped insurance on appointment creation, and insurance/notes updates (80/500 character limits) in Supabase and local JSON.
  - `server.js`: Expanded staff-only appointment PATCH fields and added staff-only CSV exports for today, tomorrow, all, or a valid date. CSV fields are quoted/escaped and formula-safe; health reports Sprint 19. Public chat responses omit stored insurance and notes.
  - `public/index.html` + `public/app.js` + `public/styles.css`: Added the compact Today CSV export button, insurance badge, and themed Notes & Insurance edit modal in the appointment action menu, with mobile table/header layout adjustments.
  - Verified local auth protection, CSV escaping/formula-injection handling, PATCH persistence and field limits, Supabase mapping, public response privacy, and required JavaScript syntax checks.

- **Sprint 20 (Pre-Client #1 Security Lock-In — Supabase RLS Lockdown + Secret Key):**
  - Added server-only `SUPABASE_SECRET_KEY` to Vercel Production and redeployed.
  - Applied Supabase migration `lock_down_rls_policies` dropping all 13 `demo_*` permissive policies across `appointments`, `call_logs`, `clinic_profiles`, and `urgent_alerts` while keeping RLS enabled.
  - Verified `pg_policies` in `public` is empty (`[]`) so direct public key access outside the Express server is completely blocked.

- **Sprint 21 (Interactive Particle Canvas & Ambient Aurora Background):**
  - `public/ambient.js`: Added lightweight HTML5 `<canvas>` constellation/particle background with soft connecting lines, subtle mouse-react glow, automatic Dark/Light theme re-tinting, mobile particle scaling, tab-visibility pause, and `prefers-reduced-motion` support.
  - `public/index.html` + `public/styles.css`: Added fixed `.ambient-bg` layer with 3 GPU-accelerated drifting `.aurora-orb` gradients and layered `.app-shell` cleanly above (`z-index: 1`). Zero new npm packages; `/api/tts` and all backend/security logic untouched.
- **Sprint 22 (Frosted Glass Cards, Glow Borders & Elevation):**
  - `public/styles.css`: Added theme-specific translucent glass surfaces, luminous border/highlight and elevation tokens, plus 14px backdrop blur for the header, navigation, cards, and modal panels.
  - Polished active navigation, primary button hover/press feedback, and the brand badge shimmer. Added reduced-motion overrides for new interactions.
  - Preserved the Sprint 21 ambient canvas/orbs and made no markup, backend, or authentication changes.
  - Verified `node --check public/app.js`, `node --check public/ambient.js`, and `git diff --check`.
- **Sprint 23 (Live Voice Call Visual Makeover):** Added the layered radial aura, breathing idle orb, and rotating orbital halo around Grace's voice-call avatar.
- **Sprint 24 (Dashboard Polish, Animated Stat Cards & Final Motion Pass):**
  - `public/styles.css`: Added elevated, animated stat cards; table row hover/focus highlights; clearer workflow status badges with indicator dots; and hover polish for the operations summary.
  - Tightened small-screen grid sizing so the dashboard stays within 320px and 390px viewports while the appointments table remains horizontally scrollable inside its wrapper.
  - Added reduced-motion overrides for the new animations and transitions. Preserved the ambient canvas/orbs and Sprint 23 voice halo.
  - Verified dashboard layout at 320px and 390px, the table's contained horizontal scroll, light-theme rendering, and reduced-motion behavior, alongside the required syntax and diff checks.

## Next Steps
- **Next:** Continue client onboarding and clinic-specific configuration; the Sprints 21–24 Visual Makeover is complete.
- **When onboarding Client #1 (housekeeping):**
  1. Rotate `STAFF_PASSWORD` (away from `amani2026`), `GEMINI_API_KEY`, and `SUPABASE_SECRET_KEY` (initial test secret was shared in chat during setup).
  2. Optionally add `AT_USERNAME`, `AT_API_KEY` (live Kenyan SMS), and `WEBHOOK_SECRET` (Vapi/Retell phone number).
