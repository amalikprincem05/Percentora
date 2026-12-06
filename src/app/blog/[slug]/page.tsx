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
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <nav aria-label="breadcrumb" className="mb-3">
            <ol className="breadcrumb small">
              <li className="breadcrumb-item"><Link href="/">Home</Link></li>
              <li className="breadcrumb-item"><Link href="/blog">Blog</Link></li>
              <li className="breadcrumb-item active" aria-current="page">{post.category}</li>
            </ol>
          </nav>

          <article>
            <header className="mb-4 pb-3 border-bottom">
              <span className="badge text-bg-primary mb-2">{post.category}</span>
              <h1 className="fw-bold mb-3">{post.title}</h1>
              <div className="small text-body-secondary">
                By {post.author} • Published {post.publishedAt} • {post.readingTime}
              </div>
            </header>

            <div className="mb-4 rounded-4 overflow-hidden border">
              <img
                src={post.imageUrl}
                alt={post.imageAlt}
                className="w-100"
                style={{ maxHeight: 400, objectFit: 'cover' }}
              />
            </div>

            <p className="lead text-body-secondary mb-4">{post.excerpt}</p>

            {post.content.map((sec, i) => (
              <section key={i} className="mb-4">
                <h2 className="h4 fw-bold mb-3">{sec.heading}</h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-body-secondary">
                    {p}
                  </p>
                ))}
                {sec.formula && (
                  <div className="formula-box p-3 my-3 small">
                    <strong>Formula:</strong> <code>{sec.formula}</code>
                  </div>
                )}
                {sec.example && (
                  <div className="result-highlight-box p-3 my-3 small">
                    <strong>Worked Example:</strong> {sec.example}
                  </div>
                )}
              </section>
            ))}
          </article>

          <AdSlot slotName="Article Bottom Banner" />

          {relatedTool && (
            <div className="surface-card p-4 my-4 d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
              <div>
                <div className="small text-uppercase fw-semibold text-primary">Try It Live</div>
                <h3 className="h5 fw-bold mb-1">{relatedTool.name}</h3>
                <p className="small text-body-secondary mb-0">{relatedTool.description}</p>
              </div>
              <Link href={`/tools/${relatedTool.slug}`} className="btn btn-brand text-nowrap">
                Open Calculator
              </Link>
            </div>
          )}

          <div className="mt-5 pt-4 border-top">
            <h3 className="h5 fw-bold mb-3">Related Articles</h3>
            <div className="row g-3">
              {relatedPosts.map((rp) => (
                <div className="col-md-6" key={rp.slug}>
                  <div className="surface-card overflow-hidden h-100">
                    <Link href={`/blog/${rp.slug}`}>
                      <img
                        src={rp.imageUrl}
                        alt={rp.imageAlt}
                        loading="lazy"
                        className="w-100"
                        style={{ height: 140, objectFit: 'cover' }}
                      />
                    </Link>
                    <div className="p-3">
                      <div className="small text-body-secondary mb-1">{rp.readingTime}</div>
                      <Link href={`/blog/${rp.slug}`} className="fw-semibold text-decoration-none text-body">
                        {rp.title}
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