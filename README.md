# AI India Healthcare Hub

**Tagline:** *Intelligent Healthcare. Inclusive India. Better Tomorrow.*

AI India Healthcare Hub is an interactive, responsive educational web platform exploring how Artificial Intelligence and digital public infrastructure are transforming India's healthcare ecosystem. It is designed for healthcare professionals, students, researchers, startups, hospital leaders, and the general public.

> **Educational & Medical Disclaimer:** This platform is an independent educational resource and is **not** affiliated with or endorsed by the Government of India. Content and the AI Healthcare Chatbot provide general educational information only and do **not** offer diagnoses, prescriptions, or emergency medical advice. For medical emergencies in India, call **108** or **112**.

---

## Features

- **Home Overview:** Hero showcase, verified animated milestone counters (ABHA, eSanjeevani, PM-JAY, EPO patents), featured AI healthcare solutions, interactive infrastructure dashboard, rural health spotlight, verified news preview, and accessible FAQ accordion.
- **AI Healthcare Solutions:** Eight interactive domain cards (disease detection, medical image analysis, robotic-assisted surgery, virtual health assistants, predictive analytics, drug discovery, personalized medicine, and telemedicine/RPM) with category filtering and rich detail modals.
- **AI in Rural Healthcare:** Five core rural pillars plus an interactive frontline workflow explorer tracing village spoke (AAM/PHC) → AI triage → remote hub physician → digital record continuity.
- **Government Initiatives & Digital Health Dashboard:** Interactive SVG charts for cumulative ABHA growth (2021–2026) and eSanjeevani inclusion metrics, alongside verified profiles for ABDM, PM-JAY, NHM, eSanjeevani, and IndiaAI–ICMR (AIKosh/MIDAS). Clearly distinguishes foundational digital infrastructure from selective AI tools.
- **AI Healthcare Startups in India:** Filterable directory of verified Indian innovators (Qure.ai, Niramai, SigTuple, Wadhwani AI, Tricog Health, Dozee, SS Innovations, Remidio, OncoStem Diagnostics) with official website links.
- **Research & Innovation:** Interactive explorer across medical research, diagnostics, healthcare data analytics, medical robotics, future opportunities, and ethical AI governance principles.
- **Healthcare AI News:** Verified updates referencing PIB, MoHFW, ICMR, IndiaAI, and published industry reports, with working source portal links.
- **AI Healthcare Chatbot:** Powered by the Gemini API (`gemini-helium`) via a secure server-side Express route (`POST /api/chat`), available both as a slide-over drawer and a dedicated full-page view. Enforces strict medical safety boundaries and persistent disclaimers.
- **Contact Form & Newsletter:** Validated client + server forms (`POST /api/contact`, `POST /api/newsletter`) storing records safely in `data/*.json` on the server.
- **Global Search & Theme Toggle:** Keyboard-accessible search modal (`Ctrl/Cmd + K`), Light/Dark mode toggle, smooth navigation, responsive mobile drawer, and dynamic page titles.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React
- **Backend:** Express.js (`server.ts`), `@google/genai` (Interactions API)
- **Persistence:** Local atomic JSON storage under `data/` for contact inquiries and newsletter subscriptions (ready to be swapped for Firestore or PostgreSQL in production).

---

## Environment Variables

Copy `.env.example` to `.env` and configure:

```env
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
APP_URL="http://localhost:3000"
```

- `GEMINI_API_KEY` is used **only on the server** inside `server.ts` and is never exposed to the browser bundle.

---

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run in development mode (Express + Vite middleware on port 3000):**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

3. **Type-check & build for production:**
   ```bash
   npm run lint
   npm run build
   ```

4. **Start in production:**
   ```bash
   NODE_ENV=production npm start
   ```

---

## API Routes

| Endpoint | Method | Purpose |
| --- | --- | --- |
| `/api/health` | `GET` | Basic service health response |
| `/api/chat` | `POST` | Sends validated user question & recent chat history to Gemini (`gemini-helium`) with `store: false` and educational/medical safety instructions |
| `/api/contact` | `POST` | Validates and saves contact inquiries (`name`, `email`, `organization`, `subject`, `message`) to `data/contact-submissions.json` |
| `/api/newsletter` | `POST` | Validates and deduplicates newsletter email signups into `data/newsletter-subscribers.json` |

---

## Deployment Notes

- Set `GEMINI_API_KEY` in your hosting platform's secret manager.
- Build the frontend bundle with `npm run build` before starting `server.ts` with `NODE_ENV=production`.
- For multi-instance cloud deployments, replace the local JSON helpers in `server.ts` with a managed database (such as Firestore or Cloud SQL/PostgreSQL).
