import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Cpu,
  Film,
  GitBranch,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA, type Project } from '../data/portfolioData';
import { HawkyFeatureGallery } from './HawkyFeatureGallery';
import { SantalumInspectorCard } from './SantalumInspectorCard';
import { ZentriqVideoPlayer } from './ZentriqVideoPlayer';

interface ProjectDetailViewProps {
  project: Project | null;
  onSelectProject: (project: Project) => void;
  onClose: () => void;
  onOpenContact: (prefillBrief: string) => void;
}

function ProjectStageVisual({ project }: { project: Project }) {
  if (project.id === 'zentriq') {
    return (
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#0D4A3E] uppercase">
            <Film className="h-3.5 w-3.5 text-[#EA580C]" />
            <span>Zentriq Walkthrough Video</span>
          </div>
          <span className="font-mono text-[10.5px] text-[#6B7280]">
            Muted · Zero-Lag Compositing
          </span>
        </div>
        <ZentriqVideoPlayer />
      </div>
    );
  }

  if (project.id === 'santalum-classifier') {
    return <SantalumInspectorCard />;
  }

  if (project.id === 'viki-vikram-solar') {
    const stages = [
      { step: '01 · Ops Discovery', desc: 'Stakeholder interviews with Vikram Solar dispatch & ground teams' },
      { step: '02 · Technical Specs', desc: 'Mapped exception handling & tracking handoffs into design docs' },
      { step: '03 · 0-to-1 Portal', desc: 'Shipped VSL Logistics Portal operational workflows' },
      { step: '04 · Eval Harnesses', desc: 'Benchmarked models & prompts for accuracy, latency, and fit' },
    ];
    return (
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-[#0D4A3E] uppercase">
          0-TO-1 WORKFLOW &amp; EVALUATION PIPELINE
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {stages.map((st) => (
            <div
              key={st.step}
              className="rounded-xl border border-[#DEDBD2] bg-[#FAF9F6] p-4"
            >
              <p className="font-mono text-[11px] font-bold text-[#EA580C]">
                {st.step}
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-[#374151]">
                {st.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.id === 'breltz-hawky') {
    return (
      <div className="space-y-6">
        <HawkyFeatureGallery />

        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#0D4A3E] uppercase">
            CLIENT DISCOVERY DIAGNOSTIC &amp; SIGNAL UNIFICATION
          </p>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] p-4">
              <p className="font-mono text-2xl font-bold text-[#EA580C]">~30%</p>
              <p className="mt-1 text-[12px] font-medium text-[#374151]">
                Return rate traced to ad vs. Myntra listing mismatches
              </p>
            </div>
            <div className="rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] p-4">
              <p className="font-mono text-2xl font-bold text-[#0D4A3E]">22% → 9%</p>
              <p className="mt-1 text-[12px] font-medium text-[#374151]">
                Contribution margin drop mapped across return cohorts
              </p>
            </div>
            <div className="rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] p-4">
              <p className="font-mono text-2xl font-bold text-[#111827]">5 Tools</p>
              <p className="mt-1 text-[12px] font-medium text-[#374151]">
                Shopify, Meta, Unicommerce, Freshdesk &amp; Myntra unified
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Neural Style Transfer
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs">
      <p className="text-[11px] font-semibold tracking-[0.14em] text-[#0D4A3E] uppercase">
        VGG19 FEATURE EXTRACTION &amp; OPTIMIZATION STAGE
      </p>
      <div className="mt-4 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
        <div className="flex-1 rounded-xl border border-[#DEDBD2] bg-[#FAF9F6] p-4">
          <p className="font-mono text-[11px] font-bold text-[#0D4A3E]">
            CONTENT REPRESENTATION
          </p>
          <p className="mt-1 text-[12.5px] text-[#374151]">
            Extracts high-level spatial structure from VGG19 <code>conv4_2</code> activations.
          </p>
        </div>
        <ArrowRight className="mx-auto h-4 w-4 shrink-0 text-[#EA580C]" />
        <div className="flex-1 rounded-xl border border-[#DEDBD2] bg-[#FAF9F6] p-4">
          <p className="font-mono text-[11px] font-bold text-[#EA580C]">
            GRAM STYLE MATRIX
          </p>
          <p className="mt-1 text-[12.5px] text-[#374151]">
            Captures brushstroke &amp; color correlations across <code>conv1_1</code>–<code>conv5_1</code>.
          </p>
        </div>
        <ArrowRight className="mx-auto h-4 w-4 shrink-0 text-[#EA580C]" />
        <div className="flex-1 rounded-xl border border-[#0D4A3E]/30 bg-[#0D4A3E]/[0.04] p-4">
          <p className="font-mono text-[11px] font-bold text-[#0D4A3E]">
            SYNTHESIZED OUTPUT
          </p>
          <p className="mt-1 text-[12.5px] text-[#374151]">
            Weighted content + style loss loop produces clean stylized renders.
          </p>
        </div>
      </div>
    </div>
  );
}

export function ProjectDetailView({
  project,
  onSelectProject,
  onClose,
  onOpenContact,
}: ProjectDetailViewProps) {
  const [subTab, setSubTab] = useState<'overview' | 'milestones' | 'visuals'>(
    'overview'
  );

  useEffect(() => {
    setSubTab('overview');
  }, [project?.id]);

  // Esc closes only when window has focus (safe for Snipping Tool)
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && document.hasFocus()) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  const hasVisualTab =
    project.id === 'zentriq' || project.id === 'santalum-classifier';

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#FAF9F6] text-[#111827]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
    >
      {/* Top Sticky Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-[#FAF9F6]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-[#111827] transition-colors hover:border-[#0D4A3E] hover:text-[#0D4A3E] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#0D4A3E]" />
              <span>Back to Wheel / Projects</span>
            </button>

            <span className="hidden font-mono text-xs tracking-[0.08em] text-[#6B7280] sm:inline">
              01 / SELECTED WORK /{' '}
              <strong className="font-sans text-[#111827]">{project.title}</strong>
            </span>
          </div>

          {/* Quick Project Switcher Pills */}
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1 lg:flex">
              {PORTFOLIO_DATA.projects.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectProject(p)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    p.id === project.id
                      ? 'bg-[#0D4A3E] text-white'
                      : 'text-[#4B5563] hover:bg-white hover:text-[#111827]'
                  }`}
                >
                  {p.title}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project detail view"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D1D5DB] bg-white text-[#4B5563] hover:border-[#0D4A3E] hover:text-[#111827] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Epic-Style Two-Column Body */}
      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        {/* Title & Internal Sub-Tabs */}
        <div className="border-b border-[#E5E7EB] pb-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-[11px] font-semibold tracking-[0.15em] text-[#0D4A3E] uppercase">
              {project.eyebrow}
            </span>
            <span className="rounded-full border border-[#E5E7EB] bg-[#FAF9F6] px-2.5 py-0.5 text-xs font-normal tracking-[0.06em] text-[#6B7280] uppercase">
              {project.badge}
            </span>
          </div>

          <h1
            id="project-detail-title"
            className="font-display mt-2 text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl"
          >
            {project.title}
          </h1>
          <p className="mt-1 text-[15px] font-medium text-[#4B5563]">
            {project.subtitle}
          </p>

          {/* Sub-Tabs */}
          <div className="mt-5 flex flex-wrap items-center gap-6 text-[13.5px] font-semibold">
            <button
              type="button"
              onClick={() => setSubTab('overview')}
              className={`border-b-2 pb-2 transition-colors cursor-pointer ${
                subTab === 'overview'
                  ? 'border-[#0D4A3E] text-[#0D4A3E]'
                  : 'border-transparent text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => setSubTab('milestones')}
              className={`border-b-2 pb-2 transition-colors cursor-pointer ${
                subTab === 'milestones'
                  ? 'border-[#0D4A3E] text-[#0D4A3E]'
                  : 'border-transparent text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              Milestones &amp; Artifacts
            </button>
            {hasVisualTab && (
              <button
                type="button"
                onClick={() => setSubTab('visuals')}
                className={`border-b-2 pb-2 transition-colors cursor-pointer ${
                  subTab === 'visuals'
                    ? 'border-[#0D4A3E] text-[#0D4A3E]'
                    : 'border-transparent text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                Video &amp; Visuals
              </button>
            )}
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Main Left Column */}
          <div className="space-y-7 lg:col-span-8">
            {subTab === 'visuals' ? (
              <ProjectStageVisual project={project} />
            ) : subTab === 'milestones' ? (
              <section className="space-y-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.milestones.map((m) => (
                    <div
                      key={m.title}
                      className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <Award className="h-4 w-4 text-[#EA580C]" />
                        <span className="rounded-full border border-[#E5E7EB] bg-[#FAF9F6] px-2.5 py-0.5 font-mono text-[11px] font-normal text-[#6B7280]">
                          {m.badge}
                        </span>
                      </div>
                      <h2 className="mt-3 text-[15px] font-bold text-[#111827]">
                        {m.title}
                      </h2>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#4B5563]">
                        {m.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Outcomes Card */}
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                  <h3 className="text-[11px] font-semibold tracking-[0.14em] text-[#0D4A3E] uppercase">
                    Delivered Outcomes
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-[14px] text-[#1F2937]">
                    {project.caseStudy.outcomes.map((out, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D4A3E]" />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            ) : (
              /* Overview Tab: Large Media/Visual Stage + Narrative + Milestone Strip */
              <>
                <ProjectStageVisual project={project} />

                {/* Narrative & Case Study Breakdown */}
                <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs">
                  <h2 className="text-lg font-bold text-[#111827]">
                    About {project.title}
                  </h2>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#374151]">
                    {project.description}
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] p-4">
                      <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#0D4A3E] uppercase">
                        Context
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#374151]">
                        {project.caseStudy.context}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] p-4">
                      <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#EA580C] uppercase">
                        Challenge
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#374151]">
                        {project.caseStudy.challenge}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#6B7280] uppercase">
                      Execution &amp; Architecture
                    </p>
                    <ul className="mt-2.5 space-y-2 text-[14px] leading-relaxed text-[#374151]">
                      {project.caseStudy.approach.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D4A3E]" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>

                {/* Milestones & Artifacts Strip Underneath */}
                <section>
                  <div className="mb-3 flex items-center justify-between">
                    <h2 className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.14em] text-[#111827] uppercase">
                      <Sparkles className="h-4 w-4 text-[#EA580C]" />
                      <span>Key Milestones &amp; Proof ({project.milestones.length})</span>
                    </h2>
                    <button
                      type="button"
                      onClick={() => setSubTab('milestones')}
                      className="text-[12px] font-semibold text-[#0D4A3E] hover:underline cursor-pointer"
                    >
                      View all artifacts →
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {project.milestones.map((m) => (
                      <div
                        key={m.title}
                        className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13.5px] font-bold text-[#111827]">
                            {m.title}
                          </span>
                          <span className="shrink-0 rounded-full border border-[#E5E7EB] bg-[#FAF9F6] px-2.5 py-0.5 font-mono text-[11px] font-normal text-[#6B7280]">
                            {m.badge}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#4B5563]">
                          {m.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            )}
          </div>

          {/* Right Sticky Metadata Sidebar */}
          <aside className="space-y-4 lg:sticky lg:top-20 lg:col-span-4">
            {/* Emblem & Metrics Card */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10.5px] font-semibold tracking-[0.14em] text-[#0D4A3E] uppercase">
                  {project.eyebrow}
                </span>
                <Layers className="h-4 w-4 text-[#EA580C]" />
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#111827]">
                {project.title}
              </h2>
              <p className="mt-1 text-[13px] text-[#4B5563]">{project.subtitle}</p>

              {project.metrics && (
                <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] p-3 text-center">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="font-mono text-base font-bold text-[#0D4A3E]">
                        {m.value}
                      </p>
                      <p className="text-[10.5px] text-[#6B7280]">{m.label}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Action Links */}
            <div className="space-y-2.5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D4A3E] px-5 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#09362D]"
                >
                  <GitBranch className="h-4 w-4" />
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#0D4A3E] bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#0D4A3E] transition-colors hover:bg-[#0D4A3E] hover:text-white"
                >
                  <span>Open Live Prototype</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}

              <button
                type="button"
                onClick={() => onOpenContact(`Project Inquiry: ${project.title}`)}
                className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                  !project.githubUrl && !project.liveUrl
                    ? 'bg-[#0D4A3E] text-white hover:bg-[#09362D]'
                    : 'border border-[#D1D5DB] bg-white text-[#111827] hover:border-[#0D4A3E] hover:text-[#0D4A3E]'
                }`}
              >
                <span>Get in touch</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Specs Table */}
            <div className="divide-y divide-[#E5E7EB] rounded-2xl border border-[#E5E7EB] bg-white px-4 py-1 text-[12.5px] shadow-xs">
              <div className="flex items-start justify-between gap-3 py-3">
                <span className="shrink-0 text-[#6B7280]">Role / Scope</span>
                <span className="text-right font-medium text-[#111827]">
                  {project.specRole}
                </span>
              </div>
              <div className="flex items-start justify-between gap-3 py-3">
                <span className="shrink-0 text-[#6B7280]">Stack</span>
                <span className="text-right font-mono text-[11.5px] font-medium text-[#111827]">
                  {project.specStack}
                </span>
              </div>
              <div className="flex items-start justify-between gap-3 py-3">
                <span className="shrink-0 text-[#6B7280]">Benchmarks</span>
                <span className="text-right font-medium text-[#0D4A3E]">
                  {project.specBenchmarks}
                </span>
              </div>
              <div className="flex items-start justify-between gap-3 py-3">
                <span className="shrink-0 text-[#6B7280]">Delivery</span>
                <span className="text-right font-medium text-[#111827]">
                  {project.specOutcome}
                </span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 rounded-2xl border border-[#E5E7EB] bg-white p-4">
              <div className="mb-1 flex w-full items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.12em] text-[#6B7280] uppercase">
                <Cpu className="h-3.5 w-3.5 text-[#0D4A3E]" />
                <span>Technologies</span>
              </div>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#E5E7EB] bg-[#FAF9F6] px-2.5 py-0.5 text-xs font-normal text-[#6B7280]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
