import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, CornerDownLeft, Sparkles, Check } from 'lucide-react';
import { profileData } from '../../data/profileData';
import { projectsData } from '../../data/projectsData';
import { skillsData } from '../../data/skillsData';
import { hackathonsData } from '../../data/hackathonsData';
import './InteractiveTerminal.css';

export default function InteractiveTerminal({ isOpen, onClose }) {
  const [history, setHistory] = useState([
    {
      type: 'system',
      text: 'Bala Subbramanian I [Personal CLI v2.4.0-verified]\nType "help" to see available commands or click quick chips below.\nPress ESC to exit.'
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
      // Ctrl + ~ toggle
      if (e.ctrlKey && e.key === '`') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const executeCommand = (cmdText) => {
    const cleanCmd = cmdText.trim().toLowerCase();
    if (!cleanCmd) return;

    const newHistory = [...history, { type: 'user', text: `$ bala ${cmdText}` }];

    switch (cleanCmd) {
      case 'help':
        newHistory.push({
          type: 'response',
          text: `AVAILABLE COMMANDS:
  about      - Overview of Bala, education, and career target
  projects   - List completed & featured engineering projects
  skills     - Grouped technical skills and familiarity
  hackathons - Five hackathon participations and organizing experience
  poetry     - Original Tamil poetry & English translation
  contact    - Verified contact details & professional links
  clear      - Clear the terminal screen
  exit       - Close this terminal drawer`
        });
        break;

      case 'about':
      case 'bio':
        newHistory.push({
          type: 'response',
          text: `NAME: ${profileData.name}
ROLE: ${profileData.headline}
MOTTO: "${profileData.conceptMotif}"
DEGREE: ${profileData.education.degree}
COLLEGE: ${profileData.education.institution} (Class of ${profileData.education.graduationYear})
LOCATION: ${profileData.location}
STATUS: ${profileData.availability}`
        });
        break;

      case 'projects':
        const projList = projectsData.map(
          (p, i) => `[${i + 1}] ${p.title} (${p.status}) - ${p.category}\n    > ${p.oneLiner}`
        ).join('\n\n');
        newHistory.push({
          type: 'response',
          text: `VERIFIED PROJECTS:\n\n${projList}`
        });
        break;

      case 'skills':
        const skillsList = skillsData.map(
          (cat) => `◆ ${cat.category.toUpperCase()}:\n  ${cat.skills.map((s) => s.name).join(', ')}`
        ).join('\n\n');
        newHistory.push({
          type: 'response',
          text: `TECHNICAL STACK:\n\n${skillsList}`
        });
        break;

      case 'hackathons':
        const hList = hackathonsData.map(
          (h) => `• ${h.title} (${h.year}) - [${h.role}]\n    Problem/Track: ${h.track}\n    Key Built: ${h.summary}`
        ).join('\n\n');
        newHistory.push({
          type: 'response',
          text: `HACKATHONS & COMMUNITY:\n\n${hList}`
        });
        break;

      case 'poetry':
        newHistory.push({
          type: 'response',
          text: `BEYOND THE CODE — TAMIL POETRY:
"${profileData.poetry.titleTamil}" (${profileData.poetry.titleEnglish})

தமிழ்:
${profileData.poetry.stanzasTamil.join('\n')}

English Translation:
${profileData.poetry.stanzasEnglish.join('\n')}

Philosophy:
"${profileData.poetry.philosophy}"`
        });
        break;

      case 'contact':
        newHistory.push({
          type: 'response',
          text: `GET IN TOUCH:
Email:    ${profileData.socialLinks.email}
GitHub:   ${profileData.socialLinks.github}
LinkedIn: ${profileData.socialLinks.linkedin}
Portfolio: ${profileData.socialLinks.portfolio}`
        });
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case 'exit':
        onClose();
        return;

      default:
        newHistory.push({
          type: 'error',
          text: `Command not recognized: "${cmdText}". Type "help" to see valid commands.`
        });
        break;
    }

    setHistory(newHistory);
    setInputVal('');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    executeCommand(inputVal);
  };

  if (!isOpen) return null;

  const quickChips = ['about', 'projects', 'skills', 'hackathons', 'poetry', 'contact', 'clear'];

  return (
    <div className="terminal-overlay" onClick={onClose}>
      <div
        className={`terminal-window ${isExpanded ? 'expanded' : ''}`}
        onClick={(e) => e.stopPropagation()}
        role="region"
        aria-label="Interactive Developer Terminal"
      >
        {/* Terminal Header Bar */}
        <div className="terminal-header">
          <div className="terminal-traffic-lights">
            <span className="dot dot-red" onClick={onClose} title="Close (ESC)" />
            <span className="dot dot-yellow" onClick={() => executeCommand('clear')} title="Clear screen" />
            <span className="dot dot-green" onClick={() => setIsExpanded(!isExpanded)} title="Toggle Expand" />
          </div>

          <div className="terminal-title">
            <TerminalIcon size={14} className="text-cyan" />
            <span>bala@portfolio: ~ (interactive-cli)</span>
          </div>

          <div className="terminal-controls">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="ctrl-btn"
              title={isExpanded ? 'Minimize' : 'Maximize'}
            >
              {isExpanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
            <button onClick={onClose} className="ctrl-btn" title="Close">
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Quick Command Suggestion Bar */}
        <div className="terminal-quick-chips">
          <span className="chips-label">Quick Commands:</span>
          {quickChips.map((chip) => (
            <button
              key={chip}
              onClick={() => executeCommand(chip)}
              className="chip-btn"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Terminal Output Area */}
        <div className="terminal-body" onClick={() => inputRef.current?.focus()}>
          {history.map((item, idx) => (
            <div key={idx} className={`term-line term-${item.type}`}>
              <pre>{item.text}</pre>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input Prompt */}
        <form onSubmit={handleFormSubmit} className="terminal-input-bar">
          <span className="prompt-symbol">bala@interactive:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type a command (try 'projects' or 'about')..."
            className="terminal-input"
            autoComplete="off"
            spellCheck="false"
          />
          <button type="submit" className="terminal-send-btn" aria-label="Run command">
            <CornerDownLeft size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
