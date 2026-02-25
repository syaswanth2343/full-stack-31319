import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import './Header.css';

function Header() {
  const [isDark, setIsDark] = useState(() => {
    try {
      const stored = localStorage.getItem('theme');
      if (stored) return stored === 'dark';
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      const root = document.documentElement;
      if (isDark) {
        root.classList.add('theme-dark');
        localStorage.setItem('theme', 'dark');
      } else {
        root.classList.remove('theme-dark');
        localStorage.setItem('theme', 'light');
      }
    } catch (e) {
      console.error('theme toggle error', e);
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(v => !v);

  return (
    <header className="header">
      <div className="header-container">
        <Logo size="medium" />
        <nav className="header-nav">
          <ul className="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </nav>

        <div className="header-actions-icons">
          <button
            className="icon-btn theme-toggle"
            onClick={toggleTheme}
            aria-pressed={isDark}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? '🌙' : '☀️'}
          </button>
          <button className="icon-btn" title="Search">
            <img src="/src/assets/icons/search.svg" alt="Search" />
          </button>
          <button className="icon-btn" title="Profile">
            <img src="src/assets/icons/user.svg" alt="Profile" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
