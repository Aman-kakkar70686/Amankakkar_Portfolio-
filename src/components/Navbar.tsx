import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { PixelAvatar } from './PixelAvatar';

interface NavbarProps {
  onOpenContact: () => void;
}

type SectionId = 'projects' | 'experience' | 'education' | 'about';

const NAV_ITEMS: { id: SectionId; label: string; href: string }[] = [
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'about', label: 'About', href: '#about' },
];

export function Navbar({ onOpenContact }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);

  // Frosted glass header state on scroll
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 12);
      if (y < 140) {
        setActiveSection(null);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lightweight IntersectionObserver scroll-spy
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const visibleRatios = new Map<SectionId, number>();
    const elements: { id: SectionId; el: HTMLElement }[] = [];

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) elements.push({ id: item.id, el });
    }
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 140) {
          setActiveSection(null);
          return;
        }

        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(id);
          }
        }

        if (visibleRatios.size > 0) {
          let bestId: SectionId | null = null;
          let bestRatio = -1;
          for (const item of NAV_ITEMS) {
            const ratio = visibleRatios.get(item.id);
            if (ratio !== undefined && ratio > bestRatio) {
              bestRatio = ratio;
              bestId = item.id;
            }
          }
          if (bestId) setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-22% 0px -52% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    for (const { el } of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <header
      style={{ transform: 'translateZ(0)' }}
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        isScrolled
          ? 'border-b border-[#E5E7EB]/80 bg-[#FAF9F6]/92 backdrop-blur-[3px] shadow-[0_1px_10px_-4px_rgba(17,24,39,0.06)]'
          : 'border-b border-transparent bg-[#FAF9F6]/95'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-8">
        {/* Left: PixelAvatar head logo + Aman Kakkar */}
        <a
          href="#"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#111827] transition-opacity hover:opacity-85"
        >
          <PixelAvatar
            variant="head"
            alt="Aman Kakkar brand logo"
            className="h-9 w-9 transition-transform group-hover:scale-[1.05]"
          />
          <span className="text-[15px] font-semibold tracking-[-0.01em]">
            {PORTFOLIO_DATA.name}
          </span>
        </a>

        {/* Center Links with Scroll-Spy Indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-[14px] md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-1 transition-colors ${
                  isActive
                    ? 'font-medium text-[#0D4A3E]'
                    : 'font-normal text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#0D4A3E] transition-all duration-200 ${
                    isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right CTA */}
        <button
          type="button"
          onClick={onOpenContact}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#D1D5DB] bg-white/90 px-3.5 py-1.5 text-[13px] font-medium text-[#111827] transition-all hover:border-[#0D4A3E] hover:bg-[#0D4A3E] hover:text-white cursor-pointer"
        >
          <span>Get in touch</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Compact Mobile Navigation Strip */}
      <nav
        aria-label="Mobile navigation"
        className={`flex items-center justify-center gap-5 border-t px-4 py-2 text-xs transition-colors duration-200 md:hidden ${
          isScrolled ? 'border-[#E5E7EB]/60 bg-transparent' : 'border-[#E5E7EB]/50 bg-transparent'
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              className={`relative pb-1 transition-colors ${
                isActive
                  ? 'font-medium text-[#0D4A3E]'
                  : 'font-normal text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className={`absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#0D4A3E] transition-all duration-200 ${
                  isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                }`}
              />
            </a>
          );
        })}
      </nav>
    </header>
  );
}
