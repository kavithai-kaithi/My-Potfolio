import React from 'react';
import { User, GraduationCap, Award, BookOpen, Compass, Code, CheckCircle, Terminal } from 'lucide-react';
import { profileData } from '../../data/profileData';
import './About.css';

export default function About({ onOpenResume }) {
  const coreValues = [
    {
      title: "Human-Centered Problem Solving",
      desc: "Every project starts with a real friction point—whether streamlining engineering admissions counseling or making 4000m-deep oceanographic models accessible in any mobile browser."
    },
    {
      title: "End-to-End Ownership",
      desc: "From designing normalized relational & vector schemas to crafting responsive 60fps UIs, I take pride in understanding and connecting every layer of the modern web stack."
    },
    {
      title: "Clarity & Maintainability",
      desc: "I believe code is read far more often than it is written. I value clean component boundaries, self-documenting architectures, and rigorous error handling."
    }
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-eyebrow">
            <User size={14} />
            <span>Background & Identity</span>
          </div>
          <h2 className="section-title">
            About <span className="text-gradient">Bala Subbramanian I</span>
          </h2>
          <p className="section-subtitle">
            An engineer bridging data science logic with modern full-stack web craftsmanship.
          </p>
        </div>

        {/* Main Content Layout */}
        <div className="about-grid">
          {/* Left Column: Narrative */}
          <div className="about-narrative">
            <div className="glass-card bio-card">
              <h3 className="about-card-title">My Journey Into Software Engineering</h3>
              <div className="bio-paragraphs">
                {profileData.bio.map((para, idx) => (
                  <p key={idx} className="bio-text">{para}</p>
                ))}
              </div>

              <div className="quote-box">
                <p className="quote-text">
                  “I gravitated toward Full-Stack Engineering because algorithms and data models only create lasting value when wrapped in accessible, lightning-fast interfaces that people love using.”
                </p>
              </div>

              {/* Core Pillars */}
              <div className="pillars-container">
                <h4 className="pillars-heading">How I Approach Engineering:</h4>
                <div className="pillars-list">
                  {coreValues.map((val, idx) => (
                    <div key={idx} className="pillar-item">
                      <div className="pillar-bullet">
                        <CheckCircle size={16} className="text-cyan" />
                      </div>
                      <div>
                        <h5 className="pillar-title">{val.title}</h5>
                        <p className="pillar-desc">{val.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Verified Education & Institution Card */}
          <div className="about-education-col">
            <div className="glass-card education-card">
              <div className="edu-top-badge">
                <GraduationCap size={24} className="text-cyan" />
                <span className="badge badge-cyan">Class of {profileData.education.graduationYear}</span>
              </div>

              <h3 className="edu-degree">{profileData.education.degree}</h3>
              <p className="edu-institution">{profileData.education.institution}</p>
              <p className="edu-location">{profileData.education.location}</p>

              <div className="edu-divider" />

              <h4 className="coursework-title">
                <BookOpen size={16} className="text-violet" />
                Verified Coursework & Foundations:
              </h4>

              <div className="coursework-tags">
                {profileData.education.coursework.map((course, idx) => (
                  <span key={idx} className="course-tag">
                    {course}
                  </span>
                ))}
              </div>

              <div className="edu-action-box">
                <button onClick={onOpenResume} className="btn btn-outline-cyan btn-sm" style={{ width: '100%' }}>
                  <Award size={16} />
                  View Academic Credentials in Resume
                </button>
              </div>
            </div>

            {/* Quick Facts Card */}
            <div className="glass-card quick-facts-card">
              <h4 className="facts-heading">Quick Recruiter Facts:</h4>
              <ul className="facts-list">
                <li>
                  <span className="fact-label">Location:</span>
                  <span className="fact-val">{profileData.location}</span>
                </li>
                <li>
                  <span className="fact-label">Target Role:</span>
                  <span className="fact-val text-cyan">Full-Stack Developer</span>
                </li>
                <li>
                  <span className="fact-label">Primary Stack:</span>
                  <span className="fact-val">React, Node.js, Python, PostgreSQL</span>
                </li>
                <li>
                  <span className="fact-label">Availability:</span>
                  <span className="fact-val text-emerald">Immediate / Entry-Level</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
