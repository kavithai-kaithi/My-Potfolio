import React, { useState, useEffect } from 'react';
import { Mail, Send, Copy, Check, MapPin, Sparkles, MessageSquare, Clock, Database, Server, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { Github, Linkedin } from '../../components/Icons';
import confetti from 'canvas-confetti';
import { profileData } from '../../data/profileData';
import { submitContactInquiry, checkBackendHealth, trackAnalyticsEvent } from '../../services/api';
import './Contact.css';

export default function Contact({ onOpenResume }) {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submissionReceipt, setSubmissionReceipt] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [backendHealth, setBackendHealth] = useState({ checked: false, online: false, dbConnected: false });

  useEffect(() => {
    // Check real backend status on mount
    checkBackendHealth().then((health) => {
      setBackendHealth({
        checked: true,
        online: health.online,
        dbConnected: health.databaseConnected
      });
    });
  }, []);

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

  const handleSubmit = async (e) => {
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

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      // Direct call to Python FastAPI backend with SQLite persistence
      const result = await submitContactInquiry(formState);
      
      setSubmissionReceipt(result);
      setSubmitted(true);
      setIsSubmitting(false);

      try {
        confetti({
          particleCount: 75,
          spread: 75,
          origin: { y: 0.65 }
        });
      } catch (e) {}
    } catch (err) {
      setIsSubmitting(false);
      // Detailed error from FastAPI or connection fallback
      const mailtoFallback = `mailto:${profileData.socialLinks.email}?subject=${encodeURIComponent(formState.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`)}`;
      
      setErrorMsg(
        err.message || 'Unable to connect to the backend server. You can also send directly via your email client.'
      );
    }
  };

  const triggerDirectMailto = () => {
    const mailtoUri = `mailto:${profileData.socialLinks.email}?subject=${encodeURIComponent(formState.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`)}`;
    window.location.href = mailtoUri;
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-eyebrow">
            <MessageSquare size={14} className="text-terracotta" />
            <span>Connect & Collaborate</span>
          </div>
          <h2 className="section-title">
            Have an idea? <span className="text-terracotta">Let's build something meaningful.</span>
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
                  <a
                    href={`mailto:${profileData.socialLinks.email}`}
                    className="email-address email-address-link"
                    title={`Send email to ${profileData.socialLinks.email}`}
                  >
                    {profileData.socialLinks.email}
                  </a>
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
                    <span className="channel-detail">github.com/kavithai-kaithi</span>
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
                    <span className="channel-detail">linkedin.com/in/i-balasubbra-manian-64bb11385</span>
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

              {/* Live Backend & Database Architecture Card */}
              <div className="backend-status-card">
                <div className="backend-status-header">
                  <div className="status-indicator-dot online" />
                  <span className="backend-status-title">Production Full-Stack Stack</span>
                </div>
                <div className="backend-chips-row">
                  <span className="tech-badge">
                    <Server size={12} className="text-terracotta" />
                    <span>FastAPI (Python 3.13)</span>
                  </span>
                  <span className="tech-badge">
                    <Database size={12} className="text-terracotta" />
                    <span>SQLite WAL Database</span>
                  </span>
                </div>
                <p className="backend-status-desc">
                  Recruiter messages are validated with Pydantic v2 schemas and persisted with ACID transactions into the backend database.
                </p>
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
              <div className="form-card-top-bar">
                <div>
                  <h3 className="form-card-title">Send a Direct Message</h3>
                  <p className="form-card-subtitle">
                    Validated with Pydantic schemas and persisted directly to the database.
                  </p>
                </div>
                <span className="db-sync-badge">
                  <Database size={13} className="text-terracotta" />
                  <span>SQLite Persisted</span>
                </span>
              </div>

              {submitted ? (
                <div className="form-success-box">
                  <div className="success-icon-badge">
                    <CheckCircle2 size={36} className="text-terracotta" />
                  </div>
                  <h4>Inquiry Stored in Database!</h4>
                  <p className="success-summary">
                    {submissionReceipt?.message || 'Your inquiry has been successfully validated and recorded into the portfolio database.'}
                  </p>
                  
                  {submissionReceipt?.inquiryId && (
                    <div className="receipt-meta-box">
                      <div className="receipt-row">
                        <span className="receipt-label">Reference ID:</span>
                        <span className="receipt-value font-mono">#{submissionReceipt.inquiryId}</span>
                      </div>
                      <div className="receipt-row">
                        <span className="receipt-label">Recorded At:</span>
                        <span className="receipt-value font-mono">
                          {new Date(submissionReceipt.receivedAt).toLocaleTimeString()} · {new Date(submissionReceipt.receivedAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="receipt-row">
                        <span className="receipt-label">Storage Engine:</span>
                        <span className="receipt-value">SQLite WAL Mode (ACID)</span>
                      </div>
                    </div>
                  )}

                  <div className="success-actions">
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setSubmissionReceipt(null);
                        setFormState({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="btn btn-secondary btn-sm"
                    >
                      Send Another Inquiry
                    </button>
                    <button
                      onClick={triggerDirectMailto}
                      className="btn btn-outline-cyan btn-sm"
                      title="Also launch mail client"
                    >
                      <Mail size={14} />
                      <span>Also Open in Email App</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  {errorMsg && (
                    <div className="form-error-banner">
                      <AlertCircle size={16} />
                      <div className="error-content">
                        <span>{errorMsg}</span>
                        <button
                          type="button"
                          onClick={triggerDirectMailto}
                          className="error-fallback-link"
                        >
                          Send via default email app instead →
                        </button>
                      </div>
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
                        disabled={isSubmitting}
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
                        disabled={isSubmitting}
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
                      placeholder="e.g. Full-Stack Developer Opportunity / Technical Screening"
                      className="form-input"
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message" className="form-label">
                      Message / Role Details <span className="req">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Share details about the role, tech stack, or engineering project..."
                      className="form-textarea"
                      disabled={isSubmitting}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        <span>Validating & Storing in Database...</span>
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        <span>Send Message</span>
                      </>
                    )}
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
