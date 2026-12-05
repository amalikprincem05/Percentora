import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container py-5 text-center">
      <div className="py-5">
        <div className="display-1 fw-bold text-primary mb-2">404</div>
        <h1 className="h3 fw-bold mb-3">Page Not Found (0% Match)</h1>
        <p className="text-body-secondary mb-4 mx-auto" style={{ maxWidth: 480 }}>
          The page you are looking for does not exist or may have been moved. Jump back to our homepage or open one of our calculators below.
        </p>
        <div className="d-flex justify-content-center gap-3">
          <Link href="/" className="btn btn-brand">
            Back to Home
          </Link>
          <Link href="/tools/percentage-calculator" className="btn btn-outline-primary">
            Percentage Calculator
          </Link>
        </div>
      </div>
    </div>
  );
}
