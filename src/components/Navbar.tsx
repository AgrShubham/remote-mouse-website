import React from 'react';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#top" className="brand-link">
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

          <a href="#downloads" className="pill-btn-primary">
            Download <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </header>
  );
};
