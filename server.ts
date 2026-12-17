import express, {type Request, type Response} from 'express';
import fs from 'fs/promises';
import {existsSync} from 'node:fs';
import path from 'path';
import {fileURLToPath} from 'url';
import crypto from 'crypto';
import dotenv from 'dotenv';
import {GoogleGenAI, type Content} from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, 'data');
const DIST_DIR = path.resolve(__dirname, 'dist');

interface LeadRecord {
  id: string;
  name: string;
  phone: string;
  businessName: string;
  need: string;
  city: string;
  sourcePage: string;
  notes: string;
  consentAccepted: boolean;
  createdAt: string;
}

interface BookingRecord {
  id: string;
  name: string;
  phone: string;
  businessName: string;
  date: string;
  timeSlot: string;
  topic: string;
  consentAccepted: boolean;
  createdAt: string;
}

interface DemoOrderItem {
  id: string;
  name: string;
  qty: number;
  price: number;
}

interface DemoOrder {
  id: string;
  tableNumber: string;
  items: DemoOrderItem[];
  total: number;
  status: 'New' | 'Preparing' | 'Served';
  createdAt: string;
}

interface DemoFeedback {
  id: string;
  rating: number;
  comment: string;
  guestPhone: string;
  routedTo: 'google_review' | 'private_owner_alert';
  createdAt: string;
}

const initialDemoOrders: DemoOrder[] = [
  {
    id: 'ORD-402',
    tableNumber: 'Table 04',
    items: [
      {id: 'm1', name: 'Adrak Elaichi Masala Chai', qty: 2, price: 90},
      {id: 'm4', name: 'Bun Maska & Jam', qty: 1, price: 110},
    ],
    total: 290,
    status: 'Preparing',
    createdAt: new Date(Date.now() - 6 * 60 * 1000).toISOString(),
  },
  {
    id: 'ORD-401',
    tableNumber: 'Table 02',
    items: [
      {id: 'm2', name: 'Filter Kaapi Cold Brew', qty: 1, price: 160},
      {id: 'm5', name: 'Paneer Tikka Sourdough Toastie', qty: 1, price: 240},
    ],
    total: 400,
    status: 'Served',
    createdAt: new Date(Date.now() - 19 * 60 * 1000).toISOString(),
  },
];

const initialDemoFeedback: DemoFeedback[] = [
  {
    id: 'FDB-108',
    rating: 5,
    comment: 'Quick QR ordering and crisp toastie. Left a Google review too.',
    guestPhone: 'Verified Diner',
    routedTo: 'google_review',
    createdAt: new Date(Date.now() - 28 * 60 * 1000).toISOString(),
  },
  {
    id: 'FDB-107',
    rating: 2,
    comment: 'Table 07 chai arrived lukewarm during rush hour.',
    guestPhone: '+91 98*** **412',
    routedTo: 'private_owner_alert',
    createdAt: new Date(Date.now() - 55 * 60 * 1000).toISOString(),
  },
];

const demoOrdersState: DemoOrder[] = [...initialDemoOrders];
const demoFeedbackState: DemoFeedback[] = [...initialDemoFeedback];

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function isValidIndianPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 13;
}

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, {recursive: true});
}

async function appendJsonRecord<T>(filename: string, record: T): Promise<void> {
  await ensureDataDir();
  const targetPath = path.resolve(DATA_DIR, filename);
  if (!targetPath.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }

  let existing: T[] = [];
  try {
    const raw = await fs.readFile(targetPath, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed as T[];
    }
  } catch {
    existing = [];
  }

  existing.unshift(record);
  await fs.writeFile(targetPath, JSON.stringify(existing.slice(0, 500), null, 2), 'utf-8');
}

async function sendLeadNotification(subject: string, textBody: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const notifyEmail = process.env.NOTIFY_EMAIL?.trim();
  if (!apiKey || !notifyEmail) {
    return false;
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Noventix Leads <onboarding@resend.dev>',
        to: [notifyEmail],
        subject,
        text: textBody,
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in environment secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const NOVENTIX_CHAT_INSTRUCTION = `You are the Noventix Growth & QR Menu Assistant for Noventix (noventix.netlify.app), a digital marketing agency and restaurant QR menu platform based in Jaipur, India.

Key facts you must stick to accurately:
1. QR Menu Product: Helps restaurants, cafes, and cloud kitchens replace paper menus with a fast mobile browser menu (no app download), table-wise ordering to a counter screen (app.noventix.in), instant WhatsApp low-rating alerts, and a 100% Google-policy compliant review flow (every diner is invited to post on Google; 1–3 star taps also open a private manager feedback note).
2. Pricing in INR (+ 18% GST extra, zero per-order commission, 30-day pilot available):
   - Starter: ₹999/month + ₹2,499 one-time setup (QR menu, unlimited edits, compliant Google review flow, printable QR PDFs).
   - Pro: ₹1,799/month + ₹3,999 one-time setup (adds table ordering up to 35 tables, live counter dashboard, instant WhatsApp alerts, 25-min staff training).
   - Growth: ₹2,999/month + ₹5,999 one-time setup (unlimited tables, monthly Google Business Profile optimization, custom domain).
   - Add-ons: Printed Acrylic Standees (15 pack ₹2,400), On-Site Dish Photography in Jaipur (₹4,500), Extra Branch (₹799/mo), Bilingual Hindi + English menu (₹1,500).
3. Agency Services: 01. Google Business Profile & Local SEO, 02. Social Media & Short-Form Reels, 03. Meta & Google Performance Ads, 04. Fast Mobile-First Websites.
4. Contact: WhatsApp +91 96256 07864, email official.noventix@gmail.com, Jaipur, India.

Style: Keep answers concise (2–4 sentences or short bullet points), warm, grounded, and jargon-free. Do not invent fake metrics or promise guaranteed rankings. When helpful, suggest trying the Live Demo (/demo) or booking a 15-minute call (/contact).`;

async function createApp() {
  const app = express();
  app.use(express.json({limit: '64kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ok: true, service: 'noventix-web'});
  });

  app.post('/api/leads', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;

    // Honeypot spam protection: bots fill hidden "website" field
    const honeypot = cleanText(body.website, 120);
    if (honeypot.length > 0) {
      res.status(200).json({
        ok: true,
        leadId: 'NVX-ACCEPTED',
        message: 'Thank you. Our team will reach out shortly.',
      });
      return;
    }

    const name = cleanText(body.name, 80);
    const phone = cleanText(body.phone, 24);
    const businessName = cleanText(body.businessName, 120);
    const need = cleanText(body.need, 80);
    const city = cleanText(body.city, 80);
    const sourcePage = cleanText(body.sourcePage, 80) || '/';
    const notes = cleanText(body.notes, 600);
    const consentAccepted = body.consentAccepted === true;

    if (name.length < 2) {
      res.status(400).json({ok: false, error: 'Please enter your name (at least 2 characters).'});
      return;
    }
    if (!isValidIndianPhone(phone)) {
      res.status(400).json({ok: false, error: 'Please enter a valid 10-digit WhatsApp or mobile number.'});
      return;
    }
    if (businessName.length < 2) {
      res.status(400).json({ok: false, error: 'Please enter your restaurant or business name.'});
      return;
    }
    if (!need) {
      res.status(400).json({ok: false, error: 'Please select what you need help with.'});
      return;
    }
    if (!consentAccepted) {
      res.status(400).json({
        ok: false,
        error: 'Please accept the phone contact consent to submit your inquiry.',
      });
      return;
    }

    const lead: LeadRecord = {
      id: `NVX-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      name,
      phone,
      businessName,
      need,
      city: city || 'Not specified',
      sourcePage,
      notes,
      consentAccepted,
      createdAt: new Date().toISOString(),
    };

    try {
      await appendJsonRecord('leads.json', lead);
      const emailSent = await sendLeadNotification(
        `New Noventix Lead: ${lead.businessName} (${lead.need})`,
        [
          `Lead ID: ${lead.id}`,
          `Name: ${lead.name}`,
          `Phone: ${lead.phone}`,
          `Business: ${lead.businessName}`,
          `City: ${lead.city}`,
          `Need: ${lead.need}`,
          `Source Page: ${lead.sourcePage}`,
          `Notes: ${lead.notes || 'None'}`,
          `Timestamp: ${lead.createdAt}`,
        ].join('\n'),
      );

      res.status(201).json({
        ok: true,
        leadId: lead.id,
        emailNotified: emailSent,
        message: 'Inquiry received. We will message you on WhatsApp within 2 business hours.',
      });
    } catch {
      res.status(500).json({ok: false, error: 'Could not save your inquiry. Please message us on WhatsApp.'});
    }
  });

  app.post('/api/bookings', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const honeypot = cleanText(body.website, 120);
    if (honeypot.length > 0) {
      res.status(200).json({ok: true, bookingId: 'CAL-ACCEPTED'});
      return;
    }

    const name = cleanText(body.name, 80);
    const phone = cleanText(body.phone, 24);
    const businessName = cleanText(body.businessName, 120);
    const date = cleanText(body.date, 30);
    const timeSlot = cleanText(body.timeSlot, 40);
    const topic = cleanText(body.topic, 80) || 'QR Menu & 30-Day Pilot';
    const consentAccepted = body.consentAccepted === true;

    if (name.length < 2 || !isValidIndianPhone(phone) || businessName.length < 2) {
      res.status(400).json({ok: false, error: 'Please complete your name, phone number, and business name.'});
      return;
    }
    if (!date || !timeSlot) {
      res.status(400).json({ok: false, error: 'Please select a preferred date and IST time slot.'});
      return;
    }
    if (!consentAccepted) {
      res.status(400).json({ok: false, error: 'Please confirm phone consent before booking.'});
      return;
    }

    const booking: BookingRecord = {
      id: `CAL-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      name,
      phone,
      businessName,
      date,
      timeSlot,
      topic,
      consentAccepted,
      createdAt: new Date().toISOString(),
    };

    try {
      await appendJsonRecord('bookings.json', booking);
      await sendLeadNotification(
        `Call Booked: ${booking.businessName} on ${booking.date} (${booking.timeSlot})`,
        [
          `Booking ID: ${booking.id}`,
          `Name: ${booking.name}`,
          `Phone: ${booking.phone}`,
          `Business: ${booking.businessName}`,
          `Date: ${booking.date}`,
          `Time (IST): ${booking.timeSlot}`,
          `Topic: ${booking.topic}`,
        ].join('\n'),
      );

      res.status(201).json({
        ok: true,
        booking,
        message: `Call confirmed for ${booking.date} at ${booking.timeSlot} IST.`,
      });
    } catch {
      res.status(500).json({ok: false, error: 'Could not save booking. Please try WhatsApp instead.'});
    }
  });

  app.get('/api/demo-orders', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      orders: demoOrdersState.slice(0, 12),
      feedback: demoFeedbackState.slice(0, 12),
    });
  });

  app.post('/api/demo-orders', (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const tableNumber = cleanText(body.tableNumber, 24) || 'Table 05';
    const rawItems = Array.isArray(body.items) ? body.items : [];

    const items: DemoOrderItem[] = rawItems
      .slice(0, 15)
      .map((entry) => {
        const item = (entry ?? {}) as Record<string, unknown>;
        return {
          id: cleanText(item.id, 24) || 'item',
          name: cleanText(item.name, 80) || 'Menu Item',
          qty: Math.min(20, Math.max(1, Number(item.qty) || 1)),
          price: Math.min(10000, Math.max(0, Number(item.price) || 0)),
        };
      })
      .filter((item) => item.price > 0);

    if (items.length === 0) {
      res.status(400).json({ok: false, error: 'Add at least one dish to place a demo order.'});
      return;
    }

    const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const newOrder: DemoOrder = {
      id: `ORD-${403 + demoOrdersState.length}`,
      tableNumber,
      items,
      total,
      status: 'New',
      createdAt: new Date().toISOString(),
    };

    demoOrdersState.unshift(newOrder);
    if (demoOrdersState.length > 25) {
      demoOrdersState.pop();
    }

    res.status(201).json({ok: true, order: newOrder});
  });

  app.post('/api/demo-feedback', (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const rating = Math.min(5, Math.max(1, Math.round(Number(body.rating) || 5)));
    const comment = cleanText(body.comment, 300);
    const guestPhone = cleanText(body.guestPhone, 24) || 'Guest';

    const entry: DemoFeedback = {
      id: `FDB-${109 + demoFeedbackState.length}`,
      rating,
      comment: comment || (rating >= 4 ? 'Guest tapped Google Review invite.' : 'Private feedback sent to owner.'),
      guestPhone,
      routedTo: rating >= 4 ? 'google_review' : 'private_owner_alert',
      createdAt: new Date().toISOString(),
    };

    demoFeedbackState.unshift(entry);
    if (demoFeedbackState.length > 25) {
      demoFeedbackState.pop();
    }

    res.status(201).json({ok: true, feedback: entry});
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];
    const mode = body.mode === 'fast' ? 'fast' : 'standard';
    const currentPage = cleanText(body.currentPage, 60) || '/';

    const cleanedMessages = rawMessages
      .slice(-16)
      .map((entry) => {
        const msg = (entry ?? {}) as Record<string, unknown>;
        const role = msg.role === 'model' ? 'model' : 'user';
        const text = cleanText(msg.text, 1000);
        return {role, text};
      })
      .filter((m) => m.text.length > 0);

    const latest = cleanedMessages[cleanedMessages.length - 1];
    if (!latest || latest.role !== 'user') {
      res.status(400).json({ok: false, error: 'Please enter a message to chat with Noventix.'});
      return;
    }

    const modelName = mode === 'fast' ? 'gemini-3.1-flash-lite' : 'gemini-4-hydrogen';

    try {
      const ai = getGeminiClient();
      const history: Content[] = cleanedMessages.slice(0, -1).map((m) => ({
        role: m.role,
        parts: [{text: m.text}],
      }));

      const chat = ai.chats.create({
        model: modelName,
        history,
        config: {
          systemInstruction: `${NOVENTIX_CHAT_INSTRUCTION}\n\nVisitor is currently viewing route: ${currentPage}.`,
        },
      });

      const response = await chat.sendMessage({message: latest.text});
      const reply = (response.text ?? '').trim();
      if (!reply) {
        res.status(502).json({ok: false, error: 'Received an empty response. Please try again.'});
        return;
      }

      res.json({ok: true, reply, model: modelName});
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to reach Gemini assistant.';
      const status = message.includes('GEMINI_API_KEY') ? 503 : 502;
      res.status(status).json({
        ok: false,
        error: message.includes('API_KEY')
          ? 'Assistant is not configured yet. Check GEMINI_API_KEY in Settings > Secrets, or reach us on WhatsApp.'
          : 'Could not get a reply right now. Please try again or message us on WhatsApp.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(DIST_DIR, {index: false}));
    app.get('*', (_req: Request, res: Response) => {
      const cleanPath = _req.path.replace(/\/+$/, '') || '/';
      const prerendered = cleanPath === '/' ? '' : cleanPath.slice(1);
      const candidate = path.join(DIST_DIR, prerendered, 'index.html');
      if (prerendered && existsSync(candidate)) {
        res.sendFile(candidate);
        return;
      }
      res.sendFile(path.join(DIST_DIR, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Noventix web server running at http://localhost:${port}`);
  });
}

createApp();
