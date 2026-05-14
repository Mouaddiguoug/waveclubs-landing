'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';

const FEATURED_LEFT = {
  name: 'Youssef Benali',
  company: 'Taghazout Surf Camp · Morocco',
  quote: '"Waveclubs completely changed how we manage our camp. Bookings that used to take hours of back-and-forth now happen automatically through WhatsApp. Our revenue went up 40%."',
  bg: 'linear-gradient(170deg, #0a2a4a 0%, #0d5a6a 45%, #0a7a60 100%)',
};

const FEATURED_RIGHT = {
  name: 'Samira El Ouazzani',
  company: 'Essaouira Wave Academy · Morocco',
  quote: '"Waveclubs saves us a significant amount of time. The platform makes navigation easy, and both our team and guests can book sessions effortlessly."',
  bg: 'linear-gradient(170deg, #1a0840 0%, #3a1280 50%, #b83060 100%)',
};

const TEXT_CARDS = [
  {
    quote: '"The Instagram integration is a game-changer. Half our bookings now come from DMs and it\'s all automated. I can finally focus on teaching instead of admin work."',
    name: 'Nadia Bencheikh',
    role: 'Agadir Surf School · Morocco',
    avatar: 'N',
    color: 'linear-gradient(135deg, #c8a84e, #e8c86a)',
  },
  {
    quote: '"Equipment tracking alone saved us 5 hours a week. No more spreadsheets, no more calls about board availability. Everything is in one place."',
    name: 'Leila Tazi',
    role: 'Dakhla Kite & Surf Club · Morocco',
    avatar: 'L',
    color: 'linear-gradient(135deg, #5b8def, #7c5cfc)',
  },
  {
    quote: '"The payment flow is seamless. Clients pay instantly and I get notified right away — no chasing invoices."',
    name: 'Mehdi Berrada',
    role: 'Safi Surf Academy · Morocco',
    avatar: 'M',
    color: 'linear-gradient(135deg, #34d399, #0a8a7a)',
  },
  {
    quote: '"Managing 3 locations was a nightmare before Waveclubs. Now I have real-time visibility into every session, every booking, and every euro coming in."',
    name: 'Karim El Fassi',
    role: 'WaveRiders Club · Morocco',
    avatar: 'K',
    color: 'linear-gradient(135deg, #f06060, #e8a838)',
  },
];

function FeaturedCard({ name, company, quote, bg }: typeof FEATURED_LEFT) {
  return (
    <div className="t-card t-card--featured">
      <div className="t-featured-bg" style={{ background: bg }} />
      <div className="t-featured-top">
        <div className="t-featured-name">{name}</div>
        <div className="t-featured-company">🏄 {company}</div>
      </div>
      <div className="t-featured-bottom">
        <p>{quote}</p>
      </div>
    </div>
  );
}

function TextCard({ quote, name, role, avatar, color }: typeof TEXT_CARDS[0]) {
  return (
    <div className="t-card t-card--text">
      <p className="t-quote">{quote}</p>
      <div className="t-author">
        <div className="t-avatar" style={{ background: color }}>{avatar}</div>
        <div>
          <div className="t-name">{name}</div>
          <div className="t-role">{role}</div>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const { addRevealRef } = useScrollReveal();

  return (
    <section className="section section-dark" id="testimonials">
      <div className="container">
        <div className="t-header reveal" ref={addRevealRef}>
          <h2 className="section-title">
            In our customers'<br />
            <span className="gold-text">own words.</span>
          </h2>
          <div className="t-header-actions">
            <a href="https://dashboard.waveclubs.com/signup" className="btn btn-primary">Get Started</a>
          </div>
        </div>

        <div className="t-masonry reveal" ref={addRevealRef}>
          {/* Col 1 — tall featured card */}
          <div className="t-col">
            <FeaturedCard {...FEATURED_LEFT} />
          </div>

          {/* Col 2 — three stacked text cards */}
          <div className="t-col">
            <TextCard {...TEXT_CARDS[0]} />
            <TextCard {...TEXT_CARDS[1]} />
            <TextCard {...TEXT_CARDS[2]} />
          </div>

          {/* Col 3 — one text card + tall featured card */}
          <div className="t-col">
            <TextCard {...TEXT_CARDS[3]} />
            <FeaturedCard {...FEATURED_RIGHT} />
          </div>
        </div>
      </div>
    </section>
  );
}
