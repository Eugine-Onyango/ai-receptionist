# AI Receptionist — Agent & Multi-IDE Rules

This repository (`Eugine-Onyango/ai-receptionist`) is a standalone, full-stack **"Never Miss a Call" AI Voice Receptionist** for dental and medical clinics (default brand: **Amani Dental Care**), deployed live on Vercel (`https://ai-receptionist-phi-bay.vercel.app`) and backed by **Supabase Postgres** + **Google Gemini AI**.

---

## Mandatory Multi-IDE Handoff Rules
1. **Start every session** by running `git pull` and reading `HANDOFF.md` to see the latest status, recent changes from other AI IDEs, and next steps.
2. **Before finishing any task**, update `HANDOFF.md` using these exact sections:
   - `## Current Status`
   - `## What's Done`
   - `## Next Steps`
3. **Commit & push cleanly:** Stage (`git add`), commit with a clear message, and run `git push` (Vercel auto-deploys from `main`).
4. **Never commit secrets or private notes:** NEVER write passwords, API keys, tokens, or `.env` values into `HANDOFF.md`, `AGENTS.md`, or any tracked file. Keep `.env`, `notes/`, and `data/clinic-db.json` gitignored.
5. **Preserve Agile Sprints:** Build in small, verified steps and test endpoints locally (`node --check` + live route verification) before pushing.

---

## Architecture Quick Map
- `server.js` — Express server + Vercel serverless export (`api/index.js`), stateless HMAC-SHA256 `HttpOnly` cookie Staff Auth (`requireStaff`), `/api/tts` MP3 voice stream, Vapi/Retell native webhooks (`/api/webhooks/check-slots`, `/api/webhooks/phone-booking`), and `/api/sms/test`.
- `db.js` — Async storage layer using Node 24 native `fetch` against Supabase Postgres REST API (`clinic_profiles`, `appointments`, `call_logs`, `urgent_alerts`) with a database-level partial unique index blocking double-booking, plus automatic local JSON fallback.
- `ai-brain.js` — Dual-mode AI engine: Google Gemini (`gemini-3.5-flash-lite`) with alternating-role history sanitizer + Built-in Smart Receptionist fallback. Handles FAQs, booking, voice reschedule/cancel, and Emergency Triage Red Alerts.
- `sms.js` — Zero-dependency Africa's Talking SMS helper (Sandbox & Live) with Kenyan `+254` phone normalization.
- `clinic-profile.js` — Default clinic knowledge sheet (single source of truth).
- `public/` — Zero-build frontend (`index.html`, `styles.css`, `app.js`): Public Patient Voice Call view + Staff Login modal unlocking Clinic Dashboard, Visual Day Schedule, Search/Filters, Toasts, Industry Presets, and Go-Live Copy Kit.

---

## Security Boundaries (Do Not Break)
- **Public routes** (`/api/public/state`, `/api/clinic`, `/api/slots`, `/api/chat`, `/api/tts`) MUST NEVER return patient names, phone numbers, call logs, or urgent alerts.
- **Staff routes** (`/api/state`, `/api/appointments*`, `/api/calls`, `/api/alerts*`, `PUT /api/clinic`, `/api/config/gemini`, `/api/sms/test`) MUST remain protected by `requireStaff`.

---

## Communication Style
- Keep explanations concise, warm, plain English, and speech-friendly (avoid noisy emoji/symbol spam).
