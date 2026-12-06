import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TOOLS_LIST } from '@/lib/toolsData';
import PercentageCalculatorTool from '@/components/tools/PercentageCalculatorTool';
import PercentageChangeTool from '@/components/tools/PercentageChangeTool';
import DiscountCalculatorTool from '@/components/tools/DiscountCalculatorTool';
import RatioCalculatorTool from '@/components/tools/RatioCalculatorTool';
import AdSlot from '@/components/AdSlot';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return TOOLS_LIST.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = TOOLS_LIST.find((t) => t.slug === slug);
  if (!tool) return {};

  return {
    title: `${tool.name} — Free Online Calculator with Formula & Steps`,
    description: tool.description,
    keywords: tool.keywords,
    alternates: {
      canonical: `/tools/${tool.slug}`,
    },
  };
}

const TOOL_EXAMPLES: Record<
  string,
  {
    overview: string;
    examples: { title: string; problem: string; solution: string }[];
  }
> = {
  'percentage-calculator': {
    overview:
      'Use this multi-mode Percentage Calculator to solve the three most frequent percentage questions in finance, education, and daily budgeting.',
    examples: [
      {
        title: 'Finding a Percentage of a Total',
        problem: 'What is 15% of a $240 bill?',
        solution: '(15 ÷ 100) × 240 = $36.',
      },
      {
        title: 'Finding the Percentage Share',
        problem: 'You scored 42 out of 50 on an exam. What is your percentage?',
        solution: '(42 ÷ 50) × 100 = 84%.',
      },
      {
        title: 'Reverse Percentage (Finding the Whole)',
        problem: '$60 represents 20% of a monthly budget. What is the total budget?',
        solution: '(60 ÷ 20) × 100 = $300.',
      },
    ],
  },
  'percentage-increase-decrease-calculator': {
    overview:
      'Measure relative growth or contraction between an initial value and a final value, or apply a specific percentage markup or markdown to any baseline number.',
    examples: [
      {
        title: 'Calculating Revenue Growth',
        problem: 'Monthly sales grew from $8,000 to $10,000.',
        solution: '[(10,000 − 8,000) ÷ 8,000] × 100 = +25% increase.',
      },
      {
        title: 'Calculating a Price Drop',
        problem: 'A laptop dropped from $1,200 to $960.',
        solution: '[(960 − 1,200) ÷ 1,200] × 100 = −20% decrease.',
      },
    ],
  },
  'discount-calculator': {
    overview:
      'Instantly compute your final checkout price, total dollars saved, stacked promo code reductions, and optional local sales tax.',
    examples: [
      {
        title: 'Single Store Discount',
        problem: 'A $80 jacket is 30% off.',
        solution: 'Savings = $24.00; Final Price = $56.00.',
      },
      {
        title: 'Stacked Clearance Discount',
        problem: '$100 shoes are 40% off with an extra 15% coupon at checkout.',
        solution: '$100 − 40% = $60; $60 − 15% = $51.00 final price (49% effective total discount).',
      },
    ],
  },
  'ratio-calculator': {
    overview:
      'Reduce large ratios to their simplest whole-number form, inspect percentage proportions, or solve for any missing variable in A : B = C : D.',
    examples: [
      {
        title: 'Simplifying Screen Aspect Ratios',
        problem: 'Simplify 2560 : 1440.',
        solution: 'Dividing both sides by 160 simplifies the ratio to 16 : 9.',
      },
      {
        title: 'Scaling a Recipe Proportion',
        problem: 'A recipe uses 2 cups of flour for 3 cups of milk (2 : 3). How much milk is needed for 5 cups of flour?',
        solution: '2 : 3 = 5 : D → D = (3 × 5) ÷ 2 = 7.5 cups of milk.',
      },
    ],
  },
};

export default async function ToolPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = TOOLS_LIST.find((t) => t.slug === slug);
  if (!tool) notFound();

  const details = TOOL_EXAMPLES[tool.slug];
  const otherTools = TOOLS_LIST.filter((t) => t.slug !== tool.slug);

  const softwareJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.name,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    description: tool.description,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  return (
    <div className="container py-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />

      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb small">
          <li className="breadcrumb-item"><Link href="/">Home</Link></li>
          <li className="breadcrumb-item active" aria-current="page">{tool.name}</li>
        </ol>
      </nav>

      <div className="row g-5">
        <div className="col-lg-8">
          <div className="mb-4">
            <span className="badge text-bg-primary mb-2">{tool.badge}</span>
            <h1 className="fw-bold mb-2">{tool.name}</h1>
            <p className="text-body-secondary mb-0">{details.overview}</p>
          </div>

          {tool.slug === 'percentage-calculator' && <PercentageCalculatorTool />}
          {tool.slug === 'percentage-increase-decrease-calculator' && <PercentageChangeTool />}
          {tool.slug === 'discount-calculator' && <DiscountCalculatorTool />}
          {tool.slug === 'ratio-calculator' && <RatioCalculatorTool />}

          <AdSlot slotName="In-Article Calculator Banner" />

          <section className="mt-5">
            <h2 className="h4 fw-bold mb-3">Practical Worked Examples</h2>
            <div className="d-flex flex-column gap-3">
              {details.examples.map((ex, idx) => (
                <div className="surface-card p-4" key={idx}>
                  <h3 className="h6 fw-bold text-primary mb-1">{ex.title}</h3>
                  <p className="small mb-1"><strong>Problem:</strong> {ex.problem}</p>
                  <p className="small text-body-secondary mb-0"><strong>Solution:</strong> {ex.solution}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="col-lg-4">
          <div className="surface-card p-4 mb-4">
            <h2 className="h6 fw-bold mb-3">Other Percentora Calculators</h2>
            <div className="d-flex flex-column gap-3">
              {otherTools.map((other) => (
                <Link
                  key={other.slug}
                  href={`/tools/${other.slug}`}
                  className="p-3 rounded-3 border text-decoration-none text-body d-flex align-items-start gap-3"
                >
                  <i className={`bi ${other.icon} text-primary fs-4`} />
                  <div>
                    <div className="fw-semibold small">{other.name}</div>
                    <div className="text-body-secondary" style={{ fontSize: '0.78rem' }}>
                      {other.formulaPreview}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <AdSlot slotName="Sidebar Rectangle" />
        </div>
      </div>
    </div>
  );
}