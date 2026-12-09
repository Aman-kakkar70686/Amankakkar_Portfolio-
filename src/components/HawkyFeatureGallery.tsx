import { useState } from 'react';
import { ArrowUpRight, Monitor } from 'lucide-react';

interface HawkyFeature {
  id: string;
  label: string;
  src: string;
  caption: string;
  tag: string;
}

const HAWKY_FEATURES: HawkyFeature[] = [
  {
    id: 'dashboard',
    label: 'Executive Overview',
    src: '/image/hawky/hawky-dashboard.png',
    caption:
      'Command workspace reconciling ₹38.0 Cr revenue, 30.0% return rate, 9.0% contribution margin, and 300 stuck reverse-QC units.',
    tag: 'COMMAND CENTER',
  },
  {
    id: 'net-roas',
    label: 'True Net-ROAS',
    src: '/image/hawky/hawky-net-roas.png',
    caption:
      'Exposes the gap between Meta Reported ROAS (4.9x) and True Net-ROAS (1.8x) after deducting warehouse returns, paired with Freshdesk NLP causes.',
    tag: 'ATTRIBUTION',
  },
  {
    id: 'creative-guardrail',
    label: 'Creative Guardrail',
    src: '/image/hawky/hawky-creative-guardrail.png',
    caption:
      'Pre-launch AI guardrail comparing ad copy and reel LUTs against Shopify Product Truth to flag 16" vs. 15.6" laptop spec mismatches.',
    tag: 'FDE AI VALIDATOR',
  },
  {
    id: 'return-interception',
    label: 'Return Interception',
    src: '/image/hawky/hawky-return-interception.png',
    caption:
      'Customer retention portal replacing generic return dropdowns with 1-click diagnostic resolution flows (41.8% deflection rate).',
    tag: 'CX RETENTION',
  },
  {
    id: 'architecture',
    label: 'Data Pipeline',
    src: '/image/hawky/hawky-architecture.png',
    caption:
      'Multi-source FDE architecture stitching Shopify, Unicommerce, Warehouse QC Google Sheets, Freshdesk NLP, and Meta CAPI.',
    tag: '5-SOURCE SYNC',
  },
];

export function HawkyFeatureGallery() {
  const [activeId, setActiveId] = useState<string>(HAWKY_FEATURES[0].id);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const active =
    HAWKY_FEATURES.find((f) => f.id === activeId) ?? HAWKY_FEATURES[0];

  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-xs sm:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-[#0D4A3E] uppercase">
          <Monitor className="h-3.5 w-3.5 text-[#EA580C]" />
          <span>LIVE PROTOTYPE FEATURE GALLERY</span>
        </div>

        <a
          href="https://breltz-hawky-fde.netlify.app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#0D4A3E] hover:underline"
        >
          <span>breltz-hawky-fde.netlify.app</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>

      {/* Feature Switcher Pills */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {HAWKY_FEATURES.map((feat) => {
          const isSelected = feat.id === active.id;
          return (
            <button
              key={feat.id}
              type="button"
              onClick={() => setActiveId(feat.id)}
              className={`rounded-lg border px-3 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                isSelected
                  ? 'border-[#0D4A3E] bg-[#0D4A3E] text-white'
                  : 'border-[#E5E7EB] bg-[#FAF9F6] text-[#374151] hover:border-[#0D4A3E]/50'
              }`}
            >
              {feat.label}
            </button>
          );
        })}
      </div>

      {/* Full-Size Preview Stage */}
      <div className="mt-4 overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#FAF9F6]">
        <div className="aspect-[16/10] w-full bg-[#141922]">
          {failedIds[active.id] ? (
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-white/80">
              <p className="font-mono text-xs font-semibold text-[#F97316]">
                Preview unavailable: {active.src}
              </p>
              <p className="mt-1 text-xs text-white/65">{active.caption}</p>
            </div>
          ) : (
            <img
              src={active.src}
              alt={`${active.label} — Hawky.ai × Breltz Bags prototype`}
              loading="lazy"
              onError={() =>
                setFailedIds((prev) => ({ ...prev, [active.id]: true }))
              }
              className="h-full w-full object-cover object-top"
            />
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E7EB] bg-white px-4 py-2.5">
          <p className="text-[12.5px] leading-snug text-[#374151]">
            {active.caption}
          </p>
          <span className="shrink-0 rounded-md bg-[#FAF9F6] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0D4A3E]">
            {active.tag}
          </span>
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div className="mt-3 grid grid-cols-5 gap-2">
        {HAWKY_FEATURES.map((feat) => {
          const isSelected = feat.id === active.id;
          return (
            <button
              key={feat.id}
              type="button"
              onClick={() => setActiveId(feat.id)}
              aria-label={`Select ${feat.label}`}
              className={`overflow-hidden rounded-lg border transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#0D4A3E] ring-2 ring-[#0D4A3E]/30'
                  : 'border-[#E5E7EB] opacity-75 hover:border-[#9CA3AF] hover:opacity-100'
              }`}
            >
              <div className="aspect-[16/10] w-full bg-[#FAF9F6]">
                <img
                  src={feat.src}
                  alt={feat.label}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
