# Kavach — One-Tap Evidence & First-Hour Guide

**iQOO Builders Hackathon — Round 2 Prototype (Open Innovation)**

Kavach turns the panic window of a sextortion or online harassment incident into one calm, offline-first, privacy-preserving flow. It runs as a **mobile-first Progressive Web App (PWA)** that works directly on Android / iQOO phones (and installs to the home screen).

## Implemented Features (from Round 1 Submission)

1. **Evidence Mode** — One-tap session start/stop with a persistent visible capture banner (stays visible even in Quiet Mode so it cannot act as stalkerware) and local Web Crypto SHA-256 hash chaining.
2. **Case Packet** — Tamper-detectable SHA-256 timeline (`prevHash → itemHash`), Verify Chain button, extracted identifiers (UPI IDs, phone numbers, URLs, handles, amounts), pre-filled `cybercrime.gov.in` complaint draft, ready-to-read `1930` call script, and print-to-PDF export.
3. **Smart Triage** — On-device rule classifier for **Sextortion**, **Harassment / Abuse**, **Impersonation / Morphed Content**, **Stalking**, **Financial Fraud**, and **Immediate Danger (112)** with clear reasons and confidence.
4. **First-Hour Guide** — Branching, step-by-step guidance in **English, Hindi (हिन्दी), and Telugu (తెలుగు)** with **on-device Voice Read-Aloud** (`speechSynthesis`).
5. **Quiet Mode & Vault** — Disguised Notes view, local-only storage (`localStorage`), saved `cybercrime.gov.in` acknowledgement number, and one-tap SMS composer for one trusted contact.
6. **Pre-bunk Mode** — Interactive simulated chat trainer that teaches users to recognize a sextortion script before it happens.
7. **Leak Lock (Stretch)** — On-device SHA-256 image hashing in the browser (images never leave the device) with direct guidance links to **StopNCII.org (18+)** and **NCMEC Take It Down (<18)**.

## Privacy Guarantee (AI Credit API Integration)

- **Raw chats, screenshots, UPI IDs, phone numbers, and handles never leave the device.**
- The optional backend route `POST /api/rewrite-guidance` (built with `src/lib/aiClient.js` and `src/lib/chat.js` using the OpenAI SDK pointed at `https://creditclaim.reskilll.com/llm/v1`) **only rewrites generic template guidance text** (`< 500` chars) into calmer wording using `deepseek/deepseek-v4-flash`.
- API keys are read strictly from `.env.local` and are never committed or exposed in frontend code.

## Project Structure

```text
kavach-round2/
├── server.js                 # Express server serving PWA + privacy-safe AI endpoint
├── src/lib/
│   ├── aiClient.js           # OpenAI SDK client configured for hackathon AI Credit API
│   └── chat.js               # Privacy-preserving guidance rewrite helper
├── public/
│   ├── index.html            # Mobile-first PWA UI (all 7 features)
│   ├── styles.css            # Calm dark-teal theme + print-to-PDF Case Packet CSS
│   ├── triage.js             # On-device classifier, extractor & SHA-256 hash chain
│   ├── app.js                # Interactive app logic
│   ├── manifest.json         # Installable PWA manifest
│   └── sw.js                 # Offline-first service worker
├── tests/smoke.test.js       # Automated unit/smoke tests
├── .env.example              # Safe env template (copy to .env.local)
├── .gitignore                # Protects .env.local and node_modules
└── package.json
```

## Quick Start (Local)

```bash
npm install
cp .env.example .env.local
# Paste your AI_CREDIT_API_KEY inside .env.local (optional — app works offline without it)
npm test
npm start
```

Open `http://localhost:3000` in your browser.

## Testing on Your Phone (iQOO / Android)

1. Connect your laptop and phone to the **same Wi-Fi network**.
2. Find your laptop's local IP (`ipconfig` on Windows, `ifconfig` or `ip a` on macOS/Linux).
3. Open `http://<YOUR_LAPTOP_IP>:3000` in Chrome on your phone.
4. For the Round 2 submission public URL, deploy this repo directly to **Render**, **Railway**, or **Fly.io** (set `AI_CREDIT_API_KEY` in the platform's environment variables). On HTTPS, Chrome lets you tap **Add to Home screen** to install Kavach as a standalone app.

## Limits & Safety Notice

- Provides risk flags with reasons and an organized evidence file, not legal advice or a guarantee of recovery/admissibility.
- Browser PWA prototypes cannot run background screen capture over other apps; native Android `MediaProjection` + foreground service is the Round 3 / production Android path.
- In immediate physical danger, always call **112** first.
