import React, { useEffect, useState } from 'react';
import { DotMatrixCanvas } from './components/DotMatrixCanvas';
import { Navbar } from './components/Navbar';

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

const DOWNLOADS = [
  {
    platform: 'MOBILE CONTROLLER',
    name: 'Android Phone',
    file: 'app-release.apk',
    desc: 'Trackpad, keyboard, dual-stick gamepad, and media remote.',
    href: 'https://github.com/AgrShubham/Remote-trackpad-app/releases/download/v1.5.0/app-release.apk',
    cta: 'Download APK ↓',
    external: false,
  },
  {
    platform: 'DESKTOP HOST',
    name: 'Windows 10 / 11',
    file: 'RemoteMouseServer.exe',
    desc: 'Portable Windows server with system tray and auto-discovery.',
    href: 'https://github.com/AgrShubham/Remote-trackpad-app/releases/download/v1.5.0/RemoteMouseServer.exe',
    cta: 'Download .EXE ↓',
    external: false,
  },
  {
    platform: 'TELEVISION HOST',
    name: 'Android TV',
    file: 'android-tv-server.apk',
    desc: '10-foot TV server with floating cursor and keyboard input.',
    href: 'https://github.com/AgrShubham/Remote-trackpad-app/releases/download/v1.5.0/android-tv-server.apk',
    cta: 'Download TV APK ↓',
    external: false,
  },
  {
    platform: 'APPLE HOST',
    name: 'macOS',
    file: 'build_macos.sh',
    desc: 'Native Quartz server for Apple Silicon and Intel Macs.',
    href: 'https://github.com/AgrShubham/Remote-trackpad-app/blob/main/server/build_macos.sh',
    cta: 'macOS Setup ↗',
    external: true,
  },
];

export function App() {
  const [theme, setTheme] = useState<ThemeChoice>(getInitialTheme);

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
              <span>v1.5.0</span>
              <span>·</span>
              <span>Local Wi-Fi, Zero Cloud</span>
            </div>

            <h1 className="hero-title">
              Control your PC and TV from your phone.
            </h1>

            <p className="hero-subtitle">
              A fast, zero-lag wireless trackpad, keyboard, gamepad, and media remote for Windows, macOS, and Android TV.
            </p>

            <div className="hero-ctas">
              <a href="#downloads" className="pill-btn-primary">
                Download v1.5.0 <span aria-hidden="true">↓</span>
              </a>
              <a href="#demo" className="pill-btn-secondary">
                Watch Demo
              </a>
            </div>
          </div>

          <div id="demo" className="video-frame obsidian-surface">
            <video
              src="/hero-demo.webm"
              controls
              autoPlay
              loop
              muted
              playsInline
            />
          </div>
        </section>

        {/* SIMPLE SCREENSHOTS STRIP */}
        <section id="apps" className="section-block container">
          <div className="section-header">
            <h2>Every control deck in one app.</h2>
            <p>Switch cleanly between trackpad, keyboard, gamepad, and media controls.</p>
          </div>

          <div className="screens-grid">
            <div className="screen-card">
              <img src="/screenshots/trackpad.png" alt="Multi-touch trackpad screen" />
              <h3>Trackpad</h3>
              <p>Smooth cursor movement, scroll, and instant clicks.</p>
            </div>
            <div className="screen-card">
              <img src="/screenshots/keyboard.png" alt="Full PC keyboard screen" />
              <h3>Keyboard</h3>
              <p>Full QWERTY keys, shortcuts, and mini-touchpad.</p>
            </div>
            <div className="screen-card">
              <img src="/screenshots/gamepad.png" alt="Dual-stick gamepad screen" />
              <h3>Gamepad</h3>
              <p>Dual analog sticks, triggers, and console presets.</p>
            </div>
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
                  <div className="download-tag mono">{item.platform}</div>
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                </div>

                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  className="pill-btn-primary"
                  style={{ width: '100%' }}
                >
                  {item.cta}
                </a>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer container">
        <div className="monumental-wordmark" aria-hidden="true">
          Remote Trackpad
        </div>

        <div className="footer-bar">
          <span>Remote Trackpad &amp; Gamepad Pro · v1.5.0</span>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="https://github.com/AgrShubham/Remote-trackpad-app" target="_blank" rel="noreferrer">
              App GitHub
            </a>
            <a href="https://github.com/AgrShubham/Remote-trackpad-app/releases/tag/v1.5.0" target="_blank" rel="noreferrer">
              Releases
            </a>
            <a href="https://github.com/AgrShubham/remote-mouse-website" target="_blank" rel="noreferrer">
              Website Repo
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
