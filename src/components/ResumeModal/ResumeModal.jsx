import React, { useEffect } from 'react';
import { X, Download, Printer, CheckCircle, Mail, MapPin, Globe, ExternalLink } from 'lucide-react';
import { Github, Linkedin } from '../Icons';
import confetti from 'canvas-confetti';
import { profileData } from '../../data/profileData';
import { projectsData } from '../../data/projectsData';
import { skillsData } from '../../data/skillsData';
import { hackathonsData } from '../../data/hackathonsData';
import { trackAnalyticsEvent } from '../../services/api';
import './ResumeModal.css';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      trackAnalyticsEvent('resume_modal_open', 'Resume Viewed');
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    trackAnalyticsEvent('resume_download', 'Print Triggered');
    window.print();
  };

  const handleDownload = () => {
    trackAnalyticsEvent('resume_download', 'PDF Downloaded');
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    } catch (e) {}
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="resume-title">
      <div className="modal-content resume-modal" onClick={(e) => e.stopPropagation()}>
        {/* Top Controls Bar */}
        <div className="resume-header-bar">
          <div className="resume-header-info">
            <span className="badge badge-cyan">Recruiter-Verified View</span>
            <span className="resume-status-text">Ready for Full-Stack Opportunities</span>
          </div>

          <div className="resume-actions">
            <button onClick={handlePrint} className="btn btn-secondary btn-sm" title="Print Resume">
              <Printer size={16} />
              <span>Print</span>
            </button>
            <button onClick={handleDownload} className="btn btn-primary btn-sm" title="Download or Save as PDF">
              <Download size={16} />
              <span>Download PDF</span>
            </button>
            <button onClick={onClose} className="modal-close-btn" aria-label="Close Resume">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Printable / Rendered Resume Sheet */}
        <div className="resume-sheet" id="printable-resume">
          {/* Header with Portrait */}
          <header className="resume-personal resume-header-with-photo">
            <div className="resume-photo-frame">
              <img
                src={profileData.portraitUrl}
                alt={profileData.name}
                className="resume-photo"
              />
            </div>
            <div className="resume-header-text-block">
              <h1 className="resume-name" id="resume-title">{profileData.name}</h1>
              <p className="resume-target-title">{profileData.headline} · AI & Data Science Graduate</p>

              <div className="resume-contact-row">
                <span className="contact-item">
                  <MapPin size={13} /> {profileData.location}
                </span>
                <a href={`mailto:${profileData.socialLinks.email}`} className="contact-item link">
                  <Mail size={13} /> {profileData.socialLinks.email}
                </a>
                <a href={profileData.socialLinks.github} target="_blank" rel="noopener noreferrer" className="contact-item link">
                  <Github size={13} /> github.com/kavithai-kaithi
                </a>
                <a href={profileData.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="contact-item link">
                  <Linkedin size={13} /> linkedin.com/in/i-balasubbra-manian-64bb11385
                </a>
              </div>
            </div>
          </header>

          {/* Professional Summary */}
          <section className="resume-section">
            <h2 className="resume-heading">Professional Summary</h2>
            <div className="resume-divider" />
            <p className="resume-summary-text">
              Results-driven Full-Stack Developer with academic roots in Artificial Intelligence & Data Science from Ramco Institute of Technology (Class of 2025). Proven track record designing and launching production-ready web apps—from spatial discovery platforms to 3D scientific visualization tools. Strong expertise across React, modern JavaScript, Node.js, Python, PostgreSQL, and Supabase with hands-on experience leading hackathon teams and student tech events.
            </p>
          </section>

          {/* Education */}
          <section className="resume-section">
            <h2 className="resume-heading">Education</h2>
            <div className="resume-divider" />
            <div className="resume-item">
              <div className="resume-item-header">
                <div>
                  <h3 className="resume-item-title">{profileData.education.degree}</h3>
                  <p className="resume-item-subtitle">{profileData.education.institution} · {profileData.education.location}</p>
                </div>
                <span className="resume-item-date">{profileData.education.graduationYear} (Graduating)</span>
              </div>
              <p className="resume-coursework">
                <strong>Core Coursework:</strong> {profileData.education.coursework.join(', ')}
              </p>
            </div>
          </section>

          {/* Featured Projects with Individual Contributions */}
          <section className="resume-section">
            <h2 className="resume-heading">Featured Engineering Projects</h2>
            <div className="resume-divider" />
            {projectsData.slice(0, 3).map((proj) => (
              <div key={proj.id} className="resume-project-item">
                <div className="resume-item-header">
                  <div>
                    <h3 className="resume-item-title">
                      {proj.title}
                      <span className="resume-role-tag">[{proj.role}]</span>
                    </h3>
                    <p className="resume-tech-line">Tech: {proj.technologies.join(', ')}</p>
                  </div>
                  <span className="resume-item-date">{proj.timeline}</span>
                </div>
                <ul className="resume-bullets">
                  <li><strong>Core Problem & Solution:</strong> {proj.oneLiner}</li>
                  <li><strong>Individual Contribution:</strong> {proj.contribution}</li>
                  <li><strong>Verified Metrics:</strong> {proj.highlights[0]}</li>
                </ul>
              </div>
            ))}
          </section>

          {/* Technical Skills */}
          <section className="resume-section">
            <h2 className="resume-heading">Technical Skills & Architecture</h2>
            <div className="resume-divider" />
            <div className="resume-skills-grid">
              {skillsData.map((cat, idx) => (
                <div key={idx} className="resume-skill-row">
                  <span className="skill-cat-title">{cat.category}:</span>
                  <span className="skill-cat-values">{cat.skills.map((s) => s.name).join(', ')}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Hackathons & Leadership */}
          <section className="resume-section">
            <h2 className="resume-heading">Hackathons & Technical Leadership</h2>
            <div className="resume-divider" />
            <ul className="resume-bullets">
              {hackathonsData.map((h) => (
                <li key={h.id}>
                  <strong>{h.title} ({h.year})</strong> — <em>{h.role}</em>: {h.summary}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
