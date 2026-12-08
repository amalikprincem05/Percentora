import type { Metadata } from 'next';
import Link from 'next/link';
import { TOOLS_LIST } from '@/lib/toolsData';

export const metadata: Metadata = {
  title: 'All Calculators | Percentora',
  description:
    'Explore all 10 free online calculators on Percentora: Percentage, Increase/Decrease, Discount, Ratio & Proportion, Age, Age Difference, Birthday Countdown, Date Difference, Working Days, and Time Duration.',
  alternates: { canonical: '/tools' },
};

export default function AllToolsPage() {
  const priorityTools = TOOLS_LIST.filter((t) => t.priority === 1);
  const additionalTools = TOOLS_LIST.filter((t) => t.priority === 2);

  return (
    <div className="container py-4 py-md-5">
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
            <p className="text-body-secondary mb-4" style={{ maxWidth: '680px' }}>
              Select any calculator below for instant results, exact mathematical formulas, and step-by-step explanations. Every calculation executes privately inside your browser—no sign-ups, subscriptions, or downloads required.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <a href="#core-suite" className="btn btn-brand rounded-pill px-4 py-2 small fw-semibold">
                Core Math &amp; Finance (4)
              </a>
              <a href="#date-age-suite" className="btn btn-outline-secondary rounded-pill px-4 py-2 small fw-semibold">
                Age, Birthday, Date &amp; Time (6)
              </a>
              <a href="#formula-reference" className="btn btn-outline-primary rounded-pill px-4 py-2 small fw-semibold">
                Formula Reference
              </a>
            </div>
          </div>

          <div className="col-lg-4 text-center">
            <div className="p-3 rounded-4 bg-primary bg-opacity-10">
              <img
                src="/images/hero-calculator.png"
                alt="Percentora Calculator Suite"
                className="img-fluid rounded-3"
                style={{ maxHeight: '185px', objectFit: 'contain' }}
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
              Essential tools for everyday percentages, retail discounts, profit growth, and proportional scaling.
            </p>
          </div>
          <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill">
            Core Suite
          </span>
        </div>

        <div className="row g-3 g-md-4">
          {priorityTools.map((tool, index) => (
            <div className="col-md-6 col-lg-3" key={tool.slug}>
              <Link href={`/tools/${tool.slug}`} className="text-decoration-none text-reset">
                <div className="surface-card tool-card h-100 overflow-hidden d-flex flex-column">
                  {/* Small Tool Header Image + Floating Icon */}
                  <div className="position-relative" style={{ height: '120px' }}>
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
                      className="position-absolute bottom-0 start-0 m-2 rounded-3 p-1 shadow-sm d-flex align-items-center justify-content-center"
                      style={{ width: 40, height: 40, backgroundColor: tool.accentColor }}
                    >
                      <img src={tool.image} alt="" width={28} height={28} />
                    </div>
                  </div>

                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <div className="small fw-semibold mb-1" style={{ color: tool.accentBg }}>
                      {tool.badge}
                    </div>
                    <h3 className="h5 fw-bold mb-1">{tool.name}</h3>
                    <div className="small text-body-secondary fw-medium mb-2">{tool.shortTagline}</div>
                    <p className="small text-body-secondary flex-grow-1 mb-3">{tool.description}</p>

                    <div className="d-flex flex-wrap gap-1 mb-3">
                      {tool.useCases.map((uc) => (
                        <span
                          key={uc}
                          className="badge bg-body-secondary text-body-secondary fw-normal"
                          style={{ fontSize: '0.7rem' }}
                        >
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
              Precision calendar and shift calculators built to handle leap years, public holidays, and midnight rollovers.
            </p>
          </div>
          <span className="badge bg-body-secondary text-body-secondary px-3 py-2 rounded-pill">
            Date &amp; Age Suite
          </span>
        </div>

        <div className="row g-3 g-md-4">
          {additionalTools.map((tool) => (
            <div className="col-md-6 col-lg-4" key={tool.slug}>
              <Link href={`/tools/${tool.slug}`} className="text-decoration-none text-reset">
                <div className="surface-card tool-card h-100 overflow-hidden d-flex flex-column">
                  {/* Small Tool Header Image + Floating Icon */}
                  <div className="position-relative" style={{ height: '130px' }}>
                    <img
                      src={tool.thumbPhoto}
                      alt={tool.name}
                      loading="lazy"
                      className="w-100 h-100"
                      style={{ objectFit: 'cover' }}
                    />
                    <span
                      className="badge position-absolute top-0 end-0 m-2 small text-white"
                      style={{ backgroundColor: tool.accentBg }}
                    >
                      {tool.badge}
                    </span>
                    <div
                      className="position-absolute bottom-0 start-0 m-2 rounded-3 p-1 shadow-sm d-flex align-items-center justify-content-center"
                      style={{ width: 40, height: 40, backgroundColor: tool.accentColor }}
                    >
                      <img src={tool.image} alt="" width={28} height={28} />
                    </div>
                  </div>

                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <h3 className="h5 fw-bold mb-1">{tool.name}</h3>
                    <div className="small text-body-secondary fw-medium mb-2">{tool.shortTagline}</div>
                    <p className="small text-body-secondary flex-grow-1 mb-3">{tool.description}</p>

                    <div className="d-flex flex-wrap gap-1 mb-3">
                      {tool.useCases.map((uc) => (
                        <span
                          key={uc}
                          className="badge bg-body-secondary text-body-secondary fw-normal"
                          style={{ fontSize: '0.72rem' }}
                        >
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

      {/* Section 3: Quick Formula Reference Table */}
      <section id="formula-reference" className="mb-5">
        <div className="surface-card p-4 p-md-5 rounded-4">
          <div className="mb-4">
            <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2 mb-2 fw-semibold">
              Formula Cheat Sheet
            </span>
            <h2 className="h4 fw-bold mb-1">Equations Used Across All {TOOLS_LIST.length} Calculators</h2>
            <p className="small text-body-secondary mb-0">
              Every tool displays its exact equation alongside your live numbers. Compare all formulas at a glance below.
            </p>
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0 small">
              <thead>
                <tr>
                  <th className="py-3">Calculator</th>
                  <th className="py-3">Category</th>
                  <th className="py-3">Core Formula</th>
                  <th className="py-3 text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {TOOLS_LIST.map((tool) => (
                  <tr key={tool.slug}>
                    <td className="py-3 fw-semibold">{tool.name}</td>
                    <td className="py-3 text-body-secondary">{tool.category}</td>
                    <td className="py-3">
                      <code className="text-primary">{tool.formulaPreview}</code>
                    </td>
                    <td className="py-3 text-end">
                      <Link href={`/tools/${tool.slug}`} className="btn btn-sm btn-outline-primary rounded-pill px-3">
                        Launch
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 4: Bottom Info Banner */}
      <section>
        <div className="usecase-blue-card p-4 p-md-5 rounded-4">
          <div className="row g-4 align-items-center">
            <div className="col-lg-8">
              <h2 className="h4 fw-bold mb-2">Want to Learn the Math Behind Every Formula?</h2>
              <p className="small text-body-secondary mb-3">
                Explore our 20+ step-by-step tutorials covering mental percentage shortcuts, stacked retail discounts, profit margin vs. markup, leap-year age rules, and payroll decimal hours.
              </p>
              <div className="d-flex flex-wrap gap-3 small fw-semibold">
                <span><i className="bi bi-check-circle-fill text-primary me-1" />100% Free &amp; Private</span>
                <span><i className="bi bi-check-circle-fill text-primary me-1" />Step-by-Step Breakdowns</span>
                <span><i className="bi bi-check-circle-fill text-primary me-1" />Zero Sign-Ups</span>
              </div>
            </div>
            <div className="col-lg-4 text-lg-end">
              <Link href="/blog" className="btn btn-brand rounded-pill px-4 py-2 fw-semibold">
                Read Formula Guides &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}