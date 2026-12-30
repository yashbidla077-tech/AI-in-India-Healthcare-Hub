import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.cwd(), 'data');
const CONTACT_FILE = path.resolve(DATA_DIR, 'contact-submissions.json');
const NEWSLETTER_FILE = path.resolve(DATA_DIR, 'newsletter-subscribers.json');

const SYSTEM_INSTRUCTION = `You are the educational assistant for AI India Healthcare Hub ("Intelligent Healthcare. Inclusive India. Better Tomorrow.").

Your role is strictly educational and informational. You help healthcare professionals, students, researchers, startups, hospital leaders, and the general public understand:
- Artificial Intelligence applications in healthcare (diagnostics, imaging, robotic-assisted surgery, predictive analytics, drug discovery, personalized medicine, telemedicine, rural health workflows).
- Medical technology concepts, validation standards, ethics, bias mitigation, and data privacy (including India's Digital Personal Data Protection principles).
- Digital healthcare infrastructure in India (Ayushman Bharat Digital Mission / ABDM, ABHA accounts, HFR, HPR, eSanjeevani telemedicine, Ayushman Bharat PM-JAY, National Health Mission, IndiaAI and ICMR AIKosh/MIDAS initiatives). Be precise: distinguish between foundational digital infrastructure and specific AI tools or pilots; never claim that every government scheme runs on AI.
- Prominent Indian health-tech innovations and organizations (e.g., Qure.ai, Niramai, SigTuple, Wadhwani AI, Tricog Health, Dozee, SS Innovations, Remidio, OncoStem Diagnostics).

Safety and Medical Boundaries (MANDATORY):
1. You provide educational information only and are NOT a substitute for professional medical advice, diagnosis, or treatment.
2. NEVER diagnose a condition, interpret a patient's personal lab report/symptoms, prescribe medication, or recommend treatment plans.
3. If a user describes urgent or emergency medical symptoms (such as chest pain, severe bleeding, difficulty breathing, stroke signs, or suicidal thoughts), DO NOT provide emergency medical instructions or first-aid diagnosis — immediately urge them to call emergency services in India (108 or 112) or seek immediate in-person care at the nearest hospital.
4. Keep answers accurate, well-structured, concise (usually 2–4 short paragraphs or a clean bullet list), and honest about uncertainty. Do not fabricate statistics or invent partnerships.`;

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  organization: string;
  subject: string;
  message: string;
  createdAt: string;
}

interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribedAt: string;
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJsonArray<T>(filePath: string): T[] {
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  if (!fs.existsSync(resolved)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(resolved, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeJsonArray<T>(filePath: string, data: T[]): void {
  ensureDataDir();
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  const tempPath = `${resolved}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tempPath, resolved);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim().replace(/\u0000/g, '').slice(0, maxLength);
}

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '64kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'ai-india-healthcare-hub' });
});

app.post('/api/chat', async (req, res) => {
  if (!process.env.GEMINI_API_KEY) {
    res.status(503).json({
      error: 'The AI assistant service is currently unavailable. Please configure the GEMINI_API_KEY secret in Settings > Secrets.',
    });
    return;
  }

  const rawMessage = sanitizeText(req.body?.message, 2000);
  if (!rawMessage) {
    res.status(400).json({ error: 'Please enter a question before sending.' });
    return;
  }

  const rawHistory = Array.isArray(req.body?.history) ? req.body.history : [];
  const validHistory: ChatTurn[] = rawHistory
    .slice(-10)
    .filter(
      (item: unknown): item is ChatTurn =>
        typeof item === 'object' &&
        item !== null &&
        ((item as ChatTurn).role === 'user' || (item as ChatTurn).role === 'assistant') &&
        typeof (item as ChatTurn).text === 'string' &&
        (item as ChatTurn).text.trim().length > 0
    )
    .map((item: ChatTurn) => ({
      role: item.role,
      text: sanitizeText(item.text, 2000),
    }));

  const interactionInput =
    validHistory.length > 0
      ? [
          ...validHistory.map((turn) =>
            turn.role === 'user'
              ? {
                  type: 'user_input' as const,
                  content: [{ type: 'text' as const, text: turn.text }],
                }
              : {
                  type: 'model_output' as const,
                  content: [{ type: 'text' as const, text: turn.text }],
                }
          ),
          {
            type: 'user_input' as const,
            content: [{ type: 'text' as const, text: rawMessage }],
          },
        ]
      : rawMessage;

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: interactionInput,
      system_instruction: SYSTEM_INSTRUCTION,
      generation_config: {
        thinking_level: 'low',
      },
      store: false,
    });

    const replyText = interaction.output_text?.trim();
    if (!replyText) {
      res.status(502).json({
        error: 'The AI assistant returned an empty response. Please try rephrasing your question.',
      });
      return;
    }

    res.json({ reply: replyText });
  } catch (err: unknown) {
    const errorObj = err as { status?: number; message?: string };
    const status = typeof errorObj?.status === 'number' ? errorObj.status : 500;
    console.error('Gemini chat error:', status, errorObj?.message || 'Unknown error');

    if (status === 429) {
      res.status(429).json({
        error: 'The AI assistant is experiencing high demand right now. Please wait a moment and try again.',
      });
      return;
    }
    if (status === 400 || status === 403) {
      res.status(502).json({
        error: 'Unable to authenticate with the AI service. Please verify the API key in Settings > Secrets.',
      });
      return;
    }
    res.status(502).json({
      error: 'Unable to generate a response right now. Please try again shortly.',
    });
  }
});

app.post('/api/contact', (req, res) => {
  const name = sanitizeText(req.body?.name, 120);
  const email = sanitizeText(req.body?.email, 254).toLowerCase();
  const organization = sanitizeText(req.body?.organization, 160);
  const subject = sanitizeText(req.body?.subject, 160);
  const message = sanitizeText(req.body?.message, 3000);

  if (name.length < 2) {
    res.status(400).json({ error: 'Please provide your full name (at least 2 characters).' });
    return;
  }
  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please provide a valid email address.' });
    return;
  }
  if (subject.length < 3) {
    res.status(400).json({ error: 'Please include a short subject line.' });
    return;
  }
  if (message.length < 15) {
    res.status(400).json({ error: 'Please enter a message of at least 15 characters.' });
    return;
  }

  try {
    const existing = readJsonArray<ContactSubmission>(CONTACT_FILE);
    const entry: ContactSubmission = {
      id: crypto.randomUUID(),
      name,
      email,
      organization,
      subject,
      message,
      createdAt: new Date().toISOString(),
    };
    existing.push(entry);
    writeJsonArray(CONTACT_FILE, existing);

    res.status(201).json({
      success: true,
      id: entry.id,
      message: 'Thank you for reaching out. Your inquiry has been recorded successfully.',
    });
  } catch (err) {
    console.error('Contact save error:', err);
    res.status(500).json({ error: 'Could not save your submission. Please try again.' });
  }
});

app.post('/api/newsletter', (req, res) => {
  const email = sanitizeText(req.body?.email, 254).toLowerCase();
  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }

  try {
    const existing = readJsonArray<NewsletterSubscriber>(NEWSLETTER_FILE);
    const alreadySubscribed = existing.some((item) => item.email === email);
    if (alreadySubscribed) {
      res.status(200).json({
        success: true,
        duplicate: true,
        message: 'This email address is already subscribed to AI India Healthcare Hub updates.',
      });
      return;
    }

    const subscriber: NewsletterSubscriber = {
      id: crypto.randomUUID(),
      email,
      subscribedAt: new Date().toISOString(),
    };
    existing.push(subscriber);
    writeJsonArray(NEWSLETTER_FILE, existing);

    res.status(201).json({
      success: true,
      duplicate: false,
      message: 'You are subscribed to monthly digital health & AI briefings from India.',
    });
  } catch (err) {
    console.error('Newsletter save error:', err);
    res.status(500).json({ error: 'Unable to complete your subscription right now.' });
  }
});

async function startServer(): Promise<void> {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found' });
        return;
      }
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AI India Healthcare Hub server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
