import React from 'react';
import { Award, Users, Calendar, Trophy, Sparkles, BookOpen, ExternalLink, ShieldCheck } from 'lucide-react';
import { hackathonsData, techCommunityData } from '../../data/hackathonsData';
import './Hackathons.css';

export default function Hackathons() {
  return (
    <section id="hackathons" className="section hackathons-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-eyebrow">
            <Trophy size={14} className="text-terracotta" />
            <span>Collaboration & High-Pressure Sprints</span>
          </div>
          <h2 className="section-title">
            Hackathons, Activities & <span className="text-terracotta">Leadership</span>
          </h2>
          <p className="section-subtitle">
            Rapid prototyping, collaborative problem-solving, and organizing student developer events under tight timelines.
          </p>
        </div>

        {/* Hackathon Cards Grid */}
        <div className="hackathons-grid">
          {hackathonsData.map((event) => (
            <article key={event.id} className="glass-card hackathon-card">
              <div className="hackathon-card-top">
                <div className="hackathon-badges">
                  <span className={`badge ${event.type === 'Organizer' ? 'badge-emerald' : 'badge-violet'}`}>
                    {event.type === 'Organizer' ? <Users size={12} /> : <Award size={12} />}
                    {event.badge}
                  </span>
                  <span className="badge badge-cyan">{event.track}</span>
                </div>
                <span className="hackathon-year">
                  <Calendar size={13} />
                  {event.year}
                </span>
              </div>

              <h3 className="hackathon-title">{event.title}</h3>
              <p className="hackathon-organizer">{event.organizer}</p>

              <div className="hackathon-role-box">
                <span className="role-label">Verified Role:</span>
                <span className="role-value">{event.role}</span>
              </div>

              <p className="hackathon-summary">{event.summary}</p>

              <div className="hackathon-takeaway">
                <span className="takeaway-label">Key Growth & Takeaway:</span>
                <p className="takeaway-text">{event.keyTakeaway}</p>
              </div>

              <div className="hackathon-skills">
                {event.skillsUsed.map((sk, idx) => (
                  <span key={idx} className="hackathon-pill">
                    {sk}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Tech Community Banner */}
        <div className="glass-card community-card">
          <div className="community-header">
            <div className="community-icon-wrap">
              <Users size={22} className="text-cyan" />
            </div>
            <div>
              <h3 className="community-title">Active Developer Community Engagement</h3>
              <p className="community-summary">{techCommunityData.summary}</p>
            </div>
          </div>

          <div className="community-grid">
            {techCommunityData.highlights.map((item, idx) => (
              <div key={idx} className="community-item">
                <h4 className="item-title">{item.title}</h4>
                <p className="item-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
