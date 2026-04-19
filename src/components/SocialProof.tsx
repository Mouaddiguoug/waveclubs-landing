import { useScrollReveal } from '@/hooks/useScrollReveal';

export function SocialProof() {
  const { addRevealRef } = useScrollReveal();

  return (
    <section className="social-proof" ref={addRevealRef}>
      <div className="container reveal" ref={addRevealRef}>
        <p className="social-proof-label">Trusted by surf businesses worldwide</p>
        <div className="social-proof-stats">
          <div className="stat-item">
            <div className="stat-value gradient-text">500+</div>
            <div className="stat-label">Surf businesses</div>
          </div>
          <div className="stat-item">
            <div className="stat-value gold-text">50K+</div>
            <div className="stat-label">Bookings processed</div>
          </div>
          <div className="stat-item">
            <div className="stat-value gradient-text">35+</div>
            <div className="stat-label">Countries</div>
          </div>
          <div className="stat-item">
            <div className="stat-value gold-text">€2M+</div>
            <div className="stat-label">Revenue managed</div>
          </div>
        </div>
      </div>
    </section>
  );
}
