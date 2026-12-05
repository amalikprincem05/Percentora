import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Percentora—our mission to make percentage, discount, and ratio math instant, accurate, and easy to understand.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h1 className="fw-bold mb-3">About Percentora</h1>
          <p className="lead text-body-secondary mb-4">
            Percentora was created with a single focus: making everyday percentage, discount, growth, and ratio calculations effortless, transparent, and distraction-free.
          </p>
          <div className="surface-card p-4 p-md-5 mb-4">
            <h2 className="h5 fw-bold mb-3">Why We Built Percentora</h2>
            <p className="text-body-secondary">
              Many online calculator websites bury simple math tools beneath cluttered menus, slow page reloads, and opaque outputs that give you a number without showing how it was derived.
            </p>
            <p className="text-body-secondary mb-0">
              At Percentora, every single tool runs with floating-point precision safeguards, displays the exact mathematical formula used, and walks through the solution step by step—so students, shoppers, analysts, and business owners can trust the numbers.
            </p>
          </div>
          <Link href="/tools/percentage-calculator" className="btn btn-brand">
            Try Our Calculators
          </Link>
        </div>
      </div>
    </div>
  );
}
