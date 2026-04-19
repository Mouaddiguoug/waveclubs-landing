import Image from 'next/image';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export function ShowcaseDashboard() {
  const { addRevealRef } = useScrollReveal();

  return (
    <section className="section section-dark">
      <div className="container">
        <div className="showcase reveal" ref={addRevealRef}>
          <div className="showcase-content">
            <span className="section-badge">📊 Dashboard</span>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Your Business at a <span className="gradient-text">Glance</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '8px' }}>
              A powerful, real-time dashboard that gives you complete visibility
              into bookings, revenue, and operations.
            </p>

            <div className="showcase-list">
              <div className="showcase-list-item">
                <div className="showcase-list-icon" style={{ background: 'var(--accent-purple-muted)', color: 'var(--accent-purple)' }}>📈</div>
                <div className="showcase-list-text">
                  <h4>Revenue Analytics</h4>
                  <p>Track earnings, booking trends, and growth metrics across all your locations.</p>
                </div>
              </div>
              <div className="showcase-list-item">
                <div className="showcase-list-icon" style={{ background: 'var(--accent-gold-muted)', color: 'var(--accent-gold)' }}>📅</div>
                <div className="showcase-list-text">
                  <h4>Session Calendar</h4>
                  <p>Visual calendar with drag-and-drop scheduling, instructor assignment, and capacity management.</p>
                </div>
              </div>
              <div className="showcase-list-item">
                <div className="showcase-list-icon" style={{ background: 'var(--accent-green-muted)', color: 'var(--accent-green)' }}>⚡</div>
                <div className="showcase-list-text">
                  <h4>Quick Actions</h4>
                  <p>Create sessions, manage bookings, and handle equipment rentals in just a few clicks.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="showcase-image">
            <Image
              src="/dashboard-mockup.png"
              alt="WaveClubs Dashboard Preview"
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
