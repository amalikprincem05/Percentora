import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Percentora Privacy Policy explaining how we handle visitor data, cookies, analytics, and contact submissions.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h1 className="fw-bold mb-3">Privacy Policy</h1>
          <p className="small text-body-secondary mb-4">Last Updated: December 2026</p>

          <div className="surface-card p-4 p-md-5 d-flex flex-column gap-3 text-body-secondary small">
            <section>
              <h2 className="h6 fw-bold text-body">1. Calculator Input Privacy</h2>
              <p className="mb-0">
                All calculations performed on Percentora happen locally inside your web browser. We do not log, store, or transmit the numbers you enter into any calculator.
              </p>
            </section>
            <section>
              <h2 className="h6 fw-bold text-body">2. Contact & Newsletter Information</h2>
              <p className="mb-0">
                When you voluntarily submit our Contact Us form or subscribe to our newsletter, we store your name, email address, and message securely in our database solely to respond to your inquiry or deliver requested updates. We never sell personal data to third parties.
              </p>
            </section>
            <section>
              <h2 className="h6 fw-bold text-body">3. Cookies & Advertising</h2>
              <p className="mb-0">
                Percentora may use essential local storage for theme preferences (Light/Dark mode) and third-party analytics or advertising partners (such as Google AdSense) that use cookies to serve relevant ads in accordance with applicable privacy regulations.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
