# GitHub Copilot Instructions — AI Receptionist

Follow `AGENTS.md` and `HANDOFF.md` in the root of this repository on every session.

## Project Stack & Conventions
- **Runtime:** Node.js 24+ (CommonJS, native `fetch`, minimal dependencies: `express` + `dotenv`).
- **Frontend:** Vanilla HTML/CSS/JS in `public/` (`Plus Jakarta Sans`, semantic Light/Dark CSS variables under `[data-theme="light"]` / `[data-theme="dark"]`, zero build step).
- **Database:** Supabase Postgres REST API in `db.js` (with local JSON fallback when `SUPABASE_URL` is unset). All `db.js` functions are `async`.
- **Voice & AI:** Google Gemini `gemini-3.5-flash-lite` in `ai-brain.js` + `/api/tts` MP3 stream in `server.js` played via mobile-unlocked HTML5 `<audio>` in `public/app.js`.
- **Deployment:** Vercel (`vercel.json` + `api/index.js`). Never assume local disk writes persist on Vercel (use Supabase Postgres, or `os.tmpdir()` for fallback).

## Rules for Every Change
1. Read `HANDOFF.md` before making changes and update `HANDOFF.md` (`## Current Status`, `## What's Done`, `## Next Steps`) after making changes so other AI IDEs stay in sync.
2. Never expose patient PII on public routes or remove `requireStaff` middleware from private routes.
3. Never hardcode or commit API keys, passwords, tokens, `.env`, or `notes/`.
4. Run `node --check server.js`, `node --check db.js`, `node --check ai-brain.js`, `node --check sms.js`, and `node --check public/app.js` to verify syntax before finishing.
5. Explain changes in clear, simple layman's English.
