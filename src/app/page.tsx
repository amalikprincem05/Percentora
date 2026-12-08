'use client';

import Link from 'next/link';
import { useState } from 'react';
import { TOOLS_LIST } from '@/lib/toolsData';
import { BLOG_POSTS } from '@/lib/blogData';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');

  const topQuickTools = TOOLS_LIST.slice(0, 4);
  const mainFeaturedTools = TOOLS_LIST.slice(0, 3);
  const remainingTools = TOOLS_LIST.slice(3);

  const filteredTools = searchQuery.trim()
    ? TOOLS_LIST.filter(
        (t) =>
          t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.keywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  return (
    <div>
      <section className="hero-gradient py-4 py-md-5" id="hero-search">
        <div className="container py-2 py-md-3">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2 mb-3 fw-semibold">
                <i className="bi bi-lightning-charge-fill me-1" />
                Smart Calculators for Everyday Life
              </span>

              <h1 className="display-4 fw-bold mb-3" style={{ lineHeight: 1.12 }}>
                Calculate Anything.
                <br />
                <span className="text-primary">Simply.</span>
              </h1>

              <p className="text-body-secondary fs-6 mb-4" style={{ maxWidth: '520px' }}>
                Fast, accurate and easy-to-use calculators for your study, work and daily life, all in one place.
              </p>

              <div className="position-relative mb-3" style={{ maxWidth: '540px' }}>
                <div className="hero-search-pill d-flex align-items-center p-1 ps-3 rounded-pill shadow-sm">
                  <i className="bi bi-search text-body-secondary me-2" />
                  <input
                    type="search"
                    className="form-control border-0 bg-transparent shadow-none"
                    placeholder="Search for a calculator..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Search for a calculator"
                  />
                  <Link href="/tools" className="btn btn-brand rounded-pill px-4 py-2 fw-semibold">
                    Search
                  </Link>
                </div>

                {searchQuery.trim() !== '' && (
                  <div className="surface-card mt-2 p-2 position-relative" style={{ zIndex: 20 }}>
                    {filteredTools.length > 0 ? (
                      <div className="list-group list-group-flush">
                        {filteredTools.map((tool) => (
                          <Link
                            key={tool.slug}
                            href={`/tools/${tool.slug}`}
                            className="list-group-item list-group-item-action border-0 rounded-3 py-2 d-flex align-items-center gap-2"
                          >
                            <img src={tool.image} alt={tool.name} width={28} height={28} />
                            <div>
                              <div className="fw-semibold small text-primary">{tool.name}</div>
                              <div className="small text-body-secondary">{tool.shortTagline}</div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="p-2 small text-body-secondary">
                        No calculators matched &quot;{searchQuery}&quot;.
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="d-flex flex-wrap gap-3 small text-body-secondary pt-1">
                <span><i className="bi bi-shield-check text-primary me-1" /> 100% Free</span>
                <span><i className="bi bi-lightning text-primary me-1" /> Instant Results</span>
                <span><i className="bi bi-lock text-primary me-1" /> Privacy Focused</span>
                <span><i className="bi bi-phone text-primary me-1" /> Mobile Friendly</span>
              </div>
            </div>

            <div className="col-lg-5 text-center">
              <img
                src="/images/hero-calculator.png"
                alt="Percentora 3D Calculator Illustration"
                className="img-fluid rounded-4"
                style={{ maxHeight: '350px', objectFit: 'contain' }}
              />
            </div>
          </div>

          <div className="row g-3 mt-4">
            {topQuickTools.map((tool) => (
              <div className="col-sm-6 col-lg-3" key={tool.slug}>
                <Link href={`/tools/${tool.slug}`} className="text-decoration-none text-reset">
                  <div className="surface-card tool-card h-100 p-3 p-md-4 d-flex flex-column justify-content-between">
                    <div>
                      <div className="mb-3">
                        <img
                          src={tool.image}
                          alt={tool.name}
                          width={46}
                          height={46}
                          className="rounded-3"
                        />
                      </div>
                      <h2 className="h6 fw-bold mb-1">{tool.name}</h2>
                      <p className="small text-body-secondary mb-3">{tool.shortTagline}</p>
                    </div>
                    <div className="d-flex justify-content-end">
                      <span className="quick-arrow-circle">
                        <i className="bi bi-arrow-right text-primary" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-4 py-md-5">
        <div className="container">
          <div className="section-panel p-4 p-md-5 rounded-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
              <h2 className="h4 fw-bold mb-0">Main Percentage, Discount &amp; Ratio Calculators</h2>
              <Link
                href="/tools"
                className="btn btn-light border rounded-pill px-3 py-2 small fw-semibold"
              >
                View All 10 Tools &rarr;
              </Link>
            </div>

            <div className="row g-3 g-md-4 mb-4">
              {mainFeaturedTools.map((tool) => (
                <div className="col-md-4" key={tool.slug}>
                  <Link href={`/tools/${tool.slug}`} className="text-decoration-none text-reset">
                    <div className="surface-card tool-card h-100 p-4 d-flex flex-column">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <img
                          src={tool.image}
                          alt={tool.name}
                          width={42}
                          height={42}
                          className="rounded-3"
                        />
                        <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2">
                          {tool.badge}
                        </span>
                      </div>
                      <h3 className="h5 fw-bold mb-2">{tool.name}</h3>
                      <p className="small text-body-secondary flex-grow-1 mb-3">{tool.description}</p>
                      <div className="small fw-semibold text-primary">Open Calculator &rarr;</div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>

            <div className="pt-3 border-top">
              <h3 className="h6 fw-bold text-uppercase text-body-secondary mb-3">
                Ratio, Age, Birthday, Date &amp; Time Calculators
              </h3>
              <div className="row g-3">
                {remainingTools.map((tool) => (
                  <div className="col-sm-6 col-lg-3" key={tool.slug}>
                    <Link href={`/tools/${tool.slug}`} className="text-decoration-none text-reset">
                      <div className="surface-card tool-card h-100 p-3 d-flex align-items-start gap-3">
                        <img
                          src={tool.image}
                          alt={tool.name}
                          width={44}
                          height={44}
                          className="rounded-3 flex-shrink-0"
                        />
                        <div>
                          <div className="fw-bold small mb-1">{tool.name}</div>
                          <div className="text-body-secondary" style={{ fontSize: '0.78rem' }}>
                            {tool.shortTagline}
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-4 py-md-5 text-center">
        <div className="container">
          <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2 mb-2 fw-semibold">
            <i className="bi bi-lightning-charge-fill me-1" />
            Simple. Fast. Reliable
          </span>
          <h2 className="display-6 fw-bold mb-1">
            How It <span className="text-primary">Works</span>
          </h2>
          <p className="text-body-secondary small mb-5">
            Get accurate results in just three easy steps.
          </p>

          <div className="row align-items-center justify-content-center g-4 mb-5">
            <div className="col-md-3">
              <div className="d-inline-flex align-items-center gap-3 mb-2">
                <span className="step-num-badge">1</span>
                <span className="step-icon-square bg-primary bg-opacity-10 text-primary">
                  <i className="bi bi-search fs-4" />
                </span>
              </div>
              <h3 className="h6 fw-bold mb-1">Choose a Calculator</h3>
              <p className="small text-body-secondary mb-0">Select the tool you need.</p>
            </div>

            <div className="col-md-1 d-none d-md-block text-primary fs-4">&rarr;</div>

            <div className="col-md-3">
              <div className="d-inline-flex align-items-center gap-3 mb-2">
                <span className="step-num-badge">2</span>
                <span className="step-icon-square bg-primary bg-opacity-10 text-primary">
                  <i className="bi bi-calculator fs-4" />
                </span>
              </div>
              <h3 className="h6 fw-bold mb-1">Enter Your Details</h3>
              <p className="small text-body-secondary mb-0">Add the required values.</p>
            </div>

            <div className="col-md-1 d-none d-md-block text-primary fs-4">&rarr;</div>

            <div className="col-md-3">
              <div className="d-inline-flex align-items-center gap-3 mb-2">
                <span className="step-num-badge">3</span>
                <span className="step-icon-square bg-success bg-opacity-10 text-success">
                  <i className="bi bi-check-circle-fill fs-4" />
                </span>
              </div>
              <h3 className="h6 fw-bold mb-1">Get Your Result</h3>
              <p className="small text-body-secondary mb-0">View accurate results instantly.</p>
            </div>
          </div>

          <div className="row g-3 g-md-4 text-start align-items-stretch">
            <div className="col-lg-4">
              <div className="usecase-blue-card h-100 p-4 rounded-4 d-flex flex-column justify-content-between">
                <div>
                  <h3 className="h5 fw-bold mb-2">
                    <i className="bi bi-graph-up-arrow text-primary me-2" />
                    Popular Use Cases
                  </h3>
                  <p className="small text-body-secondary mb-4">
                    From academics to business, our calculators help you solve real-world problems.
                  </p>
                </div>
                <div>
                  <Link href="/tools" className="btn btn-dark rounded-pill px-4 py-2 small fw-semibold">
                    Explore All Use Cases &rarr;
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="d-flex flex-column gap-2 h-100 justify-content-between">
                <div className="surface-card p-3 d-flex align-items-center gap-3">
                  <span className="icon-badge"><i className="bi bi-mortarboard-fill" /></span>
                  <div>
                    <div className="fw-bold small">Students</div>
                    <div className="text-body-secondary" style={{ fontSize: '0.8rem' }}>
                      Solve homework problems.
                    </div>
                  </div>
                </div>

                <div className="surface-card p-3 d-flex align-items-center gap-3">
                  <span className="icon-badge"><i className="bi bi-briefcase-fill" /></span>
                  <div>
                    <div className="fw-bold small">Professionals</div>
                    <div className="text-body-secondary" style={{ fontSize: '0.8rem' }}>
                      Make better decisions.
                    </div>
                  </div>
                </div>

                <div className="surface-card p-3 d-flex align-items-center gap-3">
                  <span className="icon-badge"><i className="bi bi-house-door-fill" /></span>
                  <div>
                    <div className="fw-bold small">Everyday Life</div>
                    <div className="text-body-secondary" style={{ fontSize: '0.8rem' }}>
                      Plan, calculate, and save.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="h-100 rounded-4 overflow-hidden shadow-sm">
                <img
                  src="/images/usecase-desk.png"
                  alt="Percentora workspace with laptop and branded mug"
                  className="w-100 h-100"
                  style={{ objectFit: 'cover', minHeight: '210px' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-4 py-md-5">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4 gap-2">
            <div className="text-center text-md-start mx-auto mx-md-0">
              <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2 mb-2 fw-semibold">
                <i className="bi bi-lightning-charge-fill me-1" />
                Learn &amp; Explore
              </span>
              <h2 className="display-6 fw-bold mb-1">
                Latest <span className="text-primary">Articles</span>
              </h2>
              <p className="text-body-secondary small mb-0">
                Helpful guides, tips and insights to make calculations even easier.
              </p>
            </div>
            <Link href="/blog" className="btn btn-light border rounded-pill px-4 py-2 small fw-semibold">
              View All Articles &rarr;
            </Link>
          </div>

          <div className="row g-3 g-md-4">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <div className="col-md-4" key={post.slug}>
                <article className="surface-card tool-card h-100 overflow-hidden d-flex flex-column">
                  <div className="position-relative">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-100"
                      style={{ height: '185px', objectFit: 'cover' }}
                    />
                    <span className="badge rounded-pill bg-primary position-absolute top-0 start-0 m-3 px-3 py-2">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <h3 className="h6 fw-bold mb-2">
                      <Link href={`/blog/${post.slug}`} className="text-decoration-none text-reset">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="small text-body-secondary flex-grow-1 mb-3">{post.excerpt}</p>
                    <div className="d-flex justify-content-between align-items-center pt-2 border-top small text-body-secondary">
                      <div className="d-flex gap-3">
                        <span><i className="bi bi-clock me-1" />{post.readingTime}</span>
                        <span><i className="bi bi-calendar3 me-1" />{post.publishedAt}</span>
                      </div>
                      <Link href={`/blog/${post.slug}`} className="quick-arrow-circle" aria-label="Read article">
                        <i className="bi bi-arrow-right text-primary" />
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
