import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy | Waveclubs',
  description: 'How Waveclubs collects, uses, and protects your personal information.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="page-main">
        <section className="page-hero page-hero-compact">
          <div className="page-hero-bg" />
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <h1 className="page-hero-title">Privacy <span className="gradient-text">Policy</span></h1>
            <p className="page-hero-subtitle">Last updated: April 19, 2026</p>
          </div>
        </section>

        <section className="section">
          <div className="container legal-container">
            <div className="legal-section">
              <h2 className="legal-heading">1. Information We Collect</h2>
              <p>We collect information that you provide directly when you create an account, set up an organization, or contact our support team. This includes:</p>
              <ul className="legal-list">
                <li><strong>Account Information:</strong> Name, email address, and password when you sign up.</li>
                <li><strong>Organization Data:</strong> Business name, type (club, camp, school), location, and session details.</li>
                <li><strong>Payment Information:</strong> Processed securely through Stripe. We never store your full card details on our servers.</li>
                <li><strong>Communication Data:</strong> Messages exchanged through integrated channels (WhatsApp, Instagram) for booking automation purposes.</li>
                <li><strong>Usage Data:</strong> How you interact with the platform, feature usage, and performance metrics.</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2 className="legal-heading">2. How We Use Your Information</h2>
              <p>We use your information to:</p>
              <ul className="legal-list">
                <li>Provide, maintain, and improve our platform and services.</li>
                <li>Process bookings, payments, and manage your organization&apos;s operations.</li>
                <li>Facilitate automated messaging and booking through WhatsApp and Instagram.</li>
                <li>Send you important service updates, security alerts, and support messages.</li>
                <li>Analyze usage patterns to improve user experience and develop new features.</li>
                <li>Comply with legal obligations and protect against fraud.</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2 className="legal-heading">3. Data Sharing</h2>
              <p>We do <strong>not</strong> sell your personal data to third parties. We share data only with:</p>
              <ul className="legal-list">
                <li><strong>Stripe:</strong> For secure payment processing.</li>
                <li><strong>Meta (WhatsApp/Instagram):</strong> To enable messaging automation through their official APIs.</li>
                <li><strong>Cloud Infrastructure:</strong> Our hosting providers store encrypted data in secure, certified data centers.</li>
                <li><strong>Legal Authorities:</strong> Only when legally compelled by valid court orders.</li>
              </ul>
            </div>

            <div className="legal-section">
              <h2 className="legal-heading">4. Data Security</h2>
              <p>
                We implement industry-standard security measures including encryption in transit (TLS 1.3),
                encryption at rest, and regular security audits. Access to production data is restricted to
                authorized personnel through role-based access controls.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-heading">5. Data Retention</h2>
              <p>
                We retain your data for as long as your account is active. If you choose to delete your account,
                we will remove your personal data within 30 days, except where we are legally required to
                retain certain records.
              </p>
            </div>

            <div className="legal-section">
              <h2 className="legal-heading">6. Your Rights</h2>
              <p>You have the right to:</p>
              <ul className="legal-list">
                <li>Access and download your personal data.</li>
                <li>Correct inaccurate information.</li>
                <li>Request deletion of your account and data.</li>
                <li>Object to or restrict certain processing activities.</li>
                <li>Data portability — receive your data in a structured, machine-readable format.</li>
              </ul>
              <p>To exercise any of these rights, contact us at <a href="mailto:privacy@waveclubs.com" className="legal-link">privacy@waveclubs.com</a>.</p>
            </div>

            <div className="legal-section">
              <h2 className="legal-heading">7. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at{' '}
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
