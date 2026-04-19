import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Cookie Policy | Waveclubs',
  description: 'How Waveclubs uses cookies and similar technologies.',
};

export default function CookiePolicyPage() {
  return (
    <>
      <Navbar />
      <main className="page-main">
        <section className="page-hero page-hero-compact">
          <div className="page-hero-bg" />
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <h1 className="page-hero-title">Cookie <span className="gradient-text">Policy</span></h1>
            <p className="page-hero-subtitle">Last updated: April 19, 2026</p>
          </div>
        </section>

        <section className="section">
          <div className="container legal-container">
            <div className="legal-section">
              <h2 className="legal-heading">What Are Cookies?</h2>
              <p>
                Cookies are small text files that are placed on your device when you visit a website.
                They are widely used to make websites work efficiently and provide information to the
                site owners. Waveclubs uses cookies to ensure a smooth, secure experience.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-heading">Cookies We Use</h2>
              <div className="cookie-table-wrap">
                <table className="cookie-table">
                  <thead>
                    <tr>
                      <th>Cookie Type</th>
                      <th>Purpose</th>
                      <th>Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><span className="cookie-badge cookie-badge-essential">Essential</span></td>
                      <td>Authentication, session management, and security. Required for the platform to function.</td>
                      <td>Session / 30 days</td>
                    </tr>
                    <tr>
                      <td><span className="cookie-badge cookie-badge-functional">Functional</span></td>
                      <td>Remembering your language preference, theme settings, and selected organization.</td>
                      <td>1 year</td>
                    </tr>
                    <tr>
                      <td><span className="cookie-badge cookie-badge-analytics">Analytics</span></td>
                      <td>Understanding how visitors use our website via aggregated, anonymous usage data.</td>
                      <td>2 years</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="legal-section">
              <h2 className="legal-heading">Third-Party Cookies</h2>
              <p>We may use cookies from the following third-party services:</p>
              <ul className="legal-list">
                <li><strong>Stripe:</strong> For secure payment processing and fraud prevention.</li>
                <li><strong>Vercel Analytics:</strong> For anonymous website performance monitoring.</li>
              </ul>
              <p>
                We do not use advertising cookies or tracking pixels from ad networks.
                Your browsing activity is never shared with advertisers.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-heading">Managing Your Cookies</h2>
              <p>
                Most web browsers allow you to control cookies through their settings. You can typically
                find these options in the &quot;Privacy&quot; or &quot;Security&quot; section of your browser&apos;s preferences.
              </p>
              <p>
                Please note that disabling essential cookies will prevent you from logging in to the
                Waveclubs dashboard and using core platform features.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-heading">Contact Us</h2>
              <p>
                If you have questions about our use of cookies, please contact us at{' '}
                <a href="mailto:privacy@waveclubs.com" className="legal-link">privacy@waveclubs.com</a>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
