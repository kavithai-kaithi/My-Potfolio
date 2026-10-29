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
import InteractiveTerminal from './components/InteractiveTerminal/InteractiveTerminal';
import ResumeModal from './components/ResumeModal/ResumeModal';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    const handleGlobalKey = (e) => {
      // Shortcut to open terminal: Ctrl + ` or Ctrl + ~
      if (e.ctrlKey && (e.key === '`' || e.key === '~')) {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  return (
    <div className="portfolio-app">
      {/* Top Fixed Header */}
      <Navbar
        onOpenTerminal={() => setIsTerminalOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Main Content Regions */}
      <main id="main-content">
        <Hero
          onOpenTerminal={() => setIsTerminalOpen(true)}
          onOpenResume={() => setIsResumeOpen(true)}
        />
        <Projects onOpenCaseStudy={(project) => setSelectedCaseStudy(project)} />
        <About onOpenResume={() => setIsResumeOpen(true)} />
        <Skills />
        <Hackathons />
        <BeyondCode />
        <Contact onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      {/* Footer */}
      <Footer onOpenTerminal={() => setIsTerminalOpen(true)} />

      {/* Modals & Drawers */}
      {selectedCaseStudy && (
        <CaseStudyModal
          project={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
        />
      )}

      <InteractiveTerminal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
