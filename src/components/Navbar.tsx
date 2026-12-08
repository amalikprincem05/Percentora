'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import ThemeToggle from './ThemeToggle';
import { TOOLS_LIST } from '@/lib/toolsData';

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg sticky-top percentora-navbar py-2 py-lg-3">
      <div className="container">
        <Link href="/" className="navbar-brand d-flex align-items-center gap-2 text-decoration-none">
          <img
            src="/logo.png"
            alt="Percentora - Calculate, Learn, Save More"
            className="brand-logo-img logo-contrast-pill"
          />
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
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3 align-items-lg-center">
            <li className="nav-item">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className={`nav-link fw-medium px-2 ${
                  pathname === '/' ? 'text-primary fw-semibold nav-active-underline' : ''
                }`}
              >
                Home
              </Link>
            </li>

            <li className="nav-item dropdown">
              <button
                type="button"
                onClick={() => setToolsOpen(!toolsOpen)}
                className={`nav-link dropdown-toggle fw-medium px-2 border-0 bg-transparent ${
                  pathname?.startsWith('/tools') ? 'text-primary fw-semibold' : ''
                }`}
              >
                All Tools
              </button>
              <ul
                className={`dropdown-menu shadow border-0 rounded-4 p-2 ${toolsOpen ? 'show' : ''}`}
                style={{ minWidth: '270px' }}
              >
                {TOOLS_LIST.map((tool) => (
                  <li key={tool.slug}>
                    <Link
                      href={`/tools/${tool.slug}`}
                      onClick={() => {
                        setToolsOpen(false);
                        setMenuOpen(false);
                      }}
                      className="dropdown-item rounded-3 py-2 px-3 small d-flex align-items-center gap-2"
                    >
                      <img src={tool.image} alt="" width={22} height={22} className="rounded-1" />
                      <span>{tool.name}</span>
                    </Link>
                  </li>
                ))}
                <li>
                  <hr className="dropdown-divider my-1" />
                </li>
                <li>
                  <Link
                    href="/tools"
                    onClick={() => {
                      setToolsOpen(false);
                      setMenuOpen(false);
                    }}
                    className="dropdown-item rounded-3 py-2 px-3 small fw-semibold text-primary"
                  >
                    View All 10 Calculators &rarr;
                  </Link>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <Link
                href="/blog"
                onClick={() => setMenuOpen(false)}
                className={`nav-link fw-medium px-2 ${
                  pathname?.startsWith('/blog') ? 'text-primary fw-semibold nav-active-underline' : ''
                }`}
              >
                Blog
              </Link>
            </li>

            <li className="nav-item">
              <Link
                href="/about"
                onClick={() => setMenuOpen(false)}
                className={`nav-link fw-medium px-2 ${
                  pathname === '/about' ? 'text-primary fw-semibold nav-active-underline' : ''
                }`}
              >
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className={`nav-link fw-medium px-2 ${
                  pathname === '/contact' ? 'text-primary fw-semibold nav-active-underline' : ''
                }`}
              >
                Contact
              </Link>
            </li>
          </ul>

          <div className="d-none d-lg-flex align-items-center gap-2">
            <ThemeToggle />
            <Link
              href="/#hero-search"
              aria-label="Search calculators"
              className="btn btn-light border rounded-circle d-inline-flex align-items-center justify-content-center"
              style={{ width: '38px', height: '38px' }}
            >
              <i className="bi bi-search small" />
            </Link>
            <Link
              href="/tools"
              className="btn btn-brand rounded-pill px-4 py-2 small fw-semibold d-inline-flex align-items-center gap-2 shadow-sm"
            >
              <span>Explore All Tools</span>
              <i className="bi bi-arrow-right" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
