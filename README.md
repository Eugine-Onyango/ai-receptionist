# Amani Dental Care — AI Voice Receptionist

A real-life **"Never Miss a Call" AI Voice Receptionist** for dental and medical clinics, built step-by-step using Agile Sprints.

## What It Does
- **Browser Voice Call Screen:** Call **Grace** (the AI receptionist) directly from your browser using your microphone and speakers, complete with a **7-bar live soundwave equalizer**, animated thinking dots, 1-click **Replay** on every reply, and a **Live Open Slots** strip.
- **Clinical Light & Dark SaaS Themes:** 1-click theme switcher (`Plus Jakarta Sans` typography + crisp vector SVG icons + mobile-ready responsive layout) saved in `localStorage`.
- **Zero-Hallucination Clinic Facts:** Reads real services, KES prices, opening hours, doctors, and accepted insurance (SHA, Jubilee, AAR, Britam, CIC, Madison, APA) from a single source of truth.
- **Voice Reschedule, Cancel & Emergency Triage:** Recognizes returning callers to move or cancel slots, and fires pulsing **RED URGENT ALERTS** to the Clinic Dashboard for dental emergencies.
- **Permanent Supabase Postgres Diary:** Checks real open slots, prevents double-booking via a Postgres partial unique index, generates **1-click Kenyan WhatsApp confirmations (`wa.me/254...`)** and **`.ics` Calendar invites**, and falls back cleanly to local JSON if offline.
- **Executive Clinic Dashboard & 4 Industry Presets:** Visual Today vs. Tomorrow hourly slot board, instant patient search & status filter pills, floating Toast notifications, editable services/prices, and 1-click presets for **Dental Clinic, Salon & Barbershop, Car Garage, and Airbnb Suites**.
- **Dual AI Brain:** Powered by **Google Gemini (`gemini-3.5-flash-lite`)** in English, Swahili, and Sheng, with automatic fallback to Built-in Smart Mode.
- **Phone Webhook Ready:** Includes `POST /api/webhooks/phone-booking` so Vapi, Retell AI, or Twilio can drop real phone call bookings straight into this dashboard.

## Quick Start
```powershell
cd ai-receptionist
npm install
npm start
```
Open `http://localhost:3000` in **Microsoft Edge** or **Google Chrome**.

## Optional: Upgrade to Live Google Gemini AI (Free)
1. Visit Google AI Studio (`https://aistudio.google.com/apikey`) and create a free API key.
2. Either paste it in the **Clinic Settings & AI Brain** tab (kept in memory only), OR copy `.env.example` to `.env` and set `GEMINI_API_KEY=your_key_here` (`.env` is gitignored).

## Connecting a Real Phone Number (Next Step for Paid Clients)
1. **Deploy this server** to a free/cheap HTTPS host (e.g., Render, Railway, or Fly.io) so it gets a public URL like `https://amani-receptionist.onrender.com`.
2. **Pick a Voice Phone Provider:**
   - **Vapi (`vapi.ai`)** or **Retell AI (`retellai.com`)** — fastest way to get ultra-realistic voice calls with low latency. Connect a Twilio phone number (or Kenyan SIP trunk via Africa's Talking / Telkom / Safaricom SIP).
   - Add a Custom Tool called `book_appointment` pointing to `POST https://your-url/api/webhooks/phone-booking`.
3. **Connect Real SMS Confirmations (Kenya):** Hook up **Africa's Talking SMS API** (~KES 0.80 per SMS) to send the exact confirmation text already generated in `ai-brain.js`.
