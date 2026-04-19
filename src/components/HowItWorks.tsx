import { useScrollReveal } from '@/hooks/useScrollReveal';

export function HowItWorks() {
  const { addRevealRef } = useScrollReveal();

  return (
    <section className="section" id="how-it-works">
      <div className="container">
        <div className="section-header reveal" ref={addRevealRef}>
          <span className="section-badge">⚡ How It Works</span>
          <h2 className="section-title">
            Up and Running in <span className="gold-text">Minutes</span>
          </h2>
          <p className="section-subtitle">
            Get your surf business online in four simple steps.
            No technical skills required.
          </p>
        </div>

        <div className="steps-grid reveal" ref={addRevealRef}>
          <div className="step-card">
            <div className="step-number" style={{ background: 'var(--accent-purple-muted)', color: 'var(--accent-purple)' }}>1</div>
            <h3 className="step-title">Create Your Profile</h3>
            <p className="step-desc">Sign up and register your surf camp, club, or school in under 2 minutes.</p>
          </div>
          <div className="step-card">
            <div className="step-number" style={{ background: 'rgba(91,141,239,0.12)', color: 'var(--accent-blue)' }}>2</div>
            <h3 className="step-title">Set Up Sessions</h3>
            <p className="step-desc">Create your sessions, set pricing, assign instructors, and define capacity.</p>
          </div>
          <div className="step-card">
            <div className="step-number" style={{ background: 'var(--accent-green-muted)', color: 'var(--accent-green)' }}>3</div>
            <h3 className="step-title">Connect Channels</h3>
            <p className="step-desc">Link WhatsApp and Instagram to automate booking conversations instantly.</p>
          </div>
          <div className="step-card">
            <div className="step-number" style={{ background: 'var(--accent-gold-muted)', color: 'var(--accent-gold)' }}>4</div>
            <h3 className="step-title">Start Earning</h3>
            <p className="step-desc">Bookings flow in, payments are processed, and your revenue grows on autopilot.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
