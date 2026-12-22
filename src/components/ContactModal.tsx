import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialBrief?: string;
}

const CONTACT_TOPICS = [
  'AI Product Manager / APM Role',
  'Forward Deployed Engineer Role',
  'Client Delivery / Freelance Collaboration',
] as const;

export function ContactModal({
  isOpen,
  onClose,
  initialBrief = '',
}: ContactModalProps) {
  const [topic, setTopic] = useState<string>(CONTACT_TOPICS[0]);
  const [orgName, setOrgName] = useState('');
  const [challenge, setChallenge] = useState('');
  const [goalTimeline, setGoalTimeline] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [summaryCopied, setSummaryCopied] = useState(false);

  useEffect(() => {
    if (isOpen && initialBrief) {
      setChallenge(initialBrief);
    }
  }, [isOpen, initialBrief]);

  if (!isOpen) return null;

  const handleCopyValue = async (val: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((curr) => (curr === field ? null : curr));
      }, 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const formattedSummary = `To: ${PORTFOLIO_DATA.name} (${PORTFOLIO_DATA.email} · ${PORTFOLIO_DATA.phone})
Topic: ${topic}
Name / Organization: ${orgName}
Role or Project Details: ${challenge}
Timeline / Note: ${goalTimeline}`;

  const emailSubject = `[${topic}] ${orgName || 'Portfolio Inquiry'}`;
  const mailtoHref = `mailto:progresswithaman@gmail.com?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(formattedSummary)}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=progresswithaman@gmail.com&su=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(formattedSummary)}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedSummary);
      setSummaryCopied(true);
      window.setTimeout(() => setSummaryCopied(false), 2200);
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
      onClick={handleClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#DEDBD2] bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between bg-[#0D4A3E] px-6 py-4 text-white">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.14em] text-white/75 uppercase">
              GET IN TOUCH · DIRECT CONTACT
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

        <div className="space-y-4 p-6">
          {/* Warm HR & Recruiter Note */}
          <div className="rounded-xl border border-[#DEDBD2] bg-white p-3.5">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#EA580C] uppercase">
              <Sparkles className="h-3 w-3" />
              <span>Note for HR &amp; Hiring Teams</span>
            </p>
            <p className="mt-1.5 text-[12.5px] italic leading-relaxed text-[#374151]">
              “To the HR &amp; hiring teams reading this: Aman is keeping a close eye on his inbox, wholeheartedly hoping his next email is a ‘Congratulations—you got the role!’ note.”
            </p>
          </div>

          {/* Direct Email, Phone, LinkedIn & GitHub */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => handleCopyValue(PORTFOLIO_DATA.email, 'email')}
              className="flex items-center justify-between gap-2 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-left transition-colors hover:border-[#0D4A3E] cursor-pointer"
            >
              <div className="min-w-0">
                <p className="flex items-center gap-1 text-[10px] font-semibold tracking-[0.12em] text-[#6B7280] uppercase">
                  <Mail className="h-3 w-3 text-[#0D4A3E]" />
                  <span>Email</span>
                </p>
                <p className="truncate text-[12px] font-medium text-[#111827]">
                  {PORTFOLIO_DATA.email}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#0D4A3E]/10 px-2 py-1 text-[11px] font-semibold text-[#0D4A3E]">
                {copiedField === 'email' ? (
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

            <button
              type="button"
              onClick={() => handleCopyValue(PORTFOLIO_DATA.phone, 'phone')}
              className="flex items-center justify-between gap-2 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-left transition-colors hover:border-[#0D4A3E] cursor-pointer"
            >
              <div className="min-w-0">
                <p className="flex items-center gap-1 text-[10px] font-semibold tracking-[0.12em] text-[#6B7280] uppercase">
                  <Phone className="h-3 w-3 text-[#0D4A3E]" />
                  <span>Phone</span>
                </p>
                <p className="truncate font-mono text-[12px] font-medium text-[#111827]">
                  {PORTFOLIO_DATA.phone}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#0D4A3E]/10 px-2 py-1 text-[11px] font-semibold text-[#0D4A3E]">
                {copiedField === 'phone' ? (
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
              <div className="min-w-0">
                <p className="flex items-center gap-1 text-[10px] font-semibold tracking-[0.12em] text-[#6B7280] uppercase">
                  <Linkedin className="h-3 w-3 text-[#0D4A3E]" />
                  <span>LinkedIn</span>
                </p>
                <p className="truncate text-[12px] font-medium text-[#111827]">
                  /in/aman-kakkar-1a988127a
                </p>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-[#0D4A3E]" />
            </a>

            <a
              href={PORTFOLIO_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 transition-colors hover:border-[#0D4A3E]"
            >
              <div className="min-w-0">
                <p className="flex items-center gap-1 text-[10px] font-semibold tracking-[0.12em] text-[#6B7280] uppercase">
                  <Github className="h-3 w-3 text-[#0D4A3E]" />
                  <span>GitHub</span>
                </p>
                <p className="truncate text-[12px] font-medium text-[#111827]">
                  /Aman-kakkar70686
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
                Message ready to send
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4B5563]">
                Thanks, <span className="font-semibold text-[#111827]">{orgName}</span>. Your{' '}
                <span className="font-medium text-[#0D4A3E]">{topic}</span> note is formatted below.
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
                      <span>Copy message</span>
                    </>
                  )}
                </button>

                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D4A3E] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#09362D]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open in Email</span>
                </a>

                <a
                  href={gmailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#0D4A3E] bg-[#0D4A3E]/10 px-4 py-2 text-[13px] font-semibold text-[#0D4A3E] transition-colors hover:bg-[#0D4A3E] hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open in Gmail</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-3 rounded-xl border border-[#E5E7EB] bg-white p-4">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#6B7280] uppercase">
                  Send a role or project note
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {CONTACT_TOPICS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(item)}
                      className={`rounded-lg border px-2.5 py-1 text-[11.5px] font-medium transition-colors cursor-pointer ${
                        topic === item
                          ? 'border-[#0D4A3E] bg-[#0D4A3E] text-white'
                          : 'border-[#E5E7EB] bg-[#FAF9F6] text-[#374151] hover:border-[#0D4A3E]/50'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>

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
                    Role or Project Details
                  </label>
                  <textarea
                    id="contact-challenge"
                    rows={2}
                    required
                    value={challenge}
                    onChange={(e) => setChallenge(e.target.value)}
                    placeholder="e.g., AI PM role, LLM evaluation harness, or remote product collaboration..."
                    className="mt-1 w-full resize-none rounded-lg border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-[13px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#0D4A3E] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-goal"
                    className="block text-[12px] font-semibold text-[#374151]"
                  >
                    Timeline / Next Steps
                  </label>
                  <input
                    id="contact-goal"
                    type="text"
                    required
                    value={goalTimeline}
                    onChange={(e) => setGoalTimeline(e.target.value)}
                    placeholder="e.g., Remote full-time / Project kickoff this month"
                    className="mt-1 w-full rounded-lg border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-[13px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#0D4A3E] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0D4A3E] px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#09362D] cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Prepare message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
