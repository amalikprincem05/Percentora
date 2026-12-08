import { Metadata } from 'next';
import Link from 'next/link';
import { TOOLS_LIST } from '@/lib/toolsData';

export const metadata: Metadata = {
  title: 'About Us — Our Mission, Precision Engine, Calculator Suite & Story',
  description:
    'Learn about Percentora, our mission to make percentage, discount, ratio, age, and date calculations instant, accurate, and completely transparent.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  const pillars = [
    {
      icon: 'bi-shield-check',
      title: '100% Free & Privacy-First',
      description:
        'Every calculation runs directly inside your browser. We never require sign-ups, subscriptions, or personal data uploads to use any tool.',
    },
    {
      icon: 'bi-cpu',
      title: 'Floating-Point Precision Safeguards',
      description:
        'Standard JavaScript math often produces rounding glitches like 0.1 + 0.2 = 0.30000000000000004. Percentora uses precision-safe rounding and exact calendar math.',
    },
    {
      icon: 'bi-journal-code',
      title: 'Transparent Formulas & Steps',
      description:
        'Instead of acting like a black box, each tool displays the underlying mathematical equation and step-by-step breakdown so you learn while you calculate.',
    },
    {
      icon: 'bi-lightning-charge',
      title: 'Instant, Distraction-Free Speed',
      description:
        'Built on modern web architecture with responsive mobile-first layouts and dark mode support, delivering sub-second answers on any device.',
    },
  ];

  const workflowSteps = [
    {
      step: '01',
      icon: 'bi-sliders',
      title: 'Choose Your Mode & Enter Values',
      detail:
        'Select the exact calculation mode you need—such as stacked discounts, reverse percentages, net working days, or overnight time duration—and type your numbers.',
    },
    {
      step: '02',
      icon: 'bi-cpu-fill',
      title: 'Precision-Safe Engine Validates Inputs',
      detail:
        'Our client-side math engine guards against division-by-zero errors, leap-year calendar edge cases, and floating-point drift in real time.',
    },
    {
      step: '03',
      icon: 'bi-check2-circle',
      title: 'Get Instant Results + Step-by-Step Formula',
      detail:
        'View your final answer immediately alongside the exact algebraic formula, intermediate values, and one-click copy support.',
    },
  ];

  const audiences = [
    {
      icon: 'bi-mortarboard-fill',
      role: 'Students & Educators',
      detail:
        'Verify exam scores, simplify ratios, solve missing proportions, and check chronological date intervals with clear formula references.',
    },
    {
      icon: 'bi-bag-check-fill',
      role: 'Smart Shoppers',
      detail:
        'Calculate true savings on stacked promo codes ("40% off + extra 20% off"), post-discount sales tax, and unit price comparisons in seconds.',
    },
    {
      icon: 'bi-briefcase-fill',
      role: 'Business Owners & Analysts',
      detail:
        'Track revenue growth rates, profit margins vs. markups, net business working days excluding holidays, and project timelines effortlessly.',
    },
    {
      icon: 'bi-calendar2-heart-fill',
      role: 'Everyday Planners',
      detail:
        'Find exact chronological age in years, months, and days, compare age gaps, track birthday countdowns, and measure overnight shift durations.',
    },
  ];

  const qualityChecklist = [
    {
      feature: 'Step-by-Step Formula Breakdown',
      percentora: 'Included on every calculator',
      typical: 'Often hidden or missing',
    },
    {
      feature: 'Floating-Point Rounding Protection',
      percentora: 'Built-in safe math safeguards',
      typical: 'Raw browser float glitches',
    },
    {
      feature: 'Account / Login Requirement',
      percentora: 'Zero sign-up required',
      typical: 'Paywalls or email gates',
    },
    {
      feature: 'Dark Mode & Mobile Responsiveness',
      percentora: 'Full Light & Dark theme support',
      typical: 'Cluttered desktop-only tables',
    },
    {
      feature: 'Educational Formula Guides',
      percentora: '14+ detailed real-world tutorials',
      typical: 'No learning resources',
    },
  ];

  const aboutFaqs = [
    {
      q: 'Is Percentora completely free to use?',
      a: 'Yes. All 10 calculators and all step-by-step blog tutorials on Percentora are 100% free with no hidden tiers, subscriptions, or usage caps.',
    },
    {
      q: 'Are the numbers I enter stored on your servers?',
      a: 'No. Every calculation executes locally in your web browser, ensuring instant speed and complete privacy for your financial, academic, or personal numbers.',
    },
    {
      q: 'How does Percentora handle leap years and calendar edge cases?',
      a: 'Our Age, Birthday Countdown, Date Difference, and Working Days calculators use UTC-normalized calendar arithmetic so February 29 leap years, varying month lengths (28–31 days), and weekend exclusions are always accurate.',
    },
    {
      q: 'Can I request a new calculator or formula guide?',
      a: 'Absolutely! Visit our Contact page anytime to suggest a new tool, report an edge case, or request a specific tutorial.',
    },
  ];

  return (
    <div className="py-4 py-md-5">
      {/* 1. Hero Banner Section */}
      <section className="hero-gradient py-4 py-md-5 mb-4">
        <div className="container">
          <nav aria-label="breadcrumb" className="mb-3">
            <ol className="breadcrumb small">
              <li className="breadcrumb-item">
                <Link href="/">Home</Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                About Us
              </li>
            </ol>
          </nav>

          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-lg-7">
              <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2 mb-3 fw-semibold">
                <i className="bi bi-stars me-1" />
                About Percentora
              </span>

              <h1 className="display-5 fw-bold mb-3" style={{ lineHeight: 1.15 }}>
                Making Everyday Math{' '}
                <span className="text-primary">Simple, Transparent &amp; Instant.</span>
              </h1>

              <p className="lead text-body-secondary mb-4">
                Percentora was created with a single focus: eliminating guesswork from everyday percentage, discount, growth, ratio, age, and date calculations—without cluttered interfaces or hidden paywalls.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <Link
                  href="/tools"
                  className="btn btn-brand rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2 shadow-sm"
                >
                  <span>Explore All {TOOLS_LIST.length} Calculators</span>
                  <i className="bi bi-arrow-right" />
                </Link>
                <Link
                  href="/blog"
                  className="btn btn-outline-secondary rounded-pill px-4 py-2 fw-semibold"
                >
                  Read Formula Guides
                </Link>
              </div>
            </div>

            <div className="col-lg-5 text-center">
              <div className="surface-card p-3 p-md-4 rounded-4">
                <img
                  src="/images/hero-calculator.png"
                  alt="Percentora Smart Calculators Illustration"
                  className="img-fluid rounded-3"
                  style={{ maxHeight: '300px', objectFit: 'contain' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        {/* 2. Quick Stats Strip */}
        <section className="mb-5">
          <div className="row g-3 text-center">
            <div className="col-6 col-md-3">
              <div className="surface-card p-4 h-100">
                <div className="display-6 fw-bold text-primary mb-1">{TOOLS_LIST.length}</div>
                <div className="small fw-semibold">Precision Calculators</div>
                <div className="text-body-secondary" style={{ fontSize: '0.78rem' }}>
                  Math, Finance, Age &amp; Time
                </div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="surface-card p-4 h-100">
                <div className="display-6 fw-bold text-primary mb-1">100%</div>
                <div className="small fw-semibold">Free Forever</div>
                <div className="text-body-secondary" style={{ fontSize: '0.78rem' }}>
                  No accounts or subscriptions
                </div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="surface-card p-4 h-100">
                <div className="display-6 fw-bold text-primary mb-1">0ms</div>
                <div className="small fw-semibold">Server Delay</div>
                <div className="text-body-secondary" style={{ fontSize: '0.78rem' }}>
                  Instant client-side calculation
                </div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="surface-card p-4 h-100">
                <div className="display-6 fw-bold text-primary mb-1">14+</div>
                <div className="small fw-semibold">Step-by-Step Guides</div>
                <div className="text-body-secondary" style={{ fontSize: '0.78rem' }}>
                  Real-world math tutorials
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Story & Workspace Image Section */}
        <section className="mb-5">
          <div className="surface-card p-4 p-md-5 rounded-4">
            <div className="row align-items-center g-4 g-lg-5">
              <div className="col-lg-5">
                <div className="rounded-4 overflow-hidden shadow-sm border">
                  <img
                    src="/images/usecase-desk.png"
                    alt="Percentora workspace with laptop and branded mug"
                    className="w-100"
                    style={{ height: '300px', objectFit: 'cover' }}
                  />
                </div>
              </div>

              <div className="col-lg-7">
                <span className="badge bg-primary bg-opacity-10 text-primary mb-2 px-3 py-2 rounded-pill">
                  Our Story &amp; Purpose
                </span>
                <h2 className="h3 fw-bold mb-3">Why We Built Percentora</h2>
                <p className="text-body-secondary mb-3">
                  Many online calculator websites bury simple math tools beneath cluttered menus, intrusive pop-ups, slow page reloads, and opaque outputs that give you a single number without explaining how it was derived.
                </p>
                <p className="text-body-secondary mb-3">
                  Whether you are double-checking a stacked retail discount at checkout, measuring year-over-year business growth, calculating net working days for a project deadline, or finding someone&apos;s exact age down to the day, small math mistakes can lead to costly decisions.
                </p>
                <p className="text-body-secondary mb-0">
                  At <strong>Percentora</strong>, every single tool runs with floating-point precision safeguards, displays the exact mathematical formula used, and walks through the solution step by step—so you can verify and trust every result immediately.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. How Percentora Works (3-Step Flow) */}
        <section className="mb-5">
          <div className="text-center mb-4">
            <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2 mb-2 fw-semibold">
              Simple 3-Step Workflow
            </span>
            <h2 className="h3 fw-bold mb-2">How Percentora Works</h2>
            <p className="text-body-secondary small mx-auto" style={{ maxWidth: '600px' }}>
              Designed for zero friction—from entering your numbers to verifying the exact formula behind your answer.
            </p>
          </div>

          <div className="row g-4">
            {workflowSteps.map((ws) => (
              <div className="col-md-4" key={ws.step}>
                <div className="surface-card p-4 h-100 position-relative">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="icon-badge">
                      <i className={`bi ${ws.icon}`} />
                    </span>
                    <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary fw-bold px-3 py-2">
                      Step {ws.step}
                    </span>
                  </div>
                  <h3 className="h5 fw-bold mb-2">{ws.title}</h3>
                  <p className="small text-body-secondary mb-0">{ws.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. 4 Core Pillars Grid */}
        <section className="mb-5">
          <div className="text-center mb-4">
            <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2 mb-2 fw-semibold">
              What Sets Us Apart
            </span>
            <h2 className="h3 fw-bold mb-2">Built on Accuracy, Clarity &amp; Speed</h2>
            <p className="text-body-secondary small mx-auto" style={{ maxWidth: '620px' }}>
              Every feature on Percentora is designed around four core engineering and educational principles.
            </p>
          </div>

          <div className="row g-4">
            {pillars.map((item, idx) => (
              <div className="col-md-6" key={idx}>
                <div className="surface-card tool-card p-4 h-100 d-flex align-items-start gap-3">
                  <span className="icon-badge flex-shrink-0">
                    <i className={`bi ${item.icon}`} />
                  </span>
                  <div>
                    <h3 className="h5 fw-bold mb-2">{item.title}</h3>
                    <p className="small text-body-secondary mb-0">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Complete Calculator Suite Directory */}
        <section className="mb-5">
          <div className="surface-card p-4 p-md-5 rounded-4">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 gap-2">
              <div>
                <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2 mb-2 fw-semibold">
                  Our Complete Toolkit
                </span>
                <h2 className="h3 fw-bold mb-1">All {TOOLS_LIST.length} Free Calculators in One Place</h2>
                <p className="text-body-secondary small mb-0">
                  Click any calculator below to launch it immediately with live formulas and examples.
                </p>
              </div>
              <Link href="/tools" className="btn btn-outline-primary rounded-pill px-4 fw-semibold">
                View Tools Directory &rarr;
              </Link>
            </div>

            <div className="row g-3">
              {TOOLS_LIST.map((tool) => (
                <div className="col-sm-6 col-lg-4" key={tool.slug}>
                  <Link
                    href={`/tools/${tool.slug}`}
                    className="surface-card tool-card p-3 h-100 d-flex align-items-center gap-3 text-decoration-none text-reset"
                  >
                    <span className="icon-badge flex-shrink-0">
                      <i className={`bi ${tool.icon}`} />
                    </span>
                    <div className="min-w-0">
                      <div className="fw-bold small text-truncate">{tool.name}</div>
                      <div className="text-body-secondary text-truncate" style={{ fontSize: '0.78rem' }}>
                        {tool.category}
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Comparison Table: Percentora vs Typical Calculator Sites */}
        <section className="mb-5">
          <div className="text-center mb-4">
            <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2 mb-2 fw-semibold">
              Quality Standards
            </span>
            <h2 className="h3 fw-bold mb-2">How Percentora Compares</h2>
            <p className="text-body-secondary small mx-auto" style={{ maxWidth: '600px' }}>
              See why students, shoppers, and professionals prefer Percentora over legacy math sites.
            </p>
          </div>

          <div className="surface-card rounded-4 overflow-hidden">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead>
                  <tr>
                    <th className="py-3 px-4">Feature / Standard</th>
                    <th className="py-3 px-4 text-primary">Percentora</th>
                    <th className="py-3 px-4 text-body-secondary">Typical Calculator Sites</th>
                  </tr>
                </thead>
                <tbody>
                  {qualityChecklist.map((row, idx) => (
                    <tr key={idx}>
                      <td className="py-3 px-4 fw-semibold small">{row.feature}</td>
                      <td className="py-3 px-4 small">
                        <span className="text-success fw-semibold">
                          <i className="bi bi-check-circle-fill me-2" />
                          {row.percentora}
                        </span>
                      </td>
                      <td className="py-3 px-4 small text-body-secondary">
                        <i className="bi bi-dash-circle me-2" />
                        {row.typical}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 8. Who Uses Percentora */}
        <section className="mb-5">
          <div className="section-panel p-4 p-md-5 rounded-4">
            <div className="text-center mb-4">
              <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2 mb-2 fw-semibold">
                Real-World Applications
              </span>
              <h2 className="h3 fw-bold mb-2">Who Uses Percentora Every Day?</h2>
              <p className="text-body-secondary small mx-auto" style={{ maxWidth: '600px' }}>
                From classrooms to checkout counters and boardrooms, our calculators simplify daily number-crunching.
              </p>
            </div>

            <div className="row g-3 g-md-4">
              {audiences.map((aud, idx) => (
                <div className="col-sm-6 col-lg-3" key={idx}>
                  <div className="surface-card p-4 h-100 d-flex flex-column">
                    <div className="icon-badge mb-3">
                      <i className={`bi ${aud.icon}`} />
                    </div>
                    <h3 className="h6 fw-bold mb-2">{aud.role}</h3>
                    <p className="small text-body-secondary mb-0 flex-grow-1">{aud.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Quick About FAQs */}
        <section className="mb-5">
          <div className="text-center mb-4">
            <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2 mb-2 fw-semibold">
              Common Questions
            </span>
            <h2 className="h3 fw-bold mb-2">Frequently Asked Questions About Percentora</h2>
          </div>

          <div className="row g-3">
            {aboutFaqs.map((faq, idx) => (
              <div className="col-md-6" key={idx}>
                <div className="surface-card p-4 h-100">
                  <h3 className="h6 fw-bold mb-2 d-flex align-items-start gap-2">
                    <i className="bi bi-question-circle-fill text-primary mt-1" />
                    <span>{faq.q}</span>
                  </h3>
                  <p className="small text-body-secondary mb-0 ps-4">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 10. Bottom Call-To-Action Card */}
        <section>
          <div className="usecase-blue-card p-4 p-md-5 rounded-4 text-center">
            <h2 className="h3 fw-bold mb-2">Have a Suggestion or Need a Custom Formula?</h2>
            <p className="text-body-secondary mx-auto mb-4" style={{ maxWidth: '580px' }}>
              We continuously expand our calculator suite and step-by-step math guides based on user feedback. Try our tools today or reach out to our team.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link href="/tools/percentage-calculator" className="btn btn-brand rounded-pill px-4 py-2 fw-semibold">
                Start Calculating Now &rarr;
              </Link>
              <Link href="/contact" className="btn btn-light border rounded-pill px-4 py-2 fw-semibold">
                Contact Our Team
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}