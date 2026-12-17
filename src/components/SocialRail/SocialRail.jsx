import React from 'react';
import { Mail, FileText } from 'lucide-react';
import { Github, Linkedin } from '../Icons';
import { profileData } from '../../data/profileData';
import './SocialRail.css';

export default function SocialRail({ onOpenResume }) {
  return (
    <aside className="fixed-social-rail" aria-label="Quick Social Links">
      <div className="social-rail-links">
        <a
          href={profileData.socialLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          className="social-rail-item"
          title="GitHub Profile"
          aria-label="GitHub Profile"
        >
          <Github size={18} />
          <span className="social-rail-tooltip">GitHub</span>
        </a>

        <a
          href={profileData.socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="social-rail-item"
          title="LinkedIn Profile"
          aria-label="LinkedIn Profile"
        >
          <Linkedin size={18} />
          <span className="social-rail-tooltip">LinkedIn</span>
        </a>

        <a
          href={`mailto:${profileData.socialLinks.email}`}
          className="social-rail-item"
          title="Send Direct Email"
          aria-label="Send Direct Email"
        >
          <Mail size={18} />
          <span className="social-rail-tooltip">Email</span>
        </a>

        <button
          onClick={onOpenResume}
          className="social-rail-item"
          title="Verified Resume"
          aria-label="Verified Resume"
        >
          <FileText size={18} />
          <span className="social-rail-tooltip">Resume</span>
        </button>
      </div>
      <div className="social-rail-line" />
    </aside>
  );
}
