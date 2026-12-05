import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description: 'Mathematical, financial, and educational disclaimer for Percentora calculators.',
  alternates: { canonical: '/disclaimer' },
};

export default function DisclaimerPage() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h1 className="fw-bold mb-3">Disclaimer</h1>
          <p className="small text-body-secondary mb-4">Last Updated: December 2026</p>

          <div className="surface-card p-4 p-md-5 d-flex flex-column gap-3 text-body-secondary small">
            <p>
              The calculators, formulas, and articles provided on <strong>Percentora</strong> are intended strictly for general informational and educational purposes.
            </p>
            <p>
              While we strive for complete mathematical accuracy, results should not be construed as formal financial, tax, accounting, or legal advice. Always verify critical tax rates, commercial invoices, and financial agreements with a qualified professional.
            </p>
            <p className="mb-0">
              <strong>Affiliate & Advertising Disclosure:</strong> Percentora may display third-party advertisements (such as Google AdSense) to keep our tools free for all users.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
