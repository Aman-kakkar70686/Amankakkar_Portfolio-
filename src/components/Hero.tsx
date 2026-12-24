import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  CandyCaneIcon,
  OrnamentIcon,
  PineTreeIcon,
  SnowflakeIcon,
} from './ChristmasAccents';
import { PortfolioAssistant } from './PortfolioAssistant';

interface HeroProps {
  assistantInputRef: React.RefObject<HTMLInputElement | null>;
  onDownloadResume: () => void;
  onOpenContact: (prefillBrief?: string) => void;
}

export function Hero({
  assistantInputRef,
  onDownloadResume,
  onOpenContact,
}: HeroProps) {
  return (
    <section className="relative overflow-x-clip bg-transparent">
      {/* Visible Editorial Holiday Accents in Hero Whitespace */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-5 hidden flex-col items-center opacity-60 md:flex"
      >
        <span className="h-9 w-[1px] bg-[#9CA3AF]/60" />
        <OrnamentIcon className="-mt-1 h-7 w-7" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-6 hidden flex-col items-center opacity-60 md:flex"
      >
        <span className="h-11 w-[1px] bg-[#9CA3AF]/60" />
        <OrnamentIcon className="-mt-1 h-7 w-7" />
      </div>

      {/* Scattered Crisp Snowflakes in Open Margins (clear of copy/buttons) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-8 left-16 hidden opacity-55 lg:block"
      >
        <SnowflakeIcon className="h-4 w-4" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-5 hidden opacity-50 xl:block"
      >
        <SnowflakeIcon className="h-3.5 w-3.5" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-20 hidden opacity-55 lg:block"
      >
        <SnowflakeIcon className="h-4 w-4" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-1/2 hidden opacity-50 lg:block"
      >
        <SnowflakeIcon className="h-3.5 w-3.5" />
      </div>

      {/* Minimal Pine Tree + Candy Cane Tucked in Bottom-Left Margin */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-5 hidden items-end gap-1.5 opacity-55 lg:flex"
      >
        <PineTreeIcon className="h-7 w-7" />
        <CandyCaneIcon className="h-5 w-5 rotate-12" />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:py-20">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-[#4B5563] uppercase">
            <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
            <span>{PORTFOLIO_DATA.eyebrow}</span>
          </div>

          <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-[#111827] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
            {PORTFOLIO_DATA.name}
          </h1>

          <p className="mt-4 max-w-xl text-xl font-medium leading-snug tracking-tight text-[#1F2937] sm:text-[1.4rem]">
            {PORTFOLIO_DATA.subtitle}
          </p>

          <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#4B5563]">
            {PORTFOLIO_DATA.bio}
          </p>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0D4A3E] px-5 py-2.5 text-[14px] font-medium text-white shadow-sm transition-colors hover:bg-[#09362D]"
            >
              <span>Explore selected work</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D1D5DB] bg-white px-5 py-2.5 text-[14px] font-medium text-[#111827] transition-colors hover:border-[#0D4A3E] hover:text-[#0D4A3E] cursor-pointer"
            >
              <span>Download résumé</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Bottom Metadata Row */}
          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#DEDBD2] pt-6 sm:grid-cols-2">
            {PORTFOLIO_DATA.heroMeta.map((item) => (
              <div key={item.label}>
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#6B7280] uppercase">
                  {item.label}
                </p>
                <p className="mt-1 text-[14px] font-medium text-[#111827]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Portfolio Assistant */}
        <div className="lg:col-span-5">
          <PortfolioAssistant
            inputRef={assistantInputRef}
            onOpenContact={onOpenContact}
          />
        </div>
      </div>
    </section>
  );
}
