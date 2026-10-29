import React, { useState } from 'react';
import { Sparkles, Filter, Layers } from 'lucide-react';
import ProjectCard from '../../components/ProjectCard/ProjectCard';
import { projectsData } from '../../data/projectsData';
import './Projects.css';

export default function Projects({ onOpenCaseStudy }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filterTabs = [
    { key: 'all', label: 'All Projects', count: projectsData.length },
    { key: 'featured', label: 'Featured First', count: projectsData.filter((p) => p.featured).length },
    { key: 'fullstack', label: 'Full-Stack Apps', count: projectsData.filter((p) => p.categoryKey === 'fullstack').length },
    { key: 'ai', label: 'AI & Vector Search', count: projectsData.filter((p) => p.categoryKey === 'ai').length },
    { key: 'dataviz', label: '3D Graphics & Data', count: projectsData.filter((p) => p.categoryKey === 'dataviz').length }
  ];

  const filteredProjects = projectsData.filter((project) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'featured') return project.featured;
    return project.categoryKey === activeFilter;
  });

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-eyebrow">
            <Sparkles size={14} />
            <span>Proven Engineering</span>
          </div>
          <h2 className="section-title">
            Featured Projects & <span className="text-gradient">Case Studies</span>
          </h2>
          <p className="section-subtitle">
            Explore verified web applications built with modern frontend architecture, robust backend APIs, and efficient data pipelines. Each project highlights my personal contribution.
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
            />
          ))}
        </div>

        {/* Project Verification Note */}
        <div className="projects-verification-footer">
          <p className="verification-text">
            All code architectures, schema models, and technical contributions shown above are verified and ready for deep-dive technical discussion in engineering interviews.
          </p>
        </div>
      </div>
    </section>
  );
}
