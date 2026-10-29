import React from 'react';
import { ExternalLink, BookOpen, Layers, CheckCircle, Sparkles } from 'lucide-react';
import { Github } from '../Icons';
import './ProjectCard.css';

export default function ProjectCard({ project, onOpenCaseStudy }) {
  return (
    <article className="project-card glass-card">
      <div className="card-top">
        <div className="card-meta">
          <span className="badge badge-cyan">{project.category}</span>
          <span className="badge badge-emerald">
            <CheckCircle size={12} />
            {project.status}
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

      {/* Action Footer */}
      <div className="card-actions">
        <button
          onClick={() => onOpenCaseStudy(project)}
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
