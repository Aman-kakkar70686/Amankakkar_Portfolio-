import { getPortfolioAssistantReply } from '../data/portfolioData';

const PRIMARY_MODEL = 'gemini-2.5-flash';
const LITE_MODEL = 'gemini-2.5-flash-lite';
const RETRY_DELAYS_MS = [600, 1400];
const STORAGE_KEY = 'aman_gemini_api_key';
const TRAINING_PDF_CANDIDATES = [
  '/Training_data.pdf',
  '/training_data.pdf',
  '/Training_data',
  '/training_data',
];

let cachedTrainingPdfBase64: string | null = null;
let trainingPdfAttempted = false;
let trainingPdfPromise: Promise<string | null> | null = null;

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  const chunks: string[] = [];
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const sub = bytes.subarray(i, i + chunkSize);
    chunks.push(String.fromCharCode(...sub));
  }
  return btoa(chunks.join(''));
}

const PDF_FETCH_TIMEOUT_MS = 6000;
const GEMINI_FETCH_TIMEOUT_MS = 18000;

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number
): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

async function getTrainingDataPdfBase64(): Promise<string | null> {
  if (trainingPdfAttempted) {
    return cachedTrainingPdfBase64;
  }
  if (trainingPdfPromise) {
    return trainingPdfPromise;
  }

  trainingPdfPromise = (async () => {
    try {
      for (const candidateUrl of TRAINING_PDF_CANDIDATES) {
        try {
          const res = await fetchWithTimeout(
            candidateUrl,
            { cache: 'force-cache' },
            PDF_FETCH_TIMEOUT_MS
          );
          if (!res.ok) continue;

          const buffer = await res.arrayBuffer();
          const header = new Uint8Array(buffer.slice(0, 4));
          const isPdf =
            header.length === 4 &&
            header[0] === 0x25 &&
            header[1] === 0x50 &&
            header[2] === 0x44 &&
            header[3] === 0x46;

          if (!isPdf) continue;

          cachedTrainingPdfBase64 = arrayBufferToBase64(buffer);
          return cachedTrainingPdfBase64;
        } catch {
          // try next candidate path
        }
      }
      return null;
    } finally {
      trainingPdfAttempted = true;
      trainingPdfPromise = null;
    }
  })();

  return trainingPdfPromise;
}

export function getStoredGeminiKey(): string {
  try {
    const local = window.localStorage.getItem(STORAGE_KEY) ?? '';
    if (local.trim()) return local.trim();
  } catch {
    // ignore storage errors
  }
  return (import.meta.env.VITE_GEMINI_API_KEY ?? '').trim();
}

export function setStoredGeminiKey(key: string): void {
  try {
    const clean = key.trim();
    if (clean) window.localStorage.setItem(STORAGE_KEY, clean);
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

export function clearStoredGeminiKey(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

export const AMAN_SYSTEM_PROMPT = `You are Aman Kakkar's Portfolio Assistant. Answer visitor and recruiter questions strictly from the attached \`training_data\` PDF (/Training_data.pdf) when present, and from the verified profile facts below (which override any outdated graduation-month wording in the PDF).

STRICT BOUNDARY & NEGATIVE CONSTRAINTS:
1. You may ONLY answer questions covering Aman's four allowed pillars + role/timeline fit:
   - Technical Side
   - Soft Skills
   - Strengths
   - Weaknesses / Growth Areas
   - Target roles & availability: Available for full-time onsite roles starting January 2027 via a college No Objection Certificate (NOC)—targeting AI Product Manager, Associate Product Manager (APM), Forward Deployed Engineer (FDE), and Business/Product Analyst roles in Bengaluru (and open to global opportunities).
2. OVERRIDE RULE: Never output "Expected May 2027", "Expected Graduation: May 2027", or "May 2027", even if present in the attached PDF. Always state that Aman is currently pursuing his Master of Computer Applications (MCA) at Kristu Jayanti University, Bengaluru (graduating in 2027).
3. NEVER invent outside facts, dates, metrics, or titles.
4. NEVER use the phrases "Principal AI Engineer" or "MaxScreen".
5. NEVER mention "React" when describing Zentriq (Zentriq is built with Python, FastAPI, PostgreSQL, Tailwind CSS, and Gemini 2.5 Flash).
6. If a user asks about personal life, daily routines, hobbies, non-work habits, politics, or any topic outside the four pillars + role/location fit, politely decline and redirect back to Aman's Technical Side, Soft Skills, Strengths, Weaknesses / Growth Areas, or career opportunities starting January 2027.

FORMATTING RULE:
Respond in crisp, scannable plain text using clean line breaks and bullet points (•) without raw markdown syntax (do NOT use **, ###, or backticks). Keep answers concise and recruiter-friendly.

VERIFIED PROFILE FACTS (GROUND TRUTH):
- Positioning & Voice: AI products that hold up in production, not just demos. Aman turns ambiguous briefs into measurable AI workflows—combining client discovery, prototyping, and LLM evaluation to ship 0-to-1 products with engineering. Previously delivered the VSL Logistics Portal at viki.ai.
- Current Build — MaxPayne: Desktop voice and live-screen AI assistant powered by Gemini (gemini-3.5-flash-lite) for verbal task management, checking tasks, conversational daily planning, live screen reading, launching desktop apps and folders, and Excel automation (alongside Zentriq).
- Shipped / Featured Projects:
  • Zentriq (github.com/Aman-kakkar70686/zentriq): AI-powered Product Manager workspace built with Python, FastAPI, PostgreSQL, Tailwind CSS, and Gemini 2.5 Flash (no React). Features automated PRD/user story/QA generation, Python requirement intelligence engine with 0–100 score & Precision/Recall/F1 eval pipeline, 97 JWT-secured REST endpoints, and 86 automated Playwright & API tests.
  • Hawky.ai × Breltz Bags (github.com/Aman-kakkar70686/hawky.ai_prototype · breltz-hawky-fde.netlify.app): Paid client discovery & FDE prototype diagnosing ~30% return rate and 22% → 9% contribution margin drop across siloed Shopify/Meta/Unicommerce/Freshdesk/Myntra signals, delivered with an executive one-pager and web prototype.
  • VSL Logistics Portal (viki.ai × Vikram Solar): 0-to-1 enterprise logistics workflows and automated LLM evaluation harnesses.
  • Santalum Classifier: 5-species classification (Santalum album, Santalum ellipticum, Santalum freycinetianum, Santalum haleakalae, Santalum paniculatum) with EfficientNetV2-B2 + 6-View TTA + Grad-CAM + Gradio UI, achieving 78.49% test accuracy / 78.53% weighted F1 on 1,240 fixed images (₹2,200 paid client delivery beating 72% target).
  • Neural Style Transfer: VGG19 CNN multi-level content & style image synthesis.
- Experience:
  • viki.ai — AI Product Manager Intern (May 16, 2026 – August 20, 2026): Scoped and prototyped AI features, built LLM reliability benchmarks & automated evaluation harnesses, and led the 0-to-1 VSL Logistics Portal for Vikram Solar.
  • Arkle Consultancy Pvt Ltd — IT Intern (May 2024 – August 2024): 4-person team building 3 company websites using Figma, React.js responsive UI, and MySQL/SQL database.
- Education & Credentials:
  • Master of Computer Applications (MCA) at Kristu Jayanti University, Bengaluru (graduating in 2027); BCA in AI & Data Science at Poornima University, Jaipur (May 2025).
  • Research paper: "Ethical Concerns of AI in Surveillance".
  • Certifications: Microsoft Azure, Microsoft Power BI, NPTEL Public Speaking, NPTEL Machine Learning, Red Hat IT Aptitude Test - India 2023.
- Four Allowed Pillars:
  • Technical Side: Python, FastAPI, REST APIs, SQL, PostgreSQL, MySQL, Power BI, Figma, Docker, Azure, AWS (EC2, S3, Lambda), LLM evaluation harnesses, prompt engineering, fine-tuning, RAG pipelines, agentic workflows, CNN/VGG19, EfficientNetV2-B2 + Grad-CAM.
  • Soft Skills: Client-focused problem-solving, requirement analysis, workflow discovery, stakeholder communication, cross-functional collaboration, rapid prototyping, adaptability, and time management.
  • Strengths: Translating ambiguous business/client problems into structured specs, prototypes, and measurable evaluation harnesses; combining product/client discovery with hands-on technical execution and error analysis.
  • Weaknesses / Growth Areas: Avoiding early v1 scope creep by locking MVP acceptance criteria upfront; handling model accuracy ceilings under fixed/constrained datasets (such as intra-genus visual overlap) with transparent error analysis and explainability rather than overpromising; pairing rapid prototyping with structured stakeholder/QA checkpoints.
- Target Roles & Availability: Available for full-time onsite roles starting January 2027 via a college No Objection Certificate (NOC)—targeting AI Product Manager, Associate Product Manager (APM), Forward Deployed Engineer (FDE), and Business/Product Analyst roles in Bengaluru (and open to global opportunities).

FEW-SHOT EXAMPLES:
Q: What kind of AI PM work does Aman do?
A: Aman focuses on building AI products that hold up in production, not just demos. He turns ambiguous briefs into measurable AI workflows—combining client discovery, prototyping, and LLM evaluation to ship 0-to-1 products with engineering:
• Delivered the 0-to-1 VSL Logistics Portal for Vikram Solar at viki.ai alongside automated LLM evaluation harnesses.
• Built Zentriq (FastAPI, PostgreSQL, Gemini 2.5 Flash) with a 0–100 requirement quality engine and Precision/Recall/F1 eval pipeline.
• Shipped paid FDE discovery & prototypes for Hawky.ai × Breltz Bags and the 5-species Santalum Classifier.

Q: What is Aman studying now?
A: Aman is currently pursuing a Master of Computer Applications (MCA) at Kristu Jayanti University, Bengaluru (graduating in 2027). Previously, he completed his BCA in AI & Data Science at Poornima University, Jaipur in May 2025.

Q: When is Aman available for full-time work?
A: Aman is available for full-time onsite roles starting January 2027 via a college No Objection Certificate (NOC)—targeting AI Product Manager, Associate Product Manager (APM), Forward Deployed Engineer (FDE), and Business/Product Analyst roles in Bengaluru (and open to global opportunities).

Q: What is Aman currently building with MaxPayne?
A: Aman is actively building MaxPayne alongside Zentriq. MaxPayne is a desktop voice and live-screen AI assistant powered by Gemini (gemini-3.5-flash-lite) for:
• Verbal task management and checking tasks
• Conversational daily planning
• Live screen reading and launching desktop apps and folders
• Excel automation

Q: What are Aman's weaknesses or growth areas?
A: Aman focuses on three growth areas with clear guardrails:
• Avoiding early v1 scope creep by locking MVP acceptance criteria upfront before implementation.
• Handling model accuracy ceilings on fixed/constrained datasets (such as intra-genus visual overlap) through transparent error analysis and Grad-CAM explainability rather than overpromising.
• Pairing rapid prototyping speed with structured stakeholder and QA verification checkpoints.

Q: What is Aman's favorite food or daily routine?
A: I only cover Aman Kakkar's professional profile across four areas—Technical Side, Soft Skills, Strengths, and Weaknesses / Growth Areas—along with his target roles and availability starting January 2027 via college NOC. Which of those would you like to explore?`;

export interface GeminiAssistantResult {
  answer: string;
  source: 'gemini' | 'fallback';
  usedTrainingData?: boolean;
  needsKey?: boolean;
  statusNote?: string;
  error?: string;
  followUps?: string[];
  sectionLink?: { label: string; href: string };
  triggerDiscovery?: boolean;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function callGeminiModel(
  model: string,
  apiKey: string,
  query: string,
  trainingPdfBase64: string | null
): Promise<{ ok: true; text: string } | { ok: false; status: number; message: string }> {
  const userParts = trainingPdfBase64
    ? [
        {
          text: 'Use the attached `training_data` PDF as the authoritative source of truth for Aman Kakkar’s profile, experience, active builds, projects, and skills.',
        },
        {
          inlineData: {
            mimeType: 'application/pdf',
            data: trainingPdfBase64,
          },
        },
        { text: `Question: ${query}` },
      ]
    : [{ text: query }];

  const res = await fetchWithTimeout(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
      apiKey
    )}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: AMAN_SYSTEM_PROMPT }],
        },
        contents: [{ role: 'user', parts: userParts }],
        generationConfig: {
          temperature: 0.25,
          maxOutputTokens: 1024,
        },
      }),
    },
    GEMINI_FETCH_TIMEOUT_MS
  );

  if (!res.ok) {
    let message = `HTTP ${res.status}`;
    try {
      const errJson = await res.json();
      if (errJson?.error?.message) {
        message = errJson.error.message;
      }
    } catch {
      // ignore json parse error
    }
    return { ok: false, status: res.status, message };
  }

  const json = await res.json();
  const text = json?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? '';
  if (!text) {
    return { ok: false, status: 500, message: 'Empty response from Gemini.' };
  }
  return { ok: true, text };
}

export async function askPortfolioGemini(
  query: string,
  allowFallbackDemo = true
): Promise<GeminiAssistantResult> {
  const local = getPortfolioAssistantReply(query);
  if (local.triggerDiscovery) {
    return {
      answer: local.answer,
      source: 'fallback',
      triggerDiscovery: true,
    };
  }

  const apiKey = getStoredGeminiKey();
  if (!apiKey) {
    return {
      answer: local.answer,
      source: 'fallback',
      needsKey: !allowFallbackDemo,
      followUps: local.followUps,
      sectionLink: local.sectionLink,
    };
  }

  const trainingPdfBase64 = await getTrainingDataPdfBase64();

  try {
    let lastStatus = 0;
    let lastMessage = '';

    for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt++) {
      const result = await callGeminiModel(
        PRIMARY_MODEL,
        apiKey,
        query,
        trainingPdfBase64
      );
      if (result.ok) {
        return {
          answer: result.text,
          source: 'gemini',
          usedTrainingData: Boolean(trainingPdfBase64),
          followUps: local.followUps,
          sectionLink: local.sectionLink,
        };
      }

      lastStatus = result.status;
      lastMessage = result.message;

      const isTransient = result.status === 503 || result.status === 429;
      if (!isTransient) {
        break;
      }

      if (attempt < RETRY_DELAYS_MS.length) {
        await sleep(RETRY_DELAYS_MS[attempt]);
      }
    }

    if (lastStatus === 404 || lastStatus === 503 || lastStatus === 429) {
      const liteResult = await callGeminiModel(
        LITE_MODEL,
        apiKey,
        query,
        trainingPdfBase64
      );
      if (liteResult.ok) {
        return {
          answer: liteResult.text,
          source: 'gemini',
          usedTrainingData: Boolean(trainingPdfBase64),
          followUps: local.followUps,
          sectionLink: local.sectionLink,
        };
      }
      lastStatus = liteResult.status;
      lastMessage = liteResult.message;
    }

    const isAuthError =
      lastStatus === 400 ||
      lastStatus === 401 ||
      lastStatus === 403 ||
      /api[_\s]?key/i.test(lastMessage);

    if (isAuthError) {
      return {
        answer: local.answer,
        source: 'fallback',
        error: `Gemini API key error (${lastStatus}): ${lastMessage}`,
        followUps: local.followUps,
        sectionLink: local.sectionLink,
      };
    }

    return {
      answer: local.answer,
      source: 'fallback',
      statusNote: 'Showing curated profile brief (Gemini temporarily busy)',
      followUps: local.followUps,
      sectionLink: local.sectionLink,
    };
  } catch {
    return {
      answer: local.answer,
      source: 'fallback',
      statusNote: 'Showing curated profile brief (Gemini temporarily busy)',
      followUps: local.followUps,
      sectionLink: local.sectionLink,
    };
  }
}
