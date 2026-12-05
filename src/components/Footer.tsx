import Link from 'next/link';
import { TOOLS_LIST } from '@/lib/toolsData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-surface pt-5 pb-4 mt-5">
      <div className="container">
        <div className="row g-4 pb-4 border-bottom">
          <div className="col-lg-4">
            <Link href="/" className="d-inline-flex align-items-center gap-2 fw-bold fs-4 text-decoration-none mb-3">
              <span
                className="d-inline-flex align-items-center justify-content-center rounded-3 text-white"
                style={{ width: 34, height: 34, background: 'linear-gradient(135deg, #2563eb, #0ea5e9)' }}
              >
                <i className="bi bi-percent" />
              </span>
              <span className="text-body">
                Percent<span className="text-primary">ora</span>
              </span>
            </Link>
            <p className="text-body-secondary small mb-3">
              Percentora delivers fast, accurate percentage, discount, growth, and ratio calculators with clear step-by-step formulas and real-world examples.
            </p>
            <p className="text-body-secondary small mb-0">
              100% browser-computed precision. No sign-ups required.
            </p>
          </div>

          <div className="col-6 col-md-4 col-lg-3">
            <h6 className="fw-semibold mb-3">Calculators</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              {TOOLS_LIST.map((tool) => (
                <li key={tool.slug}>
                  <Link href={`/tools/${tool.slug}`} className="text-decoration-none text-body-secondary">
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-md-4 col-lg-2">
            <h6 className="fw-semibold mb-3">Resources</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link href="/blog" className="text-decoration-none text-body-secondary">Blog & Guides</Link></li>
              <li><Link href="/faq" className="text-decoration-none text-body-secondary">FAQ</Link></li>
              <li><Link href="/about" className="text-decoration-none text-body-secondary">About Us</Link></li>
              <li><Link href="/contact" className="text-decoration-none text-body-secondary">Contact Us</Link></li>
            </ul>
          </div>

          <div className="col-12 col-md-4 col-lg-3">
            <h6 className="fw-semibold mb-3">Legal & Transparency</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link href="/privacy-policy" className="text-decoration-none text-body-secondary">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="text-decoration-none text-body-secondary">Terms & Conditions</Link></li>
              <li><Link href="/disclaimer" className="text-decoration-none text-body-secondary">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center pt-3 small text-body-secondary gap-2">
          <span>© {year} Percentora. All rights reserved.</span>
          <span>Built for accuracy, clarity & speed.</span>
        </div>
      </div>
    </footer>
  );
}
