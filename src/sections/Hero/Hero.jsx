import React from 'react';
import { ArrowRight, Terminal, Mail, Sparkles, MapPin, CheckCircle2, FileText, Code2, Layers, Cpu } from 'lucide-react';
import { Github, Linkedin } from '../../components/Icons';
import { profileData } from '../../data/profileData';
import './Hero.css';

export default function Hero({ onOpenTerminal, onOpenResume }) {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        {/* Left Column: Core Positioning */}
        <div className="hero-content">
          <div className="hero-status-pill">
            <span className="pulsing-green-dot" />
            <span className="status-text">{profileData.availability}</span>
          </div>

          <h1 className="hero-headline">
            Ideas <span className="arrow-accent">→</span> Code <span className="arrow-accent">→</span> <span className="text-gradient">Impact</span>
          </h1>

          <div className="hero-subheadline-wrapper">
            <h2 className="hero-subheadline">
              {profileData.headline}
              <span className="headline-divider">|</span>
              <span className="hero-degree-badge">B.Tech AI & Data Science</span>
            </h2>
          </div>

          <p className="hero-lead">
            I’m <strong className="text-white">{profileData.name}</strong>, a developer graduated from <em>Ramco Institute of Technology</em>. I architect practical, user-centered web applications, combining responsive frontend systems with solid APIs and data modeling.
          </p>

          {/* Primary Action Buttons */}
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary btn-lg">
              <span>Explore Projects</span>
              <ArrowRight size={18} />
            </a>

            <button onClick={onOpenResume} className="btn btn-secondary btn-lg">
              <FileText size={18} />
              <span>Verified Resume</span>
            </button>

            <button onClick={onOpenTerminal} className="btn btn-outline-cyan btn-lg">
              <Terminal size={18} />
              <span>Launch Terminal</span>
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
              <MapPin size={14} className="text-cyan" />
              <span>{profileData.location}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive "Ideas → Code → Impact" Visual Canvas */}
        <div className="hero-visual">
          <div className="glass-card pipeline-card">
            <div className="pipeline-card-top">
              <div className="terminal-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <span className="pipeline-badge">Live System Architecture</span>
            </div>

            {/* Stage 1: Ideas */}
            <div className="pipeline-node node-ideas">
              <div className="node-icon-wrap cyan-glow">
                <Sparkles size={20} className="text-cyan" />
              </div>
              <div className="node-content">
                <div className="node-header">
                  <span className="node-step">01. IDEATION</span>
                  <span className="node-status">Verified Need</span>
                </div>
                <h4 className="node-title">Human Problems & Spatial Modeling</h4>
                <p className="node-desc">Analyzing student admission friction, academic silos, and complex scientific datasets.</p>
              </div>
            </div>

            <div className="pipeline-connector">
              <div className="connector-line" />
              <div className="connector-pulse" />
            </div>

            {/* Stage 2: Code */}
            <div className="pipeline-node node-code">
              <div className="node-icon-wrap violet-glow">
                <Code2 size={20} className="text-violet" />
              </div>
              <div className="node-content">
                <div className="node-header">
                  <span className="node-step">02. ENGINEERING</span>
                  <span className="node-status">Full-Stack Core</span>
                </div>
                <h4 className="node-title">React · FastAPI · PostgreSQL · 3D</h4>
                <p className="node-desc">Translating logic into component architectures, spatial indexing, and sub-100ms vector search.</p>
              </div>
            </div>

            <div className="pipeline-connector">
              <div className="connector-line" />
              <div className="connector-pulse" />
            </div>

            {/* Stage 3: Impact */}
            <div className="pipeline-node node-impact">
              <div className="node-icon-wrap emerald-glow">
                <CheckCircle2 size={20} className="text-emerald" />
              </div>
              <div className="node-content">
                <div className="node-header">
                  <span className="node-step">03. IMPACT</span>
                  <span className="node-status">Production Ready</span>
                </div>
                <h4 className="node-title">100+ Colleges Mapped · SIH · TechFest</h4>
                <p className="node-desc">Measurable student utility, 60fps scientific graphics, and coordinated 150+ hackathon participants.</p>
              </div>
            </div>

            {/* Live Interactive Footer */}
            <div className="pipeline-card-bottom">
              <div className="code-snippet-preview">
                <code>const impact = await bala.build({'{'} idea, precision: 'high' {'}'});</code>
              </div>
            </div>
          </div>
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
    </section>
  );
}
