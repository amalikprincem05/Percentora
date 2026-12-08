'use client';

import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const saved = localStorage.getItem('percentora-theme') as 'light' | 'dark' | null;
    const initial = saved || 'light';
    setTheme(initial);
    document.documentElement.setAttribute('data-bs-theme', initial);
  }, []);

  const setMode = (next: 'light' | 'dark') => {
    setTheme(next);
    localStorage.setItem('percentora-theme', next);
    document.documentElement.setAttribute('data-bs-theme', next);
  };

  return (
    <div
      className="theme-pill-toggle d-inline-flex align-items-center p-1 rounded-pill border"
      role="group"
      aria-label="Theme switch"
    >
      <button
        type="button"
        onClick={() => setMode('light')}
        aria-label="Light mode"
        className={`btn btn-sm rounded-pill p-1 d-inline-flex align-items-center justify-content-center border-0 ${
          theme === 'light' ? 'bg-warning-subtle text-warning shadow-sm' : 'text-body-secondary'
        }`}
        style={{ width: '30px', height: '30px' }}
      >
        <i className="bi bi-sun-fill" style={{ fontSize: '0.85rem' }} />
      </button>
      <button
        type="button"
        onClick={() => setMode('dark')}
        aria-label="Dark mode"
        className={`btn btn-sm rounded-pill p-1 d-inline-flex align-items-center justify-content-center border-0 ${
          theme === 'dark' ? 'bg-dark text-white shadow-sm' : 'text-body-secondary'
        }`}
        style={{ width: '30px', height: '30px' }}
      >
        <i className="bi bi-moon-fill" style={{ fontSize: '0.8rem' }} />
      </button>
    </div>
  );
}
