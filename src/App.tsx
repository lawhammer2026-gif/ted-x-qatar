import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { PortfolioHero } from './components/PortfolioHero';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { BrandsSection } from './components/BrandsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioContact } from './components/PortfolioContact';
import { PortfolioFooter } from './components/PortfolioFooter';
import { ErrorBoundary } from './components/ErrorBoundary';
import type { Language, PortfolioProject } from './types';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [prefillProject, setPrefillProject] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    // Keep URL hash cleanly synchronized without breaking GitHub Pages routing
    if (window.location.hash !== `#${sectionId}`) {
      window.history.replaceState(null, '', `#${sectionId}`);
    }
  };

  const handleInquireProject = (project: PortfolioProject) => {
    setPrefillProject(project);
    scrollToSection('contact');
  };

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#05070C] text-slate-100">
          <Header
            lang={lang}
            onToggleLang={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
            onJump={scrollToSection}
          />

          <main>
            <PortfolioHero
              lang={lang}
              onContact={() => scrollToSection('contact')}
              onViewProjects={() => scrollToSection('projects')}
            />

            <AboutSection lang={lang} />

            <SkillsSection lang={lang} />

            <ProjectsSection
              lang={lang}
              onInquireProject={handleInquireProject}
            />

            <BrandsSection lang={lang} />

            <ServicesSection lang={lang} />

            <PortfolioContact
              lang={lang}
              prefillProject={prefillProject}
              onClearPrefill={() => setPrefillProject(null)}
            />
          </main>

          <PortfolioFooter lang={lang} onJump={scrollToSection} />
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}
