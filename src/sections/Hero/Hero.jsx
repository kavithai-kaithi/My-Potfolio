import React, { useState } from 'react';
import { ArrowRight, Mail, Sparkles, MapPin, FileText, Code2, ChevronDown, User, Box, GraduationCap, Send } from 'lucide-react';
import { Github, Linkedin } from '../../components/Icons';
import { profileData } from '../../data/profileData';
import Hero3DScene from '../../components/Hero3D/Hero3DScene';
import './Hero.css';

export default function Hero({ onOpenResume }) {
  const [visualMode, setVisualMode] = useState('portrait'); // 'portrait' | '3d'
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        {/* Left Column: Core Positioning & Identity */}
        <div className="hero-content">
          <div className="hero-status-pill">
            <span className="pulsing-green-dot" />
            <span className="status-text">{profileData.availability}</span>
          </div>

          <div className="hero-eyebrow-tag">
            <Sparkles size={14} className="text-terracotta" />
            <span>HELLO, I'M {profileData.name.toUpperCase()}</span>
          </div>

          <h1 className="hero-headline">
            {profileData.headline}
          </h1>

          <div className="hero-subheadline-wrapper">
            <h2 className="hero-subheadline">
              <span className="hero-specialization">{profileData.roleSpecialization}</span>
            </h2>
            <p className="hero-degree-line">
              <GraduationCap size={16} className="text-terracotta" />
              <span>B.Tech in Artificial Intelligence & Data Science · Ramco Institute of Technology (Class of 2025)</span>
            </p>
          </div>

          <p className="hero-lead">
            {profileData.heroIntro}
          </p>

          <div className="hero-signature-quote">
            <span className="quote-accent">“</span>
            <span>{profileData.supportingLine}</span>
          </div>

          {/* Primary Action Buttons */}
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary btn-lg">
              <span>Explore My Work</span>
              <ArrowRight size={18} />
            </a>

            <a href="#contact" className="btn btn-secondary btn-lg">
              <Send size={18} />
              <span>Let's Talk</span>
            </a>

            <button onClick={onOpenResume} className="btn btn-outline-cyan btn-lg">
              <FileText size={18} />
              <span>Download Resume</span>
            </button>
          </div>

          {/* Recruiter Quick Verification Links */}
          <div className="hero-quick-meta">
            <div className="meta-link-group">
              <a
                href={profileData.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-quick-link"
                title="GitHub Profile"
              >
                <Github size={18} />
                <span>GitHub</span>
              </a>
              <a
                href={profileData.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-quick-link"
                title="LinkedIn Profile"
              >
                <Linkedin size={18} />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profileData.socialLinks.email}`}
                className="social-quick-link"
                title="Direct Email"
              >
                <Mail size={18} />
                <span>Direct Mail</span>
              </a>
            </div>

            <div className="hero-location-tag">
              <MapPin size={14} className="text-terracotta" />
              <span>{profileData.location}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Prominent Portrait Showcase (Zero Architecture Clutter) */}
        <div className="hero-visual-col">
          {/* Mode Switcher Tabs */}
          <div className="visual-mode-toggle" role="tablist" aria-label="Visual presentation mode">
            <button
              onClick={() => setVisualMode('portrait')}
              className={`mode-btn ${visualMode === 'portrait' ? 'active' : ''}`}
              role="tab"
              aria-selected={visualMode === 'portrait'}
            >
              <User size={14} />
              <span>Profile Portrait</span>
            </button>
            <button
              onClick={() => setVisualMode('3d')}
              className={`mode-btn ${visualMode === '3d' ? 'active' : ''}`}
              role="tab"
              aria-selected={visualMode === '3d'}
            >
              <Box size={14} />
              <span>Interactive 3D Sphere</span>
            </button>
          </div>

          {/* Dynamic Visual Content */}
          {visualMode === 'portrait' ? (
            <div
              className="portrait-showcase-wrapper"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              {/* Outer decorative terracotta framing */}
              <div
                className="portrait-frame"
                style={{
                  transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`
                }}
              >
                <div className="portrait-offset-glow" />
                <div className="portrait-accent-border" />
                
                {/* Main Portrait Image */}
                <div className="portrait-image-container">
                  <img
                    src={profileData.portraitUrl}
                    alt="Bala Subbramanian I — Full-Stack Developer Portrait"
                    className="portrait-img"
                    loading="eager"
                  />
                  <div className="portrait-gradient-overlay" />
                </div>

                {/* Floating Tag 1: Top Right */}
                <div className="portrait-badge badge-top-right">
                  <Code2 size={14} className="text-terracotta" />
                  <span>Full-Stack Dev</span>
                </div>

                {/* Floating Tag 2: Bottom Left */}
                <div className="portrait-badge badge-bottom-left">
                  <GraduationCap size={14} className="text-terracotta" />
                  <span>AI & DS '25 · RIT</span>
                </div>

                {/* Floating Tag 3: Bottom Right */}
                <div className="portrait-badge badge-bottom-right">
                  <Sparkles size={14} className="text-terracotta" />
                  <span>8+ Practical Projects</span>
                </div>
              </div>

              {/* Caption Tag */}
              <div className="portrait-caption">
                <span className="caption-dot" />
                <span>Bala Subbramanian I · Full-Stack Developer</span>
              </div>
            </div>
          ) : (
            <Hero3DScene />
          )}
        </div>
      </div>

      {/* Verified Stats Strip */}
      <div className="container stats-strip">
        <div className="stats-grid">
          {profileData.stats.map((stat, idx) => (
            <div key={idx} className="stat-card">
              <div className="stat-value text-gradient">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Hero Scroll Down Indicator */}
      <a href="#about" className="hero-scroll-indicator" aria-label="Scroll to About section">
        <span>Scroll to explore</span>
        <ChevronDown size={16} className="scroll-bounce" />
      </a>
    </section>
  );
}
