import { Award, BookOpen } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { PixelAvatar } from './PixelAvatar';
import { Reveal } from './Reveal';
import { SkillTreePractice } from './SkillTreePractice';

export function AboutSection() {
  const { about } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      className="bg-[#0D4A3E] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="font-mono text-xs font-semibold tracking-[0.14em] text-white/75 uppercase">
          04 / ABOUT
        </p>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Side: Product instincts, Research, Education & Certificates */}
          <div className="lg:col-span-6">
            <Reveal delayMs={0}>
              <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-[2.15rem]">
              {about.heading}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/80">
              {about.paragraph}
            </p>

            {/* Research Block */}
            <div className="mt-6 rounded-xl border border-white/15 bg-white/[0.06] p-4">
              <div className="flex items-start gap-3">
                <PixelAvatar
                  variant="head"
                  alt="Aman Kakkar"
                  className="h-9 w-9"
                  fallbackClassName="bg-white text-[#0D4A3E]"
                />
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-white/65 uppercase">
                    <BookOpen className="h-3 w-3" />
                    <span>{about.researchLabel}</span>
                  </div>
                  <p className="mt-1 text-[14px] font-medium leading-snug text-white">
                    {about.researchTitle}
                  </p>
                </div>
              </div>
            </div>

            {/* Education & Certificates Sub-Grid */}
            <div className="mt-7 grid grid-cols-1 gap-7 border-t border-white/15 pt-6 sm:grid-cols-2">
              <div>
                <h3 className="text-[12px] font-semibold tracking-[0.14em] text-white/70 uppercase">
                  Education
                </h3>
                <div className="mt-4 space-y-5">
                  {about.education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="border-b border-white/15 pb-4 last:border-b-0 last:pb-0"
                    >
                      <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
                        {edu.period}
                      </p>
                      <p className="mt-1 text-[14.5px] font-semibold tracking-tight text-white">
                        {edu.degree}
                      </p>
                      <p className="mt-0.5 text-[12.5px] leading-relaxed text-white/75">
                        {edu.institution}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.14em] text-white/70 uppercase">
                  <Award className="h-3.5 w-3.5" />
                  <span>Certificates</span>
                </h3>
                <ul className="mt-4 space-y-2">
                  {about.certificates.map((cert) => (
                    <li
                      key={cert}
                      className="flex items-center gap-2 text-[13px] text-white/85"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            </Reveal>
          </div>

          {/* Right Side: Compact Interactive Skill Tree ("Areas of practice") */}
          <div className="lg:col-span-6 lg:border-l lg:border-white/15 lg:pl-8">
            <Reveal delayMs={80}>
              <SkillTreePractice />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
