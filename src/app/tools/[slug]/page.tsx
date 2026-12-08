import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TOOLS_LIST } from '@/lib/toolsData';
import PercentageCalculatorTool from '@/components/tools/PercentageCalculatorTool';
import PercentageChangeTool from '@/components/tools/PercentageChangeTool';
import DiscountCalculatorTool from '@/components/tools/DiscountCalculatorTool';
import RatioCalculatorTool from '@/components/tools/RatioCalculatorTool';
import AgeCalculatorTool from '@/components/tools/AgeCalculatorTool';
import AgeDifferenceTool from '@/components/tools/AgeDifferenceTool';
import BirthdayCountdownTool from '@/components/tools/BirthdayCountdownTool';
import DateDifferenceTool from '@/components/tools/DateDifferenceTool';
import WorkingDaysTool from '@/components/tools/WorkingDaysTool';
import TimeDurationTool from '@/components/tools/TimeDurationTool';

interface ToolPageDetails {
  h1: string;
  intro: string;
  problemExplanation: string;
  examples: { title: string; detail: string }[];
  commonMistakes: string[];
  educationalNote: string;
  faqs: { q: string; a: string }[];
}

const TOOL_DETAILS: Record<string, ToolPageDetails> = {
  'percentage-calculator': {
    h1: 'Percentage Calculator',
    intro: 'Calculate any percentage of a number, determine what percentage one value represents of another, or find an original total from a known percentage.',
    problemExplanation: 'Percentage problems appear in exam grading, tax calculations, tips, financial budgets, and everyday comparisons where expressing parts per hundred makes numbers easier to interpret.',
    examples: [
      { title: 'Shopping Tax & Tip', detail: 'Finding 18% of a $65.00 restaurant bill: (18 / 100) x 65 = $11.70.' },
      { title: 'Exam Score Percentage', detail: 'Scoring 42 out of 50 points: (42 / 50) x 100 = 84%.' },
    ],
    commonMistakes: [
      'Dividing the whole by the part instead of dividing the part by the whole.',
      'Forgetting to convert percentages into decimals before multiplying manually.',
    ],
    educationalNote: 'A percentage expresses a dimensionless ratio out of 100. Keeping track of which value represents the base whole prevents inversion errors.',
    faqs: [
      { q: 'How do I calculate X% of Y?', a: 'Multiply Y by X and divide by 100. For example, 25% of 80 is (25 / 100) x 80 = 20.' },
      { q: 'How do I find the original value before a percentage was taken?', a: 'Divide the known part by the percentage expressed as a decimal (Part / (Percent / 100)).' },
    ],
  },
  'percentage-increase-decrease-calculator': {
    h1: 'Increase / Decrease Calculator',
    intro: 'Measure exact percentage growth or decline between two numbers, or apply a percentage increase or decrease directly to any starting value.',
    problemExplanation: 'When comparing revenue across quarters, tracking price inflation, or adjusting salaries, knowing both the absolute difference and relative percentage change provides complete clarity.',
    examples: [
      { title: 'Salary Raise', detail: 'Increasing from $50,000 to $54,000: [(54,000 - 50,000) / 50,000] x 100 = +8% increase.' },
      { title: 'Price Drop', detail: 'Dropping from $120 to $90: [(90 - 120) / 120] x 100 = -25% decrease.' },
    ],
    commonMistakes: [
      'Dividing the difference by the new value instead of the original starting value.',
      'Assuming a 20% increase followed by a 20% decrease returns to the original number (100 -> 120 -> 96).',
    ],
    educationalNote: 'Percentage change always uses the starting baseline as its denominator so growth and decline rates remain consistent.',
    faqs: [
      { q: 'What is the formula for percentage change?', a: 'Percentage Change = [(New Value - Original Value) / |Original Value|] x 100.' },
      { q: 'Why does a 50% gain and 50% loss not break even?', a: 'Because the 50% loss applies to the larger post-gain amount, leaving 75% of the original value.' },
    ],
  },
  'discount-calculator': {
    h1: 'Discount Calculator',
    intro: 'Compute sale prices, exact dollar savings, stacked promotional discounts, and optional sales tax before reaching checkout.',
    problemExplanation: 'Retail promotions often combine markdowns with extra coupon codes or post-discount sales taxes, making mental estimation error-prone.',
    examples: [
      { title: 'Single Markdown', detail: '30% off an $80 jacket saves $24.00, leaving a final price of $56.00.' },
      { title: 'Stacked Coupons', detail: '$100 item with 20% off ($80) plus an extra 10% off saves $28 total ($72 final), not 30%.' },
    ],
    commonMistakes: [
      'Adding stacked discounts together linearly (e.g., treating 20% + 10% as 30% instead of sequential reductions).',
      'Applying sales tax before subtracting store markdowns.',
    ],
    educationalNote: 'Sequential discounts multiply remaining price factors: Final Price = Original x (1 - d1) x (1 - d2).',
    faqs: [
      { q: 'How do stacked discounts work?', a: 'The second percentage is applied to the already discounted price rather than the original retail price.' },
      { q: 'Does this calculator show total savings?', a: 'Yes, it displays both total dollar savings and the effective combined discount rate.' },
    ],
  },
  'ratio-calculator': {
    h1: 'Ratio & Proportion Calculator',
    intro: 'Simplify ratios to lowest whole terms, compare two ratios side by side, and solve missing values in proportional equations (A : B = C : D).',
    problemExplanation: 'Ratios govern screen aspect ratios, recipe scaling, map scales, and financial allocation mixes where relative proportions must remain balanced.',
    examples: [
      { title: 'Screen Resolution', detail: 'Simplifying 1920 : 1080 divides both sides by 120 to reveal the 16 : 9 aspect ratio.' },
      { title: 'Recipe Scaling', detail: 'If 2 cups of flour need 3 eggs (2 : 3), then 6 cups of flour need 9 eggs (6 : 9).' },
    ],
    commonMistakes: [
      'Reversing the order of terms when setting up A : B = C : D proportions.',
      'Adding a fixed number to both sides of a ratio instead of multiplying or dividing both sides.',
    ],
    educationalNote: 'Two ratios are equivalent whenever their cross-products are equal (A x D = B x C).',
    faqs: [
      { q: 'How do you simplify a ratio?', a: 'Divide both terms by their Greatest Common Divisor (GCD) until no common factor greater than 1 remains.' },
      { q: 'How do you compare two ratios?', a: 'Convert each ratio to a decimal (A / B vs C / D) or compare their cross products.' },
    ],
  },
  'age-calculator': {
    h1: 'Age Calculator',
    intro: 'Find your exact chronological age in years, months, and days, total days lived, and the countdown to your next birthday as of any selected date.',
    problemExplanation: 'Official applications, eligibility checks, and milestone planning require exact age calculations that properly account for varying month lengths and leap years.',
    examples: [
      { title: 'Chronological Breakdown', detail: 'Born May 15, 1996, evaluated on March 8, 2026 equals 29 years, 9 months, and 21 days.' },
      { title: 'Historical Age Check', detail: 'Select any past or future date in the target field to see exact age on that day.' },
    ],
    commonMistakes: [
      'Dividing total days by 365 without accounting for leap years.',
      'Assuming every calendar month contains 30 days.',
    ],
    educationalNote: 'Our engine borrows exact day counts from the preceding calendar month so every year, month, and day total matches standard civil calendars.',
    faqs: [
      { q: 'Does the age calculator account for leap years?', a: 'Yes, February 29 leap years are automatically factored into both total days lived and next birthday dates.' },
      { q: 'Can I calculate my age on a future date?', a: 'Yes, change the target date field to any future date to see your exact age on that day.' },
    ],
  },
  'age-difference-calculator': {
    h1: 'Age Difference Calculator',
    intro: 'Compare two birth dates to calculate the exact chronological age difference in years, months, days, and total calendar days.',
    problemExplanation: 'Comparing birth dates across different months and leap years is much clearer when broken down into exact calendar units rather than rough year estimates.',
    examples: [
      { title: 'Sibling Age Gap', detail: 'Comparing March 10, 1992 and September 24, 1996 yields 4 years, 6 months, and 14 days (1,659 days).' },
    ],
    commonMistakes: [
      'Subtracting birth years alone without checking whether the later birth month and day have occurred yet.',
    ],
    educationalNote: 'Order does not matter: the calculator automatically identifies the earlier birth date and computes the exact positive span.',
    faqs: [
      { q: 'Does it matter which birth date I enter first?', a: 'No, the calculator automatically determines which person is older and displays the exact age gap.' },
    ],
  },
  'birthday-countdown-calculator': {
    h1: 'Birthday Countdown Calculator',
    intro: 'Track the live countdown in days, hours, minutes, and seconds until your next birthday and see which day of the week it falls on.',
    problemExplanation: 'Because calendar years have 365 or 366 days, your birthday shifts forward by one or two weekdays every year.',
    examples: [
      { title: 'Upcoming Milestone', detail: 'Enter your birth date to see your next birthday ISO date, weekday name, and upcoming age.' },
    ],
    commonMistakes: [
      'Forgetting that a leap day shifts birthday weekdays forward by two days instead of one.',
    ],
    educationalNote: 'If your birthday has already passed in the current calendar year, the countdown automatically targets next year.',
    faqs: [
      { q: 'How are February 29 birthdays handled in non-leap years?', a: 'In common years, the countdown aligns to February 28 while preserving accurate milestone age counts.' },
    ],
  },
  'date-difference-calculator': {
    h1: 'Date Difference Calculator',
    intro: 'Count the exact number of days, weeks, months, and years between any two calendar dates with inclusive or exclusive boundary options.',
    problemExplanation: 'Project schedules, rental agreements, travel bookings, and notice periods depend on whether both the start and end dates are counted.',
    examples: [
      { title: 'Hotel Nights vs Event Days', detail: 'Monday to Wednesday is 2 nights (exclusive) or 3 full event days (inclusive).' },
    ],
    commonMistakes: [
      'Off-by-one errors when confusing elapsed nights (exclusive) with total active days (inclusive).',
    ],
    educationalNote: 'Toggle the inclusive checkbox anytime to add +1 day when both start and end dates are part of your schedule.',
    faqs: [
      { q: 'What is the difference between inclusive and exclusive date counts?', a: 'Exclusive counts End Date minus Start Date; inclusive adds 1 day so both boundary dates are included.' },
    ],
  },
  'working-days-calculator': {
    h1: 'Working Days Calculator',
    intro: 'Calculate net business days between two dates while customizing weekend days and excluding custom public or company holidays.',
    problemExplanation: 'Standard date subtraction includes weekends and holidays, which can distort SLA deadlines, payroll periods, and delivery estimates.',
    examples: [
      { title: 'Monthly Sprint Planning', detail: 'March 1 to March 31, 2026 contains 31 calendar days, 9 weekend days, and 22 working days.' },
    ],
    commonMistakes: [
      'Double-counting holidays that already fall on a configured weekend day.',
    ],
    educationalNote: 'Our business day counter inspects each date individually so holidays falling on weekends are never subtracted twice.',
    faqs: [
      { q: 'Can I customize which days of the week count as weekends?', a: 'Yes, toggle any combination of days (such as Sat-Sun or Fri-Sat) to match your local workweek.' },
    ],
  },
  'time-duration-calculator': {
    h1: 'Time Duration Calculator',
    intro: 'Measure exact elapsed hours, minutes, and seconds between two timestamps, including overnight shifts and multi-day intervals.',
    problemExplanation: 'Tracking night shifts, flight durations, and study blocks across midnight requires rollover logic so durations stay positive and accurate.',
    examples: [
      { title: 'Overnight Shift', detail: 'Starting at 21:30 and ending at 06:15 equals 8 hours, 45 minutes (8.75 decimal hours).' },
    ],
    commonMistakes: [
      'Reading 8 hours 45 minutes as 8.45 decimal hours instead of 8.75 hours (45 / 60 = 0.75).',
    ],
    educationalNote: 'When End Time is earlier than Start Time without dates selected, the calculator automatically treats it as an overnight rollover.',
    faqs: [
      { q: 'How do I calculate multi-day time durations?', a: 'Check the Include calendar dates option to select exact start and end dates alongside timestamps.' },
    ],
  },
};

export function generateStaticParams() {
  return TOOLS_LIST.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = TOOLS_LIST.find((t) => t.slug === slug);
  if (!tool) return {};
  return {
    title: `${tool.name} - Free Online Tool with Steps | Percentora`,
    description: tool.description,
    keywords: tool.keywords,
    alternates: { canonical: `/tools/${tool.slug}` },
  };
}

export default async function ToolLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = TOOLS_LIST.find((t) => t.slug === slug);
  const details = TOOL_DETAILS[slug];

  if (!tool || !details) {
    notFound();
  }

  const relatedTools = TOOLS_LIST.filter((t) => t.slug !== slug).slice(0, 4);

  const renderCalculator = () => {
    switch (slug) {
      case 'percentage-calculator':
        return <PercentageCalculatorTool />;
      case 'percentage-increase-decrease-calculator':
        return <PercentageChangeTool />;
      case 'discount-calculator':
        return <DiscountCalculatorTool />;
      case 'ratio-calculator':
        return <RatioCalculatorTool />;
      case 'age-calculator':
        return <AgeCalculatorTool />;
      case 'age-difference-calculator':
        return <AgeDifferenceTool />;
      case 'birthday-countdown-calculator':
        return <BirthdayCountdownTool />;
      case 'date-difference-calculator':
        return <DateDifferenceTool />;
      case 'working-days-calculator':
        return <WorkingDaysTool />;
      case 'time-duration-calculator':
        return <TimeDurationTool />;
      default:
        return null;
    }
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://percentora.com/' },
      { '@type': 'ListItem', position: 2, name: 'All Tools', item: 'https://percentora.com/tools' },
      { '@type': 'ListItem', position: 3, name: tool.name, item: `https://percentora.com/tools/${tool.slug}` },
    ],
  };

  return (
    <div className="container py-4 py-md-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb small">
          <li className="breadcrumb-item"><Link href="/">Home</Link></li>
          <li className="breadcrumb-item"><Link href="/tools">All Tools</Link></li>
          <li className="breadcrumb-item active" aria-current="page">{tool.name}</li>
        </ol>
      </nav>

      <header className="mb-4 d-flex flex-column flex-sm-row align-items-sm-center gap-3">
        <img
          src={tool.image}
          alt={tool.name}
          width={68}
          height={68}
          className="rounded-4 shadow-sm flex-shrink-0"
        />
        <div>
          <span className="badge bg-primary bg-opacity-10 text-primary mb-2">{tool.badge}</span>
          <h1 className="display-6 fw-bold mb-1">{details.h1}</h1>
          <p className="text-body-secondary mb-0" style={{ maxWidth: '760px' }}>{details.intro}</p>
        </div>
      </header>

      <section className="mb-5">{renderCalculator()}</section>

      <div className="row g-4 mb-5">
        <div className="col-lg-8">
          <div className="surface-card p-4 mb-4">
            <h2 className="h4 fw-bold mb-3">When and Why to Use This Calculator</h2>
            <p className="text-body-secondary mb-3">{details.problemExplanation}</p>
            <p className="text-body-secondary mb-0">{details.educationalNote}</p>
          </div>

          <div className="surface-card p-4 mb-4">
            <h2 className="h4 fw-bold mb-3">Real-World Worked Examples</h2>
            <div className="d-flex flex-column gap-3">
              {details.examples.map((ex, idx) => (
                <div key={idx} className="p-3 rounded-3" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  <h3 className="h6 fw-bold mb-1">{ex.title}</h3>
                  <p className="small text-body-secondary mb-0">{ex.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card p-4 mb-4">
            <h2 className="h4 fw-bold mb-3">Common Mistakes to Avoid</h2>
            <ul className="mb-0 ps-3 text-body-secondary small">
              {details.commonMistakes.map((m, idx) => (
                <li key={idx} className="mb-2">{m}</li>
              ))}
            </ul>
          </div>

          <div className="surface-card p-4">
            <h2 className="h4 fw-bold mb-3">Frequently Asked Questions</h2>
            <div className="d-flex flex-column gap-3">
              {details.faqs.map((faq, idx) => (
                <div key={idx}>
                  <h3 className="h6 fw-bold mb-1">{faq.q}</h3>
                  <p className="small text-body-secondary mb-0">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="surface-card p-4 mb-4">
            <h2 className="h5 fw-bold mb-3">Related Calculators</h2>
            <div className="d-flex flex-column gap-2">
              {relatedTools.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/tools/${rel.slug}`}
                  className="p-3 rounded-3 text-decoration-none border d-flex align-items-center justify-content-between"
                >
                  <div className="d-flex align-items-center gap-2">
                    <img src={rel.image} alt={rel.name} width={34} height={34} className="rounded-2 flex-shrink-0" />
                    <div>
                      <div className="fw-semibold small text-body">{rel.name}</div>
                      <div className="text-body-secondary" style={{ fontSize: '0.78rem' }}>{rel.formulaPreview}</div>
                    </div>
                  </div>
                  <i className="bi bi-arrow-right text-primary" />
                </Link>
              ))}
            </div>
            <div className="mt-3 pt-2 border-top d-flex justify-content-between small">
              <Link href="/tools" className="text-decoration-none fw-medium">All 10 Calculators</Link>
              <Link href="/blog" className="text-decoration-none fw-medium">Math Guides</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
