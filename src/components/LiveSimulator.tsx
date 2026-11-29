import React, { useState, useRef } from 'react';

type SimDeck = 'touchpad' | 'keyboard' | 'gamepad';

export const LiveSimulator: React.FC = () => {
  const [deck, setDeck] = useState<SimDeck>('touchpad');
  const [cursor, setCursor] = useState({ x: 52, y: 48 });
  const [typedBuffer, setTypedBuffer] = useState('Remote Trackpad Pro — 0.4ms UDP');
  const [lastAction, setLastAction] = useState('Glide on the phone touchpad →');
  const [preset, setPreset] = useState('Xbox Pro');
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);

  const handlePadMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 100;
    const ny = ((e.clientY - rect.top) / rect.height) * 100;

    if (lastPosRef.current) {
      const dx = (nx - lastPosRef.current.x) * 1.15;
      const dy = (ny - lastPosRef.current.y) * 1.15;
      setCursor((prev) => ({
        x: Math.max(4, Math.min(94, prev.x + dx)),
        y: Math.max(6, Math.min(90, prev.y + dy)),
      }));
    }
    lastPosRef.current = { x: nx, y: ny };
    setLastAction('UDP :5002 · Sub-pixel delta');
  };

  const handlePadLeave = () => {
    lastPosRef.current = null;
  };

  const handleKeyTap = (k: string) => {
    if (k === '⌫') {
      setTypedBuffer((prev) => prev.slice(0, -1));
      setLastAction('TCP :5000 · Backspace');
    } else if (k === 'Space') {
      setTypedBuffer((prev) => prev + ' ');
      setLastAction('TCP :5000 · Space');
    } else if (k === 'Clear') {
      setTypedBuffer('');
      setLastAction('Buffer cleared');
    } else {
      setTypedBuffer((prev) => (prev + k).slice(-38));
      setLastAction(`TCP :5000 · Key ${k}`);
    }
  };

  return (
    <div className="sim-grid">
      {/* Virtual Phone Controller */}
      <div className="sim-phone">
        <div
          role="tablist"
          aria-label="Simulator deck switcher"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '4px',
            background: 'rgba(255, 255, 255, 0.06)',
            padding: '4px',
            borderRadius: '12px',
          }}
        >
          {(['touchpad', 'keyboard', 'gamepad'] as SimDeck[]).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={deck === tab}
              onClick={() => setDeck(tab)}
              style={{
                border: 'none',
                borderRadius: '8px',
                padding: '7px 6px',
                fontSize: '0.76rem',
                fontWeight: 600,
                cursor: 'pointer',
                background: deck === tab ? '#ffffff' : 'transparent',
                color: deck === tab ? '#111111' : '#a1a1aa',
              }}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {deck === 'touchpad' && (
          <>
            <div
              className="sim-pad"
              onPointerMove={handlePadMove}
              onPointerLeave={handlePadLeave}
              onClick={() => setLastAction('TCP :5000 · Left Click')}
            >
              <span className="mono" style={{ fontSize: '0.74rem', color: '#2dd4bf', fontWeight: 700 }}>
                TOUCHPAD SURFACE
              </span>
              <span style={{ fontSize: '0.76rem', color: '#a1a1aa', marginTop: 6 }}>
                Move pointer here to steer host
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button
                type="button"
                onClick={() => setLastAction('TCP :5000 · Left Click')}
                style={{
                  padding: '10px',
                  borderRadius: '10px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: 'rgba(255,255,255,0.06)',
                  color: '#f8fafc',
                  fontWeight: 600,
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                }}
              >
                Left Click
              </button>
              <button
                type="button"
                onClick={() => setLastAction('TCP :5000 · Right Click')}
                style={{
                  padding: '10px',
                  borderRadius: '10px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: 'rgba(255,255,255,0.06)',
                  color: '#f8fafc',
                  fontWeight: 600,
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                }}
              >
                Right Click
              </button>
            </div>
          </>
        )}

        {deck === 'keyboard' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1, justifyContent: 'space-between' }}>
            <div
              className="sim-pad"
              style={{ minHeight: 74 }}
              onPointerMove={handlePadMove}
              onPointerLeave={handlePadLeave}
            >
              <span className="mono" style={{ fontSize: '0.68rem', color: '#a1a1aa' }}>
                MINI TOUCHPAD
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 5 }}>
              {['Q', 'W', 'E', 'R', 'T', 'Y', 'A', 'S', 'D', 'F', 'G', '⌫'].map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => handleKeyTap(k)}
                  style={{
                    padding: '9px 4px',
                    borderRadius: '7px',
                    border: '1px solid rgba(255,255,255,0.14)',
                    background: 'rgba(255,255,255,0.07)',
                    color: '#f8fafc',
                    fontWeight: 700,
                    fontSize: '0.76rem',
                    cursor: 'pointer',
                  }}
                >
                  {k}
                </button>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 6 }}>
              <button
                type="button"
                onClick={() => handleKeyTap('Space')}
                style={{
                  padding: '8px',
                  borderRadius: '7px',
                  border: '1px solid rgba(255,255,255,0.14)',
                  background: 'rgba(255,255,255,0.07)',
                  color: '#f8fafc',
                  fontWeight: 600,
                  fontSize: '0.76rem',
                  cursor: 'pointer',
                }}
              >
                Space
              </button>
              <button
                type="button"
                onClick={() => handleKeyTap('Clear')}
                style={{
                  padding: '8px',
                  borderRadius: '7px',
                  border: '1px solid rgba(255,255,255,0.14)',
                  background: 'rgba(255,255,255,0.07)',
                  color: '#f8fafc',
                  fontWeight: 600,
                  fontSize: '0.76rem',
                  cursor: 'pointer',
                }}
              >
                Clear
              </button>
            </div>
          </div>
        )}

        {deck === 'gamepad' && (
          <div
            className="sim-pad"
            style={{ justifyContent: 'space-between', padding: 14 }}
            onPointerMove={handlePadMove}
            onPointerLeave={handlePadLeave}
          >
            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', justifyContent: 'center' }}>
              {['Xbox Pro', 'DualSense', 'FPS Aim', 'Racing'].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPreset(p);
                    setLastAction(`Preset: ${p}`);
                  }}
                  style={{
                    border: '1px solid rgba(255,255,255,0.14)',
                    borderRadius: '9999px',
                    padding: '4px 9px',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    background: preset === p ? '#ffffff' : 'transparent',
                    color: preset === p ? '#111111' : '#a1a1aa',
                  }}
                >
                  {p}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'center', paddingInline: 8 }}>
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: '50%',
                  border: '2px solid rgba(45, 212, 191, 0.5)',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  color: '#e4e4e7',
                }}
              >
                L-STICK
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
                {['Y', 'B', 'X', 'A'].map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLastAction(`UDP :5002 · Button ${b}`);
                    }}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      border: '1px solid rgba(255,255,255,0.2)',
                      background: 'rgba(255,255,255,0.08)',
                      color: '#f8fafc',
                      fontWeight: 700,
                      fontSize: '0.72rem',
                      cursor: 'pointer',
                    }}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
            <span className="mono" style={{ fontSize: '0.68rem', color: '#2dd4bf' }}>
              Active Preset: {preset}
            </span>
          </div>
        )}
      </div>

      {/* Host Screen Stage */}
      <div className="sim-screen">
        <svg
          style={{
            position: 'absolute',
            left: `${cursor.x}%`,
            top: `${cursor.y}%`,
            width: 20,
            height: 20,
            pointerEvents: 'none',
            transform: 'translate(-2px, -2px)',
            zIndex: 20,
            filter: 'drop-shadow(0 0 8px rgba(45, 212, 191, 0.7))',
          }}
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M4 3L10.5 20L13.8 13.4L20.5 11.2L4 3Z"
            fill="#2dd4bf"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>

        <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: '#71717a' }}>
          <span>HOST X:{Math.round(cursor.x * 19.2)} Y:{Math.round(cursor.y * 10.8)}</span>
          <span style={{ color: '#2dd4bf' }}>{lastAction}</span>
        </div>

        <div
          style={{
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '14px',
            padding: '16px',
            marginBlock: '20px',
          }}
        >
          <div className="mono" style={{ fontSize: '0.7rem', color: '#71717a', marginBottom: 6 }}>
            LIVE HOST INPUT BUFFER
          </div>
          <div className="mono" style={{ fontSize: '1rem', color: '#ffffff', minHeight: 24 }}>
            {typedBuffer}
            <span style={{ color: '#2dd4bf' }}>|</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {[
            { name: 'Windows Host', sub: 'SendInput :5002' },
            { name: 'Android TV', sub: 'Overlay + IME' },
            { name: 'macOS Host', sub: 'Quartz CGEvent' },
          ].map((host) => (
            <div
              key={host.name}
              style={{
                padding: '11px 12px',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.07)',
              }}
            >
              <div style={{ fontWeight: 600, fontSize: '0.82rem', color: '#f8fafc' }}>{host.name}</div>
              <div className="mono" style={{ fontSize: '0.68rem', color: '#71717a', marginTop: 2 }}>
                {host.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
