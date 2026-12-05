import { Metadata } from 'next';
import { BLOG_POSTS } from '@/lib/blogData';
import BlogExplorer from '@/components/BlogExplorer';

export const metadata: Metadata = {
  title: 'Math, Percentages & Smart Discount Blog',
  description:
    'Educational articles, formula breakdowns, and real-world examples covering percentages, percentage change, retail discounts, and ratios.',
  alternates: { canonical: '/blog' },
};

export default function BlogListingPage() {
  return (
    <div className="container py-5">
      <div className="mb-5">
        <span className="badge text-bg-primary mb-2">Percentora Knowledge Hub</span>
        <h1 className="fw-bold mb-2">Percentage, Discount & Ratio Guides</h1>
        <p className="text-body-secondary mb-0">
          Clear, practical tutorials designed to help you verify numbers faster in daily life, school, and business.
        </p>
      </div>

      <BlogExplorer posts={BLOG_POSTS} />
    </div>
  );
}
