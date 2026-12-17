import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './sections/Hero/Hero';
import Projects from './sections/Projects/Projects';
import About from './sections/About/About';
import Skills from './sections/Skills/Skills';
import Hackathons from './sections/Hackathons/Hackathons';
import BeyondCode from './sections/BeyondCode/BeyondCode';
import Contact from './sections/Contact/Contact';
import Footer from './components/Footer/Footer';
import CaseStudyModal from './components/CaseStudyModal/CaseStudyModal';
import ResumeModal from './components/ResumeModal/ResumeModal';
import Ocean3DViewer from './components/Ocean3D/Ocean3DViewer';
import SocialRail from './components/SocialRail/SocialRail';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isOcean3DOpen, setIsOcean3DOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    // Lightweight cursor spotlight coordinates via rAF without React re-renders
    const mediaPointer = window.matchMedia('(pointer: fine)');
    const mediaMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mediaPointer.matches || mediaMotion.matches) return;

    let rafId = null;
    const handleMouseMove = (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
        document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
        rafId = null;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="portfolio-app">
      {/* Subtle Motion Background Architecture */}
      <div className="portfolio-motion-bg" aria-hidden="true" />
      <div className="portfolio-orb-sage" aria-hidden="true" />
      <div className="portfolio-vignette" aria-hidden="true" />
      <div className="portfolio-grain" aria-hidden="true" />
      <div className="cursor-spotlight" aria-hidden="true" />

      {/* Top Fixed Header */}
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Main Content Regions */}
      <main id="main-content">
        <Hero
          onOpenResume={() => setIsResumeOpen(true)}
        />
        <Projects
          onOpenCaseStudy={(project) => setSelectedCaseStudy(project)}
          onOpenOcean3D={() => setIsOcean3DOpen(true)}
        />
        <About onOpenResume={() => setIsResumeOpen(true)} />
        <Skills />
        <Hackathons />
        <BeyondCode />
        <Contact onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Fixed Left Social Rail on Wide Screens */}
      <SocialRail onOpenResume={() => setIsResumeOpen(true)} />

      {/* Modals & Drawers */}
      {selectedCaseStudy && (
        <CaseStudyModal
          project={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
          onOpenOcean3D={() => setIsOcean3DOpen(true)}
        />
      )}

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <Ocean3DViewer
        isOpen={isOcean3DOpen}
        onClose={() => setIsOcean3DOpen(false)}
      />
    </div>
  );
}
