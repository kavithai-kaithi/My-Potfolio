import React from 'react';
import { ExternalLink, BookOpen, Layers, CheckCircle, Sparkles, Globe, Users, User } from 'lucide-react';
import { Github } from '../Icons';
import { trackAnalyticsEvent } from '../../services/api';
import './ProjectCard.css';

export default function ProjectCard({ project, onOpenCaseStudy, onOpenOcean3D }) {
  const isTeam = project.teamSize && project.teamSize.toLowerCase().includes('team');

  const handleCaseStudyClick = () => {
    trackAnalyticsEvent('project_view', project.title, { id: project.id, category: project.category });
    onOpenCaseStudy(project);
  };

  return (
    <article className="project-card glass-card">
      {/* Project Visual Showcase */}
      {project.imageUrl && (
        <div
          className="card-image-wrap"
          onClick={handleCaseStudyClick}
          title={`Click to view full architecture & case study for ${project.title}`}
        >
          <img
            src={project.imageUrl}
            alt={`${project.title} Architectural Showcase`}
            className="card-image"
            loading="lazy"
          />
          <div className="card-image-overlay" />
          <span className="card-image-badge">{project.category}</span>
          <div className="card-image-hover-hint">
            <BookOpen size={14} />
            <span>View Architecture</span>
          </div>
        </div>
      )}

      <div className="card-top">
        <div className="card-meta">
          <span className="badge badge-cyan">{project.category}</span>
          <span className="badge badge-emerald">
            <CheckCircle size={12} />
            {project.status}
          </span>
          <span className="badge badge-subtle-team">
            {isTeam ? <Users size={11} /> : <User size={11} />}
            {project.teamSize?.split('(')[0] || 'Individual'}
          </span>
        </div>
        <span className="card-timeline">{project.timeline}</span>
      </div>

      <h3 className="card-title">{project.title}</h3>
      <p className="card-oneliner">{project.oneLiner}</p>

      {/* Bala's Specific Contribution - Key Recruiter Focus */}
      <div className="card-contribution">
        <span className="contribution-label">
          <Sparkles size={13} className="text-cyan" />
          Bala's Contribution:
        </span>
        <p className="contribution-text">{project.contribution}</p>
      </div>

      {/* Key Highlights preview */}
      <div className="card-highlights">
        {project.highlights.slice(0, 2).map((highlight, idx) => (
          <div key={idx} className="highlight-item">
            <span className="highlight-bullet">▹</span>
            <span className="highlight-text">{highlight}</span>
          </div>
        ))}
      </div>

      {/* Tech Stack Pills */}
      <div className="card-tech-stack">
        {project.technologies.map((tech, idx) => (
          <span key={idx} className="tech-pill">
            {tech}
          </span>
        ))}
      </div>

      {/* Interactive 3D Callout (For 3D Ocean Project) */}
      {project.has3DInteractive && (
        <div className="card-3d-callout">
          <button
            onClick={() => onOpenOcean3D && onOpenOcean3D()}
            className="btn btn-3d-interactive"
            aria-label="Launch interactive 3D WebGL ocean globe simulation"
          >
            <Globe size={16} className="text-cyan animate-spin-slow" />
            <span>Launch Live 3D Globe Simulation</span>
          </button>
        </div>
      )}

      {/* Action Footer */}
      <div className="card-actions">
        <button
          onClick={handleCaseStudyClick}
          className="btn btn-primary card-btn-case-study"
          aria-label={`View Case Study for ${project.title}`}
        >
          <BookOpen size={16} />
          Case Study & Architecture
        </button>

        <div className="card-links">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-link"
              title="View Source Code on GitHub"
              aria-label={`GitHub repository for ${project.title}`}
            >
              <Github size={18} />
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-link"
              title="Live Project / Demo Link"
              aria-label={`Live Demo for ${project.title}`}
            >
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
