'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

const MOBILE_BREAKPOINT = 768;

export function Hero() {
  const isDesktop = useRef(false);

  const scrollY = useMotionValue(0);

  const titleEntrance = useMotionValue(0);
  const subtitleEntrance = useMotionValue(0);
  const ctaEntrance = useMotionValue(0);

  const scrollFadeTitle = useTransform(scrollY, [0, 30], [1, 0]);
  const scrollFadeSubtitle = useTransform(scrollY, [25, 50], [1, 0]);
  const scrollFadeCta = useTransform(scrollY, [25, 50], [1, 0]);

  const titleOpacity = useTransform([titleEntrance, scrollFadeTitle], ([e, s]) => (e as number) * (s as number));
  const subtitleOpacity = useTransform([subtitleEntrance, scrollFadeSubtitle], ([e, s]) => (e as number) * (s as number));
  const ctaOpacity = useTransform([ctaEntrance, scrollFadeCta], ([e, s]) => (e as number) * (s as number));

  const titleY = useTransform(scrollY, [0, 300], [0, -60]);
  const subtitleY = useTransform(scrollY, [100, 420], [0, -50]);
  const ctaY = useTransform(scrollY, [180, 500], [0, -40]);
  const imageY = useTransform(scrollY, [0, 700], [0, -200]);

  useEffect(() => {
    isDesktop.current = window.innerWidth > MOBILE_BREAKPOINT;

    // On mobile: set everything to fully visible immediately, no scroll tracking
    if (!isDesktop.current) {
      titleEntrance.set(1);
      subtitleEntrance.set(1);
      ctaEntrance.set(1);
      return;
    }

    // Desktop: scroll-driven animations + staggered entrance
    const onScroll = () => scrollY.set(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });

    animate(titleEntrance, 1, { duration: 0.7, delay: 0.1, ease: 'easeOut' });
    animate(subtitleEntrance, 1, { duration: 0.7, delay: 0.25, ease: 'easeOut' });
    animate(ctaEntrance, 1, { duration: 0.7, delay: 0.4, ease: 'easeOut' });

    return () => window.removeEventListener('scroll', onScroll);
  }, [scrollY, titleEntrance, subtitleEntrance, ctaEntrance]);

  return (
    <section className="hero">
      <div className="hero-bg">
        <video
          className="hero-bg-video"
          src="/hero_video.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="hero-bg-overlay" />
        <div className="hero-grid-overlay" />
      </div>

      <div className="container">
        <div className="hero-content">
          <div className="hero-pill">
            <span className="hero-pill-dot" />
            <span>Now with WhatsApp &amp; Instagram Automation</span>
            <span className="hero-pill-label">New</span>
          </div>

          <motion.h1
            className="hero-title"
            style={{ opacity: titleOpacity, y: titleY }}
          >
            Run Your Surf Business<br />
            <span className="gradient-text">Like a Pro</span>
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            style={{ opacity: subtitleOpacity, y: subtitleY }}
          >
            The all-in-one platform for surf camps, clubs, and schools.
            Manage bookings, sessions, equipment, and payments, all while
            automating customer conversations on WhatsApp &amp; Instagram.
          </motion.p>

          <motion.div
            className="hero-cta"
            style={{ opacity: ctaOpacity, y: ctaY }}
          >
            <a href="https://dashboard.waveclubs.com/signup" className="btn btn-gold btn-xl">Get Started</a>
            <a href="#how-it-works" className="btn btn-ghost btn-xl">See How It Works →</a>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="hero-image-wrapper"
        style={{ y: imageY }}
      >
        <div className="hero-image-glow" />
        <div className="hero-image-frame">
          <div className="hero-image-chrome">
            <span /><span /><span />
          </div>
          <div className="hero-image">
            <Image
              src="/dashboard-organizations.png"
              alt="WaveClubs Dashboard — Organizations and Clubs"
              width={1440}
              height={840}
              priority
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
