import React, { useState, useEffect } from 'react';
import { Terminal, Moon, Sun, FileText, Menu, X, Sparkles, Send } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ onOpenTerminal, onOpenResume, theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['hero', 'projects', 'about', 'skills', 'hackathons', 'beyond-code', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Hackathons', href: '#hackathons', id: 'hackathons' },
    { name: 'Beyond Code', href: '#beyond-code', id: 'beyond-code' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className={`navbar-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Brand Logo */}
        <a href="#hero" className="navbar-brand" aria-label="Bala Subbramanian Homepage">
          <div className="brand-symbol">
            <span className="brand-angle">&lt;</span>
            <span className="brand-letter">B</span>
            <span className="brand-angle">&gt;</span>
          </div>
          <div className="brand-text">
            <span className="brand-name">Bala Subbramanian I</span>
            <span className="brand-role">Full-Stack Dev</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="navbar-nav desktop-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
            >
              {link.name}
              {activeSection === link.id && <span className="active-dot" />}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="navbar-actions">
          {/* Interactive Terminal Toggle */}
          <button
            onClick={onOpenTerminal}
            className="action-btn terminal-btn"
            title="Launch Interactive Terminal (Ctrl + ~)"
            aria-label="Open Interactive Terminal"
          >
            <Terminal size={17} />
            <span className="btn-label-desktop">Terminal</span>
          </button>

          {/* Resume Modal View */}
          <button
            onClick={onOpenResume}
            className="action-btn resume-btn"
            title="View & Download Verified Resume"
            aria-label="View Resume"
          >
            <FileText size={17} />
            <span className="btn-label-desktop">Resume</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="action-btn theme-toggle"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            aria-label="Toggle Color Theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="action-btn mobile-menu-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="mobile-drawer" role="dialog" aria-modal="true">
          <div className="mobile-drawer-content">
            <div className="mobile-links">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className={`mobile-nav-link ${activeSection === link.id ? 'active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="mobile-drawer-footer">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                <FileText size={18} />
                View Full Resume
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTerminal();
                }}
                className="btn btn-secondary"
                style={{ width: '100%', marginTop: '0.75rem' }}
              >
                <Terminal size={18} />
                Open Interactive Terminal
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
