import React, { useEffect, useRef, useState } from 'react';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-inner">
        <a href="#top" className="brand-link" onClick={() => setMenuOpen(false)}>
          <img src="/app-icon.png" alt="Remote Trackpad Pro" />
          <span>Remote Trackpad</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          <a href="#demo">Showcase</a>
          <a href="#features">Features</a>
          <a href="#video-demo">Demo Video</a>
          <a href="#downloads">Download</a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-circle-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          >
            {theme === 'light' ? '☾' : '☀'}
          </button>

          <a href="#downloads" className="pill-btn-primary header-download-btn">
            Download <span aria-hidden="true">↓</span>
          </a>

          <button
            type="button"
            className="icon-circle-btn mobile-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-drawer" className="mobile-nav-drawer" aria-label="Mobile navigation">
          <a href="#demo" onClick={() => setMenuOpen(false)}>Showcase</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#video-demo" onClick={() => setMenuOpen(false)}>Demo Video</a>
          <a href="#downloads" onClick={() => setMenuOpen(false)}>Download</a>
        </nav>
      )}
    </header>
  );
};
