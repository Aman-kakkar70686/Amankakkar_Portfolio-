import React, { useEffect, useRef, useState } from "react";
import { RotateCw, X } from "lucide-react";

interface ChristmasCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExploreWork: () => void;
  onOpenGmailCompose: () => void;
}

function TopHollyGarland({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Left leafy gold sprig */}
      <path
        d="M24 10 C60 5, 108 15, 152 10"
        stroke="#B88A3B"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M44 8 C39 3, 47 2, 50 7 C46 9, 45 9, 44 8 Z"
        fill="#B88A3B"
        opacity="0.9"
      />
      <path
        d="M72 11 C67 16, 75 17, 78 12 C74 10, 73 10, 72 11 Z"
        fill="#B88A3B"
        opacity="0.85"
      />
      <path
        d="M104 9 C99 4, 107 3, 110 8 C106 10, 105 10, 104 9 Z"
        fill="#B88A3B"
        opacity="0.9"
      />
      <path
        d="M132 11 C127 16, 135 17, 138 12 C134 10, 133 10, 132 11 Z"
        fill="#B88A3B"
        opacity="0.85"
      />

      {/* Right leafy gold sprig */}
      <path
        d="M208 10 C252 15, 300 5, 336 10"
        stroke="#B88A3B"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M228 11 C225 16, 233 17, 234 12 C231 10, 230 10, 228 11 Z"
        fill="#B88A3B"
        opacity="0.85"
      />
      <path
        d="M256 9 C253 4, 261 3, 262 8 C259 10, 258 10, 256 9 Z"
        fill="#B88A3B"
        opacity="0.9"
      />
      <path
        d="M288 11 C285 16, 293 17, 294 12 C291 10, 290 10, 288 11 Z"
        fill="#B88A3B"
        opacity="0.85"
      />
      <path
        d="M316 8 C313 3, 321 2, 322 7 C319 9, 318 9, 316 8 Z"
        fill="#B88A3B"
        opacity="0.9"
      />

      {/* Center gold star & holly berry clusters */}
      <path
        d="M180 3.5 L181.6 7.8 L186 9.5 L181.6 11.2 L180 15.5 L178.4 11.2 L174 9.5 L178.4 7.8 Z"
        fill="#D4AF37"
      />
      <circle cx="164" cy="9.5" r="2.2" fill="#991B1B" />
      <circle cx="168.5" cy="11.5" r="1.8" fill="#C2410C" />
      <circle cx="196" cy="9.5" r="2.2" fill="#991B1B" />
      <circle cx="191.5" cy="11.5" r="1.8" fill="#C2410C" />
      <circle cx="88" cy="10" r="1.9" fill="#991B1B" />
      <circle cx="92" cy="8.2" r="1.5" fill="#C2410C" />
      <circle cx="272" cy="10" r="1.9" fill="#991B1B" />
      <circle cx="268" cy="8.2" r="1.5" fill="#C2410C" />
    </svg>
  );
}

function GoldSnowflake({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g
        stroke="#B88A3B"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.65"
      >
        <line x1="14" y1="3" x2="14" y2="25" />
        <line x1="4.5" y1="8.5" x2="23.5" y2="19.5" />
        <line x1="23.5" y1="8.5" x2="4.5" y2="19.5" />
        <path d="M11.5 5.5 L14 8 L16.5 5.5" />
        <path d="M11.5 22.5 L14 20 L16.5 22.5" />
        <path d="M6.2 12 L9.2 11.2 L8.4 8.2" />
        <path d="M19.6 19.8 L18.8 16.8 L21.8 16" />
        <path d="M19.6 8.2 L18.8 11.2 L21.8 12" />
        <path d="M6.2 16 L9.2 16.8 L8.4 19.8" />
      </g>
    </svg>
  );
}

function HollySprig({
  className = "",
  flipped = false,
}: {
  className?: string;
  flipped?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 44 30"
      fill="none"
      aria-hidden="true"
      className={className}
      style={flipped ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M16 14 C10 8, 4 10, 3 16 C8 17, 12 18, 16 14 Z"
        fill="#0D4A3E"
        opacity="0.88"
      />
      <path
        d="M19 15 C22 7, 30 6, 35 12 C29 15, 24 17, 19 15 Z"
        fill="#156152"
        opacity="0.92"
      />
      <path
        d="M18 16 C23 19, 26 25, 22 28 C17 25, 15 21, 18 16 Z"
        fill="#0D4A3E"
        opacity="0.82"
      />
      <circle cx="17" cy="14" r="2.7" fill="#991B1B" />
      <circle cx="21" cy="16.2" r="2.3" fill="#C2410C" />
      <circle cx="16.5" cy="17.8" r="2.1" fill="#991B1B" />
      <circle cx="16.3" cy="13.2" r="0.7" fill="#FAF9F6" opacity="0.75" />
    </svg>
  );
}

function DecoratedChristmasTree({
  className = "",
  flipped = false,
}: {
  className?: string;
  flipped?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 92 110"
      fill="none"
      aria-hidden="true"
      className={className}
      style={flipped ? { transform: "scaleX(-1)" } : undefined}
    >
      {/* Gold star on top */}
      <path
        d="M46 4 L48.3 9.4 L54 9.8 L49.5 13.4 L50.9 19 L46 15.8 L41.1 19 L42.5 13.4 L38 9.8 L43.7 9.4 Z"
        fill="#D4AF37"
      />

      {/* Base emerald tree layers */}
      <polygon points="46,16 25,44 67,44" fill="#0D4A3E" />
      <polygon points="46,31 19,65 73,65" fill="#0D4A3E" />
      <polygon points="46,48 12,86 80,86" fill="#0D4A3E" />

      {/* Highlight emerald right-half layers */}
      <polygon points="46,16 46,44 67,44" fill="#156152" />
      <polygon points="46,31 46,65 73,65" fill="#156152" />
      <polygon points="46,48 46,86 80,86" fill="#156152" />

      {/* Subtle gold garland swoops */}
      <path
        d="M34 39 Q46 45 58 39"
        stroke="#D4AF37"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M27 59 Q46 66 65 59"
        stroke="#D4AF37"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M20 79 Q46 87 72 79"
        stroke="#D4AF37"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Glowing ornament dots */}
      <circle cx="42" cy="31" r="2.2" fill="#D4AF37" />
      <circle cx="52" cy="36" r="2.2" fill="#C2410C" />
      <circle cx="35" cy="51" r="2.4" fill="#C2410C" />
      <circle cx="48" cy="49" r="2.1" fill="#FAF9F6" />
      <circle cx="58" cy="56" r="2.4" fill="#D4AF37" />
      <circle cx="29" cy="72" r="2.5" fill="#D4AF37" />
      <circle cx="44" cy="69" r="2.4" fill="#C2410C" />
      <circle cx="56" cy="74" r="2.2" fill="#FAF9F6" />
      <circle cx="65" cy="76" r="2.4" fill="#C2410C" />

      {/* Tree trunk */}
      <rect x="41.5" y="86" width="9" height="12" rx="1.5" fill="#6F4E37" />

      {/* Two tiny wrapped gift boxes at the base */}
      <g>
        <rect x="20" y="89" width="14" height="11" rx="1.5" fill="#991B1B" />
        <rect x="26" y="89" width="2.2" height="11" fill="#D4AF37" />
        <rect x="20" y="93.5" width="14" height="2" fill="#D4AF37" />
      </g>
      <g>
        <rect x="57" y="91" width="13" height="9" rx="1.5" fill="#B88A3B" />
        <rect x="62.5" y="91" width="2" height="9" fill="#0D4A3E" />
        <rect x="57" y="94.5" width="13" height="1.8" fill="#0D4A3E" />
      </g>
    </svg>
  );
}

function GoldRibbonBowDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <line
        x1="12"
        y1="14"
        x2="68"
        y2="14"
        stroke="#B88A3B"
        strokeWidth="1"
        opacity="0.5"
      />
      <line
        x1="112"
        y1="14"
        x2="168"
        y2="14"
        stroke="#B88A3B"
        strokeWidth="1"
        opacity="0.5"
      />
      {/* Left & right bow loops */}
      <path
        d="M88 14 C79 6, 72 8, 74 14 C76 19, 82 18, 88 14 Z"
        stroke="#B88A3B"
        strokeWidth="1.4"
        fill="#D4AF37"
        fillOpacity="0.22"
      />
      <path
        d="M92 14 C101 6, 108 8, 106 14 C104 19, 98 18, 92 14 Z"
        stroke="#B88A3B"
        strokeWidth="1.4"
        fill="#D4AF37"
        fillOpacity="0.22"
      />
      {/* Ribbon tails */}
      <path
        d="M88 16 L81 24"
        stroke="#B88A3B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M92 16 L99 24"
        stroke="#B88A3B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Center knot */}
      <circle cx="90" cy="14" r="3" fill="#B88A3B" />
    </svg>
  );
}

export const ChristmasCardModal: React.FC<ChristmasCardModalProps> = ({
  isOpen,
  onClose,
  onExploreWork,
  onOpenGmailCompose,
}) => {
  const [rotationDeg, setRotationDeg] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const cardWidthRef = useRef(480);
  const dragStartXRef = useRef(0);
  const dragStartRotRef = useRef(0);
  const currentRotRef = useRef(0);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    if (!isOpen) return;
    setRotationDeg(0);
    currentRotRef.current = 0;
    setIsDragging(false);
    isDraggingRef.current = false;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isFlipped = Math.abs(rotationDeg) >= 90;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    cardWidthRef.current = Math.max(
      e.currentTarget.getBoundingClientRect().width,
      280
    );
    dragStartXRef.current = e.clientX;
    dragStartRotRef.current = currentRotRef.current;
    isDraggingRef.current = true;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - dragStartXRef.current;
    const deltaDeg = (deltaX / cardWidthRef.current) * 180;
    const next = Math.max(-180, Math.min(180, dragStartRotRef.current + deltaDeg));
    currentRotRef.current = next;
    setRotationDeg(next);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    isDraggingRef.current = false;
    setIsDragging(false);

    const startWasFront = Math.abs(dragStartRotRef.current) < 90;
    const moved = currentRotRef.current - dragStartRotRef.current;
    const threshold = 180 * 0.35; // 63deg (35% threshold)

    let target = startWasFront ? 0 : dragStartRotRef.current >= 0 ? 180 : -180;
    if (startWasFront) {
      if (moved >= threshold) target = 180;
      else if (moved <= -threshold) target = -180;
      else target = 0;
    } else {
      if (Math.abs(currentRotRef.current) <= 180 - threshold) target = 0;
    }

    currentRotRef.current = target;
    setRotationDeg(target);
  };

  const handleToggleFlip = () => {
    const next = isFlipped ? 0 : 180;
    currentRotRef.current = next;
    setRotationDeg(next);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="christmas-card-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-lg animate-xmas-card-pop"
        style={{ perspective: "1400px" }}
      >
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className={`relative w-full select-none touch-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateY(${rotationDeg}deg)`,
            transition: isDragging
              ? "none"
              : "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* FRONT FACE */}
          <div
            className="relative w-full p-2.5 sm:p-3 bg-[#0D4A3E] rounded-2xl shadow-[0_24px_70px_rgba(13,74,62,0.28)]"
            style={{ backfaceVisibility: "hidden" }}
          >
            {/* Gold & holly garland strip inside the top emerald bar */}
            <div className="flex items-center justify-center pb-1.5 pointer-events-none">
              <TopHollyGarland className="w-full max-w-[340px] h-4" />
            </div>

            {/* Inner Cream/Ivory Card Surface */}
            <div className="relative overflow-hidden bg-[#FAF9F6] rounded-xl border-2 border-[#B88A3B] px-6 sm:px-9 pt-8 pb-7">
              {/* Warm radial parchment wash */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.7),rgba(244,237,222,0.55))]"
              />

              {/* Inner gold hairline frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 border border-[#B88A3B]/45 rounded-lg"
              />

              {/* Upper-left holly & snowflake */}
              <HollySprig className="pointer-events-none absolute top-3 left-3 w-9 h-6" />
              <GoldSnowflake className="pointer-events-none absolute top-9 left-7 w-5 h-5" />

              {/* Upper-right holly & snowflake (tucked cleanly beside controls) */}
              <HollySprig
                flipped
                className="pointer-events-none absolute top-11 right-3.5 w-8 h-5"
              />
              <GoldSnowflake className="pointer-events-none absolute top-3.5 right-20 w-5 h-5" />

              {/* Top-right flip & close controls */}
              <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleToggleFlip}
                  aria-label="Flip holiday card"
                  title="Flip card"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#B88A3B]/40 bg-[#FAF9F6]/90 text-[#0D4A3E] hover:bg-[#0D4A3E]/10 transition-colors cursor-pointer"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close holiday card"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#B88A3B]/40 bg-[#FAF9F6]/90 text-[#6B7280] hover:text-[#111827] hover:bg-[#0D4A3E]/10 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Bottom corner decorated Christmas trees */}
              <DecoratedChristmasTree className="pointer-events-none absolute bottom-2 left-2.5 w-16 h-20 opacity-95" />
              <DecoratedChristmasTree
                flipped
                className="pointer-events-none absolute bottom-2 right-2.5 w-16 h-20 opacity-95"
              />

              {/* Centered Editorial Printed-Card Content */}
              <div className="relative z-10 text-center pt-1 pb-2">
                <div className="inline-flex items-center justify-center gap-2 mb-3">
                  <span className="h-[1px] w-5 bg-[#B88A3B]/60" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0D4A3E] font-medium">
                    CHRISTMAS EVE · UNWRAPPED
                  </p>
                  <span className="h-[1px] w-5 bg-[#B88A3B]/60" />
                </div>

                <p className="text-sm italic text-[#991B1B] font-medium leading-relaxed max-w-sm mx-auto mb-2.5">
                  Plot twist: your best holiday gift isn&apos;t under the tree—it&apos;s
                  in production.
                </p>

                <h3
                  id="christmas-card-title"
                  className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827] mb-3"
                >
                  Good call hiring Aman.
                </h3>

                <p className="text-sm sm:text-[15px] leading-relaxed text-[#4B5563] max-w-md mx-auto mb-6">
                  Merry Christmas Eve—and congrats on finding an AI Product Manager
                  focused on turning ideas into reliable, real-world products.
                </p>

                {/* Side-by-Side Actions */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 max-w-md mx-auto px-2 sm:px-0">
                  <button
                    type="button"
                    onClick={onExploreWork}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#0D4A3E] text-[#FAF9F6] text-xs font-medium tracking-wide hover:bg-[#09362d] transition-colors cursor-pointer"
                  >
                    Explore selected work
                  </button>
                  <button
                    type="button"
                    onClick={onOpenGmailCompose}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-[#0D4A3E] bg-[#FAF9F6] text-[#0D4A3E] text-xs font-medium tracking-wide hover:bg-[#0D4A3E]/8 transition-colors cursor-pointer"
                  >
                    Open Gmail compose
                  </button>
                </div>

                {/* Drag cue */}
                <p className="mt-4 font-mono text-[10px] tracking-[0.12em] uppercase text-[#6B7280]">
                  ↔ Drag card to flip
                </p>
              </div>
            </div>
          </div>

          {/* BACK FACE */}
          <div
            className="absolute inset-0 w-full h-full p-2.5 sm:p-3 bg-[#0D4A3E] rounded-2xl shadow-[0_24px_70px_rgba(13,74,62,0.28)] flex flex-col"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            {/* Gold & holly garland strip inside the top emerald bar */}
            <div className="flex items-center justify-center pb-1.5 pointer-events-none shrink-0">
              <TopHollyGarland className="w-full max-w-[340px] h-4" />
            </div>

            {/* Inner Cream/Ivory Back Card Surface */}
            <div className="relative flex-1 flex flex-col items-center justify-center overflow-hidden bg-[#FAF9F6] rounded-xl border-2 border-[#B88A3B] px-6 sm:px-9 py-10">
              {/* Warm radial parchment wash */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.7),rgba(244,237,222,0.55))]"
              />

              {/* Inner gold hairline frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 border border-[#B88A3B]/45 rounded-lg"
              />

              {/* Upper-left holly & snowflake */}
              <HollySprig className="pointer-events-none absolute top-3 left-3 w-9 h-6" />
              <GoldSnowflake className="pointer-events-none absolute top-9 left-8 w-5 h-5" />

              {/* Upper-right holly & snowflake */}
              <HollySprig
                flipped
                className="pointer-events-none absolute top-11 right-3.5 w-8 h-5"
              />
              <GoldSnowflake className="pointer-events-none absolute top-3.5 right-20 w-5 h-5" />

              {/* Top-right flip back & close controls */}
              <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleToggleFlip}
                  aria-label="Flip back to front"
                  title="Flip back"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#B88A3B]/40 bg-[#FAF9F6]/90 text-[#0D4A3E] hover:bg-[#0D4A3E]/10 transition-colors cursor-pointer"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close holiday card"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#B88A3B]/40 bg-[#FAF9F6]/90 text-[#6B7280] hover:text-[#111827] hover:bg-[#0D4A3E]/10 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Bottom corner decorated Christmas trees */}
              <DecoratedChristmasTree className="pointer-events-none absolute bottom-2 left-2.5 w-16 h-20 opacity-95" />
              <DecoratedChristmasTree
                flipped
                className="pointer-events-none absolute bottom-2 right-2.5 w-16 h-20 opacity-95"
              />

              {/* Centered Back Greeting */}
              <div className="relative z-10 text-center">
                <p className="font-serif italic text-3xl sm:text-4xl text-[#B88A3B] leading-none mb-1">
                  Merry
                </p>
                <h4 className="font-serif font-bold text-4xl sm:text-5xl tracking-tight text-[#0D4A3E] leading-none mb-4">
                  Christmas
                </h4>
                <p className="text-sm text-[#4B5563] max-w-xs mx-auto leading-relaxed mb-4">
                  Wishing you a joyful holiday season &amp; a wonderful year
                  ahead.
                </p>

                <GoldRibbonBowDivider className="w-40 h-7 mx-auto mb-4" />

                <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#6B7280]">
                  ↻ Drag card to flip back
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
