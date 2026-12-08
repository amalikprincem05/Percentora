import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BLOG_POSTS } from '@/lib/blogData';
import { TOOLS_LIST } from '@/lib/toolsData';
import AdSlot from '@/components/AdSlot';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      images: [{ url: post.imageUrl, alt: post.imageAlt }],
    },
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const relatedTool = TOOLS_LIST.find((t) => t.slug === post.relatedToolSlug);
  const sameCategoryPosts = BLOG_POSTS.filter(
    (p) => p.slug !== post.slug && p.category === post.category
  );
  const otherPosts = BLOG_POSTS.filter(
    (p) => p.slug !== post.slug && p.category !== post.category
  );
  const relatedPosts = [...sameCategoryPosts, ...otherPosts].slice(0, 2);

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb" className="mb-3">
            <ol className="breadcrumb small">
              <li className="breadcrumb-item"><Link href="/">Home</Link></li>
              <li className="breadcrumb-item"><Link href="/blog">Blog</Link></li>
              <li className="breadcrumb-item active" aria-current="page">{post.category}</li>
            </ol>
          </nav>

          <article>
            {/* Article Header */}
            <header className="mb-4 pb-3 border-bottom">
              <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                <span className="badge rounded-pill text-bg-primary px-3 py-2">
                  {post.category}
                </span>
                <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2">
                  <i className="bi bi-clock me-1" />
                  {post.readingTime}
                </span>
              </div>

              <h1 className="display-6 fw-bold mb-3" style={{ lineHeight: 1.2 }}>
                {post.title}
              </h1>

              <div className="d-flex flex-wrap align-items-center gap-3 small text-body-secondary">
                <span>
                  <i className="bi bi-person-circle me-1 text-primary" />
                  By <strong>{post.author}</strong>
                </span>
                <span>•</span>
                <span>
                  <i className="bi bi-calendar3 me-1 text-primary" />
                  Published {post.publishedAt}
                </span>
              </div>
            </header>

            {/* Featured Cover Image */}
            <div className="mb-4 rounded-4 overflow-hidden border shadow-sm">
              <img
                src={post.imageUrl}
                alt={post.imageAlt}
                className="w-100"
                style={{ maxHeight: 420, objectFit: 'cover' }}
              />
            </div>

            {/* Lead Intro */}
            <p className="lead text-body-secondary mb-4">{post.excerpt}</p>

            {/* Key Takeaways Fancy Callout Card */}
            {post.keyTakeaways && post.keyTakeaways.length > 0 && (
              <div className="surface-card p-4 rounded-4 mb-4 border-start border-4 border-primary">
                <div className="d-flex align-items-center gap-2 fw-bold text-primary mb-2">
                  <i className="bi bi-lightning-charge-fill" />
                  <span>Key Takeaways at a Glance</span>
                </div>
                <ul className="mb-0 ps-3 small text-body-secondary">
                  {post.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="mb-1">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Quick Section Jump Outline */}
            {post.content.length > 1 && (
              <div className="section-panel p-3 p-md-4 rounded-4 mb-5">
                <div className="small fw-bold text-uppercase text-body-secondary mb-2">
                  <i className="bi bi-list-ul me-1 text-primary" />
                  In This Guide
                </div>
                <ol className="mb-0 ps-3 small">
                  {post.content.map((sec, idx) => (
                    <li key={idx} className="mb-1">
                      <a href={`#section-${idx + 1}`} className="text-decoration-none fw-medium">
                        {sec.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Detailed Sections */}
            {post.content.map((sec, i) => (
              <section key={i} id={`section-${i + 1}`} className="mb-5">
                <div className="d-flex align-items-center gap-2 mb-3">
                  <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary fw-bold px-3 py-2">
                    0{i + 1}
                  </span>
                  <h2 className="h4 fw-bold mb-0">{sec.heading}</h2>
                </div>

                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-body-secondary" style={{ lineHeight: 1.75 }}>
                    {p}
                  </p>
                ))}

                {sec.bullets && sec.bullets.length > 0 && (
                  <div className="surface-card p-3 p-md-4 rounded-4 my-3">
                    <ul className="list-unstyled mb-0">
                      {sec.bullets.map((item, bIdx) => (
                        <li
                          key={bIdx}
                          className={`d-flex align-items-start gap-2 small ${
                            bIdx !== sec.bullets!.length - 1 ? 'mb-2 pb-2 border-bottom' : ''
                          }`}
                        >
                          <i className="bi bi-check-circle-fill text-primary mt-1 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {sec.formula && (
                  <div className="formula-box p-3 p-md-4 my-3 rounded-4 small">
                    <div className="fw-bold text-primary mb-1">
                      <i className="bi bi-calculator me-1" />
                      Core Formula
                    </div>
                    <code className="fs-6">{sec.formula}</code>
                  </div>
                )}

                {sec.example && (
                  <div className="result-highlight-box p-3 p-md-4 my-3 rounded-4 small">
                    <div className="fw-bold mb-1">
                      <i className="bi bi-lightbulb-fill text-warning me-1" />
                      Step-by-Step Worked Example
                    </div>
                    <div>{sec.example}</div>
                  </div>
                )}

                {sec.proTip && (
                  <div className="alert alert-info border-0 rounded-4 my-3 small d-flex align-items-start gap-2">
                    <i className="bi bi-stars text-primary fs-5 flex-shrink-0" />
                    <div>
                      <strong>Pro Tip:</strong> {sec.proTip}
                    </div>
                  </div>
                )}
              </section>
            ))}
          </article>

          <AdSlot slotName="Article Bottom Banner" />

          {/* Interactive Tool CTA Card */}
          {relatedTool && (
            <div className="usecase-blue-card p-4 p-md-5 rounded-4 my-4 d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
              <div>
                <div className="small text-uppercase fw-bold text-primary mb-1">
                  <i className="bi bi-cpu me-1" />
                  Try This Formula Live
                </div>
                <h3 className="h5 fw-bold mb-1">{relatedTool.name}</h3>
                <p className="small text-body-secondary mb-0">{relatedTool.description}</p>
              </div>
              <Link href={`/tools/${relatedTool.slug}`} className="btn btn-brand rounded-pill px-4 py-2 fw-semibold text-nowrap">
                Open Calculator &rarr;
              </Link>
            </div>
          )}

          {/* Related Articles */}
          <div className="mt-5 pt-4 border-top">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h3 className="h5 fw-bold mb-0">Continue Reading</h3>
              <Link href="/blog" className="small fw-semibold text-decoration-none">
                View All {BLOG_POSTS.length} Guides &rarr;
              </Link>
            </div>
            <div className="row g-3">
              {relatedPosts.map((rp) => (
                <div className="col-md-6" key={rp.slug}>
                  <div className="surface-card tool-card overflow-hidden h-100 d-flex flex-column">
                    <Link href={`/blog/${rp.slug}`}>
                      <img
                        src={rp.imageUrl}
                        alt={rp.imageAlt}
                        loading="lazy"
                        className="w-100"
                        style={{ height: 160, objectFit: 'cover' }}
                      />
                    </Link>
                    <div className="p-3 flex-grow-1 d-flex flex-column justify-content-between">
                      <div>
                        <div className="small text-primary fw-semibold mb-1">
                          {rp.category} • {rp.readingTime}
                        </div>
                        <Link href={`/blog/${rp.slug}`} className="fw-bold text-decoration-none text-body d-block mb-2">
                          {rp.title}
                        </Link>
                      </div>
                      <Link href={`/blog/${rp.slug}`} className="small fw-semibold text-primary text-decoration-none">
                        Read Article &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}