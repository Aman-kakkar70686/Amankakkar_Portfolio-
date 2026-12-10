import { useState } from 'react';
import { Award, BookOpen, GraduationCap } from 'lucide-react';

type EducationFilter = 'all' | 'degrees' | 'research' | 'certifications';

const DEGREES = [
  {
    period: '2025 – MAY 2027',
    tag: 'DEGREE · POSTGRADUATE',
    title: 'Master of Computer Applications (AI & Machine Learning)',
    institution: 'Kristu Jayanti University, Bengaluru',
    description:
      'Deepening applied AI/ML coursework alongside cloud architecture and analytics foundations—bridging rigorous academic models with hands-on product discovery, LLM evaluation, and full-stack engineering execution.',
    highlights: ['Applied AI & ML', 'Cloud & Analytics', 'Product & Systems Execution'],
  },
  {
    period: 'MAY 2025',
    tag: 'DEGREE · UNDERGRADUATE',
    title: 'Bachelor of Computer Applications (AI & Data Science)',
    institution: 'Poornima University, Jaipur',
    description:
      'Built strong fundamentals across supervised learning, data pipelines, relational databases, and software engineering—laying the technical bedrock for end-to-end AI prototyping and production workflows.',
    highlights: ['AI & Data Science', 'Relational Databases', 'Software Engineering'],
  },
];

const CERTIFICATIONS = [
  'Microsoft Azure',
  'Power BI',
  'Power Platform Fundamentals',
  'Certiport Data Analytics',
  'NPTEL Machine Learning',
  'NPTEL Public Speaking',
  'Red Hat IT Aptitude',
];

export function EducationSection() {
  const [filter, setFilter] = useState<EducationFilter>('all');

  const showDegrees = filter === 'all' || filter === 'degrees';
  const showResearch = filter === 'all' || filter === 'research';
  const showCerts = filter === 'all' || filter === 'certifications';

  return (
    <section
      id="education"
      className="border-t border-[#E5E7EB] bg-[#F8F7F4] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#0D4A3E] uppercase">
          03 / EDUCATION
        </p>

        <div className="mt-4 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-[#111827] sm:text-4xl">
              Foundations in AI, systems, and applied research.
            </h2>

            <p className="mt-4 max-w-md text-[14.5px] leading-relaxed text-[#4B5563]">
              Academic grounding in artificial intelligence and computer applications paired with published ethics research and industry-verified cloud and analytics credentials.
            </p>

            {/* Interactive Editorial Filter Pills */}
            <div
              className="mt-6 flex flex-wrap gap-2"
              role="group"
              aria-label="Filter education entries"
            >
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'degrees', label: 'Degree' },
                  { id: 'research', label: 'Research' },
                  { id: 'certifications', label: 'Certifications' },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-all cursor-pointer ${
                      active
                        ? 'border-[#0D4A3E] bg-[#0D4A3E] text-white shadow-xs'
                        : 'border-[#DEDBD2] bg-white text-[#4B5563] hover:border-[#0D4A3E]/50 hover:text-[#111827]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Hairline-Separated Entries */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#DEDBD2] border-t border-b border-[#DEDBD2]">
              {showDegrees &&
                DEGREES.map((deg) => (
                  <article
                    key={deg.title}
                    className="group relative py-7 pl-0 transition-all duration-200 first:pt-6 hover:pl-3"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-6 bottom-6 left-0 w-[2px] rounded-full bg-[#0D4A3E] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#6B7280] uppercase">
                        {deg.period}
                      </p>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#DEDBD2] bg-white px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] text-[#0D4A3E] uppercase">
                        <GraduationCap className="h-3 w-3 text-[#EA580C]" />
                        <span>{deg.tag}</span>
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-[#111827]">
                      {deg.title}
                    </h3>
                    <p className="mt-0.5 text-[14px] font-medium text-[#0D4A3E]">
                      {deg.institution}
                    </p>

                    <p className="mt-3 text-[14px] leading-relaxed text-[#4B5563]">
                      {deg.description}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {deg.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-0.5 text-[11.5px] font-medium text-[#374151]"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}

              {(showResearch || showCerts) && (
                <div className="py-7 space-y-5">
                  {showResearch && (
                    <div className="rounded-xl border border-[#DEDBD2] bg-white p-5 transition-all hover:border-[#0D4A3E]/40">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.14em] text-[#EA580C] uppercase">
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>Published Research Paper</span>
                        </span>
                        <span className="font-mono text-[10.5px] font-semibold text-[#0D4A3E]">
                          AI ETHICS &amp; GOVERNANCE
                        </span>
                      </div>

                      <h3 className="mt-2 text-[16.5px] font-semibold tracking-tight text-[#111827]">
                        Ethical Concerns of AI in Surveillance
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4B5563]">
                        Examines privacy boundaries, algorithmic accountability, and reliability risks when deploying automated vision and monitoring systems in real-world environments.
                      </p>
                    </div>
                  )}

                  {showCerts && (
                    <div className="rounded-xl border border-[#DEDBD2] bg-white p-5">
                      <div className="flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.14em] text-[#0D4A3E] uppercase">
                        <Award className="h-3.5 w-3.5 text-[#EA580C]" />
                        <span>Verified Certifications</span>
                      </div>

                      <div className="mt-3.5 flex flex-wrap gap-2">
                        {CERTIFICATIONS.map((cert) => (
                          <span
                            key={cert}
                            className="rounded-full border border-[#E5E7EB] bg-[#FAF9F6] px-3 py-1 text-[12px] font-medium text-[#1F2937] transition-colors hover:border-[#0D4A3E]/50 hover:bg-white"
                          >
                            {cert}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
