import { useEffect, useState, type FormEvent } from 'react';
import {
  Calendar,
  Check,
  Copy,
  ExternalLink,
  Mail,
  Send,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialBrief?: string;
}

const CALL_INTENTS = [
  'Product / AI PM Role',
  'Forward Deployed Engineering / Client Delivery',
  '15-Min Discovery Call',
] as const;

const TIME_SLOTS = [
  'Tomorrow · 11:00 AM IST',
  'This Week · 4:00 PM IST',
  'Flexible / Async',
] as const;

export function ContactModal({
  isOpen,
  onClose,
  initialBrief = '',
}: ContactModalProps) {
  const [intent, setIntent] = useState<string>(CALL_INTENTS[2]);
  const [slot, setSlot] = useState<string>(TIME_SLOTS[0]);
  const [orgName, setOrgName] = useState('');
  const [challenge, setChallenge] = useState('');
  const [goalTimeline, setGoalTimeline] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [summaryCopied, setSummaryCopied] = useState(false);

  useEffect(() => {
    if (isOpen && initialBrief) {
      setChallenge(initialBrief);
    }
  }, [isOpen, initialBrief]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      setEmailCopied(false);
    }
  };

  const formattedSummary = `To: ${PORTFOLIO_DATA.name} (${PORTFOLIO_DATA.email})
Intent: ${intent}
Preferred Slot: ${slot}
Name / Organization: ${orgName}
Role or Client Challenge: ${challenge}
Key Goal / Timeline: ${goalTimeline}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedSummary);
      setSummaryCopied(true);
      setTimeout(() => setSummaryCopied(false), 2200);
    } catch {
      setSummaryCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!orgName.trim() || !challenge.trim() || !goalTimeline.trim()) return;
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setSummaryCopied(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#DEDBD2] bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between bg-[#0D4A3E] px-6 py-4 text-white">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.14em] text-white/75 uppercase">
              GET IN TOUCH · 15-MIN DISCOVERY CALL
            </p>
            <h2
              id="contact-modal-title"
              className="font-display text-xl font-semibold tracking-tight"
            >
              Connect with {PORTFOLIO_DATA.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close contact dialog"
            className="rounded-lg p-1.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          {/* 1. Direct Email Copy + LinkedIn */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="flex items-center justify-between gap-2 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-left transition-colors hover:border-[#0D4A3E] cursor-pointer"
            >
              <div className="min-w-0">
                <p className="text-[10px] font-semibold tracking-[0.12em] text-[#6B7280] uppercase">
                  Direct Email
                </p>
                <p className="truncate text-[12.5px] font-medium text-[#111827]">
                  {PORTFOLIO_DATA.email}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#0D4A3E]/10 px-2 py-1 text-[11px] font-semibold text-[#0D4A3E]">
                {emailCopied ? (
                  <>
                    <Check className="h-3 w-3" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </span>
            </button>

            <a
              href={PORTFOLIO_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 transition-colors hover:border-[#0D4A3E]"
            >
              <div>
                <p className="text-[10px] font-semibold tracking-[0.12em] text-[#6B7280] uppercase">
                  LinkedIn Profile
                </p>
                <p className="text-[12.5px] font-medium text-[#111827]">
                  /in/aman-kakkar
                </p>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#0D4A3E]" />
            </a>
          </div>

          {submitted ? (
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#0D4A3E]/10 text-[#0D4A3E]">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="font-display mt-3 text-xl font-semibold text-[#111827]">
                Discovery brief ready
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4B5563]">
                Thanks, <span className="font-semibold text-[#111827]">{orgName}</span>. Your{' '}
                <span className="font-medium text-[#0D4A3E]">{intent}</span> brief ({slot}) is
                captured below.
              </p>

              <pre className="mt-4 overflow-x-auto rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] p-3 text-left text-[11.5px] leading-relaxed whitespace-pre-wrap text-[#374151]">
                {formattedSummary}
              </pre>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#0D4A3E] bg-white px-4 py-2 text-[13px] font-medium text-[#0D4A3E] transition-colors hover:bg-[#0D4A3E] hover:text-white cursor-pointer"
                >
                  {summaryCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Summary copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy brief summary</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PORTFOLIO_DATA.email}?subject=${encodeURIComponent(
                    `[${intent}] ${orgName}`
                  )}&body=${encodeURIComponent(formattedSummary)}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D4A3E] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#09362D]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open in Email</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* 2. Book a 15-Min Discovery Call Intent & Slot Selector */}
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#0D4A3E] uppercase">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Book a 15-Min Discovery Call</span>
                </div>

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {CALL_INTENTS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setIntent(item)}
                      className={`rounded-lg border px-2.5 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                        intent === item
                          ? 'border-[#0D4A3E] bg-[#0D4A3E] text-white'
                          : 'border-[#E5E7EB] bg-[#FAF9F6] text-[#374151] hover:border-[#0D4A3E]/50'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[#E5E7EB] pt-3">
                  <span className="mr-1 text-[11px] font-medium text-[#6B7280]">
                    Preferred slot:
                  </span>
                  {TIME_SLOTS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlot(s)}
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                        slot === s
                          ? 'border-[#EA580C] bg-[#EA580C]/10 text-[#EA580C]'
                          : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#9CA3AF]'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Share your project / role brief */}
              <div className="space-y-3 rounded-xl border border-[#E5E7EB] bg-white p-4">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#6B7280] uppercase">
                  Share your project / role brief
                </p>

                <div>
                  <label
                    htmlFor="contact-org"
                    className="block text-[12px] font-semibold text-[#374151]"
                  >
                    Name / Organization
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="e.g., Priya Nair · Acme AI"
                    className="mt-1 w-full rounded-lg border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-[13px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#0D4A3E] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-challenge"
                    className="block text-[12px] font-semibold text-[#374151]"
                  >
                    Role or Client Challenge
                  </label>
                  <textarea
                    id="contact-challenge"
                    rows={2}
                    required
                    value={challenge}
                    onChange={(e) => setChallenge(e.target.value)}
                    placeholder="e.g., AI PM role, LLM evaluation harness, or 0-to-1 client workflow..."
                    className="mt-1 w-full resize-none rounded-lg border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-[13px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#0D4A3E] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-goal"
                    className="block text-[12px] font-semibold text-[#374151]"
                  >
                    Key Goal / Timeline
                  </label>
                  <input
                    id="contact-goal"
                    type="text"
                    required
                    value={goalTimeline}
                    onChange={(e) => setGoalTimeline(e.target.value)}
                    placeholder="e.g., Ship prototype in 3 weeks / Hiring this month"
                    className="mt-1 w-full rounded-lg border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-[13px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#0D4A3E] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0D4A3E] px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#09362D] cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Submit brief &amp; lock slot</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
