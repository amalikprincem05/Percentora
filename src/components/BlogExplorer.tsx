'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BlogPost } from '@/lib/blogData';

export default function BlogExplorer({ posts }: { posts: BlogPost[] }) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(posts.map((p) => p.category)))];

  const filtered = posts.filter((post) => {
    const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
    const q = search.toLowerCase();
    const matchesSearch =
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <>
      <div className="row g-3 mb-4 align-items-center">
        <div className="col-md-6">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search guides by topic, formula, or keyword..."
            className="form-control"
            aria-label="Search blog articles"
          />
        </div>
        <div className="col-md-6 d-flex flex-wrap gap-2 justify-content-md-end">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`btn btn-sm ${selectedCategory === cat ? 'btn-brand' : 'btn-outline-secondary'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="surface-card p-5 text-center text-body-secondary">
          No articles matched your search. Try clearing your filter.
        </div>
      ) : (
        <div className="row g-4">
          {filtered.map((post) => (
            <div className="col-md-6" key={post.slug}>
              <article className="surface-card overflow-hidden h-100 d-flex flex-column justify-content-between">
                <div>
                  <Link href={`/blog/${post.slug}`} className="d-block overflow-hidden">
                    <img
                      src={post.imageUrl}
                      alt={post.imageAlt}
                      loading="lazy"
                      className="w-100"
                      style={{ height: 210, objectFit: 'cover' }}
                    />
                  </Link>
                  <div className="p-4 pb-2">
                    <div className="d-flex justify-content-between small text-body-secondary mb-2">
                      <span className="badge text-bg-light border">{post.category}</span>
                      <span>
                        {post.publishedAt} • {post.readingTime}
                      </span>
                    </div>
                    <h2 className="h5 fw-bold mb-2">
                      <Link href={`/blog/${post.slug}`} className="text-decoration-none text-body">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-body-secondary small mb-0">{post.excerpt}</p>
                  </div>
                </div>
                <div className="px-4 pb-4 pt-2">
                  <Link href={`/blog/${post.slug}`} className="fw-semibold small text-primary text-decoration-none">
                    Read Full Article →
                  </Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      )}
    </>
  );
}