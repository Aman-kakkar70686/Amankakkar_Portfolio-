import { useEffect, useRef, useState } from 'react';
import { CandyCaneIcon, OrnamentIcon } from './ChristmasAccents';

type WordKey = 'scope' | 'ship' | 'evaluate';

interface TransformState {
  x: number;
  y: number;
  rot: number;
}

const ZERO_TRANSFORM: TransformState = { x: 0, y: 0, rot: 0 };

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Computes idle "catch-catch" transforms across a 3.2s cycle:
 * - Scope. throws Ship. rightward to Evaluate.
 * - Evaluate. catches, nudges, and arcs Ship. back to Scope.
 */
function computeCatchCycle(
  cycleProgress: number,
  throwDist: number,
  arcHeight: number
): { scope: TransformState; ship: TransformState; evaluate: TransformState } {
  // Phase breakdown:
  // 0.00 - 0.14: Scope winds back slightly & nudges forward to release Ship
  // 0.14 - 0.50: Ship arcs left -> right toward Evaluate
  // 0.50 - 0.64: Evaluate cushions the catch & nudges left to toss back
  // 0.64 - 1.00: Ship arcs right -> left toward Scope

  let shipX = 0;
  let shipY = 0;
  let shipRot = 0;

  let scopeX = 0;
  let scopeRot = 0;

  let evalX = 0;
  let evalRot = 0;

  if (cycleProgress < 0.14) {
    // Scope prepares & releases on the left
    const p = cycleProgress / 0.14;
    const wind = Math.sin(p * Math.PI);
    scopeX = -3.5 * Math.cos(p * Math.PI) + 4.5 * wind;
    scopeRot = -3.5 * Math.cos(p * Math.PI);

    shipX = lerp(-throwDist, -throwDist + 4, easeInOutCubic(p));
    shipY = -2 * p;
    shipRot = -4 * (1 - p);
  } else if (cycleProgress < 0.5) {
    // Ship flies left -> right
    const s = (cycleProgress - 0.14) / 0.36;
    const eased = easeInOutCubic(s);
    shipX = lerp(-throwDist + 4, throwDist, eased);
    shipY = -arcHeight * 4 * s * (1 - s);
    shipRot = 5.5 * Math.sin(s * Math.PI);

    // Scope recovers gently right after throw
    if (s < 0.25) {
      const r = 1 - s / 0.25;
      scopeX = 3.5 * r;
      scopeRot = 2 * r;
    }
    // Evaluate anticipates catch near arrival
    if (s > 0.78) {
      const a = (s - 0.78) / 0.22;
      evalX = 2.5 * a;
      evalRot = 2.5 * a;
    }
  } else if (cycleProgress < 0.64) {
    // Evaluate cushions catch and tosses back
    const p = (cycleProgress - 0.5) / 0.14;
    const wind = Math.sin(p * Math.PI);
    evalX = 3.5 * Math.cos(p * Math.PI) - 4.5 * wind;
    evalRot = 3.5 * Math.cos(p * Math.PI);

    shipX = lerp(throwDist, throwDist - 4, easeInOutCubic(p));
    shipY = -2 * p;
    shipRot = 4 * (1 - p);
  } else {
    // Ship flies right -> left
    const s = (cycleProgress - 0.64) / 0.36;
    const eased = easeInOutCubic(s);
    shipX = lerp(throwDist - 4, -throwDist, eased);
    shipY = -arcHeight * 4 * s * (1 - s);
    shipRot = -5.5 * Math.sin(s * Math.PI);

    // Evaluate recovers right after throw
    if (s < 0.25) {
      const r = 1 - s / 0.25;
      evalX = -3.5 * r;
      evalRot = -2 * r;
    }
    // Scope cushions catch on arrival
    if (s > 0.78) {
      const a = (s - 0.78) / 0.22;
      scopeX = -2.5 * a;
      scopeRot = -2.5 * a;
    }
  }

  return {
    scope: { x: scopeX, y: 0, rot: scopeRot },
    ship: { x: shipX, y: shipY, rot: shipRot },
    evaluate: { x: evalX, y: 0, rot: evalRot },
  };
}

function applyTransform(el: HTMLSpanElement | null, t: TransformState) {
  if (!el) return;
  el.style.transform = `translate3d(${t.x.toFixed(2)}px, ${t.y.toFixed(
    2
  )}px, 0) rotate(${t.rot.toFixed(2)}deg)`;
}

export function HookBanner() {
  const [engaged, setEngaged] = useState(false);
  const [hoveredWord, setHoveredWord] = useState<WordKey | null>(null);

  const stripRef = useRef<HTMLDivElement>(null);
  const scopeRef = useRef<HTMLSpanElement>(null);
  const shipRef = useRef<HTMLSpanElement>(null);
  const evaluateRef = useRef<HTMLSpanElement>(null);

  const engagedRef = useRef(false);
  engagedRef.current = engaged;

  const resumeTimerRef = useRef<number | null>(null);
  const curStateRef = useRef<{
    scope: TransformState;
    ship: TransformState;
    evaluate: TransformState;
  }>({
    scope: { ...ZERO_TRANSFORM },
    ship: { ...ZERO_TRANSFORM },
    evaluate: { ...ZERO_TRANSFORM },
  });

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTs = performance.now();
    let cycleElapsedMs = 0;
    let idleBlend = 1; // 1 = full catch-catch, 0 = resting centered

    const CYCLE_MS = 3200;

    const tick = (now: number) => {
      const dtSec = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      const isPaused = engagedRef.current;

      // Smoothly ramp idleBlend toward 0 on hover (~260ms) or toward 1 on resume (~320ms)
      const targetBlend = isPaused ? 0 : 1;
      const blendRate = isPaused ? 12 : 7;
      idleBlend = lerp(idleBlend, targetBlend, 1 - Math.exp(-dtSec * blendRate));

      if (!isPaused) {
        cycleElapsedMs = (cycleElapsedMs + dtSec * 1000) % CYCLE_MS;
      }

      const isNarrow = typeof window !== 'undefined' && window.innerWidth < 640;
      const throwDist = isNarrow ? 14 : 34;
      const arcHeight = isNarrow ? 10 : 14;

      const cyclePos = cycleElapsedMs / CYCLE_MS;
      const target = computeCatchCycle(cyclePos, throwDist, arcHeight);

      const snapFactor = 1 - Math.exp(-dtSec * 14);
      const keys: WordKey[] = ['scope', 'ship', 'evaluate'];

      for (const k of keys) {
        const goalX = target[k].x * idleBlend;
        const goalY = target[k].y * idleBlend;
        const goalRot = target[k].rot * idleBlend;

        curStateRef.current[k].x = lerp(curStateRef.current[k].x, goalX, snapFactor);
        curStateRef.current[k].y = lerp(curStateRef.current[k].y, goalY, snapFactor);
        curStateRef.current[k].rot = lerp(curStateRef.current[k].rot, goalRot, snapFactor);

        if (isPaused && idleBlend < 0.01) {
          if (Math.abs(curStateRef.current[k].x) < 0.05) curStateRef.current[k].x = 0;
          if (Math.abs(curStateRef.current[k].y) < 0.05) curStateRef.current[k].y = 0;
          if (Math.abs(curStateRef.current[k].rot) < 0.05) curStateRef.current[k].rot = 0;
        }
      }

      applyTransform(scopeRef.current, curStateRef.current.scope);
      applyTransform(shipRef.current, curStateRef.current.ship);
      applyTransform(evaluateRef.current, curStateRef.current.evaluate);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  const handleEngage = (word?: WordKey) => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
    setEngaged(true);
    if (word) setHoveredWord(word);
  };

  const handleRelease = () => {
    setHoveredWord(null);
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      setEngaged(false);
      resumeTimerRef.current = null;
    }, 400);
  };

  useEffect(() => {
    if (!engaged) return;
    const handleOutsidePointer = (e: Event) => {
      if (stripRef.current && !stripRef.current.contains(e.target as Node)) {
        handleRelease();
      }
    };
    document.addEventListener('touchstart', handleOutsidePointer, { passive: true });
    document.addEventListener('pointerdown', handleOutsidePointer, { passive: true });
    return () => {
      document.removeEventListener('touchstart', handleOutsidePointer);
      document.removeEventListener('pointerdown', handleOutsidePointer);
    };
  }, [engaged]);

  return (
    <section
      aria-label="AI Product Management Hook"
      className="overflow-x-clip border-t border-[#E5E7EB]/60 bg-transparent py-6 sm:py-10"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        {/* Subtle Editorial Holiday Edge Accents (Desktop Only) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-8 hidden -translate-y-1/2 -rotate-12 opacity-[0.14] md:block"
        >
          <OrnamentIcon className="h-7 w-7" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-8 hidden -translate-y-1/2 rotate-12 opacity-[0.14] md:block"
        >
          <CandyCaneIcon className="h-7 w-7" />
        </div>

        <div
          ref={stripRef}
          onMouseEnter={() => handleEngage()}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') handleEngage();
          }}
          onMouseLeave={handleRelease}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              handleRelease();
            }
          }}
          className="flex flex-nowrap items-center justify-center gap-x-3 sm:gap-x-10"
        >
          {/* Scope. (#0D4A3E) */}
          <span ref={scopeRef} className="inline-block shrink-0 will-change-transform">
            <span
              tabIndex={0}
              onMouseEnter={() => handleEngage('scope')}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') handleEngage('scope');
              }}
              onFocus={() => handleEngage('scope')}
              onTouchStart={() => handleEngage('scope')}
              onClick={() => handleEngage('scope')}
              className={`font-display inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-xl font-semibold tracking-tight text-[#0D4A3E] transition-all duration-300 ease-out select-none cursor-default hover:bg-[#0D4A3E]/8 focus:outline-none sm:px-3.5 sm:py-1 sm:text-3xl md:text-4xl ${
                hoveredWord === 'scope' ? '-translate-y-0.5 bg-[#0D4A3E]/8' : ''
              }`}
            >
              Scope.
            </span>
          </span>

          <span
            aria-hidden="true"
            className="text-lg font-normal text-[#9CA3AF]/85 select-none sm:text-2xl"
          >
            ·
          </span>

          {/* Ship. (#C2410C) */}
          <span ref={shipRef} className="inline-block shrink-0 will-change-transform">
            <span
              tabIndex={0}
              onMouseEnter={() => handleEngage('ship')}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') handleEngage('ship');
              }}
              onFocus={() => handleEngage('ship')}
              onTouchStart={() => handleEngage('ship')}
              onClick={() => handleEngage('ship')}
              className={`font-display inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-xl font-semibold tracking-tight text-[#C2410C] transition-all duration-300 ease-out select-none cursor-default hover:bg-[#C2410C]/8 focus:outline-none sm:px-3.5 sm:py-1 sm:text-3xl md:text-4xl ${
                hoveredWord === 'ship' ? '-translate-y-0.5 bg-[#C2410C]/8' : ''
              }`}
            >
              Ship.
            </span>
          </span>

          <span
            aria-hidden="true"
            className="text-lg font-normal text-[#9CA3AF]/85 select-none sm:text-2xl"
          >
            ·
          </span>

          {/* Evaluate. (#6B7280) */}
          <span ref={evaluateRef} className="inline-block shrink-0 will-change-transform">
            <span
              tabIndex={0}
              onMouseEnter={() => handleEngage('evaluate')}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') handleEngage('evaluate');
              }}
              onFocus={() => handleEngage('evaluate')}
              onTouchStart={() => handleEngage('evaluate')}
              onClick={() => handleEngage('evaluate')}
              className={`font-display inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-xl font-semibold tracking-tight text-[#6B7280] transition-all duration-300 ease-out select-none cursor-default hover:bg-[#6B7280]/10 focus:outline-none sm:px-3.5 sm:py-1 sm:text-3xl md:text-4xl ${
                hoveredWord === 'evaluate' ? '-translate-y-0.5 bg-[#6B7280]/10' : ''
              }`}
            >
              Evaluate.
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
