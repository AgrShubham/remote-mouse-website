import React, { useState } from 'react';

interface CapabilityNode {
  id: string;
  label: string;
  detail: string;
  glyph: string;
}

const CAPABILITIES: CapabilityNode[] = [
  { id: 'cursor', label: '120Hz Cursor', detail: 'Sub-pixel delta streaming over UDP 5002', glyph: '⌖' },
  { id: 'scroll', label: 'Inertia Scroll', detail: 'Two-finger momentum scrolling on PC & TV', glyph: '⇅' },
  { id: 'pinch', label: 'Pinch Zoom', detail: 'Smooth browser and canvas zoom gestures', glyph: '⤢' },
  { id: 'keyboard', label: 'Live Keyboard', detail: 'Guaranteed Unicode keystrokes over TCP 5000', glyph: '⌨' },
  { id: 'chords', label: 'Modifier Strip', detail: 'Ctrl, Alt, Shift, Win/Cmd, Esc & Tab chords', glyph: '⌘' },
  { id: 'xbox', label: 'Xbox Pro Pad', detail: 'Dual analog thumbsticks + ABXY triggers', glyph: '⊕' },
  { id: 'ps', label: 'DualSense Pad', detail: 'PlayStation preset with haptic feedback', glyph: '△' },
  { id: 'fps', label: 'FPS Aim Mode', detail: 'Precision aim sensitivity & trigger lock', glyph: '◎' },
  { id: 'media', label: 'Media Deck', detail: 'Play/Pause, Skip, Mute & Volume slider', glyph: '▶' },
  { id: 'slides', label: 'Slide Deck', detail: 'Next/Previous slide & screen blackout', glyph: '▣' },
  { id: 'power', label: 'Power Actions', detail: 'One-tap Lock, Sleep, or Restart host', glyph: '⏻' },
  { id: 'beacon', label: 'UDP Discovery', detail: 'Zero-IP subnet beacons on UDP 5001', glyph: '◉' },
  { id: 'tv', label: 'Android TV', detail: 'Floating cursor overlay + Leanback UI', glyph: '▤' },
  { id: 'win', label: 'Windows Tray', detail: 'Native Win32 SendInput portable .exe', glyph: '⊞' },
  { id: 'mac', label: 'macOS Quartz', detail: 'Apple Silicon & Intel CGEvent engine', glyph: '' },
  { id: 'lan', label: '100% Local LAN', detail: 'Zero cloud servers, accounts, or telemetry', glyph: '⊘' },
];

export const WaveIconStrip: React.FC = () => {
  const [selected, setSelected] = useState<CapabilityNode>(CAPABILITIES[0]);

  return (
    <section id="capabilities" className="wave-section container reveal">
      <div className="wave-strip" role="list" aria-label="Input capabilities">
        {CAPABILITIES.map((item, idx) => {
          const offsetY = Math.sin(idx * 0.58) * 16;
          const isActive = selected.id === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="listitem"
              className={`wave-icon-pill ${isActive ? 'active' : ''}`}
              style={{ transform: `translateY(${offsetY}px)` }}
              onMouseEnter={() => setSelected(item)}
              onFocus={() => setSelected(item)}
              onClick={() => setSelected(item)}
              aria-label={item.label}
              title={item.label}
            >
              <span style={{ fontSize: '1.1rem', lineHeight: 1 }}>{item.glyph}</span>
            </button>
          );
        })}
      </div>

      <div className="wave-caption">
        <strong style={{ color: 'var(--text-primary)' }}>{selected.label}</strong>
        <span> — {selected.detail}</span>
      </div>

      <h2 className="editorial-statement">
        Remote Trackpad is our zero-cloud input platform, turning any phone into a hardware-grade controller.
      </h2>
    </section>
  );
};

