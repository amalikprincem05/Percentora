import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Affiliate Disclosure | Percentora',
  description:
    'Read Percentora transparency and affiliate disclosure explaining how editorial recommendations and optional partner links support free calculators.',
  alternates: { canonical: '/affiliate-disclosure' },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="container py-4 py-md-5">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb small">
          <li className="breadcrumb-item"><Link href="/">Home</Link></li>
          <li className="breadcrumb-item active" aria-current="page">Affiliate Disclosure</li>
        </ol>
      </nav>

      <div className="surface-card p-4 p-md-5" style={{ maxWidth: '860px' }}>
        <h1 className="h2 fw-bold mb-3">Affiliate Disclosure</h1>
        <p className="text-body-secondary small mb-4">Last updated: December 2026</p>

        <h2 className="h5 fw-bold mt-4">1. How Percentora Remains Free</h2>
        <p className="text-body-secondary">
          Percentora provides free browser-based calculators, step-by-step math explanations, and educational guides with zero paywalls or registration requirements. To fund ongoing maintenance, hosting, and content updates, some educational guides may contain contextual affiliate links to relevant educational, productivity, or financial planning tools.
        </p>

        <h2 className="h5 fw-bold mt-4">2. What Affiliate Links Mean for You</h2>
        <p className="text-body-secondary">
          If you click on an affiliate link and choose to purchase a product or service, Percentora may receive a referral commission at no extra cost to you. Every sponsored or affiliate link is clearly marked with appropriate HTML attributes (<code>rel=&quot;sponsored noopener noreferrer&quot;</code>) and contextual disclosure.
        </p>

        <h2 className="h5 fw-bold mt-4">3. Editorial Independence</h2>
        <p className="text-body-secondary">
          Affiliate relationships never influence our mathematical formulas, calculator accuracy, or educational explanations. We do not publish paid reviews, fabricated ratings, or unrelated promotional links inside calculator interfaces.
        </p>

        <h2 className="h5 fw-bold mt-4">4. Questions</h2>
        <p className="text-body-secondary mb-0">
          If you have any questions about our monetization or editorial standards, please reach out via our <Link href="/contact">Contact Page</Link>.
        </p>
      </div>
    </div>
  );
}
