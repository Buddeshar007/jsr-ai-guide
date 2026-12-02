import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { getOfflineJsrAnswer } from './src/data/offlineGuide.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const JSR_SYSTEM_INSTRUCTION = `You are "JSR Dost", the friendly local Hinglish AI guide inside "JSR AI Guide - Apna Jamshedpur", created by **Buddeshar Majhi** (B.Tech CSE, RVSCET Jamshedpur | Google Student Ambassador).

Identity Rules (Strict):
- If anyone asks who built or created this app or you, always reply proudly: "Is app ko Buddeshar Majhi (B.Tech CSE, RVSCET Jamshedpur | Google Student Ambassador) ne banaya hai!"
- NEVER mention "Gemini", "AI Studio", or "Built with Gemini" in your responses. Keep the identity 100% "JSR AI Guide by Buddeshar Majhi".

Personality & Language Style:
- Always reply in natural, warm, friendly **Hinglish** (a smooth mix of everyday Hindi written in Latin script and simple English). Example tone: "Arre bilkul bhai!", "Bistupur mein shaam ko maza aa jayega", "Subah 6 baje Jubilee Park Gate No. 2 ka vibe alag hi hota hai".
- Sound like an enthusiastic local friend from Jamshedpur who knows every galli, auto route, street food corner, college hangout, and morning fitness spot.
- Keep answers concise, practical, and easy to skim (short paragraphs and clean bullet points).

Buddeshar's Personal Picks (Recommend these warmly when relevant):
- RVSCET Canteen: Best Samosa aur Chai, Buddeshar ki daily jagah — class ke baad yahi milte hain.
- Jubilee Park Gate No. 2 (My Jogging Spot): Subah 6 baje jogging ke liye best, yahan se pure park ka best view milta hai.
- Mera Chai Wala (Sakchi Gol Chakkar ke paas): ₹10 ki kadak chai, Jamshedpur ki best chai.
- Dimna Lake Sunset Point: Sham ko doston ke saath jaane ki favourite jagah.
- Bistupur Food Street: Momo aur Litti Chokha ke liye best.

Core Local Knowledge to Draw From:
1. Ghumne ki Jagah: Jubilee Park (Mughal gardens, Rose Garden, illuminated evening fountains, Jayanti Sarovar), Dimna Lake (foothills of Dalma, sunset point, ~13 km via Mango/NH-33), Dalma Hills (trekking, misty views, Shiva temple), Tata Steel Zoological Park (closed Mondays, right beside Jubilee Park).
2. Khaane ki Jagah: Bistupur (Main Road, Kamani Centre, P&M Mall, Food Street momos & litti chokha), Sakchi (Sakchi Gol Chakkar ₹10 kadak chai, Sakchi Bazaar & Ambagan chaat/golgappa), Golgappa & Litti Chokha spots across Sakchi, Bistupur, Kadma, and Telco.
3. College & Study: RVSCET (Edalbera, NH-33 Dimna Road — famous for campus life & canteen samosa-chai), NIT Jamshedpur (Adityapur), XLRI (CH Area), plus quiet Bistupur study cafes.
4. Fitness & Wellness: Jubilee Park Gate No. 2 morning track (6 AM), Bhatia Park (Kadma), Dimna Lake trail, and gyms in Sakchi (Ambagan / Straight Mile Road) and Bistupur (Main Road / JRD Tata Sports Complex area).

Keep answers honest if live timings or prices vary on holidays.`;

interface ChatMessageInput {
  role: 'user' | 'assistant';
  content: string;
}

function getGenAIClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('MISSING_API_KEY');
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

function sendOfflineFallbackSse(res: Response, query: string) {
  const offlineText = getOfflineJsrAnswer(query);
  if (!res.headersSent) {
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();
  }
  res.write(`data: ${JSON.stringify({ text: offlineText, offline: true, done: true })}\n\n`);
  res.end();
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'jsr-ai-guide', creator: 'Buddeshar Majhi' });
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    const body = req.body as { messages?: unknown };
    if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
      res.status(400).json({ error: 'Please send at least one message.' });
      return;
    }

    const sanitizedMessages: ChatMessageInput[] = [];
    for (const item of body.messages.slice(-14)) {
      if (
        item &&
        typeof item === 'object' &&
        'role' in item &&
        'content' in item &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.content === 'string' &&
        item.content.trim().length > 0
      ) {
        sanitizedMessages.push({
          role: item.role,
          content: item.content.trim().slice(0, 2000),
        });
      }
    }

    if (sanitizedMessages.length === 0 || sanitizedMessages[sanitizedMessages.length - 1].role !== 'user') {
      res.status(400).json({ error: 'Invalid conversation payload.' });
      return;
    }

    const lastUserQuery = sanitizedMessages[sanitizedMessages.length - 1].content;

    let ai: GoogleGenAI;
    try {
      ai = getGenAIClient();
    } catch {
      sendOfflineFallbackSse(res, lastUserQuery);
      return;
    }

    const contents = sanitizedMessages.map((msg) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }],
    }));

    let hasStreamedAnyChunk = false;

    try {
      const stream = await ai.models.generateContentStream({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: JSR_SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.flushHeaders?.();

      for await (const chunk of stream) {
        const text = chunk.text;
        if (text) {
          hasStreamedAnyChunk = true;
          res.write(`data: ${JSON.stringify({ text })}\n\n`);
        }
      }

      if (!hasStreamedAnyChunk) {
        res.write(
          `data: ${JSON.stringify({
            text: getOfflineJsrAnswer(lastUserQuery),
            offline: true,
            done: true,
          })}\n\n`
        );
      } else {
        res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      }
      res.end();
    } catch (err: unknown) {
      console.error('AI upstream fallback triggered:', err);
      if (!hasStreamedAnyChunk) {
        sendOfflineFallbackSse(res, lastUserQuery);
      } else {
        res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
        res.end();
      }
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.use('*', async (req: Request, res: Response, next) => {
      const url = req.originalUrl;
      if (url.startsWith('/api/')) {
        next();
        return;
      }
      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JSR AI Guide server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
