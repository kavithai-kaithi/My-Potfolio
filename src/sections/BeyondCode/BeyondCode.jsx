import React, { useState } from 'react';
import { Feather, Languages, Sparkles, BookOpen, Heart, Quote } from 'lucide-react';
import { profileData } from '../../data/profileData';
import './BeyondCode.css';

export default function BeyondCode() {
  const [language, setLanguage] = useState('tamil'); // 'tamil' or 'english'

  return (
    <section id="beyond-code" className="section beyond-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-eyebrow">
            <Feather size={14} />
            <span>Creative Discipline & Expression</span>
          </div>
          <h2 className="section-title">
            Beyond the Code: <span className="text-gradient">Words & Ideas</span>
          </h2>
          <p className="section-subtitle">
            Tamil poetry cultivates a respect for cadence, semantic economy, and precision—disciplines that directly enrich how I write maintainable software.
          </p>
        </div>

        {/* Poetry Feature Card */}
        <div className="glass-card poetry-container">
          {/* Header Controls */}
          <div className="poetry-header">
            <div className="poetry-meta">
              <Quote size={20} className="text-cyan" />
              <span className="poetry-genre">Original Tamil Verse</span>
            </div>

            {/* Language Switcher */}
            <div className="lang-switcher" role="group" aria-label="Poetry language selector">
              <button
                onClick={() => setLanguage('tamil')}
                className={`lang-btn ${language === 'tamil' ? 'active' : ''}`}
                aria-pressed={language === 'tamil'}
              >
                தமிழ் (Original)
              </button>
              <button
                onClick={() => setLanguage('english')}
                className={`lang-btn ${language === 'english' ? 'active' : ''}`}
                aria-pressed={language === 'english'}
              >
                English (Translation)
              </button>
            </div>
          </div>

          {/* Poem Display */}
          <div className="poetry-display">
            <div className="poetry-verse-box">
              <h3 className={`poem-title ${language === 'tamil' ? 'font-tamil' : ''}`}>
                {language === 'tamil' ? profileData.poetry.titleTamil : profileData.poetry.titleEnglish}
              </h3>

              <div className="poem-stanzas">
                {language === 'tamil'
                  ? profileData.poetry.stanzasTamil.map((line, idx) => (
                      <p key={idx} className="poem-line font-tamil">{line}</p>
                    ))
                  : profileData.poetry.stanzasEnglish.map((line, idx) => (
                      <p key={idx} className="poem-line font-english">{line}</p>
                    ))}
              </div>

              <div className="poem-signature">
                <span className="signature-line" />
                <span className="signature-author">— {profileData.name}</span>
              </div>
            </div>

            {/* Reflection & Connection to Code */}
            <div className="poetry-reflection">
              <h4 className="reflection-title">The Connection to Software Engineering</h4>
              <p className="reflection-text">
                {profileData.poetry.philosophy}
              </p>
              <div className="reflection-highlights">
                <div className="ref-pill">
                  <span className="ref-dot cyan" />
                  <span>Economy of Expression: No wasted syllables, no redundant code.</span>
                </div>
                <div className="ref-pill">
                  <span className="ref-dot violet" />
                  <span>Structural Cadence: Rhythmic flow in verse mirrors modular component harmony.</span>
                </div>
                <div className="ref-pill">
                  <span className="ref-dot emerald" />
                  <span>Human Resonance: Writing for readers first—whether poetry lovers or peer reviewers.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
