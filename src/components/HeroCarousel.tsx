import React, { useEffect, useRef, useState } from 'react';

interface CarouselSlide {
  id: string;
  label: string;
  tag: string;
  title: string;
  description: string;
  pillText: string;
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
      'Auto-discovers your Windows PC or Android TV over Wi-Fi and puts every remote mode one tap away.',
    pillText: 'Wi-Fi Auto-Discovery · System Theme',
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
      'Smooth 120Hz cursor physics over Turbo UDP with two-finger scroll, tap-to-click, and quick-text input.',
    pillText: '1.0×–2.5× Sensitivity · Haptic Clicks',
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
      'Muscle-memory 5-row Android typing paired with Esc, Tab, Ctrl, Alt, F1–F12 keys, and a mini-trackpad.',
    pillText: 'Floating Bubbles · Fn & Nav Grid',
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
      'Mirror your Android display to your monitor or stream CameraX HD video to Zoom, Teams, and OBS.',
    pillText: '540p–1080p · OBS Virtual Cam',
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
    pillText: 'Landscape Only · Xbox & PS Layouts',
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
    pillText: 'Volume Scrubber · ±10s Precision Seek',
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
    pillText: 'Countdown Alerts · F5 / Shift+F5',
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
    pillText: '4 Quick Categories · Instant Sent ✓',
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
    pillText: 'Dark & Studio Light · 100% Local Backup',
    image: '/screenshots/settings.png',
    alt: 'Remote Trackpad Pro Settings screen',
    orientation: 'portrait',
  },
];

const AUTO_INTERVAL_MS = 4500;

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export const HeroCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = SLIDES.length;
  const shouldAutoAdvance = isPlaying && !isHovered;

  useEffect(() => {
    if (!shouldAutoAdvance) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [shouldAutoAdvance, total, activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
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
      className="pcarousel-shell"
      role="region"
      aria-roledescription="carousel"
      aria-label="Remote Trackpad Pro 3D app screen carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Meta & Controls */}
      <div className="pcarousel-header">
        <div className="pcarousel-status">
          <span className={`pcarousel-live-dot ${shouldAutoAdvance ? 'running' : ''}`} aria-hidden="true" />
          <span className="mono">INTERACTIVE SCREEN TOUR · v2.0.0</span>
        </div>

        <div className="pcarousel-controls">
          <span className="pcarousel-counter mono" aria-live="polite">
            {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <button
            type="button"
            className="pcarousel-ctrl-btn"
            onClick={handlePrev}
            aria-label="Previous screen"
            title="Previous screen"
          >
            ‹
          </button>
          <button
            type="button"
            className="pcarousel-ctrl-btn"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause carousel' : 'Play carousel'}
            title={isPlaying ? 'Pause carousel' : 'Play carousel'}
          >
            {isPlaying ? '❚❚' : '▶'}
          </button>
          <button
            type="button"
            className="pcarousel-ctrl-btn"
            onClick={handleNext}
            aria-label="Next screen"
            title="Next screen"
          >
            ›
          </button>
        </div>
      </div>

      {/* 3D Perspective Stage */}
      <div className="pcarousel-viewport">
        <div className="pcarousel-track">
          {SLIDES.map((slide, idx) => {
            const offset = getCircularOffset(idx, activeIndex, total);
            const absOffset = Math.abs(offset);
            let slotClass = 'is-hidden-right';
            if (offset === 0) slotClass = 'is-center';
            else if (offset === -1) slotClass = 'is-left';
            else if (offset === 1) slotClass = 'is-right';
            else if (offset < -1) slotClass = 'is-hidden-left';

            const isInteractiveSide = absOffset === 1;

            return (
              <article
                key={slide.id}
                className={`pcarousel-card obsidian-surface ${slotClass}`}
                aria-hidden={offset !== 0}
                onClick={isInteractiveSide ? () => setActiveIndex(idx) : undefined}
              >
                {/* Top Visual Stage */}
                <div className="pcarousel-card-media">
                  <div className="pcarousel-card-glow" aria-hidden="true" />
                  <div
                    className={`pcarousel-device ${
                      slide.orientation === 'landscape' ? 'is-landscape' : 'is-portrait'
                    }`}
                  >
                    <img src={slide.image} alt={slide.alt} loading="eager" />
                  </div>
                </div>

                {/* Middle Copy */}
                <div className="pcarousel-card-body">
                  <div className="pcarousel-card-tag mono">{slide.tag}</div>
                  <h2 className="pcarousel-card-title">{slide.title}</h2>
                  <p className="pcarousel-card-desc">{slide.description}</p>
                </div>

                {/* Bottom Action / Spec Pill */}
                <div className="pcarousel-card-footer">
                  <div className="pcarousel-card-pill mono">
                    <span>{slide.pillText}</span>
                    {offset === 0 && (
                      <span
                        key={`prog-${activeIndex}-${shouldAutoAdvance ? 'play' : 'pause'}`}
                        className={`pcarousel-pill-progress ${shouldAutoAdvance ? 'animate' : 'paused'}`}
                        style={{ animationDuration: `${AUTO_INTERVAL_MS}ms` }}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Bottom Screen Selector Rail */}
      <div className="pcarousel-rail" role="tablist" aria-label="Jump to app screen">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`pcarousel-rail-btn ${isActive ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            >
              {slide.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
