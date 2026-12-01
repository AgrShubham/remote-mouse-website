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
  isLandscape?: boolean;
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
      'Full-width landscape controller layout with haptic rumble feedback',
    ],
    image: '/screenshots/gamepad.png',
    imageAlt: 'Remote Trackpad Pro gamepad screen in landscape mode',
    isLandscape: true,
  },
  {
    id: 'media',
    label: 'Media',
    title: 'Matte Monochromatic Media Deck',
    summary: 'Control playback, volume, and cinema hotkeys without walking to your desk.',
    bullets: [
      'Master volume scrubber with ±4% fine steps and instant Mute',
      'High-contrast Play/Pause disc, Previous/Next, and ±10s seek',
      'One-tap Fullscreen (F), Subtitles (C), and Exit Window (Esc)',
      'Clean matte Dark & Studio Light themes',
    ],
    image: '/screenshots/media.png',
    imageAlt: 'Remote Trackpad Pro media remote screen',
  },
  {
    id: 'presentation',
    label: 'Slides',
    title: 'Presentation & Rehearsal Timer',
    summary: 'Run PowerPoint, Keynote, or Google Slides confidently from anywhere in the room.',
    bullets: [
      'Countdown rehearsal timer with 5-min & 1-min haptic alerts',
      'Instant F5 Start, Shift+F5 Current, Black/White screen & Esc shortcuts',
      'Giant thumb-friendly Prev & Next slide trigger pads',
      'Fullscreen presenter mode for distraction-free talks',
    ],
    image: '/screenshots/presentation.png',
    imageAlt: 'Remote Trackpad Pro presentation screen',
  },
  {
    id: 'macros',
    label: 'Macros',
    title: 'One-Tap PC Shortcut Grid',
    summary: 'Trigger Windows, Editing, Browser, and System hotkeys in a single tap.',
    bullets: [
      'Filter by Windows, Editing, Browser, or System & Media',
      'Alt+Tab, Win+D, Snap Left/Right, Task Manager & Lock PC',
      'Copy, Paste, Undo, Redo, Save, Find, and browser tab controls',
      'Instant Sent ✓ confirmation with subtle haptic feedback',
    ],
    image: '/screenshots/macros.png',
    imageAlt: 'Remote Trackpad Pro macros screen',
  },
  {
    id: 'settings',
    label: 'Settings',
    title: 'System-Themed & Private',
    summary: 'Follows your phone theme automatically with local on-device backups.',
    bullets: [
      'System, Dark & Studio Light modes with 6 highlight accents',
      'Gboard bubble & key sound toggles, pointer speed & Show on PC defaults',
      'Built-in connection diagnostics (5000 / 5002 / 5003) & ping check',
      '100% local storage with 1-tap backup/restore & WhatsApp sharing',
    ],
    image: '/screenshots/settings.png',
    imageAlt: 'Remote Trackpad Pro settings screen',
  },
  {
    id: 'ecosystem',
    label: 'Hub & TV',
    title: 'Auto-Discovery Across Every Screen',
    summary: 'Connect to Windows and Android TV today—with macOS & iOS in development.',
    bullets: [
      'Automatic Wi-Fi discovery—no manual IP typing required',
      'Switch between your Windows PC and Living Room TV in one tap',
      'Redesigned Windows PC Server with QR pairing & WhatsApp sharing',
      'Android TV Server with floating cursor overlay & native text input',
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
            <img
              src={current.image}
              alt={current.imageAlt}
              className={current.isLandscape ? 'is-landscape' : undefined}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
