import type { Metadata } from 'next';
import Link from 'next/link';
import { TOOLS_LIST } from '@/lib/toolsData';

export const metadata: Metadata = {
  title: 'All Calculators — Free Percentage, Discount, Ratio, Age & Date Tools | Percentora',
  description:
    'Explore all 10 free online calculators on Percentora: Percentage, Increase/Decrease, Discount, Ratio & Proportion, Age, Age Difference, Birthday Countdown, Date Difference, Working Days, and Time Duration.',
  alternates: { canonical: '/tools' },
};

export default function AllToolsPage() {
  const priorityTools = TOOLS_LIST.filter((t) => t.priority === 1);
  const additionalTools = TOOLS_LIST.filter((t) => t.priority === 2);

  return (
    <div className="container py-4 py-md-5">
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb small">
          <li className="breadcrumb-item"><Link href="/">Home</Link></li>
          <li className="breadcrumb-item active" aria-current="page">All Tools</li>
        </ol>
      </nav>

      {/* Hero Header Card */}
      <header className="surface-card p-4 p-md-5 rounded-4 mb-5">
        <div className="row align-items-center g-4">
          <div className="col-lg-8">
            <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2 mb-3 fw-semibold">
              <i className="bi bi-calculator-fill me-1" />
              {TOOLS_LIST.length} Free Browser Calculators
            </span>
            <h1 className="display-6 fw-bold mb-3">All Percentora Calculators</h1>
            <p className="text-body-secondary mb-4" style={{ maxWidth: '660px' }}>
              Select any calculator below for instant answers, floating-point precision safeguards, exact mathematical formulas, and step-by-step breakdowns. Everything runs directly in your browser with zero sign-ups or ads blocking your inputs.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <a href="#core-suite" className="btn btn-brand rounded-pill px-4 py-2 small fw-semibold">
                Math, Discount &amp; Ratio (4)
              </a>
              <a href="#date-age-suite" className="btn btn-outline-secondary rounded-pill px-4 py-2 small fw-semibold">
                Age, Birthday, Date &amp; Time (6)
              </a>
              <a href="#formula-cheat-sheet" className="btn btn-outline-primary rounded-pill px-4 py-2 small fw-semibold">
                Quick Formula Sheet
              </a>
            </div>
          </div>

          <div className="col-lg-4 text-center">
            <div className="p-3 rounded-4 bg-primary bg-opacity-10">
              <img
                src="/images/hero-calculator.png"
                alt="Percentora Calculator Suite"
                className="img-fluid rounded-3"
                style={{ maxHeight: '190px', objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Section 1: Main Percentage, Discount & Ratio Calculators */}
      <section id="core-suite" className="mb-5">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
          <div>
            <h2 className="h4 fw-bold mb-1">Main Percentage, Discount &amp; Ratio Calculators</h2>
            <p className="small text-body-secondary mb-0">
              Essential everyday tools for shopping savings, business margins, exam grades, and proportional scaling.
            </p>
          </div>
          <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2">
            Core Suite • 4 Tools
          </span>
        </div>

        <div className="row g-3 g-md-4">
          {priorityTools.map((tool, index) => (
            <div className="col-md-6 col-lg-3" key={tool.slug}>
              <Link href={`/tools/${tool.slug}`} className="text-decoration-none text-reset">
                <div className="surface-card tool-card h-100 overflow-hidden d-flex flex-column">
                  {/* Small Matching Tool Cover Thumbnail */}
                  <div className="position-relative" style={{ height: '125px' }}>
                    <img
                      src={tool.thumbPhoto}
                      alt={tool.name}
                      loading="lazy"
                      className="w-100 h-100"
                      style={{ objectFit: 'cover' }}
                    />
                    <span className="badge text-bg-dark bg-opacity-75 position-absolute top-0 end-0 m-2 small">
                      #{index + 1}
                    </span>
                    <div
                      className="position-absolute bottom-0 start-0 m-2 bg-white rounded-3 p-1 shadow-sm"
                      style={{ width: 38, height: 38 }}
                    >
                      <img src={tool.image} alt="" width={30} height={30} className="rounded-2" />
                    </div>
                  </div>

                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <div className="small text-primary fw-semibold mb-1">{tool.badge}</div>
                    <h3 className="h6 fw-bold mb-2">{tool.name}</h3>
                    <p className="small text-body-secondary flex-grow-1 mb-3">{tool.description}</p>

                    <div className="d-flex flex-wrap gap-1 mb-3">
                      {tool.useCases.map((uc) => (
                        <span key={uc} className="badge bg-body-secondary text-body-secondary fw-normal" style={{ fontSize: '0.7rem' }}>
                          {uc}
                        </span>
                      ))}
                    </div>

                    <div className="small text-primary fw-semibold pt-2 border-top d-flex justify-content-between align-items-center">
                      <span>Open Calculator</span>
                      <span>&rarr;</span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Age, Birthday, Date & Time Calculators */}
      <section id="date-age-suite" className="mb-5">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
          <div>
            <h2 className="h4 fw-bold mb-1">Age, Birthday, Date &amp; Time Calculators</h2>
            <p className="small text-body-secondary mb-0">
              UTC-normalized calendar and time tools built to handle leap years, business holidays, and overnight shifts accurately.
            </p>
          </div>
          <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2">
            Date &amp; Age Suite • 6 Tools
          </span>
        </div>

        <div className="row g-3 g-md-4">
          {additionalTools.map((tool) => (
            <div className="col-md-6 col-lg-4" key={tool.slug}>
              <Link href={`/tools/${tool.slug}`} className="text-decoration-none text-reset">
                <div className="surface-card tool-card h-100 overflow-hidden d-flex flex-column">
                  {/* Small Matching Tool Cover Thumbnail */}
                  <div className="position-relative" style={{ height: '135px' }}>
                    <img
                      src={tool.thumbPhoto}
                      alt={tool.name}
                      loading="lazy"
                      className="w-100 h-100"
                      style={{ objectFit: 'cover' }}
                    />
                    <span className="badge text-bg-primary position-absolute top-0 end-0 m-2 small">
                      {tool.badge}
                    </span>
                    <div
                      className="position-absolute bottom-0 start-0 m-2 bg-white rounded-3 p-1 shadow-sm"
                      style={{ width: 38, height: 38 }}
                    >
                      <img src={tool.image} alt="" width={30} height={30} className="rounded-2" />
                    </div>
                  </div>

                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <h3 className="h5 fw-bold mb-2">{tool.name}</h3>
                    <p className="small text-body-secondary flex-grow-1 mb-3">{tool.description}</p>

                    <div className="d-flex flex-wrap gap-1 mb-3">
                      {tool.useCases.map((uc) => (
                        <span key={uc} className="badge bg-body-secondary text-body-secondary fw-normal" style={{ fontSize: '0.72rem' }}>
                          {uc}
                        </span>
                      ))}
                    </div>

                    <div className="small text-primary fw-semibold pt-2 border-top d-flex justify-content-between align-items-center">
                      <span>Open Calculator</span>
                      <span>&rarr;</span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Quick Formula Cheat Sheet Table */}
      <section id="formula-cheat-sheet" className="mb-5">
        <div className="surface-card p-4 p-md-5 rounded-4">
          <div className="mb-4">
            <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2 mb-2 fw-semibold">
              Quick Reference
            </span>
            <h2 className="h4 fw-bold mb-1">Core Formulas Behind Every Percentora Tool</h2>
            <p className="small text-body-secondary mb-0">
              Every calculator shows its live equation with your exact numbers—here is a quick overview of all 10 formulas.
            </p>
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0 small">
              <thead>
                <tr>
                  <th className="py-3">Calculator</th>
                  <th className="py-3">Primary Formula</th>
                  <th className="py-3">Common Uses</th>
                  <th className="py-3 text-end">Launch</th>
                </tr>
              </thead>
              <tbody>
                {TOOLS_LIST.map((tool) => (
                  <tr key={tool.slug}>
                    <td className="py-3 fw-semibold">{tool.name}</td>
                    <td className="py-3">
                      <code className="text-primary">{tool.sampleFormula}</code>
                    </td>
                    <td className="py-3 text-body-secondary">{tool.useCases.join(' • ')}</td>
                    <td className="py-3 text-end">
                      <Link href={`/tools/${tool.slug}`} className="btn btn-sm btn-outline-primary rounded-pill px-3">
                        Open
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 4: Why Calculate on Percentora */}
      <section>
        <div className="usecase-blue-card p-4 p-md-5 rounded-4">
          <div className="row g-4 align-items-center">
            <div className="col-lg-8">
              <h2 className="h4 fw-bold mb-2">Built for Speed, Privacy &amp; Step-by-Step Clarity</h2>
              <p className="small text-body-secondary mb-3">
                Unlike legacy calculator portals that hide equations behind cluttered banners, Percentora computes every value locally in your browser with floating-point rounding safeguards, one-click copy buttons, and full Light/Dark mode support.
              </p>
              <div className="d-flex flex-wrap gap-3 small fw-semibold">
                <span><i className="bi bi-check-circle-fill text-primary me-1" />100% Client-Side Privacy</span>
                <span><i className="bi bi-check-circle-fill text-primary me-1" />Step-by-Step Solutions</span>
                <span><i className="bi bi-check-circle-fill text-primary me-1" />Leap-Year &amp; Midnight Safe</span>
              </div>
            </div>
            <div className="col-lg-4 text-lg-end">
              <Link href="/blog" className="btn btn-brand rounded-pill px-4 py-2 fw-semibold">
                Explore Math &amp; Formula Guides &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}