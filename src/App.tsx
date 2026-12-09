import React, { useEffect, useState } from 'react';
import { DotMatrixCanvas } from './components/DotMatrixCanvas';
import { Navbar } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { FeaturePanel } from './components/FeaturePanel';

type ThemeChoice = 'light' | 'dark';

function getInitialTheme(): ThemeChoice {
  try {
    const stored = localStorage.getItem('color-scheme');
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

interface DownloadItem {
  platform: string;
  name: string;
  desc: string;
  href?: string;
  cta: string;
  external?: boolean;
  inDevelopment?: boolean;
}

const DOWNLOADS: DownloadItem[] = [
  {
    platform: 'ANDROID · MOBILE',
    name: 'Android Phone',
    desc: 'Trackpad, Gboard keyboard, pro gamepad, screen mirroring, and HD webcam.',
    href: 'https://github.com/AgrShubham/Remote-trackpad-app/releases/download/v2.0.0/app-release.apk',
    cta: 'Download APK ↓',
    external: false,
  },
  {
    platform: 'WINDOWS · HOST',
    name: 'Windows 10 / 11',
    desc: 'Redesigned Windows server with system tray, auto-discovery, and virtual webcam receiver.',
    href: 'https://github.com/AgrShubham/Remote-trackpad-app/releases/download/v2.0.0/RemoteMouseServer.exe',
    cta: 'Download .EXE ↓',
    external: false,
  },
  {
    platform: 'ANDROID TV · HOST',
    name: 'Android TV',
    desc: '10-foot TV server with floating cursor and keyboard input.',
    href: 'https://github.com/AgrShubham/Remote-trackpad-app/releases/download/v2.0.0/android-tv-server.apk',
    cta: 'Download TV APK ↓',
    external: false,
  },
  {
    platform: 'IOS · MOBILE',
    name: 'iOS App',
    desc: 'iPhone & iPad remote controller app — currently in development.',
    cta: 'In Development',
    inDevelopment: true,
  },
  {
    platform: 'MACOS · HOST',
    name: 'macOS Server',
    desc: 'Native Quartz server for Apple Silicon & Intel Macs — currently in development.',
    cta: 'In Development',
    inDevelopment: true,
  },
];

const ADB_CMD = 'adb connect <TV_IP>:5555 && adb install -r android-tv-server.apk';

export function App() {
  const [theme, setTheme] = useState<ThemeChoice>(getInitialTheme);
  const [copiedAdb, setCopiedAdb] = useState(false);

  const handleCopyAdb = async () => {
    try {
      await navigator.clipboard.writeText(ADB_CMD);
    } catch {
      // ignore clipboard errors
    }
    setCopiedAdb(true);
    window.setTimeout(() => setCopiedAdb(false), 1800);
  };

  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', theme);
    }
  }, [theme]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme' && (e.newValue === 'light' || e.newValue === 'dark')) {
        setTheme(e.newValue);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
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
        {/* HERO + DEMO VIDEO */}
        <section className="hero-wrapper">
          <DotMatrixCanvas isDark={theme === 'dark'} mode="hero" />

          <div className="container hero-content">
            <div className="hero-eyebrow">
              <span>v2.0.0</span>
              <span>·</span>
              <span>Local Wi-Fi, Zero Cloud</span>
            </div>

            <h1 className="hero-title">
              Control your PC and TV from your phone.
            </h1>

            <p className="hero-subtitle">
              A fast, zero-lag wireless trackpad, Gboard-layout keyboard, gamepad, screen mirror, and HD phone webcam for Windows and Android TV.
            </p>

            <div className="hero-ctas">
              <a href="#downloads" className="pill-btn-primary">
                Download v2.0.0 <span aria-hidden="true">↓</span>
              </a>
              <a href="#demo" className="pill-btn-secondary">
                Explore Screens
              </a>
            </div>
          </div>

          <HeroCarousel />
        </section>

        {/* SIMPLE FEATURE PANEL */}
        <FeaturePanel />

        {/* PRODUCT DEMO VIDEO */}
        <section id="video-demo" className="section-block container">
          <div className="section-header">
            <h2>See v2.0.0 in action.</h2>
            <p>
              A full walkthrough of Wi-Fi auto-discovery, 120Hz trackpad, Gboard keyboard, Show on PC, landscape gamepad, and more.
            </p>
          </div>

          <div className="video-showcase-card obsidian-surface">
            <div className="video-showcase-bar">
              <span className="video-showcase-meta mono">1080P · 60 FPS · NARRATED WALKTHROUGH</span>
              <span className="video-showcase-badge mono">v2.0.0</span>
            </div>
            <video
              src="/demo-v2.mp4"
              poster="/demo-poster.jpg"
              controls
              playsInline
              preload="metadata"
            />
          </div>
        </section>

        {/* EASY DOWNLOADS */}
        <section id="downloads" className="section-block container">
          <div className="section-header">
            <h2>Download for your devices.</h2>
            <p>Install the mobile app on your phone and the host server on your computer or TV.</p>
          </div>

          <div className="downloads-grid">
            {DOWNLOADS.map((item) => (
              <div key={item.name} className="download-card">
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                    <div className="download-tag mono">{item.platform}</div>
                    {item.inDevelopment && (
                      <span className="dev-badge mono">IN DEV</span>
                    )}
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                </div>

                {item.inDevelopment ? (
                  <span className="pill-btn-disabled" aria-disabled="true">
                    {item.cta}
                  </span>
                ) : (
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    className="pill-btn-primary"
                    style={{ width: '100%' }}
                  >
                    {item.cta}
                  </a>
                )}
              </div>
            ))}
          </div>

          <details className="setup-note">
            <summary>First-time setup &amp; Wi-Fi pairing guide</summary>
            <div className="setup-note-grid">
              <div>
                <h4>Windows 10 / 11 Host</h4>
                <p>
                  Launch <code className="mono">RemoteMouseServer.exe</code> and allow Private Wi-Fi access if Windows Firewall prompts. Uses local ports <code className="mono">TCP 5000</code>, <code className="mono">UDP 5001–5002</code>, and <code className="mono">TCP 5003</code>.
                </p>
              </div>
              <div>
                <h4>Android TV Sideload (ADB)</h4>
                <p>
                  Install over Wi-Fi and grant Display Over Other Apps &amp; Accessibility permissions on first launch:
                </p>
                <div className="setup-cmd-row">
                  <code className="mono">{ADB_CMD}</code>
                  <button type="button" className="setup-copy-btn" onClick={handleCopyAdb}>
                    {copiedAdb ? 'Copied ✓' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>
          </details>
        </section>
      </main>

      <footer className="site-footer container">
        <div className="monumental-wordmark" aria-hidden="true">
          Remote Trackpad
        </div>

        <div className="footer-bar">
          <span>Remote Trackpad &amp; Gamepad Pro · v2.0.0</span>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="https://github.com/AgrShubham/Remote-trackpad-app" target="_blank" rel="noreferrer">
              App GitHub
            </a>
            <a href="https://github.com/AgrShubham/Remote-trackpad-app/releases/tag/v2.0.0" target="_blank" rel="noreferrer">
              Releases
            </a>
            <a href="https://github.com/AgrShubham/remote-mouse-website" target="_blank" rel="noreferrer">
              Website Repo
            </a>
          </div>
        </div>

        <div className="footer-credit">
          Built with love by Shubham Agrawal.
        </div>
      </footer>
    </>
  );
}

export default App;
