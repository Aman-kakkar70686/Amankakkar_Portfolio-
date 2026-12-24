import { useState, useRef, useEffect, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Compass,
  RotateCcw,
  Send,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  askPortfolioGemini,
  clearStoredGeminiKey,
  getStoredGeminiKey,
  setStoredGeminiKey,
} from '../services/geminiService';
import { PixelAvatar } from './PixelAvatar';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  source?: 'gemini' | 'fallback';
  usedTrainingData?: boolean;
  statusNote?: string;
  error?: string;
  followUps?: string[];
  sectionLink?: { label: string; href: string };
  ctaContact?: boolean;
}

interface PortfolioAssistantProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
  onOpenContact: (prefillBrief?: string) => void;
}

const DISCOVERY_STEPS = [
  'Great — let’s scope this together.\n\nStep 1 of 3: What is the core workflow bottleneck, AI product challenge, or role you’re looking to fill?',
  'Got it. Step 2 of 3: Which teams, tools, or data sources are involved (e.g., LLM evaluation, internal ops, CRM/Shopify, or cross-functional engineering)?',
  'Step 3 of 3: What measurable outcome or target timeline matters most (e.g., 2-week prototype, lower return/error rate, or Q1 hire)?',
];

function renderInlineBold(line: string, lineKey: number) {
  const segments = line.split(/(\*\*[^*]+\*\*)/g);
  return segments.map((seg, idx) => {
    if (seg.startsWith('**') && seg.endsWith('**') && seg.length > 4) {
      return (
        <strong
          key={`${lineKey}-${idx}`}
          className="font-semibold text-neutral-900"
        >
          {seg.slice(2, -2)}
        </strong>
      );
    }
    return seg.replace(/\*\*/g, '');
  });
}

function renderFormattedMessage(text: string) {
  const lines = text.split('\n');
  return lines.map((line, i) => (
    <span key={i}>
      {renderInlineBold(line, i)}
      {i < lines.length - 1 && <br />}
    </span>
  ));
}

export function PortfolioAssistant({
  inputRef,
  onOpenContact,
}: PortfolioAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [discoveryMode, setDiscoveryMode] = useState(false);
  const [discoveryStep, setDiscoveryStep] = useState(0);
  const [discoveryAnswers, setDiscoveryAnswers] = useState<string[]>([]);
  const [pendingQuery, setPendingQuery] = useState<string | null>(null);
  const [keyInput, setKeyInput] = useState('');
  const [hasKey, setHasKey] = useState(() => Boolean(getStoredGeminiKey()));
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const startDiscoveryMode = () => {
    setDiscoveryMode(true);
    setDiscoveryStep(1);
    setDiscoveryAnswers([]);
    setMessages((prev) => [
      ...prev,
      {
        id: `a-disc-start-${Date.now()}`,
        role: 'assistant',
        text: DISCOVERY_STEPS[0],
      },
    ]);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const runQuery = async (trimmed: string, allowFallbackDemo = false) => {
    setIsTyping(true);
    const reply = await askPortfolioGemini(trimmed, allowFallbackDemo);

    if (reply.needsKey && !allowFallbackDemo) {
      setPendingQuery(trimmed);
      setIsTyping(false);
      return;
    }

    if (reply.triggerDiscovery) {
      setDiscoveryMode(true);
      setDiscoveryStep(1);
      setDiscoveryAnswers([trimmed]);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: reply.answer,
        },
      ]);
    } else {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: reply.answer,
          source: reply.source,
          usedTrainingData: reply.usedTrainingData,
          statusNote: reply.statusNote,
          error: reply.error,
          followUps: reply.followUps,
          sectionLink: reply.sectionLink,
        },
      ]);
    }
    setIsTyping(false);
  };

  const submitQuery = async (rawQuery: string) => {
    const trimmed = rawQuery.trim();
    if (!trimmed || isTyping) return;

    if (trimmed === 'Start Client / Hiring Discovery') {
      startDiscoveryMode();
      return;
    }

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    if (discoveryMode && discoveryStep > 0 && discoveryStep <= 3) {
      setIsTyping(true);
      setTimeout(() => {
        const nextAnswers = [...discoveryAnswers, trimmed];
        setDiscoveryAnswers(nextAnswers);

        if (discoveryStep < 3) {
          const nextStepIdx = discoveryStep;
          setDiscoveryStep(discoveryStep + 1);
          setMessages((prev) => [
            ...prev,
            {
              id: `a-disc-${Date.now()}`,
              role: 'assistant',
              text: DISCOVERY_STEPS[nextStepIdx],
            },
          ]);
        } else {
          setDiscoveryStep(0);
          setDiscoveryMode(false);
          const summaryBrief = `Focus: ${nextAnswers[0]} | Context: ${nextAnswers[1]} | Goal/Timeline: ${nextAnswers[2]}`;
          setMessages((prev) => [
            ...prev,
            {
              id: `a-disc-done-${Date.now()}`,
              role: 'assistant',
              text: `Here is your structured discovery brief:\n• Focus: ${nextAnswers[0]}\n• Context: ${nextAnswers[1]}\n• Goal / Timeline: ${nextAnswers[2]}\n\nYou can send this directly to Aman via email or LinkedIn below.`,
              ctaContact: true,
              followUps: ['What is Zentriq?', 'How does Aman run client discovery?'],
            },
          ]);
          window.sessionStorage.setItem('aman_discovery_brief', summaryBrief);
        }
        setIsTyping(false);
      }, 240);
      return;
    }

    await runQuery(trimmed, false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitQuery(input);
  };

  const handleReset = () => {
    setMessages([]);
    setInput('');
    setIsTyping(false);
    setDiscoveryMode(false);
    setDiscoveryStep(0);
    setDiscoveryAnswers([]);
    setPendingQuery(null);
  };

  return (
    <div
      id="portfolio-assistant"
      className="flex h-[545px] flex-col overflow-hidden rounded-2xl border border-[#0D4A3E]/12 bg-white shadow-[0_12px_40px_rgba(13,74,62,0.06)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_18px_48px_rgba(13,74,62,0.09)]"
    >
      {/* Dark Green Header Bar */}
      <div className="flex items-center justify-between bg-[#0D4A3E] px-4 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <PixelAvatar
            variant="head"
            alt="Aman Kakkar assistant"
            className="h-8 w-8"
            fallbackClassName="bg-white/15 text-white"
          />
          <div className="leading-tight">
            <p className="text-[13px] font-semibold tracking-tight text-white">
              {PORTFOLIO_DATA.name}
            </p>
            <p className="text-[10px] font-medium tracking-[0.12em] text-white/75 uppercase">
              PORTFOLIO ASSISTANT
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={discoveryMode ? handleReset : startDiscoveryMode}
            title="Toggle Client / Hiring Discovery mode"
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide transition-colors cursor-pointer ${
              discoveryMode
                ? 'bg-[#EA580C] text-white'
                : 'bg-white/10 text-white/90 hover:bg-white/20'
            }`}
          >
            <Compass className="h-3 w-3" />
            <span>Discovery</span>
          </button>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              title="Reset conversation"
              className="rounded-md p-1 text-white/75 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}

          <div className="hidden items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] text-white sm:flex">
            <span
              className={`h-2 w-2 rounded-full ${
                hasKey ? 'bg-[#22C55E]' : 'bg-[#F97316]'
              }`}
            />
            <span>{hasKey ? 'Live Gemini' : 'Fallback Ready'}</span>
          </div>
        </div>
      </div>

      {/* Chat Body */}
      <div
        ref={scrollRef}
        className="assistant-scroll flex-1 overflow-y-auto bg-[#FAF9F6]/60 px-5 py-4"
      >
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <PixelAvatar
              variant="bust"
              animateIdle
              alt="Aman Kakkar pixel character"
              className="mb-1.5 h-24 w-20 drop-shadow-sm"
            />
            <p className="text-[10px] font-semibold tracking-[0.16em] text-[#6B7280] uppercase">
              ASK AMAN&apos;S PORTFOLIO
            </p>
            <h2 className="font-display mt-0.5 text-xl font-semibold tracking-tight text-[#111827]">
              Where should we start?
            </h2>
            <p className="mt-0.5 max-w-[270px] text-[12px] leading-relaxed text-[#6B7280]">
              Ask about AI product work, client discovery, or start a hiring/project brief.
            </p>

            {/* 4 Starter Prompt Buttons */}
            <div className="mt-3 flex w-full flex-col gap-1.5">
              {PORTFOLIO_DATA.assistantPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => submitQuery(prompt)}
                  className="group flex w-full items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-3 py-2 text-left text-[12.5px] font-medium text-[#1F2937] transition-all duration-200 hover:border-[#0D4A3E]/30 hover:bg-[#0D4A3E]/[0.03] cursor-pointer"
                >
                  <span>{prompt}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0D4A3E]" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                {msg.role === 'user' ? (
                  <div className="max-w-[90%] rounded-2xl bg-[#0D4A3E] px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-line text-white">
                    {msg.text}
                  </div>
                ) : (
                  <div className="flex max-w-[95%] items-start gap-2">
                    <PixelAvatar
                      variant="head"
                      alt="Aman Kakkar"
                      className="mt-0.5 h-7 w-7"
                    />
                    <div className="space-y-1.5">
                      {msg.error && (
                        <div className="flex items-start gap-1.5 rounded-xl border border-[#EA580C]/40 bg-[#FFF7ED] px-3 py-2 text-[11.5px] text-[#9A3412]">
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EA580C]" />
                          <span>
                            {msg.error} — showing structured fallback below.
                          </span>
                        </div>
                      )}
                      <div className="rounded-2xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-[13px] leading-relaxed text-[#1F2937]">
                        {renderFormattedMessage(msg.text)}
                      </div>
                      {(msg.source || (msg.statusNote && !msg.error)) && (
                        <div className="flex flex-wrap items-center gap-1.5 px-1 text-[10px] font-medium text-[#6B7280]">
                          {msg.source && (
                            <span
                              className={`rounded-full px-2 py-0.5 font-mono text-[9.5px] font-semibold ${
                                msg.source === 'gemini'
                                  ? 'bg-[#0D4A3E]/10 text-[#0D4A3E]'
                                  : 'bg-[#F3F4F6] text-[#4B5563]'
                              }`}
                            >
                              {msg.source === 'gemini'
                                ? msg.usedTrainingData
                                  ? 'via Gemini · training_data'
                                  : 'via Gemini'
                                : 'Curated Fallback'}
                            </span>
                          )}
                          {msg.statusNote && !msg.error && (
                            <span>· {msg.statusNote}</span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {msg.role === 'assistant' && msg.ctaContact && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenContact(
                        window.sessionStorage.getItem('aman_discovery_brief') ?? ''
                      )
                    }
                    className="mt-2 ml-9 inline-flex items-center gap-1.5 rounded-lg bg-[#0D4A3E] px-3.5 py-1.5 text-[12px] font-medium text-white transition-colors hover:bg-[#09362D] cursor-pointer"
                  >
                    <span>Get in touch</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                )}

                {msg.role === 'assistant' && msg.sectionLink && (
                  <a
                    href={msg.sectionLink.href}
                    className="mt-1.5 ml-9 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0D4A3E] hover:underline"
                  >
                    <span>{msg.sectionLink.label}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}

                {msg.role === 'assistant' &&
                  msg.followUps &&
                  msg.followUps.length > 0 && (
                    <div className="mt-2 ml-9 flex flex-wrap gap-1.5">
                      {msg.followUps.map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => submitQuery(f)}
                          className="rounded-full border border-[#DEDBD2] bg-white px-2.5 py-1 text-[11px] font-medium text-[#374151] transition-colors hover:border-[#0D4A3E] hover:text-[#0D4A3E] cursor-pointer"
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            ))}

            {pendingQuery && (
              <div className="rounded-xl border border-[#DEDBD2] bg-white p-3">
                <p className="text-[11px] font-semibold text-[#0D4A3E] uppercase">
                  Enter Gemini API Key (or use local fallback)
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <input
                    type="password"
                    value={keyInput}
                    onChange={(e) => setKeyInput(e.target.value)}
                    placeholder="AIza..."
                    aria-label="Gemini API key"
                    className="min-w-[150px] flex-1 rounded-lg border border-[#D1D5DB] bg-[#FAF9F6] px-2.5 py-1 text-[12px] focus:border-[#0D4A3E] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!keyInput.trim()) return;
                      setStoredGeminiKey(keyInput);
                      setHasKey(true);
                      setKeyInput('');
                      const q = pendingQuery;
                      setPendingQuery(null);
                      runQuery(q, false);
                    }}
                    className="rounded-lg bg-[#0D4A3E] px-2.5 py-1 text-[11.5px] font-semibold text-white cursor-pointer"
                  >
                    Save Key
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const q = pendingQuery;
                      setPendingQuery(null);
                      runQuery(q, true);
                    }}
                    className="rounded-lg border border-[#D1D5DB] bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#374151] cursor-pointer"
                  >
                    Use Fallback
                  </button>
                  {getStoredGeminiKey() && (
                    <button
                      type="button"
                      onClick={() => {
                        clearStoredGeminiKey();
                        setHasKey(Boolean(getStoredGeminiKey()));
                      }}
                      className="text-[11px] text-[#6B7280] hover:text-[#111827] cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
            )}

            {isTyping && (
              <div className="flex items-start gap-2">
                <PixelAvatar
                  variant="head"
                  alt="Aman Kakkar"
                  className="mt-0.5 h-7 w-7"
                />
                <div className="rounded-2xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-xs text-[#6B7280]">
                  Thinking…
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Input Bar */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[#E5E7EB] bg-white px-3.5 py-3"
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            discoveryMode
              ? 'Describe your role, workflow, or goal...'
              : 'Ask a question or describe a project...'
          }
          aria-label="Ask a question about Aman"
          className="flex-1 bg-transparent px-1.5 text-[13px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim() || isTyping}
          aria-label="Send message"
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0D4A3E] text-white transition-colors hover:bg-[#09362D] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
}
