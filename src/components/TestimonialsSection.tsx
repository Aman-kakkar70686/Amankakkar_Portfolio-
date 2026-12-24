import { useEffect, useState, type FormEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MessageSquarePlus,
  Pause,
  Quote,
  Send,
  X,
} from 'lucide-react';
import { Reveal } from './Reveal';

export interface TestimonialItem {
  id: string;
  name: string;
  roleOrg: string;
  quote: string;
  tag: string;
}

const STORAGE_KEY = 'aman_portfolio_testimonials_v1';

const INITIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-santalum',
    name: 'Research Client',
    roleOrg: '5-Species Santalum Classification Delivery',
    quote:
      'Under a strict dataset freeze, Aman still pushed test accuracy past our 72% target to 78.49% and delivered Grad-CAM overlays, a working Gradio interface, and clear documentation we could validate immediately.',
    tag: 'CLIENT ML DELIVERY',
  },
  {
    id: 't-hawky',
    name: 'Product & Growth Review',
    roleOrg: 'Hawky.ai × Breltz Bags Discovery Prototype',
    quote:
      'Instead of proposing generic dashboards, Aman connected the ~30% return rate and margin drop across Shopify, Meta, and Freshdesk into a sharp diagnostic one-pager and working prototype.',
    tag: 'FDE DISCOVERY',
  },
  {
    id: 't-vsl',
    name: 'Operations Discovery Partner',
    roleOrg: 'Viki.ai × Vikram Solar Logistics Portal',
    quote:
      'Aman translated messy ground-level dispatch and exception workflows into clean specifications while pairing AI feature prototypes with structured accuracy and latency evaluation harnesses.',
    tag: '0-TO-1 PRODUCT',
  },
  {
    id: 't-arkle',
    name: 'Engineering Team Collaborator',
    roleOrg: 'Arkle Consultancy Pvt. Ltd.',
    quote:
      'Reliable across both UI translation and backend data modeling—Aman moved smoothly from Figma prototypes to responsive layouts and MySQL schema maintenance across three company sites.',
    tag: 'WEB ENGINEERING',
  },
];

function loadSavedTestimonials(): TestimonialItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_TESTIMONIALS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return INITIAL_TESTIMONIALS;
}

export function TestimonialsSection() {
  const [items, setItems] = useState<TestimonialItem[]>(loadSavedTestimonials);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState('');
  const [roleOrg, setRoleOrg] = useState('');
  const [quote, setQuote] = useState('');
  const [justAdded, setJustAdded] = useState(false);

  // Persist user-added testimonials locally
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  // Smooth left-to-right one-by-one slider auto-advance
  useEffect(() => {
    if (items.length <= 1 || isPaused || showForm) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [items.length, isPaused, showForm]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const handleAddSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanRole = roleOrg.trim();
    const cleanQuote = quote.trim();
    if (!cleanName || !cleanRole || !cleanQuote) return;

    const entry: TestimonialItem = {
      id: `t-user-${Date.now()}`,
      name: cleanName,
      roleOrg: cleanRole,
      quote: cleanQuote,
      tag: 'VISITOR FEEDBACK',
    };

    const nextItems = [...items, entry];
    setItems(nextItems);
    setActiveIndex(nextItems.length - 1);
    setName('');
    setRoleOrg('');
    setQuote('');
    setShowForm(false);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 3500);
  };

  return (
    <section
      id="testimonials"
      className="border-t border-[#E5E7EB]/60 bg-transparent py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Header + Add Feedback CTA */}
        <Reveal delayMs={0}>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#0D4A3E] uppercase">
                TESTIMONIALS &amp; FEEDBACK
              </p>
              <h2 className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
                Collaboration notes &amp; client signals.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {justAdded && (
                <span className="rounded-full border border-[#0D4A3E]/30 bg-[#0D4A3E]/10 px-3 py-1 text-[12px] font-medium text-[#0D4A3E]">
                  Added to slider
                </span>
              )}
              <button
                type="button"
                onClick={() => setShowForm((v) => !v)}
                className="inline-flex items-center gap-2 rounded-lg border border-[#0D4A3E] bg-white px-4 py-2 text-[13px] font-semibold text-[#0D4A3E] transition-colors hover:bg-[#0D4A3E] hover:text-white cursor-pointer"
              >
                {showForm ? (
                  <>
                    <X className="h-4 w-4" />
                    <span>Close Form</span>
                  </>
                ) : (
                  <>
                    <MessageSquarePlus className="h-4 w-4" />
                    <span>Add Feedback / Testimonial</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </Reveal>

        {/* Inline Add Feedback Form */}
        {showForm && (
          <form
            onSubmit={handleAddSubmit}
            className="mt-6 rounded-2xl border border-[#DEDBD2] bg-white p-5 shadow-xs sm:p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#0D4A3E] uppercase">
                Share Feedback or Testimonial
              </p>
              <span className="text-[11.5px] text-[#6B7280]">
                Appends live to the slider below
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="testimonial-name"
                  className="block text-[12px] font-semibold text-[#374151]"
                >
                  Your Name
                </label>
                <input
                  id="testimonial-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Priya Nair"
                  className="mt-1 w-full rounded-lg border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-[13.5px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#0D4A3E] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="testimonial-role"
                  className="block text-[12px] font-semibold text-[#374151]"
                >
                  Role / Organization
                </label>
                <input
                  id="testimonial-role"
                  type="text"
                  required
                  value={roleOrg}
                  onChange={(e) => setRoleOrg(e.target.value)}
                  placeholder="e.g., Product Lead · Acme AI"
                  className="mt-1 w-full rounded-lg border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-[13.5px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#0D4A3E] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="testimonial-quote"
                className="block text-[12px] font-semibold text-[#374151]"
              >
                Feedback / Testimonial
              </label>
              <textarea
                id="testimonial-quote"
                rows={3}
                required
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Share how it was working with Aman on product discovery, AI evaluation, or engineering delivery..."
                className="mt-1 w-full resize-none rounded-lg border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-[13.5px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#0D4A3E] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="mt-4 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border border-[#D1D5DB] bg-white px-4 py-2 text-[13px] font-medium text-[#374151] hover:bg-[#FAF9F6] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D4A3E] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#09362D] cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Add to Testimonials</span>
              </button>
            </div>
          </form>
        )}

        {/* Left-to-Right One-by-One Slider */}
        <Reveal delayMs={80}>
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            className="mt-8 rounded-2xl border border-[#DEDBD2] bg-white p-5 shadow-xs sm:p-8"
          >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out will-change-transform"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {items.map((item) => (
                <article
                  key={item.id}
                  className="w-full shrink-0 px-0.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#FAF9F6] px-3 py-1 text-[10.5px] font-semibold tracking-[0.12em] text-[#0D4A3E] uppercase">
                      <Quote className="h-3 w-3 text-[#EA580C]" />
                      <span>{item.tag}</span>
                    </span>
                  </div>

                  <blockquote className="mt-5 text-lg font-medium leading-relaxed text-[#111827] sm:text-[1.3rem] sm:leading-[1.55]">
                    “{item.quote}”
                  </blockquote>

                  <div className="mt-6 flex items-center gap-3 border-t border-[#E5E7EB] pt-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0D4A3E] text-[12px] font-semibold text-white">
                      {item.name
                        .split(/\s+/)
                        .slice(0, 2)
                        .map((part) => part[0]?.toUpperCase() ?? '')
                        .join('')}
                    </div>
                    <div>
                      <p className="text-[14px] font-semibold text-[#111827]">
                        {item.name}
                      </p>
                      <p className="text-[12.5px] text-[#6B7280]">{item.roleOrg}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Slider Controls */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] pt-4">
            <div className="flex items-center gap-2">
              {items.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View testimonial ${idx + 1} by ${item.name}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      isActive
                        ? 'w-7 bg-[#0D4A3E]'
                        : 'w-2 bg-[#D1D5DB] hover:bg-[#9CA3AF]'
                    }`}
                  />
                );
              })}
              <span className="ml-2 font-mono text-[11px] font-semibold text-[#6B7280]">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(items.length).padStart(2, '0')}
              </span>
              {isPaused && (
                <span className="ml-2 inline-flex items-center gap-1 text-[11px] text-[#6B7280]">
                  <Pause className="h-3 w-3" />
                  <span>Paused</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D1D5DB] bg-[#FAF9F6] text-[#111827] transition-colors hover:border-[#0D4A3E] hover:text-[#0D4A3E] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D1D5DB] bg-[#FAF9F6] text-[#111827] transition-colors hover:border-[#0D4A3E] hover:text-[#0D4A3E] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
