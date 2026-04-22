'use client';

import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function CancelPage() {
  return (
    <>
      <Navbar />
      <main className="hero" style={{ minHeight: '80vh' }}>
        <div className="hero-bg" style={{ filter: 'hue-rotate(140deg) saturate(0.5)' }} />
        <div className="hero-grid-overlay" />
        
        <div className="container" style={{ position: 'relative', z-index: 2 }}>
          <div className="hero-content">
            <div className="hero-pill" style={{ background: 'rgba(240, 96, 96, 0.1)', border: '1px solid var(--accent-red)' }}>
              <span style={{ color: 'var(--accent-red)', fontWeight: 700 }}>PAYMENT CANCELLED</span>
            </div>
            
            <h1 className="hero-title">
              <span style={{ color: 'var(--text-primary)' }}>Booking was not completed</span>
            </h1>
            
            <p className="hero-subtitle">
              Don't worry, your payment was not processed. If you had trouble with the checkout, please try again or contact the club directly.
            </p>

            <div className="hero-cta" style={{ marginTop: '40px' }}>
              <button onClick={() => window.history.back()} className="btn btn-gold btn-xl">
                Try Again
              </button>
              <Link href="/" className="btn btn-ghost btn-xl">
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
