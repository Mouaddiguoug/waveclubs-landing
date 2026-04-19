'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <Image src="/logo.png" alt="WaveClubs" width={140} height={32} className="nav-logo" priority />

        <div className="nav-links">
          <a href="#features" className="nav-link">Features</a>
          <a href="#how-it-works" className="nav-link">How It Works</a>
          <a href="#pricing" className="nav-link">Pricing</a>
          <a href="#testimonials" className="nav-link">Testimonials</a>
        </div>

        <div className="nav-actions">
          <a href="https://dashboard.waveclubs.com/login" className="btn btn-ghost">Log in</a>
          <a href="https://dashboard.waveclubs.com/signup" className="btn btn-primary">Sign up</a>
        </div>

        <button className="nav-mobile-toggle" aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
