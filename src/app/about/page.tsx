import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us | Waveclubs',
  description: 'Learn about our mission to empower surf businesses with modern technology and automation.',
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="page-main">
        {/* Hero */}
        <section className="page-hero">
          <div className="page-hero-bg" />
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <span className="section-badge">🏄 Our Story</span>
            <h1 className="page-hero-title">
              Built by Surfers, <span className="gradient-text">for Surfers</span>
            </h1>
            <p className="page-hero-subtitle">
              We believe surf business owners should spend more time in the water
              and less time behind a screen. Waveclubs exists to make that possible.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="section">
          <div className="container">
            <div className="page-content-grid">
              <div className="page-content-block">
                <h2 className="page-content-title">Our <span className="gradient-text">Mission</span></h2>
                <p className="page-content-text">
                  Surf camps, clubs, and schools run on passion — but passion alone doesn&apos;t
                  handle bookings at 2AM, track 40 wetsuits across 3 locations, or answer the
                  same availability question on WhatsApp for the 100th time.
                </p>
                <p className="page-content-text">
                  We built Waveclubs to automate the operational chaos so you can focus on
                  what you do best: delivering unforgettable surf experiences.
                </p>
              </div>
              <div className="page-content-block">
                <h2 className="page-content-title">Why <span className="gradient-text">Waveclubs</span></h2>
                <p className="page-content-text">
                  Traditional booking tools weren&apos;t built for the surf industry. They don&apos;t
                  understand tides, swell forecasts, or the rhythm of a surf camp day. They
                  certainly don&apos;t handle WhatsApp bookings or Instagram DM inquiries.
                </p>
                <p className="page-content-text">
                  Waveclubs is purpose-built for surf businesses — from solo instructors to
                  multi-location franchises. Every feature is designed around how your
                  business actually runs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section section-dark">
          <div className="container">
            <div className="section-header">
              <span className="section-badge">💎 Our Values</span>
              <h2 className="section-title">What Drives <span className="gradient-text">Us</span></h2>
            </div>
            <div className="page-values-grid">
              {[
                { emoji: '🌊', title: 'Surf-First', desc: 'Every product decision is filtered through the lens of a real surf business owner.' },
                { emoji: '⚡', title: 'Simplicity', desc: 'Complex problems deserve elegant solutions. Our tools should feel effortless to use.' },
                { emoji: '🤝', title: 'Trust', desc: 'Your data is yours. We earn trust through transparency, security, and reliability.' },
                { emoji: '🚀', title: 'Impact', desc: 'We measure success by the hours we save you and the revenue we help you generate.' },
              ].map((v, i) => (
                <div key={i} className="page-value-card">
                  <div className="page-value-emoji">{v.emoji}</div>
                  <h3 className="page-value-title">{v.title}</h3>
                  <p className="page-value-desc">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section">
          <div className="container" style={{ textAlign: 'center' }}>
            <h2 className="section-title" style={{ marginBottom: '16px' }}>
              Ready to <span className="gradient-text">Ride the Wave</span>?
            </h2>
            <p className="section-subtitle" style={{ marginBottom: '40px' }}>
              Join surf businesses worldwide that are growing smarter with Waveclubs.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="https://dashboard.waveclubs.com/signup" className="btn btn-gold btn-lg">
                Get Started
              </Link>
              <Link href="/contact" className="btn btn-ghost btn-lg">
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
