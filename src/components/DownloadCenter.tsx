import React, { useState } from 'react';

type PlatformFilter = 'all' | 'mobile' | 'windows' | 'tv' | 'macos';

interface ReleaseArtifact {
  id: Exclude<PlatformFilter, 'all'>;
  name: string;
  file: string;
  summary: string;
  href: string;
  cta: string;
  command?: string;
}

const ARTIFACTS: ReleaseArtifact[] = [
  {
    id: 'mobile',
    name: 'Android Mobile Controller',
    file: 'app-release.apk',
    summary: 'Multi-touch trackpad, keyboard, 7-preset gamepad, media & slide decks.',
    href: 'https://github.com/AgrShubham/Remote-trackpad-app/releases/download/v1.5.0/app-release.apk',
    cta: 'Download APK',
  },
  {
    id: 'windows',
    name: 'Windows 10 / 11 Host',
    file: 'RemoteMouseServer.exe',
    summary: 'Portable Win32 SendInput daemon with System Tray & auto-firewall rule.',
    href: 'https://github.com/AgrShubham/Remote-trackpad-app/releases/download/v1.5.0/RemoteMouseServer.exe',
    cta: 'Download .EXE',
  },
  {
    id: 'tv',
    name: 'Android TV & Google TV',
    file: 'android-tv-server.apk',
    summary: 'Leanback 10-foot server with overlay cursor, IME input & wake lock.',
    href: 'https://github.com/AgrShubham/Remote-trackpad-app/releases/download/v1.5.0/android-tv-server.apk',
    cta: 'Download TV APK',
    command: 'adb connect <TV_IP>:5555 && adb install -r android-tv-server.apk',
  },
  {
    id: 'macos',
    name: 'macOS Host (Apple Silicon & Intel)',
    file: 'build_macos.sh',
    summary: 'Native Quartz CGEvent server with Menu Bar icon and guided permissions.',
    href: 'https://github.com/AgrShubham/Remote-trackpad-app/blob/main/server/build_macos.sh',
    cta: 'View Build Script ↗',
    command: 'cd server && chmod +x build_macos.sh && ./build_macos.sh',
  },
];

export const DownloadCenter: React.FC = () => {
  const [filter, setFilter] = useState<PlatformFilter>('all');
  const [copied, setCopied] = useState<string | null>(null);

  const visibleArtifacts =
    filter === 'all' ? ARTIFACTS : ARTIFACTS.filter((item) => item.id === filter);

  const handleCopy = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
    } catch {
      // ignore clipboard errors
    }
    setCopied(cmd);
    window.setTimeout(() => setCopied(null), 1600);
  };

  return (
    <section id="downloads" className="releases-section container reveal">
      <div className="section-header-row">
        <div>
          <h2>v1.5.0 Release Center</h2>
          <p style={{ color: 'var(--text-secondary)', margin: '6px 0 0' }}>
            Every binary runs 100% locally on your Wi-Fi—no accounts, no cloud relays.
          </p>
        </div>
        <a
          href="https://github.com/AgrShubham/Remote-trackpad-app/releases/tag/v1.5.0"
          target="_blank"
          rel="noreferrer"
          className="pill-btn-secondary"
        >
          Release Notes ↗
        </a>
      </div>

      {/* 3-card highlight row (matching editorial blog/release strip) */}
      <div className="release-cards-grid">
        <article className="release-card">
          <div style={{ padding: '22px' }}>
            <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              v1.5.0 · TURBO UDP
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, margin: '8px 0 8px' }}>
              Sub-Millisecond Cursor Engine
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: 0 }}>
              120Hz delta quantization over UDP 5002 removes TCP retransmission stalls on home Wi-Fi.
            </p>
          </div>
        </article>

        <article className="release-card">
          <div style={{ padding: '22px' }}>
            <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              v1.5.0 · ANDROID TV
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, margin: '8px 0 8px' }}>
              Leanback Server &amp; IME Bridge
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: 0 }}>
              Guided permission setup for Display Over Other Apps and Accessibility cursor dispatch.
            </p>
          </div>
        </article>

        <article className="release-card">
          <div style={{ padding: '22px' }}>
            <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              v1.5.0 · MULTI-HOST
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, margin: '8px 0 8px' }}>
              Zero-Config LAN Auto-Discovery
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: 0 }}>
              UDP 5001 beacons let your phone hot-swap between Windows, macOS, and TV in one tap.
            </p>
          </div>
        </article>
      </div>

      {/* Filterable Download Box */}
      <div className="filter-box">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 500, letterSpacing: '-0.02em', margin: 0 }}>
              Download for your devices
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', margin: '4px 0 0' }}>
              Filter by platform to grab the mobile controller and matching host server.
            </p>
          </div>
        </div>

        <div className="filter-chips" role="group" aria-label="Filter downloads by platform">
          {(
            [
              { id: 'all', label: 'All Platforms' },
              { id: 'mobile', label: 'Android App' },
              { id: 'windows', label: 'Windows Host' },
              { id: 'tv', label: 'Android TV' },
              { id: 'macos', label: 'macOS Host' },
            ] as { id: PlatformFilter; label: string }[]
          ).map((chip) => (
            <button
              key={chip.id}
              type="button"
              className={`filter-chip ${filter === chip.id ? 'active' : ''}`}
              onClick={() => setFilter(chip.id)}
            >
              {chip.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
          {visibleArtifacts.map((item) => (
            <div
              key={item.id}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '16px',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '14px',
              }}
            >
              <div>
                <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                  {item.file}
                </div>
                <div style={{ fontWeight: 600, fontSize: '1.02rem', marginTop: '4px' }}>{item.name}</div>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', margin: '8px 0 0' }}>
                  {item.summary}
                </p>
              </div>

              <div style={{ display: 'grid', gap: '8px' }}>
                {item.command && (
                  <button
                    type="button"
                    onClick={() => handleCopy(item.command!)}
                    className="mono"
                    style={{
                      textAlign: 'left',
                      fontSize: '0.72rem',
                      padding: '8px 10px',
                      borderRadius: '10px',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-secondary)',
                      cursor: 'pointer',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                    title="Click to copy command"
                  >
                    {copied === item.command ? '✓ Copied command' : `$ ${item.command}`}
                  </button>
                )}

                <a
                  href={item.href}
                  target={item.id === 'macos' ? '_blank' : undefined}
                  rel={item.id === 'macos' ? 'noreferrer' : undefined}
                  className="pill-btn-primary"
                  style={{ width: '100%' }}
                >
                  {item.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

