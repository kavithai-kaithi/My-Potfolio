import React from 'react';
import { ArrowUp, Mail, Heart, Sparkles, Terminal } from 'lucide-react';
import { Github, Linkedin } from '../Icons';
import { profileData } from '../../data/profileData';
import './Footer.css';

export default function Footer({ onOpenTerminal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-root">
      <div className="container footer-container">
        <div className="footer-top">
          <div className="footer-brand-col">
            <div className="footer-logo">
              <span className="brand-angle">&lt;</span>
              <span className="brand-letter">B</span>
              <span className="brand-angle">&gt;</span>
              <span className="footer-name">{profileData.name}</span>
            </div>
            <p className="footer-bio-snippet">
              Full-Stack Developer · B.Tech AI & Data Science (Ramco Institute of Technology). Engineering web solutions with clarity, data precision, and purposeful design.
            </p>
            <div className="footer-motif">
              <Sparkles size={14} className="text-cyan" />
              <span>{profileData.conceptMotif}</span>
            </div>
          </div>

          <div className="footer-nav-col">
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-nav-list">
              <li><a href="#hero">Home</a></li>
              <li><a href="#projects">Projects & Case Studies</a></li>
              <li><a href="#about">About & Background</a></li>
              <li><a href="#skills">Skills & Architecture</a></li>
              <li><a href="#hackathons">Hackathons & Community</a></li>
              <li><a href="#beyond-code">Words & Ideas (Poetry)</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-connect-col">
            <h4 className="footer-col-title">Verified Channels</h4>
            <div className="footer-social-links">
              <a
                href={profileData.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="GitHub Profile"
              >
                <Github size={18} />
                <span>GitHub</span>
              </a>
              <a
                href={profileData.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={18} />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profileData.socialLinks.email}`}
                className="footer-social-btn"
                aria-label="Send direct email"
              >
                <Mail size={18} />
                <span>Email</span>
              </a>
              <button
                onClick={onOpenTerminal}
                className="footer-social-btn terminal-trigger"
                aria-label="Open Interactive CLI Terminal"
              >
                <Terminal size={18} />
                <span>Interactive CLI</span>
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copy">
            <span>© {new Date().getFullYear()} {profileData.name}. All verified rights reserved.</span>
            <span className="footer-tech-tag">Built with React 18 & Modular CSS</span>
          </div>

          <button onClick={scrollToTop} className="back-to-top-btn" aria-label="Back to top of page">
            <span>Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
