'use client';

import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { SocialProof } from '@/components/SocialProof';
import { Features } from '@/components/Features';
import { HowItWorks } from '@/components/HowItWorks';
import { ShowcaseDashboard } from '@/components/ShowcaseDashboard';
import { ShowcaseMessaging } from '@/components/ShowcaseMessaging';
import { Testimonials } from '@/components/Testimonials';
import { Pricing } from '@/components/Pricing';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';

/* ═══════════════════════════════════════════════
   WaveClubs Landing Page
   ═══════════════════════════════════════════════ */

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <SocialProof />
      <Features />
      <HowItWorks />
      <ShowcaseDashboard />
      <ShowcaseMessaging />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </>
  );
}
