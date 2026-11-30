import React, { useState } from 'react';

interface FeatureTab {
  id: string;
  label: string;
  title: string;
  summary: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  isBanner?: boolean;
}

const FEATURES: FeatureTab[] = [
  {
    id: 'trackpad',
    label: 'Trackpad',
    title: 'Precision Multi-Touch Trackpad',
    summary: 'Sub-millisecond cursor control over local Wi-Fi using Turbo UDP.',
    bullets: [
      '120Hz pointer movement with adjustable sensitivity (1.0×–2.5×)',
      'Two-finger scroll, tap-to-click, and dedicated Left / Scroll / Right bar',
      'Direct quick-text input bar to send text straight to your PC',
      'Fullscreen trackpad mode with subtle tactile haptics',
    ],
    image: '/screenshots/trackpad.png',
    imageAlt: 'Remote Trackpad Pro trackpad screen',
  },
  {
    id: 'keyboard',
    label: 'Keyboard',
    title: 'Gboard-Ergonomic PC & TV Keyboard',
    summary: 'Muscle-memory Android Gboard layout with full PC modifiers and floating key bubbles.',
    bullets: [
      'Familiar 5-row Gboard typing block with ?123 and =\\< symbol pages',
      'Floating tap preview bubbles and long-press secondary symbol hints',
      'Top PC toolbar with Esc, Tab, Ctrl, Alt, Caps, Del, and F1–F12 Fn/Nav grid',
      'Built-in upper mini-trackpad so you never have to switch screens',
    ],
    image: '/screenshots/keyboard.png',
    imageAlt: 'Remote Trackpad Pro Gboard-ergonomic keyboard screen',
  },
  {
    id: 'show-on-pc',
    label: 'Show on PC',
    title: 'Screen Mirroring & HD Phone Webcam',
    summary: 'Mirror your phone screen to your monitor or stream HD video to Zoom, Teams, and OBS.',
    bullets: [
      'Real-time Android screen mirroring (540p / 720p / 1080p) with Privacy Pause',
      'Wireless CameraX HD webcam with Front/Back flip, Torch, and Battery-Saver Dim',
      'Virtual Camera support (OBS Virtual Camera / UnityCapture) + browser viewer',
      '100% private local Wi-Fi streaming—zero cloud uploads',
    ],
    image: '/screenshots/show-on-pc.png',
    imageAlt: 'Remote Trackpad Pro Show on PC screen mirroring and webcam',
  },
  {
    id: 'gamepad',
    label: 'Gamepad',
    title: 'Wireless Dual-Stick Gamepad',
    summary: 'Turn your phone into a low-latency controller for couch gaming.',
    bullets: [
      'Dual analog thumbsticks, D-pad, ABXY buttons, and LT/LB/RT/RB triggers',
      'Built-in Xbox Pro, DualSense, FPS Aim, and Racing presets',
      'Ambient mouse swipe on blank space for quick menu navigation',
      'Portrait and landscape layouts with haptic rumble feedback',
    ],
    image: '/screenshots/gamepad.png',
    imageAlt: 'Remote Trackpad Pro gamepad screen',
  },
  {
    id: 'media',
    label: 'Media & Slides',
    title: 'HiFi Media & Presentation Deck',
    summary: 'Control playback, volume, and slides without walking to your desk.',
    bullets: [
      'Master volume slider with ±4% fine steps and instant Mute',
      'Play/Pause, Next/Previous track, and ±10s video scrubbing',
      'One-tap Fullscreen (F), Subtitles (C), and Exit Window (Esc)',
      'Presentation timer, slide hotkeys, and system power actions',
    ],
    image: '/screenshots/media.png',
    imageAlt: 'Remote Trackpad Pro media remote screen',
  },
  {
    id: 'ecosystem',
    label: 'Multi-Host & TV',
    title: 'Auto-Discovery Across Every Screen',
    summary: 'Connect to Windows and Android TV today—with macOS & iOS in development.',
    bullets: [
      'Automatic Wi-Fi discovery—no manual IP typing required',
      'Switch between your Windows PC and Living Room TV in one tap',
      'Android TV Server with floating cursor overlay & native text input',
      'macOS host server and iOS mobile app currently in active development',
    ],
    image: '/screenshots/dashboard.png',
    imageAlt: 'Remote Trackpad Pro control decks hub',
  },
];

export const FeaturePanel: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(FEATURES[0].id);
  const current = FEATURES.find((f) => f.id === activeId) ?? FEATURES[0];

  return (
    <section id="features" className="section-block container">
      <div className="section-header">
        <h2>Everything you need in one remote.</h2>
        <p>Explore every control deck and capability built into Remote Trackpad Pro.</p>
      </div>

      <div className="feature-panel">
        <div className="feature-tabs" role="tablist" aria-label="Remote mouse features">
          {FEATURES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === current.id}
              className={`feature-tab-btn ${item.id === current.id ? 'active' : ''}`}
              onClick={() => setActiveId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="feature-panel-body" role="tabpanel">
          <div className="feature-panel-copy">
            <h3>{current.title}</h3>
            <p className="feature-panel-summary">{current.summary}</p>
            <ul className="feature-bullets">
              {current.bullets.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          <div className="feature-panel-media">
            <img src={current.image} alt={current.imageAlt} />
          </div>
        </div>
      </div>
    </section>
  );
};
