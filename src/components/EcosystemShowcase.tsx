import React from 'react';

export const EcosystemShowcase: React.FC = () => {
  return (
    <section className="ecosystem-section container">
      {/* 1. Android Mobile Controller (Pastel Frame + Real App Screenshot) */}
      <div id="app-mobile" className="ecosystem-row reveal">
        <div className="ecosystem-copy">
          <div className="ecosystem-meta">
            <span className="meta-chip mono">app-release.apk</span>
            <span className="meta-chip">Android 8.0+</span>
          </div>
          <h3>Android Mobile Controller</h3>
          <p>
            Your pocket command deck. Switch effortlessly between a 120Hz multi-touch trackpad, full modifier keyboard, dual-stick gamepad, and media transport—with crisp haptic feedback.
          </p>
          <a href="#downloads" className="pill-btn-secondary">
            Download Mobile APK →
          </a>
        </div>

        <div className="showcase-card showcase-pastel">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '16px',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                background: '#0d0f17',
                borderRadius: '18px',
                padding: '10px',
                boxShadow: '0 18px 40px rgba(17, 17, 17, 0.16)',
                border: '1px solid rgba(17, 17, 17, 0.1)',
              }}
            >
              <img
                src="/screenshots/trackpad.png"
                alt="Remote Trackpad Pro mobile trackpad screen"
                style={{ width: '100%', borderRadius: '12px', display: 'block' }}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
            <div
              style={{
                background: '#0d0f17',
                borderRadius: '18px',
                padding: '10px',
                boxShadow: '0 18px 40px rgba(17, 17, 17, 0.16)',
                border: '1px solid rgba(17, 17, 17, 0.1)',
              }}
            >
              <img
                src="/screenshots/gamepad.png"
                alt="Remote Trackpad Pro mobile gamepad screen"
                style={{ width: '100%', borderRadius: '12px', display: 'block' }}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2. Windows & macOS Host Daemons (Dark macOS Terminal Card) */}
      <div id="app-windows" className="ecosystem-row reveal">
        <div className="ecosystem-copy">
          <div className="ecosystem-meta">
            <span className="meta-chip mono">RemoteMouseServer.exe</span>
            <span className="meta-chip mono">build_macos.sh</span>
          </div>
          <h3>Windows &amp; macOS Hosts</h3>
          <p>
            Lightweight native daemons built on Win32 <code className="mono">SendInput</code> and macOS Quartz <code className="mono">CGEvent</code>. Auto-discovers on your subnet and runs quietly in your system tray or menu bar.
          </p>
          <a href="#downloads" className="pill-btn-secondary">
            Get Desktop Hosts →
          </a>
        </div>

        <div id="app-macos" className="showcase-card obsidian-surface showcase-terminal">
          <div className="terminal-topbar">
            <span className="terminal-dot" style={{ background: '#ff5f56' }} />
            <span className="terminal-dot" style={{ background: '#ffbd2e' }} />
            <span className="terminal-dot" style={{ background: '#27c93f' }} />
            <span className="mono" style={{ fontSize: '0.75rem', color: '#71717a', marginLeft: '8px' }}>
              remote-mouse-host — zsh / PowerShell
            </span>
          </div>
          <div className="mono" style={{ padding: '24px', fontSize: '0.84rem', lineHeight: 1.75, color: '#e4e4e7' }}>
            <div style={{ color: '#71717a' }}># Starting Remote Mouse Host Daemon (v1.5.0)</div>
            <div>
              <span style={{ color: '#2dd4bf' }}>✓</span> Binding TCP Control Channel{' '}
              <span style={{ color: '#60a5fa' }}>0.0.0.0:5000</span>
            </div>
            <div>
              <span style={{ color: '#2dd4bf' }}>✓</span> Binding Turbo UDP Motion Stream{' '}
              <span style={{ color: '#60a5fa' }}>0.0.0.0:5002</span>
            </div>
            <div>
              <span style={{ color: '#2dd4bf' }}>✓</span> Broadcasting LAN Discovery Beacon{' '}
              <span style={{ color: '#fbbf24' }}>UDP :5001</span>
            </div>
            <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <span style={{ color: '#a78bfa' }}>[pair]</span> Connected Pixel_8 (192.168.1.42) ·{' '}
              <span style={{ color: '#2dd4bf' }}>0.4ms jitter</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Dual-Transport Protocol (Light Code / Protocol Card) */}
      <div id="app-protocol" className="ecosystem-row reveal">
        <div className="ecosystem-copy">
          <div className="ecosystem-meta">
            <span className="meta-chip mono">UDP 5002 · 120Hz</span>
            <span className="meta-chip mono">TCP 5000 · Ordered</span>
          </div>
          <h3>Zero-Stall Dual Transport</h3>
          <p>
            Cursor deltas and analog thumbsticks stream over fire-and-forget UDP so a dropped Wi-Fi frame never freezes your pointer. Keystrokes and clicks stay on ordered TCP.
          </p>
        </div>

        <div className="showcase-card showcase-code-light">
          <div
            className="mono"
            style={{
              fontSize: '0.74rem',
              color: '#71717a',
              borderBottom: '1px solid #e4e4e7',
              paddingBottom: '10px',
              marginBottom: '16px',
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <span>protocol/turbo_stream.ts</span>
            <span>SUB-MILLISECOND</span>
          </div>
          <pre
            className="mono"
            style={{
              margin: 0,
              fontSize: '0.82rem',
              lineHeight: 1.65,
              overflowX: 'auto',
              color: '#18181b',
            }}
          >{`// High-frequency pointer & gamepad telemetry (UDP :5002)
export function dispatchMotionDelta(dx: number, dy: number) {
  udpSocket.send(JSON.stringify({
    t: "move",
    dx: Math.round(dx * sensitivity * 100) / 100,
    dy: Math.round(dy * sensitivity * 100) / 100,
  }), 5002, hostIp);
}

// Guaranteed keystrokes & modifier chords (TCP :5000)
export function sendKeyChord(key: string, mods: string[]) {
  tcpSocket.write(JSON.stringify({ t: "key", key, mods }) + "\\n");
}`}</pre>
        </div>
      </div>

      {/* 4. Android TV Server (Dark Orbital Glow Card + Leanback Banner) */}
      <div id="app-tv" className="ecosystem-row reveal">
        <div className="ecosystem-copy">
          <div className="ecosystem-meta">
            <span className="meta-chip mono">android-tv-server.apk</span>
            <span className="meta-chip">Leanback + IME</span>
          </div>
          <h3>Android TV &amp; Google TV Server</h3>
          <p>
            Designed for the 10-foot living room experience. Renders a hardware-accelerated floating cursor overlay, injects keyboard text directly into TV search bars, and maintains a Wi-Fi wake lock.
          </p>
          <a href="#downloads" className="pill-btn-secondary">
            Get Android TV APK →
          </a>
        </div>

        <div className="showcase-card obsidian-surface showcase-orbital">
          <div className="orbital-ring" aria-hidden="true" />
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div className="mono" style={{ fontSize: '0.76rem', color: '#2dd4bf', marginBottom: '14px' }}>
              LEANBACK 10-FOOT SERVER
            </div>
            <img
              src="/tv-banner.png"
              alt="Remote Trackpad Pro Android TV Leanback Banner"
              style={{
                width: '100%',
                borderRadius: '14px',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                display: 'block',
              }}
            />
          </div>
          <div
            className="mono"
            style={{
              position: 'relative',
              zIndex: 2,
              marginTop: '18px',
              display: 'flex',
              gap: '20px',
              fontSize: '0.78rem',
              color: '#a1a1aa',
            }}
          >
            <span>● Overlay Cursor</span>
            <span>● Accessibility Dispatch</span>
            <span>● ADB Sideload Ready</span>
          </div>
        </div>
      </div>
    </section>
  );
};

