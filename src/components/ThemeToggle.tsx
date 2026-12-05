'use client';

import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const saved = localStorage.getItem('percentora-theme') as 'light' | 'dark' | null;
    const preferred =
      saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(preferred);
    document.documentElement.setAttribute('data-bs-theme', preferred);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem('percentora-theme', next);
    document.documentElement.setAttribute('data-bs-theme', next);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="btn btn-outline-secondary btn-sm rounded-pill px-3 d-inline-flex align-items-center gap-2"
      aria-label="Toggle color theme"
    >
      <i className={`bi ${theme === 'light' ? 'bi-moon-stars-fill' : 'bi-sun-fill'}`} />
      <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
    </button>
  );
}
