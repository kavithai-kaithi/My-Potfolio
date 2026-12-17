import React, { useState } from 'react';
import { Cpu, Layout, Server, Database, CheckCircle2, Sparkles, FolderGit2 } from 'lucide-react';
import { skillsData } from '../../data/skillsData';
import './Skills.css';

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Layout': return <Layout size={22} className="text-cyan" />;
      case 'Server': return <Server size={22} className="text-violet" />;
      case 'Database': return <Database size={22} className="text-cyan" />;
      case 'Sparkles': return <Sparkles size={22} className="text-violet" />;
      default: return <Cpu size={22} className="text-emerald" />;
    }
  };

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-eyebrow">
            <Cpu size={14} className="text-terracotta" />
            <span>Demonstrated Competencies</span>
          </div>
          <h2 className="section-title">
            Technical Stack & <span className="text-terracotta">Core Capabilities</span>
          </h2>
          <p className="section-subtitle">
            Practical technologies and tools used across academic projects, prototypes, hackathons, and ongoing learning. Click any skill to inspect the projects that demonstrate it.
          </p>
        </div>

        {/* Selected Skill Project Highlight Banner */}
        {selectedSkill && (
          <div className="skill-active-banner">
            <div className="banner-content">
              <span className="banner-tag">Projects Demonstrating <strong>{selectedSkill.name}</strong>:</span>
              <div className="banner-projects">
                {selectedSkill.usedIn.map((projName, i) => (
                  <span key={i} className="badge badge-cyan">
                    <FolderGit2 size={12} />
                    {projName}
                  </span>
                ))}
              </div>
            </div>
            <button
              onClick={() => setSelectedSkill(null)}
              className="banner-close"
              title="Reset selection"
            >
              ✕
            </button>
          </div>
        )}

        {/* Skills Grid */}
        <div className="skills-grid">
          {skillsData.map((category, catIdx) => (
            <div key={catIdx} className="glass-card skill-category-card">
              <div className="category-header">
                <div className="category-icon-wrap">
                  {getCategoryIcon(category.icon)}
                </div>
                <div>
                  <h3 className="category-title">{category.category}</h3>
                  <p className="category-desc">{category.description}</p>
                </div>
              </div>

              <div className="skills-list">
                {category.skills.map((skill, skillIdx) => {
                  const isSelected = selectedSkill?.name === skill.name;
                  return (
                    <button
                      key={skillIdx}
                      onClick={() => setSelectedSkill(isSelected ? null : skill)}
                      className={`skill-item ${isSelected ? 'selected' : ''}`}
                      title={`Click to view projects using ${skill.name}`}
                    >
                      <div className="skill-item-top">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-level-badge">{skill.level}</span>
                      </div>
                      <div className="skill-used-preview">
                        Used in: {skill.usedIn.join(' · ')}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
