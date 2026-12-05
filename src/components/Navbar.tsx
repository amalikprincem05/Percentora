'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import ThemeToggle from './ThemeToggle';
import { TOOLS_LIST } from '@/lib/toolsData';

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg sticky-top percentora-navbar py-3">
      <div className="container">
        <Link href="/" className="navbar-brand d-flex align-items-center gap-2 fw-bold fs-4 text-decoration-none">
          <span
            className="d-inline-flex align-items-center justify-content-center rounded-3 text-white"
            style={{ width: 38, height: 38, background: 'linear-gradient(135deg, #2563eb, #0ea5e9)' }}
          >
            <i className="bi bi-percent fs-5" />
          </span>
          <span>
            Percent<span className="text-primary">ora</span>
          </span>
        </Link>

        <div className="d-flex align-items-center gap-2 d-lg-none">
          <ThemeToggle />
          <button
            className="navbar-toggler border-0 shadow-none"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
        </div>

        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-2">
            <li className="nav-item">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className={`nav-link fw-medium ${pathname === '/' ? 'text-primary fw-semibold' : ''}`}
              >
                Home
              </Link>
            </li>
            {TOOLS_LIST.map((tool) => {
              const href = `/tools/${tool.slug}`;
              const active = pathname === href;
              return (
                <li className="nav-item" key={tool.slug}>
                  <Link
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className={`nav-link fw-medium ${active ? 'text-primary fw-semibold' : ''}`}
                  >
                    {tool.shortName}
                  </Link>
                </li>
              );
            })}
            <li className="nav-item">
              <Link
                href="/blog"
                onClick={() => setMenuOpen(false)}
                className={`nav-link fw-medium ${pathname?.startsWith('/blog') ? 'text-primary fw-semibold' : ''}`}
              >
                Blog
              </Link>
            </li>
            <li className="nav-item">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className={`nav-link fw-medium ${pathname === '/contact' ? 'text-primary fw-semibold' : ''}`}
              >
                Contact
              </Link>
            </li>
          </ul>

          <div className="d-none d-lg-flex align-items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}
