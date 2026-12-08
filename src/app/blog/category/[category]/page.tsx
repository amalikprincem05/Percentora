import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BLOG_POSTS } from '@/lib/blogData';

function slugifyCategory(cat: string): string {
  return cat.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export function generateStaticParams() {
  const unique = Array.from(new Set(BLOG_POSTS.map((p) => slugifyCategory(p.category))));
  return unique.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const matched = BLOG_POSTS.find((p) => slugifyCategory(p.category) === category);
  const label = matched ? matched.category : 'Category';
  return {
    title: `${label} Guides & Tutorials | Percentora Blog`,
    description: `Browse step-by-step tutorials and worked examples in ${label} on Percentora.`,
    alternates: { canonical: `/blog/category/${category}` },
  };
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const posts = BLOG_POSTS.filter((p) => slugifyCategory(p.category) === category);

  if (posts.length === 0) {
    notFound();
  }

  const categoryTitle = posts[0].category;
  const allCategories = Array.from(new Set(BLOG_POSTS.map((p) => p.category)));

  return (
    <div className="container py-4 py-md-5">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb small">
          <li className="breadcrumb-item"><Link href="/">Home</Link></li>
          <li className="breadcrumb-item"><Link href="/blog">Blog</Link></li>
          <li className="breadcrumb-item active" aria-current="page">{categoryTitle}</li>
        </ol>
      </nav>

      <header className="mb-4">
        <h1 className="h2 fw-bold mb-2">{categoryTitle} Articles</h1>
        <p className="text-body-secondary mb-3">
          Practical guides, formulas, and real-world calculation examples for {categoryTitle.toLowerCase()}.
        </p>
        <div className="d-flex flex-wrap gap-2">
          <Link href="/blog" className="btn btn-sm btn-outline-secondary">All Categories</Link>
          {allCategories.map((cat) => {
            const catSlug = slugifyCategory(cat);
            return (
              <Link
                key={catSlug}
                href={`/blog/category/${catSlug}`}
                className={`btn btn-sm ${catSlug === category ? 'btn-primary' : 'btn-outline-primary'}`}
              >
                {cat}
              </Link>
            );
          })}
        </div>
      </header>

      <div className="row g-4">
        {posts.map((post) => (
          <div className="col-md-6 col-lg-4" key={post.slug}>
            <article className="surface-card tool-card h-100 p-4 d-flex flex-column">
              <div className="d-flex justify-content-between align-items-center mb-2 small text-body-secondary">
                <span className="badge bg-primary bg-opacity-10 text-primary">{post.category}</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="h5 fw-bold mb-2">
                <Link href={`/blog/${post.slug}`} className="text-decoration-none text-reset">
                  {post.title}
                </Link>
              </h2>
              <p className="small text-body-secondary flex-grow-1 mb-3">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="small fw-semibold text-primary text-decoration-none">
                Read Full Guide &rarr;
              </Link>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}
