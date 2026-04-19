import { useScrollReveal } from '@/hooks/useScrollReveal';

export function Testimonials() {
  const { addRevealRef } = useScrollReveal();

  return (
    <section className="section section-dark" id="testimonials">
      <div className="container">
        <div className="section-header reveal" ref={addRevealRef}>
          <span className="section-badge">💛 Testimonials</span>
          <h2 className="section-title">
            Loved by Surf <span className="gold-text">Professionals</span>
          </h2>
          <p className="section-subtitle">
            Hear from camp owners, school directors, and club managers
            who transformed their operations with Waveclubs.
          </p>
        </div>

        <div className="testimonials-grid reveal" ref={addRevealRef}>
          <div className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p className="testimonial-text">
              &ldquo;Waveclubs completely changed how we manage our camp.
              Bookings that used to take hours of back-and-forth now
              happen automatically through WhatsApp. Our revenue went up 40%.&rdquo;
            </p>
            <div className="testimonial-author">
              <div className="testimonial-avatar" style={{ background: 'linear-gradient(135deg, var(--accent-purple), var(--accent-blue))' }}>M</div>
              <div>
                <div className="testimonial-name">Miguel Santos</div>
                <div className="testimonial-role">Owner, Atlantic Surf Camp · Portugal</div>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p className="testimonial-text">
              &ldquo;The Instagram integration is a game-changer. Half our
              bookings now come from DMs and it&apos;s all automated. I can
              finally focus on teaching instead of admin work.&rdquo;
            </p>
            <div className="testimonial-author">
              <div className="testimonial-avatar" style={{ background: 'linear-gradient(135deg, var(--accent-gold), var(--accent-amber))' }}>S</div>
              <div>
                <div className="testimonial-name">Sarah Jensen</div>
                <div className="testimonial-role">Director, Bali Surf School · Indonesia</div>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p className="testimonial-text">
              &ldquo;Managing 3 locations was a nightmare before Waveclubs.
              Now I have real-time visibility into every session, every
              booking, and every euro coming in. Best investment we made.&rdquo;
            </p>
            <div className="testimonial-author">
              <div className="testimonial-avatar" style={{ background: 'linear-gradient(135deg, var(--accent-green), var(--accent-blue))' }}>K</div>
              <div>
                <div className="testimonial-name">Karim El Fassi</div>
                <div className="testimonial-role">Founder, WaveRiders Club · Morocco</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
