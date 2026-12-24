import { useEffect, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  GraduationCap,
} from 'lucide-react';
import { Reveal } from './Reveal';

interface TimelineMilestone {
  id: string;
  anchorId?: string;
  sectionTag: string;
  period: string;
  category: 'experience' | 'education' | 'milestone';
  title: string;
  org: string;
  bullets: string[];
  pills?: string[];
  extraCard?: {
    eyebrow: string;
    title: string;
    body: string;
  };
}

const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'bca-2025',
    anchorId: 'education',
    sectionTag: '03 / EDUCATION · 01',
    period: 'GRADUATED MAY 2025',
    category: 'education',
    title: 'BCA in Artificial Intelligence & Data Science',
    org: 'Poornima University, Jaipur',
    bullets: [
      'Built strong fundamentals across supervised learning, data pipelines, relational databases, and software engineering.',
    ],
    pills: ['AI & Data Science', 'Relational Databases', 'Software Engineering'],
    extraCard: {
      eyebrow: 'PUBLISHED RESEARCH PAPER',
      title: 'Ethical Concerns of AI in Surveillance',
      body: 'Examines privacy boundaries, algorithmic accountability, and reliability risks when deploying automated vision and monitoring systems.',
    },
  },
  {
    id: 'arkle-2024',
    anchorId: 'experience',
    sectionTag: '02 / EXPERIENCE · 02',
    period: 'MAY – AUGUST 2024',
    category: 'experience',
    title: 'IT / Web Developer Intern',
    org: 'Arkle Consultancy Pvt. Ltd.',
    bullets: [
      'Collaborated in a team of four on three company websites, translating Figma prototypes into responsive user interfaces.',
      'Implemented and maintained the MySQL database powering the company web properties.',
    ],
    pills: ['Figma', 'Responsive UI', 'MySQL / SQL'],
  },
  {
    id: 'mca-in-progress',
    sectionTag: '03 / EDUCATION · 03',
    period: '2025 – PRESENT',
    category: 'education',
    title: 'MCA in Artificial Intelligence & Machine Learning',
    org: 'Kristu Jayanti University, Bengaluru',
    bullets: [
      'Deepening applied AI/ML coursework alongside cloud architecture, analytics foundations, and hands-on product/engineering execution.',
    ],
    pills: [
      'Microsoft Azure',
      'Power BI',
      'Power Platform Fundamentals',
      'Certiport Data Analytics',
      'NPTEL Machine Learning',
      'NPTEL Public Speaking',
      'Red Hat IT Aptitude',
    ],
  },
  {
    id: 'viki-2026',
    sectionTag: '02 / EXPERIENCE · 04',
    period: 'MAY 16 – AUGUST 20, 2026',
    category: 'experience',
    title: 'AI Product Manager Intern',
    org: 'viki.ai',
    bullets: [
      'Led the 0-to-1 build of Vikram Solar’s VSL Logistics Portal, translating operational stakeholder requirements into technical specifications and workflows.',
      'Scoped and prototyped AI features, comparing models and prompt configurations for accuracy, latency, and production fit.',
      'Built automated evaluation harnesses and documented findings in design documents.',
    ],
    pills: ['0-to-1 Product', 'VSL Logistics Portal', 'LLM Eval Harnesses'],
  },
  {
    id: 'freelancing-upwork',
    sectionTag: 'FREELANCING & READINESS · 05',
    period: 'ONGOING · FULL-TIME READY JAN 2027',
    category: 'milestone',
    title: 'Freelancing / Upwork & Full-Time Readiness',
    org: 'Remote work · Full-time ready starting January 2027',
    bullets: [
      'Ongoing AI evaluation, model training, and end-to-end client delivery work (including client ML classification and FDE discovery prototypes).',
      'Full-time ready starting January 2027 with a No Objection Certificate (NOC) from Kristu Jayanti University for AI Product Manager, Associate Product Manager, or Forward Deployed Engineer roles.',
    ],
    pills: [
      'AI Evaluation & Training',
      'Client Delivery',
      'AI Product Manager',
      'Associate Product Manager',
      'Forward Deployed Engineer',
    ],
  },
];

export function ArchitecturalTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visibleMap, setVisibleMap] = useState<Record<string, boolean>>({
    'bca-2025': true,
  });

  // Smooth scrub-to-reveal scroll progress via requestAnimationFrame
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setScrollProgress(1);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const start = viewportH * 0.65;
      const totalTravel = Math.max(1, rect.height - viewportH * 0.25);
      const traveled = start - rect.top;
      const clamped = Math.max(0, Math.min(1, traveled / totalTravel));
      setScrollProgress(clamped);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Illuminate milestone nodes smoothly via IntersectionObserver
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const nodes = el.querySelectorAll<HTMLElement>('[data-milestone-id]');
    const observer = new IntersectionObserver(
      (entries) => {
        setVisibleMap((prev) => {
          let changed = false;
          const next = { ...prev };
          for (const entry of entries) {
            const id = entry.target.getAttribute('data-milestone-id');
            if (id && entry.isIntersecting && !next[id]) {
              next[id] = true;
              changed = true;
            }
          }
          return changed ? next : prev;
        });
      },
      { rootMargin: '-12% 0px -22% 0px', threshold: 0.1 }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  const progressPct = Math.round(scrollProgress * 100);

  return (
    <section
      ref={containerRef}
      style={{ contain: 'layout' }}
      className="border-t border-[#E5E7EB]/60 bg-transparent py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <Reveal delayMs={0}>
                <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#0D4A3E] uppercase">
                  02 / EXPERIENCE &amp; 03 / EDUCATION
                </p>

                <h2 className="font-display mt-3 text-3xl font-semibold leading-[1.15] tracking-tight text-[#111827] sm:text-4xl">
                  Turning real workflows into product decisions.
                </h2>

                <p className="mt-4 text-[14.5px] leading-relaxed text-[#4B5563]">
                  From early web engineering and AI/Data Science foundations to enterprise LLM evaluation, logistics product delivery, and applied research.
                </p>

                {/* Editorial Progress Readout */}
                <div className="mt-7 rounded-2xl border border-[#DEDBD2] bg-white p-4 shadow-2xs">
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <span className="tracking-[0.12em] text-[#6B7280] uppercase">
                      Architectural Timeline
                    </span>
                    <span className="font-mono text-[#0D4A3E]">
                      {progressPct}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E3DC]">
                    <div
                      className="h-full origin-left bg-[#0D4A3E] transition-transform duration-75"
                      style={{ transform: `scaleX(${scrollProgress})` }}
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href="#experience"
                      className="rounded-full border border-[#DEDBD2] bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-medium text-[#374151] hover:border-[#0D4A3E] hover:text-[#0D4A3E]"
                    >
                      02 · Experience
                    </a>
                    <a
                      href="#education"
                      className="rounded-full border border-[#DEDBD2] bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-medium text-[#374151] hover:border-[#0D4A3E] hover:text-[#0D4A3E]"
                    >
                      03 · Education
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right Column with Scrub-to-Reveal Architectural Rail */}
          <div className="relative pl-8 sm:pl-10 lg:col-span-7">
            {/* Base #E5E3DC Hairline Track */}
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-[2px] bg-[#E5E3DC] sm:left-3.5"
            />

            {/* Emerald #0D4A3E Scrub-to-Reveal Progress Line */}
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-[2px] origin-top bg-[#0D4A3E] will-change-transform sm:left-3.5"
              style={{
                transform: `scaleY(${scrollProgress}) translateZ(0)`,
              }}
            />

            <div className="divide-y divide-[#DEDBD2] border-t border-b border-[#DEDBD2]">
              {TIMELINE_MILESTONES.map((item, idx) => {
                const threshold = idx / Math.max(1, TIMELINE_MILESTONES.length - 1);
                const illuminated =
                  Boolean(visibleMap[item.id]) || scrollProgress >= threshold * 0.85;

                const Icon =
                  item.category === 'experience'
                    ? Briefcase
                    : item.category === 'education'
                    ? GraduationCap
                    : CheckCircle2;

                return (
                  <article
                    key={item.id}
                    id={item.anchorId}
                    data-milestone-id={item.id}
                    className="relative scroll-mt-24 py-7 first:pt-6 last:pb-6"
                  >
                    {/* Illuminated Milestone Node on the Spine */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-8 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all duration-300 sm:-left-[31px] ${
                        illuminated
                          ? 'scale-110 border-[#0D4A3E] bg-[#0D4A3E] shadow-[0_0_0_4px_rgba(13,74,62,0.14)]'
                          : 'border-[#C7C3B8] bg-[#FAF9F6]'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                          illuminated ? 'bg-white' : 'bg-transparent'
                        }`}
                      />
                    </span>

                    <Reveal delayMs={Math.min(idx * 70, 210)}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                      <p
                        className={`font-mono text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors duration-300 ${
                          illuminated ? 'text-[#0D4A3E]' : 'text-[#6B7280]'
                        }`}
                      >
                        {item.period}
                      </p>

                      <span className="inline-flex items-center gap-1 rounded-full border border-[#DEDBD2] bg-white px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] text-[#374151] uppercase">
                        <Icon className="h-3 w-3 text-[#EA580C]" />
                        <span>{item.sectionTag}</span>
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <h3 className="text-lg font-semibold tracking-tight text-[#111827]">
                        {item.title}
                      </h3>
                      <span className="text-[14px] font-medium text-[#0D4A3E]">
                        {item.org}
                      </span>
                    </div>

                    <ul className="mt-3.5 space-y-2 text-[14px] leading-relaxed text-[#4B5563]">
                      {item.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D4A3E]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {item.extraCard && (
                      <div className="mt-4 rounded-xl border border-[#DEDBD2] bg-white p-4">
                        <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#EA580C] uppercase">
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>{item.extraCard.eyebrow}</span>
                        </p>
                        <p className="mt-1 text-[14.5px] font-semibold text-[#111827]">
                          {item.extraCard.title}
                        </p>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#4B5563]">
                          {item.extraCard.body}
                        </p>
                      </div>
                    )}

                    {item.pills && item.pills.length > 0 && (
                      <div className="mt-4 flex flex-wrap items-center gap-1.5">
                        {item.id === 'mca-in-progress' && (
                          <span className="mr-1 inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#0D4A3E] uppercase">
                            <Award className="h-3 w-3 text-[#EA580C]" />
                            <span>Credentials:</span>
                          </span>
                        )}
                        {item.pills.map((pill) => (
                          <span
                            key={pill}
                            className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-0.5 text-[11.5px] font-medium text-[#374151]"
                          >
                            {pill}
                          </span>
                        ))}
                      </div>
                    )}
                    </Reveal>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
