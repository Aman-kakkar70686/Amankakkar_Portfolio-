import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

interface BranchAnchor {
  id: string;
  xPct: number;
  yPct: number;
}

interface SkillDefinition {
  id: string;
  label: string;
  defaultAnchorId: string;
}

/**
 * 34 natural branch & trunk anchor coordinates mapped onto /tree-structure.png
 * (including crown, left/right limbs, lower boughs, and central trunk).
 */
const BRANCH_ANCHORS: BranchAnchor[] = [
  // Crown & upper canopy
  { id: 'a1', xPct: 24, yPct: 12 },
  { id: 'a2', xPct: 52, yPct: 8 },
  { id: 'a3', xPct: 80, yPct: 14 },
  { id: 'a4', xPct: 18, yPct: 22 },
  { id: 'a5', xPct: 50, yPct: 19 },
  { id: 'a6', xPct: 73, yPct: 22 },

  // Upper-mid left & right branches
  { id: 'a7', xPct: 29, yPct: 29 },
  { id: 'a8', xPct: 86, yPct: 29 },
  { id: 'a9', xPct: 71, yPct: 35 },
  { id: 'a10', xPct: 43, yPct: 38 },
  { id: 'a11', xPct: 14, yPct: 38 },
  { id: 'a12', xPct: 85, yPct: 44 },

  // Central trunk & inner branch forks
  { id: 'a13', xPct: 56, yPct: 29 },
  { id: 'a14', xPct: 42, yPct: 47 },
  { id: 'a15', xPct: 64, yPct: 44 },
  { id: 'a16', xPct: 51, yPct: 56 },
  { id: 'a17', xPct: 45, yPct: 70 },
  { id: 'a18', xPct: 48, yPct: 87 },

  // Mid & lower left branches
  { id: 'a19', xPct: 16, yPct: 49 },
  { id: 'a20', xPct: 23, yPct: 60 },
  { id: 'a21', xPct: 16, yPct: 71 },
  { id: 'a22', xPct: 22, yPct: 81 },

  // Mid & lower right branches
  { id: 'a23', xPct: 83, yPct: 53 },
  { id: 'a24', xPct: 74, yPct: 61 },
  { id: 'a25', xPct: 87, yPct: 70 },
  { id: 'a26', xPct: 62, yPct: 69 },
  { id: 'a27', xPct: 77, yPct: 77 },
  { id: 'a28', xPct: 78, yPct: 86 },

  // Extra free twigs for effortless throwing without overlap
  { id: 'a29', xPct: 38, yPct: 14 },
  { id: 'a30', xPct: 67, yPct: 12 },
  { id: 'a31', xPct: 37, yPct: 31 },
  { id: 'a32', xPct: 65, yPct: 30 },
  { id: 'a33', xPct: 35, yPct: 57 },
  { id: 'a34', xPct: 35, yPct: 71 },
];

const ANCHOR_BY_ID: Record<string, BranchAnchor> = BRANCH_ANCHORS.reduce(
  (acc, a) => {
    acc[a.id] = a;
    return acc;
  },
  {} as Record<string, BranchAnchor>
);

const SKILLS: SkillDefinition[] = [
  { id: 'fine-tuning', label: 'Fine-tuning', defaultAnchorId: 'a1' },
  { id: 'prompt-engineering', label: 'Prompt engineering', defaultAnchorId: 'a2' },
  { id: 'llm-evaluation', label: 'LLM evaluation', defaultAnchorId: 'a3' },
  { id: 'product-strategy', label: 'Product strategy', defaultAnchorId: 'a4' },
  { id: 'agentic-workflows', label: 'Agentic workflows', defaultAnchorId: 'a5' },
  { id: 'llm-rag', label: 'LLM RAG', defaultAnchorId: 'a6' },

  { id: 'workflow-discovery', label: 'Workflow discovery', defaultAnchorId: 'a7' },
  { id: 'rest-apis', label: 'REST APIs', defaultAnchorId: 'a8' },
  { id: 'fastapi', label: 'FastAPI', defaultAnchorId: 'a9' },
  { id: 'root-cause-analysis', label: 'Root-cause analysis', defaultAnchorId: 'a10' },
  { id: 'client-discovery', label: 'Client discovery', defaultAnchorId: 'a11' },
  { id: 'postgresql', label: 'PostgreSQL', defaultAnchorId: 'a12' },

  { id: 'mysql', label: 'MySQL', defaultAnchorId: 'a13' },
  { id: 'prd-authoring', label: 'PRD Authoring', defaultAnchorId: 'a14' },
  { id: 'react-js', label: 'React.js', defaultAnchorId: 'a15' },
  { id: 'python', label: 'Python', defaultAnchorId: 'a16' },
  { id: 'ab-testing', label: 'A/B Testing', defaultAnchorId: 'a17' },
  { id: 'requirements-analysis', label: 'Requirements analysis', defaultAnchorId: 'a18' },

  { id: 'rollout-strategy', label: 'Rollout strategy', defaultAnchorId: 'a19' },
  { id: 'stakeholder-management', label: 'Stakeholder management', defaultAnchorId: 'a20' },
  { id: 'agile-scrum', label: 'Agile & Scrum', defaultAnchorId: 'a21' },
  { id: 'figma', label: 'Figma', defaultAnchorId: 'a22' },

  { id: 'power-bi', label: 'Power BI', defaultAnchorId: 'a23' },
  { id: 'aws-stack', label: 'AWS EC2, S3, Lambda', defaultAnchorId: 'a24' },
  { id: 'azure', label: 'Azure', defaultAnchorId: 'a25' },
  { id: 'ux', label: 'UX', defaultAnchorId: 'a26' },
  { id: 'unity', label: 'Unity', defaultAnchorId: 'a27' },
  { id: 'pygame', label: 'Pygame', defaultAnchorId: 'a28' },
];

const INITIAL_ANCHORS: Record<string, string> = SKILLS.reduce(
  (acc, s) => {
    acc[s.id] = s.defaultAnchorId;
    return acc;
  },
  {} as Record<string, string>
);

interface PointerSample {
  xPct: number;
  yPct: number;
  t: number;
}

function clampPct(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function findNearestAvailableAnchor(
  xPct: number,
  yPct: number,
  skillId: string,
  assignedAnchors: Record<string, string>
): BranchAnchor {
  const occupied = new Set<string>();
  for (const [id, anchorId] of Object.entries(assignedAnchors)) {
    if (id !== skillId) occupied.add(anchorId);
  }

  let best = BRANCH_ANCHORS[0];
  let bestDist = Infinity;

  for (const anchor of BRANCH_ANCHORS) {
    if (occupied.has(anchor.id)) continue;
    const dx = xPct - anchor.xPct;
    const dy = yPct - anchor.yPct;
    const dist = dx * dx + dy * dy;
    if (dist < bestDist) {
      bestDist = dist;
      best = anchor;
    }
  }

  return best;
}

export function SkillTreePractice() {
  const [skillAnchors, setSkillAnchors] = useState<Record<string, string>>(INITIAL_ANCHORS);
  const [activeSkillId, setActiveSkillId] = useState<string | null>(null);
  const [livePosition, setLivePosition] = useState<{ xPct: number; yPct: number } | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  const dragRef = useRef<{
    active: boolean;
    throwing: boolean;
    skillId: string;
    xPct: number;
    yPct: number;
    grabOffsetX: number;
    grabOffsetY: number;
    stageLeft: number;
    stageTop: number;
    stageWidth: number;
    stageHeight: number;
    vxPct: number;
    vyPct: number;
    samples: PointerSample[];
  } | null>(null);

  const skillAnchorsRef = useRef(skillAnchors);
  skillAnchorsRef.current = skillAnchors;

  const movedCount = useMemo(() => {
    let count = 0;
    for (const s of SKILLS) {
      if (skillAnchors[s.id] !== s.defaultAnchorId) count += 1;
    }
    return count;
  }, [skillAnchors]);

  const settleSkillAtNearestAnchor = useCallback((skillId: string, xPct: number, yPct: number) => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    dragRef.current = null;

    const target = findNearestAvailableAnchor(xPct, yPct, skillId, skillAnchorsRef.current);

    setSkillAnchors((prev) => ({
      ...prev,
      [skillId]: target.id,
    }));
    setActiveSkillId(null);
    setLivePosition(null);
  }, []);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d || !d.active || d.throwing) return;

      const centerPxX = e.clientX - d.stageLeft - d.grabOffsetX;
      const centerPxY = e.clientY - d.stageTop - d.grabOffsetY;

      const xPct = clampPct((centerPxX / d.stageWidth) * 100, 9, 91);
      const yPct = clampPct((centerPxY / d.stageHeight) * 100, 8, 92);

      d.xPct = xPct;
      d.yPct = yPct;

      const now = performance.now();
      d.samples.push({ xPct, yPct, t: now });
      while (d.samples.length > 1 && now - d.samples[0].t > 95) {
        d.samples.shift();
      }

      setLivePosition({ xPct, yPct });
    };

    const handlePointerUp = () => {
      const d = dragRef.current;
      if (!d || !d.active || d.throwing) return;

      const now = performance.now();
      const recent = d.samples.filter((s) => now - s.t <= 105);
      let vxPct = 0;
      let vyPct = 0;

      if (recent.length >= 2) {
        const first = recent[0];
        const last = recent[recent.length - 1];
        const dt = Math.max(0.014, (last.t - first.t) / 1000);
        vxPct = (last.xPct - first.xPct) / dt;
        vyPct = (last.yPct - first.yPct) / dt;
      }

      const speedPct = Math.hypot(vxPct, vyPct);

      // Gentle drop without throw -> glide smoothly to nearest branch anchor
      if (speedPct < 18) {
        settleSkillAtNearestAnchor(d.skillId, d.xPct, d.yPct);
        return;
      }

      // Cap inertia so throws stay natural and controlled inside the tree
      const maxSpeedPct = 135;
      const factor = speedPct > maxSpeedPct ? maxSpeedPct / speedPct : 1;
      d.vxPct = vxPct * factor;
      d.vyPct = vyPct * factor;
      d.throwing = true;

      let lastTs = performance.now();

      const step = (ts: number) => {
        const curr = dragRef.current;
        if (!curr || !curr.throwing) return;

        const dt = Math.min(0.032, Math.max(0.008, (ts - lastTs) / 1000));
        lastTs = ts;

        curr.xPct += curr.vxPct * dt;
        curr.yPct += curr.vyPct * dt;

        if (curr.xPct < 9) {
          curr.xPct = 9;
          curr.vxPct = Math.abs(curr.vxPct) * 0.4;
        } else if (curr.xPct > 91) {
          curr.xPct = 91;
          curr.vxPct = -Math.abs(curr.vxPct) * 0.4;
        }

        if (curr.yPct < 8) {
          curr.yPct = 8;
          curr.vyPct = Math.abs(curr.vyPct) * 0.4;
        } else if (curr.yPct > 92) {
          curr.yPct = 92;
          curr.vyPct = -Math.abs(curr.vyPct) * 0.4;
        }

        const damping = Math.pow(0.88, dt * 60);
        curr.vxPct *= damping;
        curr.vyPct *= damping;

        setLivePosition({ xPct: curr.xPct, yPct: curr.yPct });

        if (Math.hypot(curr.vxPct, curr.vyPct) < 8) {
          settleSkillAtNearestAnchor(curr.skillId, curr.xPct, curr.yPct);
          return;
        }

        rafRef.current = requestAnimationFrame(step);
      };

      rafRef.current = requestAnimationFrame(step);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [settleSkillAtNearestAnchor]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePillPointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    skill: SkillDefinition
  ) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const stageEl = stageRef.current;
    if (!stageEl) return;

    e.preventDefault();

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }

    const stageRect = stageEl.getBoundingClientRect();
    const pillRect = e.currentTarget.getBoundingClientRect();
    const pillCenterClientX = pillRect.left + pillRect.width / 2;
    const pillCenterClientY = pillRect.top + pillRect.height / 2;

    const anchor = ANCHOR_BY_ID[skillAnchors[skill.id]] ?? ANCHOR_BY_ID[skill.defaultAnchorId];
    const startXPct = ((pillCenterClientX - stageRect.left) / stageRect.width) * 100 || anchor.xPct;
    const startYPct = ((pillCenterClientY - stageRect.top) / stageRect.height) * 100 || anchor.yPct;

    dragRef.current = {
      active: true,
      throwing: false,
      skillId: skill.id,
      xPct: startXPct,
      yPct: startYPct,
      grabOffsetX: e.clientX - pillCenterClientX,
      grabOffsetY: e.clientY - pillCenterClientY,
      stageLeft: stageRect.left,
      stageTop: stageRect.top,
      stageWidth: stageRect.width,
      stageHeight: stageRect.height,
      vxPct: 0,
      vyPct: 0,
      samples: [{ xPct: startXPct, yPct: startYPct, t: performance.now() }],
    };

    setActiveSkillId(skill.id);
    setLivePosition({ xPct: startXPct, yPct: startYPct });
  };

  const handleReset = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    dragRef.current = null;
    setActiveSkillId(null);
    setLivePosition(null);
    setSkillAnchors(INITIAL_ANCHORS);
  };

  return (
    <div>
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-[12px] font-semibold tracking-[0.14em] text-white/75 uppercase">
            Areas of practice
          </h3>
          <p className="mt-1 text-[12px] text-white/65">
            Drag or gently flick any skill across the branches
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/[0.08] px-3 py-1 text-[11px] font-medium text-white/90 transition-colors hover:border-white/50 hover:bg-white/[0.15] cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          <span>{movedCount > 0 ? `Reset Tree (${movedCount})` : 'Reset Tree'}</span>
        </button>
      </div>

      {/* Compact Emerald Frame with /tree-structure.png */}
      <div
        ref={stageRef}
        style={{
          contain: 'layout',
          background:
            'radial-gradient(circle at 50% 48%, #1C6C5A 0%, #0F5345 48%, #0A3A30 100%)',
        }}
        className="relative mt-4 h-[440px] w-full overflow-hidden rounded-2xl border border-white/15 shadow-inner sm:h-[470px]"
      >
        <img
          src="/tree-structure.png"
          alt="Leaf-free tree structure for Aman Kakkar areas of practice"
          draggable={false}
          style={{
            filter: 'drop-shadow(0 1px 10px rgba(250, 249, 246, 0.16))',
          }}
          className="pointer-events-none absolute inset-0 h-full w-full object-contain object-center p-2 select-none"
        />

        {/* Individually Scattered Single Skill Pills */}
        {SKILLS.map((skill) => {
          const isActive = activeSkillId === skill.id;
          const anchor = ANCHOR_BY_ID[skillAnchors[skill.id]] ?? ANCHOR_BY_ID[skill.defaultAnchorId];
          const xPct = isActive && livePosition ? livePosition.xPct : anchor.xPct;
          const yPct = isActive && livePosition ? livePosition.yPct : anchor.yPct;

          return (
            <button
              key={skill.id}
              type="button"
              onPointerDown={(e) => handlePillPointerDown(e, skill)}
              style={{
                left: `${xPct}%`,
                top: `${yPct}%`,
                transform: `translate(-50%, -50%) scale(${isActive ? 1.08 : 1})`,
                transition: isActive
                  ? 'transform 120ms ease, box-shadow 150ms ease'
                  : 'left 380ms cubic-bezier(0.22, 1, 0.36, 1), top 380ms cubic-bezier(0.22, 1, 0.36, 1), transform 180ms ease',
              }}
              title="Pick and toss onto another branch"
              className={`absolute touch-none select-none rounded-full border px-1.5 py-0.5 text-[9.5px] font-semibold tracking-tight whitespace-nowrap cursor-grab active:cursor-grabbing sm:px-2 sm:text-[10.5px] ${
                isActive
                  ? 'z-30 border-white bg-white text-[#0D4A3E] ring-2 ring-white/75 shadow-[0_8px_22px_rgba(255,255,255,0.28)]'
                  : 'z-10 border-[#DEDBD2]/90 bg-[#FAF9F6]/95 text-[#111827] shadow-sm hover:z-20 hover:border-white hover:bg-white hover:shadow-md'
              }`}
            >
              {skill.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
