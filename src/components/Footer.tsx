'use client';

import Link from 'next/link';
import { useState } from 'react';
import { TOOLS_LIST } from '@/lib/toolsData';

export default function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    setMessage('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus('success');
        setMessage(data.message || 'Subscribed!');
        setEmail('');
      } else {
        setStatus('error');
        setMessage(data.error || 'Could not subscribe.');
      }
    } catch {
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  };

  return (
    <footer className="percentora-dark-footer pt-5 pb-4 mt-5 text-white">
      <div className="container">
        <div className="row g-4 pb-4 border-bottom border-white border-opacity-10">
          <div className="col-lg-3">
            <Link href="/" className="d-inline-flex align-items-center text-decoration-none mb-3">
              <img
                src="/logo.png"
                alt="Percentora - Calculate, Learn, Save More"
                className="brand-logo-img bg-white p-1 rounded-3"
              />
            </Link>
            <p className="small text-white-50 mb-3">
              Calculate smarter. Live easier. Fast, accurate online calculators with transparent step-by-step formulas.
            </p>
            <div className="d-flex align-items-center gap-2">
              <a
                href="https://www.pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className="footer-social-btn"
              >
                <i className="bi bi-pinterest" />
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="footer-social-btn"
              >
                <i className="bi bi-facebook" />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="footer-social-btn"
              >
                <i className="bi bi-instagram" />
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="footer-social-btn"
              >
                <i className="bi bi-youtube" />
              </a>
            </div>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h6 className="fw-semibold text-white mb-3">Quick Links</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              <li><Link href="/" className="footer-nav-link">Home</Link></li>
              <li><Link href="/tools" className="footer-nav-link">All Tools</Link></li>
              <li><Link href="/blog" className="footer-nav-link">Blog</Link></li>
              <li><Link href="/about" className="footer-nav-link">About</Link></li>
              <li><Link href="/contact" className="footer-nav-link">Contact</Link></li>
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h6 className="fw-semibold text-white mb-3">Calculators</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              {TOOLS_LIST.slice(0, 4).map((tool) => (
                <li key={tool.slug}>
                  <Link href={`/tools/${tool.slug}`} className="footer-nav-link">
                    {tool.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/tools" className="footer-nav-link text-info">
                  All 10 Calculators &rarr;
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h6 className="fw-semibold text-white mb-3">Support</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              <li><Link href="/faq" className="footer-nav-link">FAQ</Link></li>
              <li><Link href="/privacy-policy" className="footer-nav-link">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="footer-nav-link">Terms &amp; Conditions</Link></li>
              <li><Link href="/disclaimer" className="footer-nav-link">Disclaimer</Link></li>
              <li><Link href="/affiliate-disclosure" className="footer-nav-link">Affiliate Disclosure</Link></li>
            </ul>
          </div>

          <div className="col-12 col-md-3 col-lg-3">
            <h6 className="fw-semibold text-white mb-2">Stay Updated</h6>
            <p className="small text-white-50 mb-3">Get helpful tips and updates.</p>
            <form onSubmit={handleSubscribe}>
              <div className="input-group input-group-sm bg-white rounded-pill p-1 shadow-sm">
                <input
                  type="email"
                  required
                  className="form-control border-0 bg-transparent text-dark shadow-none ps-3"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email address for updates"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn btn-brand rounded-pill px-3 fw-semibold"
                >
                  {status === 'loading' ? '...' : 'Subscribe'}
                </button>
              </div>
              {message && (
                <div className={`small mt-2 ${status === 'success' ? 'text-info' : 'text-warning'}`}>
                  {message}
                </div>
              )}
            </form>
          </div>
        </div>

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center pt-3 small text-white-50 gap-2">
          <span>&copy; {year} Percentora. All rights reserved.</span>
          <span>
            Developed by{' '}
            <a
              href="https://cyberevotechsolutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white fw-semibold text-decoration-none border-bottom border-primary"
            >
              Cyberevotech Solutions
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
