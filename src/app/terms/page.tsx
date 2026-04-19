import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Terms of Service | Waveclubs',
  description: 'Terms and conditions for using the Waveclubs platform.',
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="page-main">
        <section className="page-hero page-hero-compact">
          <div className="page-hero-bg" />
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <h1 className="page-hero-title">Terms of <span className="gradient-text">Service</span></h1>
            <p className="page-hero-subtitle">Last updated: April 19, 2026</p>
          </div>
        </section>

        <section className="section">
          <div className="container legal-container">
            <div className="legal-section">
              <h2 className="legal-heading">1. Acceptance of Terms</h2>
              <p>
                By accessing or using the Waveclubs platform (&quot;Service&quot;), you agree to be bound by these
                Terms of Service. If you are using the Service on behalf of an organization, you represent
                that you have the authority to bind that organization to these terms.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-heading">2. Description of Service</h2>
              <p>
                Waveclubs provides a cloud-based management platform for surf businesses, including but not limited to:
              </p>
              <ul className="legal-list">
                <li>Session, booking, and calendar management.</li>
                <li>Equipment and inventory tracking.</li>
                <li>Payment processing through integrated Stripe accounts.</li>
                <li>Automated WhatsApp and Instagram messaging for bookings.</li>
                <li>Revenue analytics and reporting dashboards.</li>
                <li>Public marketplace listings for customer discovery.</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2 className="legal-heading">3. Account Responsibilities</h2>
              <p>You are responsible for:</p>
              <ul className="legal-list">
                <li>Maintaining the confidentiality of your login credentials.</li>
                <li>All activities that occur under your account.</li>
                <li>Ensuring that information you provide is accurate and up to date.</li>
                <li>Notifying us immediately of any unauthorized access to your account.</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2 className="legal-heading">4. Subscription & Billing</h2>
              <p>
                Access to the Waveclubs dashboard requires an active subscription at <strong>$79.99/month</strong> per
                organization. Subscriptions are billed monthly through Stripe and renew automatically unless cancelled.
              </p>
              <ul className="legal-list">
                <li>You may cancel your subscription at any time from your account settings.</li>
                <li>Cancellation takes effect at the end of the current billing cycle.</li>
                <li>No refunds are provided for partial months of service.</li>
                <li>We reserve the right to modify pricing with 30 days&apos; advance notice.</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2 className="legal-heading">5. Acceptable Use</h2>
              <p>You agree not to use the Service to:</p>
              <ul className="legal-list">
                <li>Violate any applicable laws or regulations.</li>
                <li>Send spam, unsolicited messages, or abuse messaging integrations.</li>
                <li>Interfere with or disrupt the integrity of the platform.</li>
                <li>Attempt to gain unauthorized access to any part of the Service.</li>
                <li>Use the platform for any business other than legitimate surf or water sports operations.</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2 className="legal-heading">6. Intellectual Property</h2>
              <p>
                The Waveclubs platform, including its design, code, features, and branding, is the
                intellectual property of Waveclubs. You retain ownership of the data and content
                you upload to the platform.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-heading">7. Limitation of Liability</h2>
              <p>
                Waveclubs is provided &quot;as is&quot; without warranties of any kind. To the maximum extent
                permitted by law, Waveclubs shall not be liable for any indirect, incidental, or
                consequential damages arising from the use of the Service, including but not limited
                to lost revenue, data loss, or business interruption.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-heading">8. Termination</h2>
              <p>
                We may suspend or terminate your access to the Service if you violate these terms
                or engage in conduct that we reasonably believe is harmful to other users or the platform.
                Upon termination, your right to use the Service ceases immediately.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-heading">9. Changes to Terms</h2>
              <p>
                We may update these Terms from time to time. We will notify you of significant changes
                via email or through the platform. Continued use of the Service after changes take
                effect constitutes acceptance of the updated terms.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-heading">10. Contact</h2>
              <p>
                For questions regarding these Terms of Service, please contact us at{' '}
                <a href="mailto:legal@waveclubs.com" className="legal-link">legal@waveclubs.com</a>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
