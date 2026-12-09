import { PORTFOLIO_DATA } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-[#FAF9F6] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#0D4A3E] uppercase">
          02 / EXPERIENCE
        </p>

        <div className="mt-4 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-[#111827] sm:text-4xl">
              Turning real workflows into product decisions.
            </h2>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#DEDBD2] border-t border-b border-[#DEDBD2]">
              {PORTFOLIO_DATA.experiences.map((exp) => (
                <article key={`${exp.company}-${exp.period}`} className="py-7 first:pt-6 last:pb-6">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#6B7280] uppercase">
                    {exp.period}
                  </p>

                  <div className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <h3 className="text-lg font-semibold tracking-tight text-[#111827]">
                      {exp.role}
                    </h3>
                    <span className="text-[14px] font-medium text-[#0D4A3E]">
                      {exp.company}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2.5 text-[14.5px] leading-relaxed text-[#4B5563]">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D4A3E]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
