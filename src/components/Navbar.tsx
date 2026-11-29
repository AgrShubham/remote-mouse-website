import React, { useState, useRef, useEffect } from 'react';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

interface DropdownItem {
  label: string;
  href: string;
  tag?: string;
}

interface NavMenu {
  id: string;
  label: string;
  intro: string;
  items: DropdownItem[];
}

const NAV_MENUS: NavMenu[] = [
  {
    id: 'ecosystem',
    label: 'Ecosystem',
    intro: 'Four native apps working together over local Wi-Fi.',
    items: [
      { label: 'Android Mobile Controller', href: '#app-mobile', tag: 'APK' },
      { label: 'Windows 10 / 11 Host', href: '#app-windows', tag: '.EXE' },
      { label: 'macOS Universal Host', href: '#app-macos', tag: 'Quartz' },
      { label: 'Android TV Server', href: '#app-tv', tag: 'Leanback' },
    ],
  },
  {
    id: 'decks',
    label: 'Control Decks',
    intro: 'Purpose-built touch surfaces for every screen.',
    items: [
      { label: 'Multi-Touch Trackpad', href: '#theater' },
      { label: 'Desktop & TV Keyboard', href: '#theater' },
      { label: 'Dual-Stick Gamepad', href: '#theater' },
      { label: 'Media & Slide Deck', href: '#capabilities' },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    intro: 'Architecture, release notes, and open-source code.',
    items: [
      { label: 'Turbo UDP Architecture', href: '#app-protocol' },
      { label: 'v1.5.0 Release Center', href: '#downloads' },
      { label: 'GitHub Repository', href: 'https://github.com/AgrShubham/Remote-trackpad-app' },
    ],
  },
];

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setMobileOpen(false);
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
        <div className="header-left">
          <a href="#top" className="brand-link">
            <img src="/app-icon.png" alt="Remote Trackpad Pro" />
            <span>Remote Trackpad</span>
          </a>

          <nav aria-label="Primary">
            <ul className="nav-list">
              {NAV_MENUS.map((menu) => {
                const isOpen = openMenu === menu.id;
                return (
                  <li
                    key={menu.id}
                    className="nav-item"
                    onMouseEnter={() => setOpenMenu(menu.id)}
                    onMouseLeave={() => setOpenMenu(null)}
                  >
                    <button
                      type="button"
                      className="nav-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`menu-${menu.id}`}
                      onClick={() => setOpenMenu(isOpen ? null : menu.id)}
                    >
                      <span>{menu.label}</span>
                      <span aria-hidden="true" style={{ fontSize: '0.68rem', opacity: 0.7 }}>
                        ▾
                      </span>
                    </button>

                    {isOpen && (
                      <div id={`menu-${menu.id}`} className="nav-dropdown-panel">
                        <div className="nav-dropdown-intro">{menu.intro}</div>
                        <div className="nav-dropdown-links">
                          {menu.items.map((item) => {
                            const isExternal = item.href.startsWith('http');
                            return (
                              <a
                                key={item.label}
                                href={item.href}
                                target={isExternal ? '_blank' : undefined}
                                rel={isExternal ? 'noreferrer' : undefined}
                                onClick={() => setOpenMenu(null)}
                              >
                                <span>{item.label}</span>
                                {item.tag && (
                                  <span
                                    className="mono"
                                    style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}
                                  >
                                    {item.tag}
                                  </span>
                                )}
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="icon-circle-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            title={theme === 'light' ? 'Switch to dark theme' : 'Switch to editorial light theme'}
          >
            {theme === 'light' ? '☾' : '☀'}
          </button>

          <a href="#theater" className="pill-btn-secondary">
            Try Simulator
          </a>

          <a href="#downloads" className="pill-btn-primary">
            Download <span aria-hidden="true">↓</span>
          </a>

          <button
            type="button"
            className="icon-circle-btn mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          style={{
            borderTop: '1px solid var(--border-subtle)',
            background: 'var(--bg-page)',
            padding: '16px 20px',
            display: 'grid',
            gap: '8px',
          }}
        >
          <a href="#app-mobile" className="nav-trigger" onClick={() => setMobileOpen(false)}>
            Android Mobile App
          </a>
          <a href="#app-windows" className="nav-trigger" onClick={() => setMobileOpen(false)}>
            Windows &amp; macOS Hosts
          </a>
          <a href="#app-tv" className="nav-trigger" onClick={() => setMobileOpen(false)}>
            Android TV Server
          </a>
          <a href="#downloads" className="nav-trigger" onClick={() => setMobileOpen(false)}>
            Downloads (v1.5.0)
          </a>
        </div>
      )}
    </header>
  );
};

