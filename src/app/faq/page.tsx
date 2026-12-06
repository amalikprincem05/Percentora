import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions (FAQ)',
  description: 'Answers to common questions about Percentora calculators, calculation accuracy, formulas, and privacy.',
  alternates: { canonical: '/faq' },
};

const FAQS = [
  {
    q: 'Are Percentora calculators completely free to use?',
    a: 'Yes. All four calculators and educational guides on Percentora are 100% free with no account registration or usage limits.',
  },
  {
    q: 'How accurate are the calculations?',
    a: 'All math executes directly in your browser using IEEE 754 double-precision floating-point arithmetic with smart epsilon rounding to prevent common decimal artifacts.',
  },
  {
    q: 'Does Percentora store the numbers I enter into the calculators?',
    a: 'No. Your calculator inputs are processed locally in your browser and are never transmitted to or stored on our servers.',
  },
  {
    q: 'How does the Discount Calculator handle stacked discounts?',
    a: 'Stacked discounts are applied sequentially, meaning the extra discount percentage is subtracted from the already-discounted subtotal, matching real retail checkout registers.',
  },
  {
    q: 'Can the Ratio Calculator handle decimal values?',
    a: 'Yes. Both the Ratio Simplifier and the Proportion Solver support whole numbers and decimals up to four decimal places.',
  },
];

export default function FaqPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <div className="container py-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h1 className="fw-bold mb-2">Frequently Asked Questions</h1>
          <p className="text-body-secondary mb-4">
            Everything you need to know about using Percentora’s tools and formulas.
          </p>

          <div className="d-flex flex-column gap-3">
            {FAQS.map((item, idx) => (
              <div className="surface-card p-4" key={idx}>
                <h2 className="h6 fw-bold mb-2">{item.q}</h2>
                <p className="text-body-secondary small mb-0">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}