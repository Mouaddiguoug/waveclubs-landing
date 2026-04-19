import { useScrollReveal } from '@/hooks/useScrollReveal';

export function Pricing() {
  const { addRevealRef } = useScrollReveal();

  return (
    <section className="section" id="pricing">
      <div className="container">
        <div className="section-header reveal" ref={addRevealRef}>
          <span className="section-badge">💎 Pricing</span>
          <h2 className="section-title">
            Simple, Transparent <span className="gradient-text">Pricing</span>
          </h2>
          <p className="section-subtitle">
            Start free, upgrade when you&apos;re ready. No hidden fees,
            no contracts, cancel anytime.
          </p>
        </div>

        <div className="pricing-grid reveal" ref={addRevealRef} style={{ display: 'flex', justifyContent: 'center' }}>
          {/* Pro */}
          <div className="pricing-card pricing-card-featured" style={{ width: '100%', maxWidth: '400px' }}>
            <div className="pricing-popular">Everything You Need</div>
            <div className="pricing-name">Pro</div>
            <div className="pricing-desc">For growing surf clubs that need full automation and control.</div>
            <div className="pricing-price">
              <span className="pricing-currency">$</span>
              <span className="pricing-amount gradient-text">79.99</span>
            </div>
            <div className="pricing-period">per month, per organization</div>
            <div className="pricing-features">
              <div className="pricing-feature">
                <span className="pricing-feature-check">✓</span>
                Unlimited bookings
              </div>
              <div className="pricing-feature">
                <span className="pricing-feature-check">✓</span>
                WhatsApp automation
              </div>
              <div className="pricing-feature">
                <span className="pricing-feature-check">✓</span>
                Instagram DM automation
              </div>
              <div className="pricing-feature">
                <span className="pricing-feature-check">✓</span>
                Equipment tracking
              </div>
              <div className="pricing-feature">
                <span className="pricing-feature-check">✓</span>
                Revenue analytics
              </div>
              <div className="pricing-feature">
                <span className="pricing-feature-check">✓</span>
                Priority support
              </div>
            </div>
            <a href="https://dashboard.waveclubs.com/signup" className="btn btn-primary btn-lg pricing-btn">Get Started</a>
          </div>
        </div>
      </div>
    </section>
  );
}
