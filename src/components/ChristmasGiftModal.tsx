import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ChristmasCardModal } from './ChristmasCardModal';

export function ChristmasGiftTrigger() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 768px)').matches
      : false
  );
  const [open, setOpen] = useState(false);
  const [flashing, setFlashing] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const openTimerRef = useRef<number | null>(null);
  const flashTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(min-width: 768px)');
    const update = () => {
      setIsDesktop(mql.matches);
      if (!mql.matches) {
        setOpen(false);
        setFlashing(false);
      }
    };
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) window.clearTimeout(openTimerRef.current);
      if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current);
    };
  }, []);

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PORTFOLIO_DATA.email
  )}&su=${encodeURIComponent('Holiday Hello — AI Product Role')}&body=${encodeURIComponent(
    'Hi Aman,\n\nSaw your portfolio and wanted to connect about an AI Product opportunity.\n'
  )}`;

  const handleOpenGift = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setOpen(true);
      return;
    }

    if (openTimerRef.current !== null) window.clearTimeout(openTimerRef.current);
    if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current);

    setFlashing(true);
    openTimerRef.current = window.setTimeout(() => {
      setOpen(true);
    }, 180);
    flashTimerRef.current = window.setTimeout(() => {
      setFlashing(false);
    }, 430);
  };

  const handleExploreWork = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenGmailCompose = () => {
    window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer');
  };

  if (!isDesktop || (dismissed && !open && !flashing)) {
    return null;
  }

  return (
    <>
      {/* Standalone Tactile 3D/SVG Christmas Gift Box (No Text) */}
      {!dismissed && (
        <div className="animate-gift-drop fixed right-5 bottom-5 z-40">
          <div className="animate-gift-shake group relative">
            <button
              type="button"
              onClick={handleOpenGift}
              aria-label="Open Christmas Eve gift card"
              className="relative flex h-[52px] w-[52px] items-center justify-center rounded-xl transition-transform duration-200 hover:scale-110 focus:outline-none cursor-pointer"
            >
              <svg
                viewBox="0 0 64 64"
                className="h-[52px] w-[52px] drop-shadow-[0_10px_18px_rgba(13,74,62,0.32)]"
                aria-hidden="true"
              >
                {/* Ground shadow */}
                <ellipse cx="32" cy="59" rx="19" ry="3.2" fill="rgba(17,24,39,0.22)" />

                {/* Gift box base (#0D4A3E front + #09362D shaded right face) */}
                <rect x="11" y="27" width="42" height="29" rx="3.5" fill="#0D4A3E" />
                <path
                  d="M44 27 H49.5 A3.5 3.5 0 0 1 53 30.5 V52.5 A3.5 3.5 0 0 1 49.5 56 H44 Z"
                  fill="#09362D"
                />

                {/* Vertical Terracotta Ribbon (#C2410C) */}
                <rect x="28" y="27" width="8" height="29" fill="#C2410C" />
                {/* Horizontal Ribbon Accent */}
                <rect x="11" y="38" width="42" height="6" fill="#C2410C" opacity="0.92" />
                <rect x="28" y="38" width="8" height="6" fill="#EA580C" />

                {/* Gift Box Lid */}
                <rect x="8.5" y="19" width="47" height="10" rx="2.8" fill="#115E4F" />
                <rect x="8.5" y="26.5" width="47" height="2.5" fill="rgba(9,54,45,0.45)" />
                <rect x="28" y="19" width="8" height="10" fill="#C2410C" />

                {/* Sculpted Terracotta Bow */}
                <path
                  d="M32 19 C24 19, 17 15.5, 19 10.5 C20.8 6.5, 28 10.5, 32 18 Z"
                  fill="#EA580C"
                />
                <path
                  d="M32 19 C40 19, 47 15.5, 45 10.5 C43.2 6.5, 36 10.5, 32 18 Z"
                  fill="#C2410C"
                />
                <circle cx="32" cy="18.2" r="3.4" fill="#FAF9F6" stroke="#C2410C" strokeWidth="1.6" />
              </svg>
            </button>

            {/* Subtle Hover-Only Dismiss Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setDismissed(true);
              }}
              aria-label="Hide gift box"
              title="Hide gift box"
              className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-white/40 bg-[#111827]/85 text-white opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100 hover:bg-[#111827] cursor-pointer"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}

      {/* Radial White / Warm-Gold Flash-Light Burst */}
      {flashing && (
        <div
          aria-hidden="true"
          className="animate-gift-flash pointer-events-none fixed inset-0 z-50"
          style={{
            transformOrigin: 'calc(100% - 46px) calc(100% - 46px)',
            background:
              'radial-gradient(circle at calc(100% - 46px) calc(100% - 46px), rgba(255, 250, 224, 0.96) 0%, rgba(253, 230, 138, 0.72) 26%, rgba(255, 255, 255, 0.38) 56%, transparent 82%)',
          }}
        />
      )}

      {/* Luxury Editorial Printed-Card Modal */}
      <ChristmasCardModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onExploreWork={handleExploreWork}
        onOpenGmailCompose={handleOpenGmailCompose}
      />
    </>
  );
}
