'use client';

import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function SuccessPage() {
  return (
    <>
      <Navbar />
      <main className="hero" style={{ minHeight: '80vh' }}>
        <div className="hero-bg" />
        <div className="hero-grid-overlay" />
        
        <div className="container" style={{ position: 'relative', z-index: 2 }}>
          <div className="hero-content">
            <div className="hero-pill" style={{ background: 'var(--accent-green-muted)', border: '1px solid var(--accent-green)' }}>
              <div className="hero-pill-dot" />
              <span style={{ color: 'var(--accent-green)', fontWeight: 700 }}>PAYMENT SUCCESSFUL</span>
            </div>
            
            <h1 className="hero-title">
              <span className="gradient-text">Booking Confirmed!</span>
            </h1>
            
            <p className="hero-subtitle">
              Your wave is waiting. We've processed your payment successfully and your spot is now reserved.
            </p>

            <div className="card" style={{ 
              maxWidth: '600px', 
              margin: '0 auto 40px', 
              padding: '40px',
              background: 'rgba(28, 28, 40, 0.6)',
              backdropFilter: 'blur(20px)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-xl)',
              textAlign: 'left'
            }}>
              <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                <div style={{ 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '12px', 
                  background: 'var(--accent-green-muted)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  flexShrink: 0
                }}>✅</div>
                <div>
                  <h3 style={{ marginBottom: '8px', fontSize: '1.125rem' }}>Check your notifications</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9375rem', lineHeight: 1.6 }}>
                    We are sending a confirmation to your **Email** and **WhatsApp** right now. It includes your digital PDF receipt and a QR code for check-in at the club.
                  </p>
                </div>
              </div>
            </div>

            <div className="hero-cta">
              <Link href="/" className="btn btn-gold btn-xl">
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
