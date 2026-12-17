import React, { useState } from 'react';
import { Sparkles, Filter, Layers } from 'lucide-react';
import ProjectCard from '../../components/ProjectCard/ProjectCard';
import { projectsData } from '../../data/projectsData';
import './Projects.css';

export default function Projects({ onOpenCaseStudy, onOpenOcean3D }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filterTabs = [
    { key: 'all', label: 'All Projects', count: projectsData.length },
    { key: 'fullstack', label: 'Full-Stack Apps', count: projectsData.filter((p) => p.categoryKey === 'fullstack').length },
    { key: 'ai', label: 'AI & Healthcare', count: projectsData.filter((p) => p.categoryKey === 'ai').length },
    { key: 'dataviz', label: '3D Graphics & Data', count: projectsData.filter((p) => p.categoryKey === 'dataviz').length }
  ];

  const filteredProjects = projectsData.filter((project) => {
    if (activeFilter === 'all') return true;
    return project.categoryKey === activeFilter;
  });

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-eyebrow">
            <Sparkles size={14} className="text-terracotta" />
            <span>Proven Engineering Proof</span>
          </div>
          <h2 className="section-title">
            Featured Projects & <span className="text-terracotta">Case Studies</span>
          </h2>
          <p className="section-subtitle">
            8 practical & prototype applications built with modern frontend architecture, backend APIs, and structured data pipelines. Each project highlights my personal contribution.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="project-filter-bar" role="tablist" aria-label="Filter projects by category">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              role="tab"
              aria-selected={activeFilter === tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={`filter-btn ${activeFilter === tab.key ? 'active' : ''}`}
            >
              <span>{tab.label}</span>
              <span className="filter-count">{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenCaseStudy={onOpenCaseStudy}
              onOpenOcean3D={onOpenOcean3D}
            />
          ))}
        </div>

        {/* Project Verification Note */}
        <div className="projects-verification-footer">
          <p className="verification-text">
            All code repositories, database schemas, and architectural trade-offs above are available on GitHub and ready for walkthroughs during technical interviews.
          </p>
        </div>
      </div>
    </section>
  );
}
