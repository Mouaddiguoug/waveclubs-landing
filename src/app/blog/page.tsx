import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog | Waveclubs',
  description: 'Tips, strategies, and updates for surf business owners from the Waveclubs team.',
};

const POSTS = [
  {
    tag: 'Growth',
    tagColor: 'var(--accent-green)',
    title: 'How to Increase Your Surf Camp Bookings by 40%',
    excerpt: 'Discover the automation strategies that top-performing surf camps use to fill sessions consistently, even in the off-season.',
    date: 'Apr 15, 2026',
    readTime: '6 min read',
  },
  {
    tag: 'Product',
    tagColor: 'var(--accent-purple)',
    title: 'Introducing WhatsApp Booking Automation',
    excerpt: 'Your customers already message you on WhatsApp. Now they can check availability, book sessions, and pay — all without you lifting a finger.',
    date: 'Apr 10, 2026',
    readTime: '4 min read',
  },
  {
    tag: 'Industry',
    tagColor: 'var(--accent-blue)',
    title: 'The State of Surf Tourism in 2026',
    excerpt: 'Surf tourism is booming globally. Here&apos;s what the data says about traveler behavior and how to position your business for growth.',
    date: 'Apr 5, 2026',
    readTime: '8 min read',
  },
  {
    tag: 'Tips',
    tagColor: 'var(--accent-gold)',
    title: '5 Equipment Tracking Mistakes Costing You Money',
    excerpt: 'Lost boards and damaged wetsuits add up fast. Learn how smart inventory management can save your surf school thousands per year.',
    date: 'Mar 28, 2026',
    readTime: '5 min read',
  },
  {
    tag: 'Product',
    tagColor: 'var(--accent-purple)',
    title: 'Instagram DM Automation Is Here',
    excerpt: 'Turn every Instagram DM into a potential booking. Our new integration handles inquiries, sends pricing, and closes bookings automatically.',
    date: 'Mar 20, 2026',
    readTime: '3 min read',
  },
  {
    tag: 'Growth',
    tagColor: 'var(--accent-green)',
    title: 'Building a Recurring Revenue Model for Surf Schools',
    excerpt: 'Move beyond one-off bookings with subscription packages, memberships, and loyalty programs that keep surfers coming back.',
    date: 'Mar 12, 2026',
    readTime: '7 min read',
  },
];

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="page-main">
        {/* Hero */}
        <section className="page-hero">
          <div className="page-hero-bg" />
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <span className="section-badge">📝 Blog</span>
            <h1 className="page-hero-title">
              Insights for <span className="gradient-text">Surf Businesses</span>
            </h1>
            <p className="page-hero-subtitle">
              Tips, product updates, and strategies to help you grow
              your surf camp, club, or school.
            </p>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="section">
          <div className="container">
            <div className="blog-grid">
              {POSTS.map((post, i) => (
                <article key={i} className="blog-card">
                  <div className="blog-card-header">
                    <span className="blog-tag" style={{ color: post.tagColor, background: `${post.tagColor}18` }}>
                      {post.tag}
                    </span>
                    <span className="blog-meta">{post.readTime}</span>
                  </div>
                  <h3 className="blog-card-title">{post.title}</h3>
                  <p className="blog-card-excerpt">{post.excerpt}</p>
                  <div className="blog-card-footer">
                    <span className="blog-date">{post.date}</span>
                    <span className="blog-read-more">Read more →</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="section section-dark">
          <div className="container" style={{ textAlign: 'center', maxWidth: '600px' }}>
            <h2 className="section-title" style={{ marginBottom: '16px' }}>
              Stay in the <span className="gradient-text">Loop</span>
            </h2>
            <p className="section-subtitle" style={{ marginBottom: '40px' }}>
              Get the latest surf business insights delivered straight to your inbox.
              No spam, just value.
            </p>
            <Link href="https://dashboard.waveclubs.com/signup" className="btn btn-primary btn-lg">
              Get Started with Waveclubs
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
