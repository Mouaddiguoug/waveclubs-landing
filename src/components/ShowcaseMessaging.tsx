import Image from 'next/image';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export function ShowcaseMessaging() {
  const { addRevealRef } = useScrollReveal();

  return (
    <section className="section">
      <div className="container">
        <div className="showcase showcase-reverse reveal" ref={addRevealRef}>
          <div className="showcase-content">
            <span className="section-badge">💬 Messaging</span>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Bookings on <span className="gold-text">Autopilot</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '8px' }}>
              Connect your WhatsApp Business and Instagram accounts.
              Our AI handles customer inquiries, checks availability,
              and sends Stripe payment links — automatically.
            </p>

            <div className="showcase-list">
              <div className="showcase-list-item">
                <div className="showcase-list-icon" style={{ background: 'rgba(37,211,102,0.12)', color: '#25D366' }}>✓</div>
                <div className="showcase-list-text">
                  <h4>Smart Intent Detection</h4>
                  <p>AI recognizes booking intent from natural conversations in any language.</p>
                </div>
              </div>
              <div className="showcase-list-item">
                <div className="showcase-list-icon" style={{ background: 'rgba(228,64,95,0.12)', color: '#E4405F' }}>♥</div>
                <div className="showcase-list-text">
                  <h4>Instagram DM Support</h4>
                  <p>Convert Instagram followers into paying customers directly from their DMs.</p>
                </div>
              </div>
              <div className="showcase-list-item">
                <div className="showcase-list-icon" style={{ background: 'var(--accent-purple-muted)', color: 'var(--accent-purple)' }}>💳</div>
                <div className="showcase-list-text">
                  <h4>Stripe Payment Links</h4>
                  <p>Secure payment links sent automatically. Revenue flows directly to your wallet.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="showcase-image">
            <Image
              src="/dashboard-messaging-integration.png"
              alt="Surf camp with automated messaging"
              width={560}
              height={380}
              style={{ width: '100%', height: 'auto' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
