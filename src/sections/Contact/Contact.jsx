import React, { useState } from 'react';
import { Mail, Send, Copy, Check, MapPin, Sparkles, MessageSquare, Clock } from 'lucide-react';
import { Github, Linkedin } from '../../components/Icons';
import confetti from 'canvas-confetti';
import { profileData } from '../../data/profileData';
import './Contact.css';

export default function Contact({ onOpenResume }) {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.socialLinks.email);
    setCopied(true);
    try {
      confetti({
        particleCount: 40,
        spread: 55,
        origin: { y: 0.8 }
      });
    } catch (e) {}
    setTimeout(() => setCopied(false), 2500);
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formState.email.trim())) {
      setErrorMsg('Please provide a valid email address.');
      return;
    }

    // Direct mailto trigger fallback
    const mailtoUri = `mailto:${profileData.socialLinks.email}?subject=${encodeURIComponent(formState.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`)}`;
    
    setSubmitted(true);
    try {
      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.7 }
      });
    } catch (e) {}

    // Open mail client after slight delay
    setTimeout(() => {
      window.location.href = mailtoUri;
    }, 400);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-eyebrow">
            <MessageSquare size={14} />
            <span>Connect & Collaborate</span>
          </div>
          <h2 className="section-title">
            Let's Build Something <span className="text-gradient">Impactful</span>
          </h2>
          <p className="section-subtitle">
            I am currently open to Full-Stack Developer opportunities, software engineering roles, and innovative technical projects.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="contact-grid">
          {/* Left Column: Direct Outreach & Verified Channels */}
          <div className="contact-details-col">
            <div className="glass-card direct-card">
              <h3 className="direct-title">Direct Communication</h3>
              <p className="direct-lead">
                Whether you have an open engineering role, a hackathon idea, or would like to discuss my project architectures, I'd love to connect.
              </p>

              {/* Email Copy Box */}
              <div className="email-copy-box">
                <div className="email-info">
                  <span className="email-label">Verified Email Address:</span>
                  <span className="email-address">{profileData.socialLinks.email}</span>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className={`btn-copy ${copied ? 'copied' : ''}`}
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check size={16} />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Social Channels */}
              <div className="contact-links-list">
                <a
                  href={profileData.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-item"
                >
                  <div className="channel-icon-wrap">
                    <Github size={20} />
                  </div>
                  <div className="channel-info">
                    <span className="channel-name">GitHub</span>
                    <span className="channel-detail">github.com/balasubbramanian</span>
                  </div>
                </a>

                <a
                  href={profileData.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-item"
                >
                  <div className="channel-icon-wrap">
                    <Linkedin size={20} />
                  </div>
                  <div className="channel-info">
                    <span className="channel-name">LinkedIn</span>
                    <span className="channel-detail">linkedin.com/in/bala-subbramanian</span>
                  </div>
                </a>

                <div className="contact-channel-item static">
                  <div className="channel-icon-wrap">
                    <MapPin size={20} className="text-cyan" />
                  </div>
                  <div className="channel-info">
                    <span className="channel-name">Location Base</span>
                    <span className="channel-detail">{profileData.location} (Open to Relocation / Remote)</span>
                  </div>
                </div>
              </div>

              <div className="availability-card">
                <div className="avail-top">
                  <span className="pulsing-green-dot" />
                  <span className="avail-status">Availability Status</span>
                </div>
                <p className="avail-note">
                  {profileData.availability}. Ready for technical screenings and immediate onboarding.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Message Dispatch */}
          <div className="contact-form-col">
            <div className="glass-card form-card">
              <h3 className="form-card-title">Send a Quick Message</h3>
              <p className="form-card-subtitle">
                Fill in the details below to dispatch a message directly to my inbox.
              </p>

              {submitted ? (
                <div className="form-success-box">
                  <Sparkles size={32} className="text-cyan" />
                  <h4>Message Prepared & Dispatched!</h4>
                  <p>
                    Your mail client has been opened to send this note directly to {profileData.socialLinks.email}. I typically respond within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="btn btn-secondary btn-sm"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  {errorMsg && (
                    <div className="form-error-banner">
                      {errorMsg}
                    </div>
                  )}

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="contact-name" className="form-label">
                        Your Name <span className="req">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        placeholder="e.g. Priya Sharma"
                        className="form-input"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-email" className="form-label">
                        Your Email <span className="req">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formState.email}
                        onChange={handleChange}
                        placeholder="e.g. recruiter@company.com"
                        className="form-input"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-subject" className="form-label">Subject</label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={formState.subject}
                      onChange={handleChange}
                      placeholder="e.g. Full-Stack Developer Opportunity / Project Discussion"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message" className="form-label">
                      Message <span className="req">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Share details about the role, team, or project..."
                      className="form-textarea"
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-submit">
                    <Send size={18} />
                    <span>Send Message to Bala</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
