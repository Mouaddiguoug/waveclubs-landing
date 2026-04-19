import Image from 'next/image';

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="hero-grid-overlay" />
      </div>

      <div className="container">
        <div className="hero-content">
          <div className="hero-pill">
            <span className="hero-pill-dot" />
            <span>Now with WhatsApp &amp; Instagram Automation</span>
            <span className="hero-pill-label">New</span>
          </div>

          <h1 className="hero-title">
            Run Your Surf Business<br />
            <span className="gradient-text">Like a Pro</span>
          </h1>

          <p className="hero-subtitle">
            The all-in-one platform for surf camps, clubs, and schools.
            Manage bookings, sessions, equipment, and payments, all while
            automating customer conversations on WhatsApp &amp; Instagram.
          </p>

          <div className="hero-cta">
            <a href="https://dashboard.waveclubs.com/signup" className="btn btn-gold btn-xl">Get Started</a>
            <a href="#how-it-works" className="btn btn-ghost btn-xl">See How It Works →</a>
          </div>
        </div>
      </div>

      <div className="hero-image-wrapper">
        <div className="hero-image-glow" />
        <div className="hero-image">
          <Image
            src="/dashboard-organizations.png"
            alt="WaveClubs Dashboard — Organizations and Clubs"
            width={1440}
            height={840}
            priority
            style={{ width: '100%', height: 'auto' }}
          />
        </div>
      </div>
    </section>
  );
}
