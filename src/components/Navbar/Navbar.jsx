import React, { useState, useEffect } from 'react';
import { Moon, Sun, ArrowUpRight, Menu, X, Send, FileText } from 'lucide-react';
import { profileData } from '../../data/profileData';
import './Navbar.css';

export default function Navbar({ onOpenResume, theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['hero', 'about', 'skills', 'projects', 'hackathons', 'beyond-code', 'contact'];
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
    { name: 'Home', href: '#hero', id: 'hero' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Journey', href: '#hackathons', id: 'hackathons' },
    { name: 'Beyond Code', href: '#beyond-code', id: 'beyond-code' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className={`navbar-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Brand Logo & Single-Line Identity */}
        <a href="#hero" className="navbar-brand" aria-label="Bala.dev — Bala Subbramanian I Homepage">
          <div className="brand-monogram">
            <span className="monogram-text">BI</span>
          </div>
          <div className="brand-text brand-single-line">
            <span className="brand-name">{profileData.brandName}</span>
            <span className="brand-separator" aria-hidden="true">·</span>
            <span className="brand-role">{profileData.brandTagline}</span>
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
          {/* Resume Modal View (Outline Button) */}
          <button
            onClick={onOpenResume}
            className="action-btn resume-btn"
            title="View & Download Verified Resume"
            aria-label="View Resume"
          >
            <span className="btn-label-desktop">Resume</span>
            <ArrowUpRight size={15} />
          </button>

          {/* Visible Let's Talk CTA */}
          <a href="#contact" className="action-btn connect-cta-btn">
            <Send size={14} />
            <span className="btn-label-desktop">Let's Talk</span>
          </a>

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
                <span>View Full Resume</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
