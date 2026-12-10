# Amani Dental Care — AI Voice Receptionist

A real-life **"Never Miss a Call" AI Voice Receptionist** for dental and medical clinics, built step-by-step using Agile Sprints.

## What It Does
- **Browser Voice Call Screen:** Call **Grace** (the AI receptionist) directly from your browser using your microphone and speakers, with hands-free auto-listen and live transcripts.
- **Zero-Hallucination Clinic Facts:** Reads real services, KES prices, opening hours, doctors, and accepted insurance (SHA, Jubilee, AAR, Britam, CIC, Madison, APA) from a single source of truth.
- **Live Appointment Diary:** Checks real open slots, prevents double-booking, saves appointments to `data/clinic-db.json`, and generates an instant SMS confirmation preview.
- **Live Clinic Dashboard:** Real-time KPIs, appointments table (`Done`, `Cancel`, `Del`), saved AI call logs with expandable transcripts, and white-label **Clinic Settings** so you can rebrand for any clinic in 2 minutes.
- **Dual AI Brain:** Works out of the box in **Built-in Smart Mode**, or plug in a free **Google Gemini API key** for natural English, Swahili, and Sheng conversations.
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
