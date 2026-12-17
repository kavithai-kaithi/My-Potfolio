import React, { useEffect } from 'react';
import { X, ExternalLink, CheckCircle2, AlertCircle, Cpu, Layers, GitBranch, ArrowRight, ShieldCheck, Globe } from 'lucide-react';
import { Github } from '../Icons';
import './CaseStudyModal.css';

export default function CaseStudyModal({ project, onClose, onOpenOcean3D }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="case-study-title">
      <div className="modal-content case-study-modal" onClick={(e) => e.stopPropagation()}>
        {/* Modal Top Bar */}
        <div className="case-study-header">
          <div className="header-meta">
            <span className="badge badge-cyan">{project.category}</span>
            <span className="badge badge-emerald">
              <CheckCircle2 size={13} />
              {project.status}
            </span>
            <span className="badge badge-violet">{project.role}</span>
          </div>

          <button
            onClick={onClose}
            className="modal-close-btn"
            aria-label="Close Case Study"
          >
            <X size={20} />
          </button>
        </div>

        {/* Featured Visual Banner */}
        {project.imageUrl && (
          <div className="case-study-banner-wrap">
            <img
              src={project.imageUrl}
              alt={`${project.title} Architecture Preview`}
              className="case-study-banner-img"
            />
            <div className="case-study-banner-overlay" />
          </div>
        )}

        {/* Title & Core Meta */}
        <div className="case-study-hero">
          <h2 id="case-study-title" className="case-study-title">{project.title}</h2>
          <p className="case-study-lead">{project.oneLiner}</p>

          <div className="meta-grid">
            <div className="meta-item">
              <span className="meta-label">Team Structure</span>
              <span className="meta-value">{project.teamSize}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Timeline</span>
              <span className="meta-value">{project.timeline}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Primary Role</span>
              <span className="meta-value">{project.role}</span>
            </div>
          </div>

          {project.has3DInteractive && (
            <div className="cs-3d-launch-banner" style={{ marginTop: '1.25rem' }}>
              <button
                onClick={() => {
                  if (onOpenOcean3D) onOpenOcean3D();
                }}
                className="btn btn-primary"
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
                  boxShadow: '0 0 20px rgba(6, 182, 212, 0.35)',
                  fontWeight: 700
                }}
              >
                <Globe size={18} />
                <span>Launch Live Interactive 3D WebGL Ocean Simulation</span>
              </button>
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="case-study-body">
          {/* Section: Problem & Context */}
          <section className="cs-section">
            <h4 className="cs-heading">
              <AlertCircle size={18} className="text-cyan" />
              1. Problem Statement & User Context
            </h4>
            <div className="cs-card">
              <p className="cs-text">{project.caseStudy.overview}</p>
              <div className="cs-callout-problem">
                <strong>Core Challenge: </strong>
                {project.caseStudy.problem}
              </div>
            </div>
          </section>

          {/* Section: Solution */}
          <section className="cs-section">
            <h4 className="cs-heading">
              <CheckCircle2 size={18} className="text-emerald" />
              2. Engineered Solution
            </h4>
            <div className="cs-card">
              <p className="cs-text">{project.caseStudy.solution}</p>
            </div>
          </section>

          {/* Section: System Architecture Diagram */}
          <section className="cs-section">
            <h4 className="cs-heading">
              <Layers size={18} className="text-cyan" />
              3. System Architecture & Flow
            </h4>
            <div className="architecture-container">
              <div className="architecture-grid">
                {project.caseStudy.architecture.map((arch, idx) => (
                  <div key={idx} className="arch-card">
                    <div className="arch-layer-header">
                      <span className="arch-step">0{idx + 1}</span>
                      <span className="arch-layer-name">{arch.layer}</span>
                    </div>
                    <div className="arch-tech-badge">{arch.tech}</div>
                    <p className="arch-detail">{arch.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section: Bala's Personal Contribution */}
          <section className="cs-section">
            <h4 className="cs-heading">
              <ShieldCheck size={18} className="text-cyan" />
              4. Bala's Personal Contribution vs Team
            </h4>
            <div className="cs-card cs-contribution-box">
              <p className="cs-text">{project.contribution}</p>
            </div>
          </section>

          {/* Section: Technical Challenges & Resolution */}
          <section className="cs-section">
            <h4 className="cs-heading">
              <Cpu size={18} className="text-violet" />
              5. Engineering Hurdles & Deep Dives
            </h4>
            <div className="challenges-list">
              {project.caseStudy.keyChallenges.map((item, idx) => (
                <div key={idx} className="challenge-item">
                  <div className="challenge-num">Hurdle {idx + 1}</div>
                  <div className="challenge-content">
                    <p className="challenge-desc">
                      <strong>Problem: </strong>
                      {item.challenge}
                    </p>
                    <p className="solution-desc">
                      <strong>Resolution: </strong>
                      {item.resolution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section: Technologies & Verified Outcome */}
          <section className="cs-section">
            <h4 className="cs-heading">
              <GitBranch size={18} className="text-cyan" />
              6. Technology Stack & Verified Outcome
            </h4>
            <div className="tech-tags-large">
              {project.technologies.map((tech, idx) => (
                <span key={idx} className="badge badge-cyan">{tech}</span>
              ))}
            </div>
            <div className="outcome-box">
              <p>{project.caseStudy.outcome}</p>
            </div>
          </section>
        </div>

        {/* Modal Footer Actions */}
        <div className="case-study-footer">
          <div className="footer-links">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Github size={16} />
                Repository
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <ExternalLink size={16} />
                Live Demo Preview
              </a>
            )}
          </div>
          <button onClick={onClose} className="btn btn-ghost">
            Close Case Study
          </button>
        </div>
      </div>
    </div>
  );
}
