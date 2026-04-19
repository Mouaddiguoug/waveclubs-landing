import { useScrollReveal } from '@/hooks/useScrollReveal';

export function Features() {
  const { addRevealRef } = useScrollReveal();

  return (
    <section className="section section-dark" id="features">
      <div className="container">
        <div className="section-header reveal" ref={addRevealRef}>
          <span className="section-badge">✦ Features</span>
          <h2 className="section-title">
            Everything Your Surf Business <span className="gradient-text">Needs</span>
          </h2>
          <p className="section-subtitle">
            From booking management to automated messaging, our platform
            handles the operations so you can focus on the waves.
          </p>
        </div>

        <div className="features-grid reveal" ref={addRevealRef}>
          <div className="feature-card">
            <div className="feature-icon feature-icon-purple">📅</div>
            <h3 className="feature-title">Session Management</h3>
            <p className="feature-desc">
              Create and manage surf sessions with real-time availability,
              instructor assignment, and capacity tracking.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon feature-icon-gold">🎫</div>
            <h3 className="feature-title">Smart Bookings</h3>
            <p className="feature-desc">
              Accept online bookings with Stripe payments. Automatic
              confirmations, reminders, and manage-list attendance tracking.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon feature-icon-green">💬</div>
            <h3 className="feature-title">WhatsApp & Instagram</h3>
            <p className="feature-desc">
              Automated booking conversations on WhatsApp and Instagram.
              Customers inquire, book, and pay, all through chat.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon feature-icon-blue">🏄</div>
            <h3 className="feature-title">Equipment Tracking</h3>
            <p className="feature-desc">
              Track your surf gear inventory in real-time. Monitor rentals,
              availability, and condition of boards, wetsuits, and more.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon feature-icon-amber">💰</div>
            <h3 className="feature-title">Revenue & Wallet</h3>
            <p className="feature-desc">
              Track earnings, manage payouts, and view detailed financial
              analytics across all your organizations.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon feature-icon-red">🌍</div>
            <h3 className="feature-title">Marketplace Exposure</h3>
            <p className="feature-desc">
              Get discovered by surfers worldwide on the Waveclubs marketplace.
              Your sessions, packages, and spots, all in one place.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
