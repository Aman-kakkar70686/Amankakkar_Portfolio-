import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { PixelAvatar } from './PixelAvatar';

interface NavbarProps {
  onOpenContact: () => void;
}

export function Navbar({ onOpenContact }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E7EB]/90 bg-[#FAF9F6]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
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

        {/* Center Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-[14px] font-medium text-[#4B5563] md:flex"
        >
          <a
            href="#projects"
            className="transition-colors hover:text-[#0D4A3E]"
          >
            Projects
          </a>
          <a
            href="#experience"
            className="transition-colors hover:text-[#0D4A3E]"
          >
            Experience
          </a>
          <a
            href="#education"
            className="transition-colors hover:text-[#0D4A3E]"
          >
            Education
          </a>
          <a
            href="#about"
            className="transition-colors hover:text-[#0D4A3E]"
          >
            About
          </a>
        </nav>

        {/* Right CTA */}
        <button
          type="button"
          onClick={onOpenContact}
          className="inline-flex items-center gap-1 rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#111827] transition-all hover:border-[#0D4A3E] hover:bg-[#0D4A3E] hover:text-white cursor-pointer"
        >
          <span>Get in touch</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Mobile Navigation Strip */}
      <nav
        aria-label="Mobile navigation"
        className="flex items-center justify-center gap-6 border-t border-[#E5E7EB]/70 bg-[#FAF9F6] px-5 py-2 text-xs font-medium text-[#4B5563] md:hidden"
      >
        <a href="#projects" className="hover:text-[#0D4A3E]">
          Projects
        </a>
        <a href="#experience" className="hover:text-[#0D4A3E]">
          Experience
        </a>
        <a href="#education" className="hover:text-[#0D4A3E]">
          Education
        </a>
        <a href="#about" className="hover:text-[#0D4A3E]">
          About
        </a>
      </nav>
    </header>
  );
}
