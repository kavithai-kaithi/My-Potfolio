import React, { useState } from 'react';
import { Feather, Quote, Code2, ArrowLeftRight, Copy, Check } from 'lucide-react';
import { profileData } from '../../data/profileData';
import './BeyondCode.css';

const VERSE_CODE_MAPPING = [
  {
    step: '01',
    codeHtml: (
      <>
        <span className="tok-keyword">const</span>{' '}
        <span className="tok-fn">craftSoftware</span>{' '}
        <span className="tok-op">=</span>{' '}
        <span className="tok-paren">(</span>
        <span className="tok-param">rawThoughts</span>
        <span className="tok-paren">)</span>{' '}
        <span className="tok-op">=&gt;</span>{' '}
        <span className="tok-paren">{'{'}</span>
      </>
    ),
    principle: 'Ideas gather into structured intent'
  },
  {
    step: '02',
    codeHtml: (
      <>
        {'  '}
        <span className="tok-keyword">const</span>{' '}
        <span className="tok-var">architecture</span>{' '}
        <span className="tok-op">=</span>{' '}
        <span className="tok-call">distill</span>
        <span className="tok-paren">(</span>
        <span className="tok-param">rawThoughts</span>
        <span className="tok-paren">)</span>;{' '}
        <span className="tok-comment">// Concise expression</span>
      </>
    ),
    principle: 'Written syntax expands into scalable systems'
  },
  {
    step: '03',
    codeHtml: (
      <>
        {'  '}
        <span className="tok-keyword">const</span>{' '}
        <span className="tok-var">interfaceUI</span>{' '}
        <span className="tok-op">=</span>{' '}
        <span className="tok-call">render</span>
        <span className="tok-paren">(</span>
        <span className="tok-var">architecture</span>
        <span className="tok-paren">)</span>;{'  '}
        <span className="tok-comment">// Clear, accessible output</span>
      </>
    ),
    principle: 'Creative vision sculpted into accessible interfaces'
  },
  {
    step: '04',
    codeHtml: (
      <>
        {'  '}
        <span className="tok-keyword">return</span>{' '}
        <span className="tok-call">deployWithImpact</span>
        <span className="tok-paren">(</span>
        <span className="tok-var">interfaceUI</span>
        <span className="tok-paren">)</span>;
      </>
    ),
    principle: 'Every concept delivered as real-world impact'
  }
];

const RAW_CODE_SNIPPET = `// Ideas → Code → Experiences → Impact
const craftSoftware = (rawThoughts) => {
  const architecture = distill(rawThoughts); // Concise expression
  const interfaceUI = render(architecture);  // Clear, accessible output
  return deployWithImpact(interfaceUI);
};`;

export default function BeyondCode() {
  const [language, setLanguage] = useState('tamil'); // 'tamil' | 'english'
  const [activeLine, setActiveLine] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(RAW_CODE_SNIPPET);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="beyond-code" className="section beyond-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-eyebrow">
            <Feather size={14} className="text-terracotta" />
            <span>Code ↔ கவிதை · Creative Discipline</span>
          </div>
          <h2 className="section-title">
            Beyond the Code: <span className="text-terracotta">Words & Ideas</span>
          </h2>
          <p className="section-subtitle">
            {profileData.poetry.philosophy}
          </p>
        </div>

        {/* Signature Dual-Pane Split-View Container */}
        <div className="glass-card poetry-container">
          {/* Header Controls */}
          <div className="poetry-header">
            <div className="poetry-meta">
              <span className="split-signature-badge">
                <Code2 size={14} className="text-terracotta" />
                <span>Code</span>
                <ArrowLeftRight size={13} className="text-terracotta" />
                <span className="font-tamil">கவிதை</span>
              </span>
              <span className="poetry-genre">Interactive Dual-Pane Mapping</span>
            </div>

            {/* Verse Language Switcher */}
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

          {/* Interactive Split-View: Left Verse ↔ Right Architecture Code */}
          <div className="split-view-grid">
            {/* Left Pane: Tamil / English Verse */}
            <div className="poetry-verse-box">
              <div className="pane-top-label">
                <span className="pane-pill">
                  <Quote size={12} className="text-terracotta" />
                  <span>{language === 'tamil' ? 'Tamil Verse · சொல்லும் செயலும்' : 'English Verse · Words and Action'}</span>
                </span>
                <span className="pane-hint">Hover a line to trace logic</span>
              </div>

              <h3 className={`poem-title ${language === 'tamil' ? 'font-tamil' : ''}`}>
                {language === 'tamil' ? profileData.poetry.titleTamil : profileData.poetry.titleEnglish}
              </h3>

              <div className="poem-stanzas">
                {(language === 'tamil'
                  ? profileData.poetry.stanzasTamil
                  : profileData.poetry.stanzasEnglish
                ).map((line, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onMouseEnter={() => setActiveLine(idx)}
                    onMouseLeave={() => setActiveLine(null)}
                    onFocus={() => setActiveLine(idx)}
                    onBlur={() => setActiveLine(null)}
                    onClick={() => setActiveLine(activeLine === idx ? null : idx)}
                    className={`poem-line-btn ${activeLine === idx ? 'is-synced' : ''} ${
                      language === 'tamil' ? 'font-tamil' : 'font-english'
                    }`}
                  >
                    <span className="line-index">{VERSE_CODE_MAPPING[idx].step}</span>
                    <span className="line-text">{line}</span>
                  </button>
                ))}
              </div>

              <div className="poem-signature">
                <span className="signature-line" />
                <span className="signature-author">— {profileData.name}</span>
              </div>
            </div>

            {/* Right Pane: Logic & Architecture Equivalent */}
            <div className="code-equivalent-box">
              <div className="code-window-bar">
                <div className="code-window-left">
                  <span className="win-dot dot-coral" />
                  <span className="win-dot dot-sand" />
                  <span className="win-dot dot-sage" />
                  <span className="code-filename">craftSoftware.js</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="code-copy-btn"
                  aria-label="Copy JavaScript snippet"
                >
                  {copiedCode ? (
                    <>
                      <Check size={13} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="code-body" role="region" aria-label="Logic and Architecture Equivalent">
                <div className="code-line-row comment-row">
                  <span className="code-ln">00</span>
                  <code className="code-text tok-comment">// Ideas → Code → Experiences → Impact</code>
                </div>

                {VERSE_CODE_MAPPING.map((item, idx) => (
                  <div
                    key={idx}
                    onMouseEnter={() => setActiveLine(idx)}
                    onMouseLeave={() => setActiveLine(null)}
                    onClick={() => setActiveLine(activeLine === idx ? null : idx)}
                    className={`code-line-row interactive-row ${activeLine === idx ? 'is-synced' : ''}`}
                  >
                    <span className="code-ln">{item.step}</span>
                    <code className="code-text">{item.codeHtml}</code>
                  </div>
                ))}

                <div className="code-line-row closing-row">
                  <span className="code-ln">05</span>
                  <code className="code-text">
                    <span className="tok-paren">{'};'}</span>
                  </code>
                </div>
              </div>

              <div className="code-sync-footer">
                <span className="sync-dot" />
                <span className="sync-caption">
                  {activeLine !== null
                    ? `Line ${VERSE_CODE_MAPPING[activeLine].step}: ${VERSE_CODE_MAPPING[activeLine].principle}`
                    : 'Select or hover any verse line to inspect its architectural parallel'}
                </span>
              </div>
            </div>
          </div>

          {/* Connection to Software Engineering Strip */}
          <div className="poetry-principles-section">
            <h4 className="reflection-title">The Connection to Software Engineering</h4>
            <div className="reflection-highlights-grid">
              <div className="ref-pill">
                <span className="ref-dot cyan" />
                <div>
                  <strong className="ref-heading">Economy of Expression</strong>
                  <p className="ref-subtext">No wasted syllables in verse; no redundant or bloated logic in code.</p>
                </div>
              </div>
              <div className="ref-pill">
                <span className="ref-dot violet" />
                <div>
                  <strong className="ref-heading">Structural Cadence</strong>
                  <p className="ref-subtext">Rhythmic flow in verse mirrors modular component structure.</p>
                </div>
              </div>
              <div className="ref-pill">
                <span className="ref-dot emerald" />
                <div>
                  <strong className="ref-heading">Human Resonance</strong>
                  <p className="ref-subtext">Writing for readers first—whether poetry readers or teammates reviewing code.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
