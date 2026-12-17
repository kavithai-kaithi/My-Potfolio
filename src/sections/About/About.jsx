import React from 'react';
import { User, GraduationCap, Award, BookOpen, Compass, Code, CheckCircle, FileText, Sparkles, Brain, HeartHandshake } from 'lucide-react';
import { profileData } from '../../data/profileData';
import './About.css';

export default function About({ onOpenResume }) {
  const coreValues = [
    {
      title: "Human-Centered Problem Solving",
      desc: "Every project starts with a real friction point—whether streamlining engineering admissions counseling or making 4000m-deep oceanographic models easier to explore in the browser."
    },
    {
      title: "End-to-End Ownership",
      desc: "From designing relational and vector schemas to crafting responsive UIs, I enjoy understanding and connecting every layer of the web stack."
    },
    {
      title: "Clarity & Maintainability",
      desc: "Code is read far more often than it is written. I prioritize clean component boundaries, self-documenting structure, and clear error handling."
    }
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-eyebrow">
            <User size={14} className="text-terracotta" />
            <span>Background & Identity</span>
          </div>
          <h2 className="section-title">
            About <span className="text-terracotta">{profileData.name}</span>
          </h2>
          <p className="section-subtitle">
            An engineer combining data science foundations with modern full-stack web development.
          </p>
        </div>

        {/* Main Content Layout */}
        <div className="about-grid">
          {/* Left Column: Editorial Narrative & Principles */}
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
                  “I gravitated toward Full-Stack Engineering because algorithms and data models create lasting value when paired with accessible, responsive interfaces that people love using.”
                </p>
              </div>

              {/* Core Pillars */}
              <div className="pillars-container">
                <h4 className="pillars-heading">How I Approach Engineering:</h4>
                <div className="pillars-list">
                  {coreValues.map((val, idx) => (
                    <div key={idx} className="pillar-item">
                      <div className="pillar-bullet">
                        <CheckCircle size={16} className="text-terracotta" />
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

          {/* Right Column: 2x2 Fact Cards Grid (Blueprint Specification) */}
          <div className="about-facts-col">
            <div className="fact-cards-grid">
              {/* Fact 1: Education */}
              <div className="glass-card fact-card">
                <div className="fact-card-header">
                  <div className="fact-icon-wrap">
                    <GraduationCap size={20} className="text-terracotta" />
                  </div>
                  <div>
                    <span className="fact-label">Education</span>
                    <h4 className="fact-title">B.Tech AI & Data Science</h4>
                  </div>
                </div>
                <p className="fact-desc">
                  Ramco Institute of Technology (Class of 2025). Grounded in data structures, algorithms, databases, and modern web architectures.
                </p>
                <div className="fact-tags">
                  <span className="fact-tag">Web Dev</span>
                  <span className="fact-tag">DBMS</span>
                  <span className="fact-tag">Algorithms</span>
                </div>
              </div>

              {/* Fact 2: Core Focus */}
              <div className="glass-card fact-card">
                <div className="fact-card-header">
                  <div className="fact-icon-wrap">
                    <Code size={20} className="text-terracotta" />
                  </div>
                  <div>
                    <span className="fact-label">Core Focus</span>
                    <h4 className="fact-title">Full-Stack Systems</h4>
                  </div>
                </div>
                <p className="fact-desc">
                  Building responsive React interfaces backed by Python/FastAPI, Node.js, and PostgreSQL/Supabase.
                </p>
                <div className="fact-tags">
                  <span className="fact-tag">React 18</span>
                  <span className="fact-tag">FastAPI</span>
                  <span className="fact-tag">PostgreSQL</span>
                </div>
              </div>

              {/* Fact 3: Currently Exploring */}
              <div className="glass-card fact-card">
                <div className="fact-card-header">
                  <div className="fact-icon-wrap">
                    <Brain size={20} className="text-terracotta" />
                  </div>
                  <div>
                    <span className="fact-label">Currently Exploring</span>
                    <h4 className="fact-title">Advanced Systems</h4>
                  </div>
                </div>
                <p className="fact-desc">
                  Strengthening TypeScript patterns, LLM function-calling workflows with Google Gemini, and WebGL/Three.js visualizations.
                </p>
                <div className="fact-tags">
                  <span className="fact-tag">TypeScript</span>
                  <span className="fact-tag">Gemini API</span>
                  <span className="fact-tag">Three.js</span>
                </div>
              </div>

              {/* Fact 4: Creative Discipline */}
              <div className="glass-card fact-card">
                <div className="fact-card-header">
                  <div className="fact-icon-wrap">
                    <Sparkles size={20} className="text-terracotta" />
                  </div>
                  <div>
                    <span className="fact-label">Interests & Discipline</span>
                    <h4 className="fact-title">Tamil Poetry & Hackathons</h4>
                  </div>
                </div>
                <p className="fact-desc">
                  Writing original Tamil poetry to practice concise expression, combined with coordinating 150+ student developers in campus hackathons.
                </p>
                <div className="fact-tags">
                  <span className="fact-tag">Tamil Verse</span>
                  <span className="fact-tag">Event Lead</span>
                  <span className="fact-tag">SIH '24</span>
                </div>
              </div>
            </div>

            {/* Quick Resume CTA Banner */}
            <div className="about-resume-cta glass-card">
              <div className="resume-cta-content">
                <FileText size={22} className="text-terracotta" />
                <div>
                  <h4 className="resume-cta-title">Looking for verified qualifications?</h4>
                  <p className="resume-cta-desc">Review complete academic coursework, project history, and hackathon milestones.</p>
                </div>
              </div>
              <button onClick={onOpenResume} className="btn btn-primary">
                <span>View Full Resume</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
