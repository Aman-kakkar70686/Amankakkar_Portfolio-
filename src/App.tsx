import { useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HookBanner } from './components/HookBanner';
import { ProjectsSection } from './components/ProjectsSection';
import { ArchitecturalTimeline } from './components/ArchitecturalTimeline';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AboutSection } from './components/AboutSection';
import { ContactModal } from './components/ContactModal';
import { ProjectDetailView } from './components/ProjectDetailView';
import { Reveal } from './components/Reveal';
import { downloadResume } from './utils/resume';
import { PORTFOLIO_DATA, type Project } from './data/portfolioData';

export function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactPrefill, setContactPrefill] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeToast, setResumeToast] = useState(false);
  const assistantInputRef = useRef<HTMLInputElement | null>(null);

  const handleOpenContact = (prefillBrief = '') => {
    setContactPrefill(prefillBrief);
    setContactOpen(true);
  };

  const handleDownloadResume = () => {
    downloadResume();
    setResumeToast(true);
    setTimeout(() => setResumeToast(false), 3200);
  };

  return (
    <div className="relative min-h-screen bg-[#FAF9F6] text-[#111827]">
      {/* Subtle Editorial Dot-Grid Texture across #FAF9F6 canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            'radial-gradient(rgba(13, 74, 62, 0.055) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <Navbar onOpenContact={() => handleOpenContact()} />

      <main className="relative z-10">
        <Hero
          assistantInputRef={assistantInputRef}
          onDownloadResume={handleDownloadResume}
          onOpenContact={handleOpenContact}
        />
        <HookBanner />
        <ProjectsSection
          onSelectProject={(project) => setSelectedProject(project)}
        />
        <ArchitecturalTimeline />
        <TestimonialsSection />
        <AboutSection />
      </main>

      {/* Clean Footer */}
      <footer className="relative z-10 border-t border-white/15 bg-[#09362D] py-6 text-white/70">
        <Reveal delayMs={0}>
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-[12px] sm:flex-row sm:px-8">
            <p>
              © {new Date().getFullYear()} {PORTFOLIO_DATA.name} · AI Product Management · Bengaluru
            </p>
            <div className="flex items-center gap-5">
              <a href="#projects" className="hover:text-white">
                Projects
              </a>
              <a href="#experience" className="hover:text-white">
                Experience
              </a>
              <a href="#education" className="hover:text-white">
                Education
              </a>
              <a href="#about" className="hover:text-white">
                About
              </a>
              <button
                type="button"
                onClick={() => handleOpenContact()}
                className="hover:text-white cursor-pointer"
              >
                Contact
              </button>
            </div>
          </div>
        </Reveal>
      </footer>

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        initialBrief={contactPrefill}
      />

      <ProjectDetailView
        project={selectedProject}
        onSelectProject={(project) => setSelectedProject(project)}
        onClose={() => setSelectedProject(null)}
        onOpenContact={(brief) => {
          setSelectedProject(null);
          handleOpenContact(brief);
        }}
      />

      {resumeToast && (
        <div
          role="status"
          className="fixed right-4 bottom-4 z-50 rounded-xl border border-[#DEDBD2] bg-white px-3 py-2 text-[12px] font-medium text-[#111827] shadow-lg sm:px-4 sm:py-2.5 sm:text-[13px]"
        >
          Downloaded <span className="font-semibold text-[#0D4A3E]">Aman_Kakkar_Resume.html</span>
        </div>
      )}
    </div>
  );
}

export default App;
