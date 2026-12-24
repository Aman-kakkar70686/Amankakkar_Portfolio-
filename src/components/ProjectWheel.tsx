import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../data/portfolioData';

interface ProjectWheelProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

function StampIllustration({ projectId }: { projectId: string }) {
  switch (projectId) {
    case 'zentriq':
      return (
        <svg viewBox="0 0 48 36" className="h-8 w-10 shrink-0 sm:h-9 sm:w-12" aria-hidden="true">
          <rect x="4" y="4" width="32" height="26" rx="2" fill="#E6EFEA" stroke="#0D4A3E" strokeWidth="1.4" />
          <rect x="8" y="9" width="10" height="8" rx="1" fill="#0D4A3E" opacity="0.22" />
          <text x="10" y="15" fontSize="6" fontWeight="700" fill="#0D4A3E" fontFamily="monospace">AI</text>
          <line x1="21" y1="10" x2="32" y2="10" stroke="#0D4A3E" strokeWidth="1.3" />
          <line x1="21" y1="14" x2="30" y2="14" stroke="#0D4A3E" strokeWidth="1.3" opacity="0.7" />
          <line x1="8" y1="22" x2="32" y2="22" stroke="#EA580C" strokeWidth="1.3" />
          <path d="M31 19 Q36 16 41 19 T47 19" fill="none" stroke="#9CA3AF" strokeWidth="1" />
          <path d="M31 23 Q36 20 41 23 T47 23" fill="none" stroke="#9CA3AF" strokeWidth="1" />
        </svg>
      );
    case 'viki-vikram-solar':
      return (
        <svg viewBox="0 0 48 36" className="h-8 w-10 shrink-0 sm:h-9 sm:w-12" aria-hidden="true">
          <polygon points="6,20 18,12 24,18 12,26" fill="#E6EFEA" stroke="#0D4A3E" strokeWidth="1.3" />
          <line x1="12" y1="16" x2="18" y2="22" stroke="#0D4A3E" strokeWidth="1" />
          <rect x="18" y="18" width="16" height="10" rx="1.5" fill="#FAF9F6" stroke="#0D4A3E" strokeWidth="1.3" />
          <path d="M34 21 L39 21 L41 25 L41 28 L34 28 Z" fill="#E6EFEA" stroke="#0D4A3E" strokeWidth="1.3" />
          <circle cx="23" cy="29" r="2.2" fill="#0D4A3E" />
          <circle cx="38" cy="29" r="2.2" fill="#0D4A3E" />
          <path d="M31 11 Q36 8 41 11 T47 11" fill="none" stroke="#9CA3AF" strokeWidth="1" />
        </svg>
      );
    case 'santalum-classifier':
      return (
        <svg viewBox="0 0 48 36" className="h-8 w-10 shrink-0 sm:h-9 sm:w-12" aria-hidden="true">
          <rect x="6" y="4" width="28" height="28" rx="2" fill="#FAF9F6" stroke="#0D4A3E" strokeWidth="1.2" strokeDasharray="3 2" />
          <circle cx="21" cy="18" r="8" fill="#EA580C" opacity="0.28" />
          <circle cx="20" cy="17" r="4.5" fill="#FACC15" opacity="0.5" />
          <path d="M12 25 C14 14 23 10 29 11 C27 20 20 26 12 25 Z" fill="none" stroke="#0D4A3E" strokeWidth="1.4" />
          <line x1="14" y1="23" x2="25" y2="14" stroke="#0D4A3E" strokeWidth="1" />
          <path d="M33 17 Q38 14 43 17 T48 17" fill="none" stroke="#9CA3AF" strokeWidth="1" />
        </svg>
      );
    case 'neural-style-transfer':
      return (
        <svg viewBox="0 0 48 36" className="h-8 w-10 shrink-0 sm:h-9 sm:w-12" aria-hidden="true">
          <rect x="10" y="5" width="24" height="24" rx="2" fill="#FFF7ED" stroke="#0D4A3E" strokeWidth="1.3" />
          <circle cx="20" cy="15" r="5" fill="#EA580C" opacity="0.3" />
          <path d="M12 25 Q19 16 26 22 T32 18" fill="none" stroke="#0D4A3E" strokeWidth="1.3" />
          <path d="M4 28 L15 16" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M33 14 Q38 11 43 14 T48 14" fill="none" stroke="#9CA3AF" strokeWidth="1" />
        </svg>
      );
    default:
      // Hawky.ai x Breltz Bags
      return (
        <svg viewBox="0 0 48 36" className="h-8 w-10 shrink-0 sm:h-9 sm:w-12" aria-hidden="true">
          <rect x="6" y="13" width="16" height="17" rx="2" fill="#E6EFEA" stroke="#0D4A3E" strokeWidth="1.3" />
          <path d="M10 13 V10 A4 4 0 0 1 18 10 V13" fill="none" stroke="#0D4A3E" strokeWidth="1.3" />
          <rect x="20" y="6" width="16" height="13" rx="1.5" fill="#FFFFFF" stroke="#0D4A3E" strokeWidth="1.2" />
          <polyline points="22,16 26,12 29,14 34,9" fill="none" stroke="#EA580C" strokeWidth="1.5" />
          <path d="M34 22 Q39 19 44 22 T48 22" fill="none" stroke="#9CA3AF" strokeWidth="1" />
        </svg>
      );
  }
}

function StampCard({
  project,
  onClick,
  onPause,
  onResume,
}: {
  project: Project;
  onClick: () => void;
  onPause: () => void;
  onResume: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={onPause}
      onMouseLeave={onResume}
      onFocus={onPause}
      onBlur={onResume}
      className="stamp-card group relative h-full w-full text-left transition-all duration-200 hover:-translate-y-1 focus:outline-none cursor-pointer"
    >
      {/* Perforated outer frame */}
      <div className="h-full rounded-sm border-2 border-dashed border-[#9CA3AF]/65 bg-white p-1.5 shadow-[0_8px_24px_-8px_rgba(13,74,62,0.16)] transition-all group-hover:border-[#0D4A3E] group-hover:shadow-[0_14px_30px_-8px_rgba(13,74,62,0.28)]">
        <div className="flex h-full flex-col rounded-[2px] border border-[#DEDBD2] bg-[#FAF9F6]/65 p-3.5 transition-colors group-hover:border-[#0D4A3E]/40 group-hover:bg-white">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="truncate text-[9.5px] font-semibold tracking-[0.14em] text-[#EA580C] uppercase">
                  {project.eyebrow}
                </p>
                <h3 className="font-display mt-0.5 truncate text-[16.5px] font-bold tracking-tight text-[#111827] group-hover:text-[#0D4A3E]">
                  {project.title}
                </h3>
                <p className="truncate text-[11.5px] font-medium text-[#374151]">
                  {project.subtitle}
                </p>
              </div>

              <StampIllustration projectId={project.id} />
            </div>

            <div className="mt-2.5 border-t border-[#E5E7EB] pt-2">
              <p className="line-clamp-2 text-[11px] font-medium leading-snug text-[#4B5563]">
                {project.wheelHighlight}
              </p>
            </div>
          </div>

          <div className="mt-auto flex items-center justify-between gap-2 pt-3">
            <div className="flex min-w-0 flex-wrap gap-1 sm:flex-nowrap sm:overflow-hidden">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="shrink-0 whitespace-nowrap rounded-full border border-[#E5E7EB] bg-[#FAF9F6] px-2 py-0.5 text-[10px] font-normal text-[#6B7280]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="inline-flex shrink-0 items-center gap-0.5 text-[10px] font-semibold text-[#0D4A3E] opacity-85 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100">
              <span>Inspect</span>
              <ArrowUpRight className="h-3 w-3" />
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

export function ProjectWheel({ projects, onSelectProject }: ProjectWheelProps) {
  const [angleDeg, setAngleDeg] = useState(0);
  const pausedRef = useRef(false);
  const [isPaused, setIsPaused] = useState(false);

  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const scrollRafRef = useRef<number>(0);
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);

  const orderedProjects = [...projects].sort(
    (a, b) => a.wheelOrder - b.wheelOrder
  );

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let animId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!pausedRef.current) {
        // Gentle orbital rotation: ~5.5 degrees per second
        setAngleDeg((prev) => (prev + dt * 5.5) % 360);
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current) cancelAnimationFrame(scrollRafRef.current);
    };
  }, []);

  const handlePause = () => {
    pausedRef.current = true;
    setIsPaused(true);
  };

  const handleResume = () => {
    pausedRef.current = false;
    setIsPaused(false);
  };

  const handleMobileScroll = () => {
    if (scrollRafRef.current) return;
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = 0;
      const track = mobileTrackRef.current;
      if (!track) return;

      const centerX = track.scrollLeft + track.clientWidth / 2;
      const cards = track.querySelectorAll<HTMLElement>('[data-mobile-card]');
      let bestIdx = 0;
      let bestDist = Infinity;

      cards.forEach((card, idx) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(centerX - cardCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveMobileIndex(bestIdx);
    });
  };

  const scrollToCard = (idx: number) => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const targetCard = track.querySelectorAll<HTMLElement>('[data-mobile-card]')[idx];
    if (!targetCard) return;

    const targetLeft =
      targetCard.offsetLeft - (track.clientWidth - targetCard.offsetWidth) / 2;
    track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    setActiveMobileIndex(idx);
  };

  return (
    <div className="mt-8">
      {/* Desktop & Tablet Circular Rotating Orbital Wheel (sm: and up) */}
      <div
        style={{ contain: 'layout paint', transform: 'translateZ(0)' }}
        className="relative mx-auto hidden h-[520px] w-full max-w-[920px] select-none sm:block md:h-[640px] lg:h-[690px]"
      >
        {/* Concentric Architectural Rings SVG (Center stays completely open & clean) */}
        <svg
          viewBox="0 0 800 800"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {/* Outer faint dashed ring */}
          <circle
            cx="400"
            cy="400"
            r="355"
            fill="none"
            stroke="#D1D5DB"
            strokeWidth="1"
            strokeDasharray="4 5"
          />
          {/* Main emerald orbital track */}
          <circle
            cx="400"
            cy="400"
            r="275"
            fill="none"
            stroke="#0D4A3E"
            strokeWidth="1.5"
            strokeOpacity="0.45"
          />
          {/* Middle thin ring */}
          <circle
            cx="400"
            cy="400"
            r="205"
            fill="none"
            stroke="#9CA3AF"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          {/* Inner dashed ring (open center) */}
          <circle
            cx="400"
            cy="400"
            r="138"
            fill="none"
            stroke="#D1D5DB"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Subtle cardinal ticks */}
          <line x1="400" y1="28" x2="400" y2="54" stroke="#9CA3AF" strokeWidth="1.2" />
          <line x1="400" y1="746" x2="400" y2="772" stroke="#9CA3AF" strokeWidth="1.2" />
          <line x1="28" y1="400" x2="54" y2="400" stroke="#9CA3AF" strokeWidth="1.2" />
          <line x1="746" y1="400" x2="772" y2="400" stroke="#9CA3AF" strokeWidth="1.2" />

          {/* Rotating orbital accent nodes */}
          <g transform={`rotate(${angleDeg} 400 400)`}>
            <circle cx="400" cy="45" r="5" fill="#0D4A3E" />
            <circle cx="718" cy="245" r="4.5" fill="#EA580C" />
            <circle cx="620" cy="685" r="5" fill="#0D4A3E" />
            <circle cx="155" cy="645" r="4.5" fill="#EA580C" />
            <circle cx="95" cy="220" r="4" fill="#9CA3AF" />
          </g>
        </svg>

        {/* 5 Orbiting Stamp Cards (Counter-kept horizontal & upright for crisp readability) */}
        {orderedProjects.map((project, idx) => {
          const baseAngle = -90 + idx * (360 / orderedProjects.length);
          const rad = ((baseAngle + angleDeg) * Math.PI) / 180;
          // Elliptical-balanced radius within the wheel container
          const rx = 34; // % horizontally
          const ry = 35; // % vertically
          const leftPct = 50 + rx * Math.cos(rad);
          const topPct = 50 + ry * Math.sin(rad);

          return (
            <div
              key={project.id}
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className="absolute z-10 flex h-[220px] w-[225px] flex-col md:h-[230px] md:w-[275px] lg:h-[235px] lg:w-[295px]"
            >
              <StampCard
                project={project}
                onClick={() => onSelectProject(project)}
                onPause={handlePause}
                onResume={handleResume}
              />
            </div>
          );
        })}

        {/* Subtle status hint in bottom-right corner */}
        <div className="pointer-events-none absolute right-2 bottom-2 font-mono text-[10.5px] text-[#6B7280]">
          {isPaused ? 'Paused on focus · Click stamp to open' : 'Orbiting · Hover a stamp to pause'}
        </div>
      </div>

      {/* Mobile (< 640px) Horizontal Snap-Scroll Peek Carousel */}
      <div className="sm:hidden">
        <div
          ref={mobileTrackRef}
          onScroll={handleMobileScroll}
          className="no-scrollbar -mx-5 flex overflow-x-auto snap-x snap-mandatory gap-4 px-5 pb-4"
        >
          {orderedProjects.map((project) => (
            <div
              key={project.id}
              data-mobile-card={project.id}
              className="flex min-h-[220px] w-[85vw] shrink-0 snap-center flex-col"
            >
              <StampCard
                project={project}
                onClick={() => onSelectProject(project)}
                onPause={handlePause}
                onResume={handleResume}
              />
            </div>
          ))}
        </div>

        {/* Minimal Emerald #0D4A3E Pagination Dots + Counter */}
        <div className="mt-1 flex items-center justify-between px-0.5">
          <div className="flex items-center gap-1.5">
            {orderedProjects.map((project, idx) => {
              const active = idx === activeMobileIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => scrollToCard(idx)}
                  aria-label={`View ${project.title} (${idx + 1} of ${orderedProjects.length})`}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    active
                      ? 'w-6 bg-[#0D4A3E]'
                      : 'w-2 bg-[#D1D5DB] hover:bg-[#9CA3AF]'
                  }`}
                />
              );
            })}
          </div>

          <span className="font-mono text-[11px] font-semibold text-[#0D4A3E]">
            {activeMobileIndex + 1} / {orderedProjects.length}
          </span>
        </div>
      </div>
    </div>
  );
}
