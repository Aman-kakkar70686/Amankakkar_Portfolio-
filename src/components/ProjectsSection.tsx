import { PORTFOLIO_DATA, type Project } from '../data/portfolioData';
import { ProjectWheel } from './ProjectWheel';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="border-b border-[#E5E7EB] bg-[#F8F7F4] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#0D4A3E] uppercase">
          01 / SELECTED WORK
        </p>

        <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
            Products, systems, experiments.
          </h2>
          <p className="max-w-xs text-[14px] leading-relaxed text-[#6B7280] sm:text-right">
            Select any stamp on the rotating wheel to inspect its walkthrough, benchmarks, and artifacts.
          </p>
        </div>

        {/* Interactive Rotating Project Wheel */}
        <ProjectWheel
          projects={PORTFOLIO_DATA.projects}
          onSelectProject={onSelectProject}
        />
      </div>
    </section>
  );
}
