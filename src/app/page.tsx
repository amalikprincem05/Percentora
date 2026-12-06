import Link from 'next/link';
import { TOOLS_LIST } from '@/lib/toolsData';
import { BLOG_POSTS } from '@/lib/blogData';
import AdSlot from '@/components/AdSlot';
import NewsletterForm from '@/components/NewsletterForm';

const TOOL_IMAGES: Record<string, { url: string; alt: string }> = {
  'percentage-calculator': {
    url: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80',
    alt: 'Calculator and financial sheets on desk',
  },
  'percentage-increase-decrease-calculator': {
    url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    alt: 'Business growth analytics and percentage change chart',
  },
  'discount-calculator': {
    url: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=900&q=80',
    alt: 'Retail sale shopping bags and discount tags',
  },
  'ratio-calculator': {
    url: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=900&q=80',
    alt: 'Geometric ratio and proportion measurements',
  },
};

const FALLBACK_BLOG_IMAGES = [
  'https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
];

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Percentora',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://percentora.com',
    description: 'Fast, accurate online percentage, discount, growth, and ratio calculators.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <section className="hero-gradient py-5 border-bottom">
        <div className="container py-lg-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <span className="badge rounded-pill text-bg-primary px-3 py-2 mb-3 fw-medium">
                100% Free • Instant Precision • Formula Transparency
              </span>
              <h1 className="display-5 fw-bold mb-3">
                Everyday Percentage & Discount Math, <span className="text-primary">Solved Clearly.</span>
              </h1>
              <p className="lead text-body-secondary mb-4">
                Percentora gives you four focused, distraction-free calculators for percentages, percentage increase & decrease, stacked discounts, and ratios, complete with step-by-step explanations.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link href="/tools/percentage-calculator" className="btn btn-brand btn-lg px-4">
                  Open Percentage Calculator
                </Link>
                <a href="#tools-grid" className="btn btn-outline-secondary btn-lg px-4">
                  Explore All 4 Tools
                </a>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="surface-card p-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="fw-semibold">Quick Formula Reference</span>
                  <span className="badge text-bg-light border">Cheat Sheet</span>
                </div>
                <div className="d-flex flex-column gap-2 small">
                  <div className="p-3 rounded-3 bg-body-tertiary">
                    <div className="fw-semibold text-primary">Percentage of Value</div>
                    <code>(Percent ÷ 100) × Total</code>
                  </div>
                  <div className="p-3 rounded-3 bg-body-tertiary">
                    <div className="fw-semibold text-primary">Percentage Change</div>
                    <code>[(New − Old) ÷ |Old|] × 100</code>
                  </div>
                  <div className="p-3 rounded-3 bg-body-tertiary">
                    <div className="fw-semibold text-primary">Sale Price After Discount</div>
                    <code>Original × (1 − Discount%)</code>
                  </div>
                  <div className="p-3 rounded-3 bg-body-tertiary">
                    <div className="fw-semibold text-primary">Cross-Multiplication Ratio</div>
                    <code>A : B = C : D  ⇒  A × D = B × C</code>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <AdSlot slotName="Top Leaderboard Banner" />

        {/* Featured Tools Grid with Online Images */}
        <section id="tools-grid" className="py-5">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Four Focused Calculators</h2>
            <p className="text-body-secondary mx-auto" style={{ maxWidth: 620 }}>
              No bloated menus or confusing clutter. Pick the exact calculator you need and see both the final answer and the math behind it.
            </p>
          </div>

          <div className="row g-4">
            {TOOLS_LIST.map((tool) => {
              const toolImg = TOOL_IMAGES[tool.slug] || {
                url: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80',
                alt: tool.name,
              };

              return (
                <div className="col-md-6" key={tool.slug}>
                  <Link href={`/tools/${tool.slug}`} className="text-decoration-none text-body">
                    <div className="surface-card tool-card overflow-hidden h-100 d-flex flex-column justify-content-between">
                      <div>
                        <div className="position-relative">
                          <img
                            src={toolImg.url}
                            alt={toolImg.alt}
                            loading="lazy"
                            className="w-100"
                            style={{ height: 190, objectFit: 'cover' }}
                          />
                          <span className="badge rounded-pill text-bg-light border position-absolute top-0 end-0 m-3 shadow-sm">
                            {tool.badge}
                          </span>
                        </div>

                        <div className="p-4 pb-3">
                          <div className="d-flex align-items-center gap-3 mb-2">
                            <div className="icon-badge flex-shrink-0">
                              <i className={`bi ${tool.icon}`} />
                            </div>
                            <h3 className="h5 fw-bold mb-0">{tool.name}</h3>
                          </div>
                          <p className="text-body-secondary small mb-0">{tool.description}</p>
                        </div>
                      </div>

                      <div className="d-flex justify-content-between align-items-center px-4 py-3 border-top small">
                        <code className="text-primary">{tool.formulaPreview}</code>
                        <span className="fw-semibold text-primary">
                          Launch Tool <i className="bi bi-arrow-right ms-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* How It Works */}
        <section className="py-5 border-top">
          <div className="text-center mb-5">
            <h2 className="fw-bold">How Percentora Works</h2>
            <p className="text-body-secondary">Designed for speed, verification, and learning.</p>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="surface-card p-4 h-100">
                <div className="fw-bold text-primary fs-4 mb-2">01. Enter Your Numbers</div>
                <p className="text-body-secondary small mb-0">
                  Type your values into clean, validated inputs. Real-time browser computation updates results immediately as you type.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="surface-card p-4 h-100">
                <div className="fw-bold text-primary fs-4 mb-2">02. Inspect the Formula</div>
                <p className="text-body-secondary small mb-0">
                  Every result displays the exact algebraic formula and step-by-step arithmetic so you can double-check every figure.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="surface-card p-4 h-100">
                <div className="fw-bold text-primary fs-4 mb-2">03. Copy or Reset in One Click</div>
                <p className="text-body-secondary small mb-0">
                  Copy formatted answers directly to your clipboard for invoices, spreadsheets, homework, or retail comparisons.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Educational Guides with Online Images */}
        <section className="py-5 border-top">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 gap-2">
            <div>
              <h2 className="fw-bold mb-1">Practical Math & Savings Guides</h2>
              <p className="text-body-secondary mb-0">Short articles that demystify everyday percentages and discounts.</p>
            </div>
            <Link href="/blog" className="btn btn-outline-primary btn-sm">
              View All Articles
            </Link>
          </div>

          <div className="row g-4">
            {BLOG_POSTS.slice(0, 3).map((post, idx) => {
              const coverUrl =
                (post as { imageUrl?: string }).imageUrl ||
                FALLBACK_BLOG_IMAGES[idx % FALLBACK_BLOG_IMAGES.length];

              return (
                <div className="col-md-4" key={post.slug}>
                  <article className="surface-card overflow-hidden h-100 d-flex flex-column justify-content-between">
                    <div>
                      <Link href={`/blog/${post.slug}`} className="d-block overflow-hidden">
                        <img
                          src={coverUrl}
                          alt={post.title}
                          loading="lazy"
                          className="w-100"
                          style={{ height: 185, objectFit: 'cover' }}
                        />
                      </Link>
                      <div className="p-4 pb-2">
                        <div className="d-flex justify-content-between small text-body-secondary mb-2">
                          <span>{post.category}</span>
                          <span>{post.readingTime}</span>
                        </div>
                        <h3 className="h6 fw-bold mb-2">
                          <Link href={`/blog/${post.slug}`} className="text-decoration-none text-body">
                            {post.title}
                          </Link>
                        </h3>
                        <p className="text-body-secondary small mb-0">{post.excerpt}</p>
                      </div>
                    </div>
                    <div className="px-4 pb-4 pt-2">
                      <Link href={`/blog/${post.slug}`} className="small fw-semibold text-primary text-decoration-none">
                        Read Guide →
                      </Link>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-5">
          <div className="surface-card p-4 p-md-5 text-center">
            <h2 className="h4 fw-bold mb-2">Get Practical Math & Smart Shopping Tips</h2>
            <p className="text-body-secondary small mb-4">
              Occasional bite-sized guides on financial percentages, discount traps, and quick mental math. Zero spam.
            </p>
            <NewsletterForm />
          </div>
        </section>
      </div>
    </>
  );
}