import { PORTFOLIO_DATA, type Project } from '../data/portfolioData';
import { PineTreeIcon, SnowflakeIcon } from './ChristmasAccents';
import { ProjectWheel } from './ProjectWheel';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="border-t border-[#E5E7EB]/60 bg-transparent py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <Reveal delayMs={0}>
          <div className="flex items-center gap-2.5">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#0D4A3E] uppercase">
              01 / SELECTED WORK
            </p>
            <span
              aria-hidden="true"
              className="pointer-events-none inline-flex items-center gap-1 opacity-15"
            >
              <PineTreeIcon className="h-4 w-4" />
              <SnowflakeIcon className="h-3.5 w-3.5" />
            </span>
          </div>

          <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
              Products, systems, experiments.
            </h2>
            <p className="max-w-xs text-[14px] leading-relaxed text-[#6B7280] sm:text-right">
              Select any stamp on the rotating wheel to inspect its walkthrough, benchmarks, and artifacts.
            </p>
          </div>
        </Reveal>

        {/* Interactive Rotating Project Wheel */}
        <Reveal delayMs={80}>
          <ProjectWheel
            projects={PORTFOLIO_DATA.projects}
            onSelectProject={onSelectProject}
          />
        </Reveal>
      </div>
    </section>
  );
}
