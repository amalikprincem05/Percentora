import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and conditions governing the use of Percentora online calculators and educational content.',
  alternates: { canonical: '/terms-and-conditions' },
};

export default function TermsPage() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h1 className="fw-bold mb-3">Terms & Conditions</h1>
          <p className="small text-body-secondary mb-4">Last Updated: December 2026</p>

          <div className="surface-card p-4 p-md-5 d-flex flex-column gap-3 text-body-secondary small">
            <section>
              <h2 className="h6 fw-bold text-body">1. Acceptance of Terms</h2>
              <p className="mb-0">
                By accessing and using Percentora, you agree to comply with these Terms & Conditions and all applicable laws.
              </p>
            </section>
            <section>
              <h2 className="h6 fw-bold text-body">2. Permitted Use</h2>
              <p className="mb-0">
                Percentora is provided for personal, educational, and commercial calculation reference. Automated scraping, abuse of API endpoints, or attempts to disrupt service availability are prohibited.
              </p>
            </section>
            <section>
              <h2 className="h6 fw-bold text-body">3. Intellectual Property</h2>
              <p className="mb-0">
                All branding, interface design, custom code, and original educational articles published on Percentora are the property of Percentora.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
