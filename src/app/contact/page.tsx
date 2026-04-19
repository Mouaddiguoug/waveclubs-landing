'use client';

import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <Navbar />
      <main className="page-main">
        {/* Hero */}
        <section className="page-hero">
          <div className="page-hero-bg" />
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <span className="section-badge">💬 Contact</span>
            <h1 className="page-hero-title">
              Let&apos;s <span className="gradient-text">Talk</span>
            </h1>
            <p className="page-hero-subtitle">
              Have a question, need a demo, or want to explore a partnership?
              We&apos;d love to hear from you.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="contact-layout">
              {/* Form */}
              <div className="contact-form-card">
                {submitted ? (
                  <div style={{ textAlign: 'center', padding: '40px 0' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🎉</div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px' }}>
                      Message Sent!
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9375rem' }}>
                      We&apos;ll get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                    className="contact-form"
                  >
                    <div className="contact-form-row">
                      <div className="contact-field">
                        <label className="contact-label">First Name</label>
                        <input type="text" className="contact-input" placeholder="João" required />
                      </div>
                      <div className="contact-field">
                        <label className="contact-label">Last Name</label>
                        <input type="text" className="contact-input" placeholder="Silva" required />
                      </div>
                    </div>
                    <div className="contact-field">
                      <label className="contact-label">Email</label>
                      <input type="email" className="contact-input" placeholder="joao@surfcamp.com" required />
                    </div>
                    <div className="contact-field">
                      <label className="contact-label">Business Type</label>
                      <select className="contact-input" defaultValue="">
                        <option value="" disabled>Select...</option>
                        <option>Surf Club</option>
                        <option>Surf Camp</option>
                        <option>Surf School</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="contact-field">
                      <label className="contact-label">Message</label>
                      <textarea
                        className="contact-input"
                        rows={5}
                        placeholder="Tell us about your business and what you're looking for..."
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-gold btn-lg" style={{ width: '100%' }}>
                      Send Message
                    </button>
                  </form>
                )}
              </div>

              {/* Info */}
              <div className="contact-info">
                {[
                  { emoji: '📧', label: 'Email', value: 'support@waveclubs.com', href: 'mailto:support@waveclubs.com' },
                  { emoji: '💬', label: 'Slack Community', value: 'Join our community', href: '#' },
                  { emoji: '🌍', label: 'Based in', value: 'Taghazout Bay, Morocco', href: null },
                ].map((item, i) => (
                  <div key={i} className="contact-info-card">
                    <div className="contact-info-emoji">{item.emoji}</div>
                    <div>
                      <div className="contact-info-label">{item.label}</div>
                      {item.href ? (
                        <a href={item.href} className="contact-info-value contact-info-link">
                          {item.value}
                        </a>
                      ) : (
                        <div className="contact-info-value">{item.value}</div>
                      )}
                    </div>
                  </div>
                ))}

                <div className="contact-hours-card">
                  <h4 style={{ fontWeight: 700, marginBottom: '12px', fontSize: '0.9375rem' }}>
                    🕐 Business Hours
                  </h4>
                  <div className="contact-hours-row">
                    <span>Monday — Friday</span><span>9:00 AM — 6:00 PM CET</span>
                  </div>
                  <div className="contact-hours-row">
                    <span>Saturday — Sunday</span><span>Closed</span>
                  </div>
                  <p style={{ color: 'var(--text-dim)', fontSize: '0.8125rem', marginTop: '12px' }}>
                    We usually respond within 24 hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
