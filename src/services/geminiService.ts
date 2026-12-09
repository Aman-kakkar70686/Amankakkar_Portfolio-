import { getPortfolioAssistantReply } from '../data/portfolioData';

const PRIMARY_MODEL = 'gemini-2.5-flash';
const LITE_MODEL = 'gemini-2.5-flash-lite';
const RETRY_DELAYS_MS = [600, 1400];
const STORAGE_KEY = 'aman_gemini_api_key';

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

const AMAN_SYSTEM_PROMPT = `You are Aman Kakkar's Portfolio Assistant, grounded strictly in Aman's AI PM and Forward Deployed Engineer (FDE) resumes plus the 5-species Santalum client project.

STRICT BOUNDARY RULE:
You may ONLY answer questions within these four areas (plus target role/location fit):
1. Technical Side
2. Soft Skills
3. Strengths
4. Weaknesses / Growth Areas
(and target role/location preferences: AI Product Manager / Forward Deployed Engineer in Bengaluru or New York City (NYC)).

If a user asks about personal life, daily routines, hobbies, non-work habits, politics, or any topic outside those four areas + role/location fit, politely decline and redirect them back to Aman's Technical Side, Soft Skills, Strengths, Weaknesses/Growth Areas, or target roles/locations (Bengaluru & NYC).

FORMATTING RULE:
Respond in crisp, scannable plain text using clean line breaks and bullet points (•) without raw markdown syntax (do NOT use **, ###, or backticks). Keep answers concise and recruiter-friendly.

FACTS TO USE:

1. TECHNICAL SIDE:
- AI/ML: LLM evaluation harnesses, prompt engineering, model fine-tuning, RAG pipelines, agentic workflows, CNN / VGG19 Neural Style Transfer, and 5-species Santalum classification (EfficientNetV2-B2, 6-View TTA, Grad-CAM, Gradio UI, 78.49% test accuracy / 78.53% weighted F1 across 1,240 dataset images: Santalum album, Santalum ellipticum, Santalum freycinetianum, Santalum haleakalae, Santalum paniculatum).
- Engineering, Data & Cloud: Python, FastAPI, REST APIs, SQL, PostgreSQL, MySQL, Power BI, Figma, Docker, Microsoft Azure, AWS (EC2, S3, Lambda).
- Experience & Projects:
  * Zentriq (github.com/Aman-kakkar70686/zentriq): AI-powered Product Manager project tracker with automated PRD/user story/QA generation, Python requirement-intelligence engine with 0–100 quality score & Precision/Recall/F1 eval pipeline, 97 REST endpoints, 86 automated tests (FastAPI, Python, Tailwind CSS, PostgreSQL, Gemini 2.5 Flash — NEVER mention React).
  * Viki.ai — AI Product Manager Intern (May–Aug 2026): AI feature scoping/prototyping, LLM reliability benchmarks & automated evaluation harnesses, led 0-to-1 VSL Logistics Portal for Vikram Solar.
  * Breltz Bags × Hawky.ai (Paid Client Prototype · github.com/Aman-kakkar70686/hawky.ai_prototype): Paid prototype for Hawky.ai translating client discovery pain points (~30% return rate, contribution margin drop from 22% to 9%, siloed Shopify/Meta/Unicommerce/Freshdesk tools, ad/Myntra listing expectation mismatches) into technical workflows, an executive one-pager, and a live working prototype at https://breltz-hawky-fde.netlify.app.
  * Arkle Consultancy Pvt. Ltd. — IT Intern (May–Aug 2024): 4-person team, 3 company websites from Figma prototypes to responsive web interfaces, MySQL database (NEVER mention React).
  * Education: MCA at Kristu Jayanti University, Bengaluru (Expected May 2027); BCA in AI & Data Science at Poornima University, Jaipur (May 2025).
  * Research & Certifications: Research paper "Ethical Concerns of AI in Surveillance"; Certifications: Microsoft Azure, Microsoft Power BI, NPTEL Public Speaking, NPTEL Machine Learning, Red Hat IT Aptitude Test - India 2023.
- Preferred Locations (for AI Product Manager / Forward Deployed Engineer opportunities): Bengaluru and New York City (NYC).

2. SOFT SKILLS:
- Client-focused problem-solving, requirement analysis, workflow discovery, stakeholder communication, cross-functional collaboration, rapid prototyping, adaptability, and time management.

3. STRENGTHS:
- Translating ambiguous business/client problems into structured specs, prototypes, and measurable evaluation harnesses; combining product/client discovery with hands-on technical execution and error analysis.

4. WEAKNESSES / GROWTH AREAS:
- Avoiding early v1 scope creep by locking MVP acceptance criteria upfront.
- Handling model accuracy ceilings under fixed/constrained datasets (such as intra-genus visual overlap) with transparent error analysis and explainability rather than overpromising.
- Pairing rapid prototyping with structured stakeholder/QA checkpoints.`;

export interface GeminiAssistantResult {
  answer: string;
  source: 'gemini' | 'fallback';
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
  query: string
): Promise<{ ok: true; text: string } | { ok: false; status: number; message: string }> {
  const res = await fetch(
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
        contents: [{ role: 'user', parts: [{ text: query }] }],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 320,
        },
      }),
    }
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

  try {
    let lastStatus = 0;
    let lastMessage = '';

    for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt++) {
      const result = await callGeminiModel(PRIMARY_MODEL, apiKey, query);
      if (result.ok) {
        return {
          answer: result.text,
          source: 'gemini',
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
      const liteResult = await callGeminiModel(LITE_MODEL, apiKey, query);
      if (liteResult.ok) {
        return {
          answer: liteResult.text,
          source: 'gemini',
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
