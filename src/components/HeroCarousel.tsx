import React, { useEffect, useRef, useState } from 'react';

interface CarouselSlide {
  id: string;
  label: string;
  tag: string;
  title: string;
  description: string;
  specs: string[];
  image: string;
  alt: string;
  orientation: 'portrait' | 'landscape';
}

const SLIDES: CarouselSlide[] = [
  {
    id: 'dashboard',
    label: 'Hub',
    tag: 'CONTROL HUB · V2.0.0',
    title: 'Every Control Deck in One Hub',
    description:
      'Auto-discovers your Windows PC or Android TV over local Wi-Fi and puts every remote mode one tap away.',
    specs: ['Wi-Fi Auto-Discovery', 'Live Connection Pill', 'System Theme'],
    image: '/screenshots/dashboard.png',
    alt: 'Remote Trackpad Pro Control Hub screen',
    orientation: 'portrait',
  },
  {
    id: 'trackpad',
    label: 'Trackpad',
    tag: 'TRACKPAD · 120HZ UDP',
    title: 'Zero-Lag Multi-Touch Trackpad',
    description:
      'Smooth 120Hz cursor physics over Turbo UDP with two-finger scroll, tap-to-click, and an instant quick-text bar.',
    specs: ['1.0×–2.5× Sensitivity', '2-Finger Scroll', 'Haptic Clicks'],
    image: '/screenshots/trackpad.png',
    alt: 'Remote Trackpad Pro Trackpad screen',
    orientation: 'portrait',
  },
  {
    id: 'keyboard',
    label: 'Keyboard',
    tag: 'KEYBOARD · GBOARD ERGONOMICS',
    title: 'Gboard-Layout PC & TV Keyboard',
    description:
      'Muscle-memory 5-row Android typing paired with Esc, Tab, Ctrl, Alt, F1–F12 keys, and an upper mini-trackpad.',
    specs: ['Floating Key Bubbles', 'Fn & Nav Grid', 'Built-In Mini Pad'],
    image: '/screenshots/keyboard.png',
    alt: 'Remote Trackpad Pro Keyboard screen',
    orientation: 'portrait',
  },
  {
    id: 'show-on-pc',
    label: 'Show on PC',
    tag: 'SHOW ON PC · MIRROR & WEBCAM',
    title: 'Screen Mirroring & HD Webcam',
    description:
      'Mirror your Android display to your monitor or stream CameraX HD video to Zoom, Teams, and OBS over Wi-Fi.',
    specs: ['540p / 720p / 1080p', 'OBS Virtual Cam', 'Privacy Pause'],
    image: '/screenshots/show-on-pc.png',
    alt: 'Remote Trackpad Pro Show on PC screen',
    orientation: 'portrait',
  },
  {
    id: 'gamepad',
    label: 'Gamepad',
    tag: 'GAMEPAD · LANDSCAPE PRO',
    title: 'Dual-Stick Landscape Gamepad',
    description:
      'Full-width landscape controller with dual analog sticks, LT/LB/RT/RB triggers, Xbox & PS presets, and rumble.',
    specs: ['Landscape Only', 'Xbox & PS Layouts', 'Ambient Mouse Swipe'],
    image: '/screenshots/gamepad.png',
    alt: 'Remote Trackpad Pro Gamepad screen in landscape mode',
    orientation: 'landscape',
  },
  {
    id: 'media',
    label: 'Media',
    tag: 'MEDIA · MONOCHROME DECK',
    title: 'Matte Monochromatic Media Deck',
    description:
      'High-contrast Play/Pause disc, ±4% master volume scrubber, ±10s seek, and one-tap Fullscreen & Subtitles.',
    specs: ['Volume Scrubber', '±10s Precision Seek', 'F / C / Esc Keys'],
    image: '/screenshots/media.png',
    alt: 'Remote Trackpad Pro Media screen',
    orientation: 'portrait',
  },
  {
    id: 'presentation',
    label: 'Slides',
    tag: 'SLIDES · REHEARSAL TIMER',
    title: 'Presentation & Rehearsal Timer',
    description:
      'Run PowerPoint, Keynote, or Google Slides with a countdown timer, haptic alerts, and giant Prev/Next pads.',
    specs: ['Countdown Alerts', 'F5 / Shift+F5', 'Black & White Screen'],
    image: '/screenshots/presentation.png',
    alt: 'Remote Trackpad Pro Presentation screen',
    orientation: 'portrait',
  },
  {
    id: 'macros',
    label: 'Macros',
    tag: 'MACROS · ONE-TAP HOTKEYS',
    title: 'One-Tap PC Shortcut Grid',
    description:
      'Trigger Windows snapping, Task Manager, Copy/Paste/Undo, and browser tab shortcuts in a single tap.',
    specs: ['4 Quick Categories', 'Alt+Tab & Win+D', 'Instant Sent ✓'],
    image: '/screenshots/macros.png',
    alt: 'Remote Trackpad Pro Macros screen',
    orientation: 'portrait',
  },
  {
    id: 'settings',
    label: 'Settings',
    tag: 'SETTINGS · V2.0.0',
    title: 'System-Themed & On-Device',
    description:
      'Follows your phone theme automatically with 6 monochrome accents, port diagnostics, and 1-tap JSON backups.',
    specs: ['Dark & Studio Light', 'Port Diagnostics', '100% Local Backup'],
    image: '/screenshots/settings.png',
    alt: 'Remote Trackpad Pro Settings screen',
    orientation: 'portrait',
  },
];

const AUTO_INTERVAL_MS = 4500;

export const HeroCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const touchStartX = useRef<number | null>(null);

  const total = SLIDES.length;
  const current = SLIDES[activeIndex];
  const shouldAutoAdvance = isPlaying && !isHovered;

  useEffect(() => {
    if (!shouldAutoAdvance) return;
    const timer = window.setInterval(() => {
      setDirection('next');
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [shouldAutoAdvance, total, activeIndex]);

  const goTo = (index: number) => {
    const normalized = (index + total) % total;
    setDirection(normalized >= activeIndex ? 'next' : 'prev');
    setActiveIndex(normalized);
  };

  const handlePrev = () => {
    setDirection('prev');
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection('next');
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <div
      id="demo"
      className="carousel-frame obsidian-surface"
      role="region"
      aria-roledescription="carousel"
      aria-label="Remote Trackpad Pro app screen showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Bar */}
      <div className="carousel-topbar">
        <div className="carousel-status">
          <span className={`carousel-live-dot ${shouldAutoAdvance ? 'running' : ''}`} aria-hidden="true" />
          <span className="mono">APP SCREEN TOUR · v2.0.0</span>
        </div>

        <div className="carousel-controls">
          <span className="carousel-counter mono" aria-live="polite">
            {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <button
            type="button"
            className="carousel-icon-btn"
            onClick={handlePrev}
            aria-label="Previous screen"
            title="Previous screen"
          >
            ‹
          </button>
          <button
            type="button"
            className="carousel-icon-btn"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause auto-advance' : 'Resume auto-advance'}
            title={isPlaying ? 'Pause auto-advance' : 'Resume auto-advance'}
          >
            {isPlaying ? '❚❚' : '▶'}
          </button>
          <button
            type="button"
            className="carousel-icon-btn"
            onClick={handleNext}
            aria-label="Next screen"
            title="Next screen"
          >
            ›
          </button>
        </div>
      </div>

      {/* Main Split Stage */}
      <div className="carousel-stage">
        <div
          key={`copy-${current.id}`}
          className={`carousel-copy slide-enter-${direction}`}
        >
          <div className="carousel-tag mono">{current.tag}</div>
          <h2 className="carousel-title">{current.title}</h2>
          <p className="carousel-desc">{current.description}</p>

          <div className="carousel-specs">
            {current.specs.map((spec) => (
              <span key={spec} className="carousel-spec-pill mono">
                {spec}
              </span>
            ))}
          </div>
        </div>

        <div className="carousel-visual-stage">
          <div className="carousel-glow" aria-hidden="true" />
          <div
            key={`media-${current.id}`}
            className={`carousel-device-frame ${
              current.orientation === 'landscape' ? 'is-landscape' : 'is-portrait'
            } slide-enter-${direction}`}
          >
            <img src={current.image} alt={current.alt} loading="eager" />
          </div>
        </div>
      </div>

      {/* Bottom Moving Rail */}
      <div className="carousel-rail" role="tablist" aria-label="Choose app screen">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`carousel-rail-btn ${isActive ? 'active' : ''}`}
              onClick={() => goTo(idx)}
            >
              <span>{slide.label}</span>
              {isActive && (
                <span
                  key={`progress-${activeIndex}-${shouldAutoAdvance ? 'play' : 'pause'}`}
                  className={`carousel-rail-progress ${shouldAutoAdvance ? 'animate' : 'paused'}`}
                  style={{ animationDuration: `${AUTO_INTERVAL_MS}ms` }}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

