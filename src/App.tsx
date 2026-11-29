import React, { useEffect, useState } from 'react';
import { DotMatrixCanvas } from './components/DotMatrixCanvas';
import { Navbar } from './components/Navbar';
import { HeroTheater } from './components/HeroTheater';
import { WaveIconStrip } from './components/WaveIconStrip';
import { EcosystemShowcase } from './components/EcosystemShowcase';
import { DownloadCenter } from './components/DownloadCenter';

type ThemeChoice = 'light' | 'dark';

function getInitialTheme(): ThemeChoice {
  try {
    const stored = localStorage.getItem('color-scheme');
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // ignore storage errors
  }
  // Default to the editorial light theme
  return 'light';
}

export function App() {
  const [theme, setTheme] = useState<ThemeChoice>(getInitialTheme);

  // Sync <meta name="color-scheme"> with CSS light-dark()
  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', theme);
    }
  }, [theme]);

  // Sync across tabs
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme' && (e.newValue === 'light' || e.newValue === 'dark')) {
        setTheme(e.newValue);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Scroll-reveal observer
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const next: ThemeChoice = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    try {
      localStorage.setItem('color-scheme', next);
    } catch {
      // ignore
    }
  };

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="top">
        {/* HERO + ORBITAL PARTICLE CANVAS */}
        <section className="hero-wrapper">
          <DotMatrixCanvas isDark={theme === 'dark'} mode="hero" />

          <div className="announcement-bar">
            <a
              href="https://github.com/AgrShubham/Remote-trackpad-app/releases/tag/v1.5.0"
              target="_blank"
              rel="noreferrer"
              className="announcement-pill"
            >
              <span className="announcement-tag">NEW</span>
              <span>v1.5.0 · Turbo UDP &amp; Android TV Server</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="container hero-content">
            <div className="hero-eyebrow">
              <img src="/app-icon.png" alt="" />
              <span>Remote Trackpad Pro</span>
            </div>

            <h1 className="hero-title">
              Zero-latency control for your entire screen.
            </h1>

            <p className="hero-subtitle">
              Turn your Android phone into a 120Hz wireless trackpad, mechanical keyboard, dual-stick gamepad, and media deck for Windows, macOS, and Android TV.
            </p>

            <div className="hero-ctas">
              <a href="#theater" className="pill-btn-secondary">
                Try Live Simulator
              </a>
              <a href="#downloads" className="pill-btn-primary">
                Download v1.5.0 <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <HeroTheater />
        </section>

        {/* SINE-WAVE CAPABILITY STRIP + STATEMENT */}
        <WaveIconStrip />

        {/* 4 SUPPORTING APPS SHOWCASE */}
        <EcosystemShowcase />

        {/* DUAL-AUDIENCE SPLIT */}
        <section className="audience-grid container reveal">
          <div className="audience-col">
            <div className="audience-eyebrow">Available for Desktop</div>
            <h3>
              For Windows &amp; macOS
              <br />
              Sub-millisecond control
            </h3>
            <a href="#downloads" className="pill-btn-primary">
              Download Host
            </a>
          </div>

          <div className="audience-col">
            <div className="audience-eyebrow">Available for Living Room</div>
            <h3>
              For Android TV
              <br />
              Control your 10-foot screen
            </h3>
            <a href="#downloads" className="pill-btn-secondary">
              Get TV Server
            </a>
          </div>
        </section>

        {/* RELEASE CENTER & DOWNLOAD MATRIX */}
        <DownloadCenter />

        {/* BOTTOM DARK PARTICLE CTA BANNER */}
        <section className="container reveal">
          <div className="bottom-cta-banner obsidian-surface">
            <DotMatrixCanvas isDark={true} mode="banner" />
            <div className="bottom-cta-inner">
              <h2>Download Remote Trackpad Pro</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <a
                  href="https://github.com/AgrShubham/Remote-trackpad-app/releases/download/v1.5.0/app-release.apk"
                  className="pill-btn-primary"
                  style={{ background: '#ffffff', color: '#111111' }}
                >
                  Download Android APK
                </a>
                <a
                  href="https://github.com/AgrShubham/Remote-trackpad-app/releases/download/v1.5.0/RemoteMouseServer.exe"
                  className="pill-btn-secondary"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    color: '#ffffff',
                    borderColor: 'rgba(255,255,255,0.18)',
                  }}
                >
                  Download Windows Host
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* MINIMAL DIRECTORY + MONUMENTAL WORDMARK FOOTER */}
      <footer className="container">
        <div className="footer-directory">
          <div>
            <div style={{ fontWeight: 600, fontSize: '1.05rem', marginBottom: '8px' }}>
              Experience zero-lag Wi-Fi control
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', maxWidth: '34ch', margin: 0 }}>
              Local-only UDP &amp; TCP architecture for Android, Windows, macOS, and Android TV.
            </p>
          </div>

          <div className="footer-col">
            <h4>Applications</h4>
            <ul>
              <li><a href="#app-mobile">Android Controller</a></li>
              <li><a href="#app-windows">Windows Host (.exe)</a></li>
              <li><a href="#app-macos">macOS Host (Quartz)</a></li>
              <li><a href="#app-tv">Android TV Server</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Resources</h4>
            <ul>
              <li><a href="#theater">Live Simulator</a></li>
              <li><a href="#app-protocol">Turbo UDP Protocol</a></li>
              <li><a href="#downloads">Release v1.5.0</a></li>
              <li>
                <a href="https://github.com/AgrShubham/Remote-trackpad-app" target="_blank" rel="noreferrer">
                  GitHub Repository
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="monumental-wordmark" aria-hidden="true">
          Remote Trackpad
        </div>

        <div className="footer-legal">
          <span>Remote Trackpad &amp; Gamepad Pro · v1.5.0</span>
          <div style={{ display: 'flex', gap: '18px' }}>
            <a href="https://github.com/AgrShubham/Remote-trackpad-app" target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
              App Source
            </a>
            <a href="https://github.com/AgrShubham/remote-mouse-website" target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
              Website Repo
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
