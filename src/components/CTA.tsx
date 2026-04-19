import { useScrollReveal } from '@/hooks/useScrollReveal';

export function CTA() {
  const { addRevealRef } = useScrollReveal();

  return (
    <section className="section section-dark cta-section">
      <div className="cta-glow" />
      <div className="container">
        <div className="cta-content reveal" ref={addRevealRef}>
          <h2 className="cta-title">
            Ready to Ride the <span className="gradient-text">Wave?</span>
          </h2>
          <p className="cta-subtitle">
            Join hundreds of surf businesses that are growing smarter
            with Waveclubs. Start today.
          </p>
          <div className="cta-buttons">
            <a href="https://dashboard.waveclubs.com/signup" className="btn btn-gold btn-xl">Get Started</a>
            <a href="https://dashboard.waveclubs.com/signup" className="btn btn-ghost btn-xl">Contact Sales</a>
          </div>
        </div>
      </div>
    </section>
  );
}
