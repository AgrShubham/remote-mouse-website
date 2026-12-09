import React, { useEffect, useRef, useState } from 'react';

interface CarouselSlide {
  id: string;
  label: string;
  image: string;
  alt: string;
  orientation: 'portrait' | 'landscape';
}

const SLIDES: CarouselSlide[] = [
  {
    id: 'dashboard',
    label: 'Control Hub',
    image: '/screenshots/dashboard.png',
    alt: 'Remote Trackpad Pro Control Hub screen',
    orientation: 'portrait',
  },
  {
    id: 'trackpad',
    label: 'Trackpad',
    image: '/screenshots/trackpad.png',
    alt: 'Remote Trackpad Pro Trackpad screen',
    orientation: 'portrait',
  },
  {
    id: 'keyboard',
    label: 'Keyboard',
    image: '/screenshots/keyboard.png',
    alt: 'Remote Trackpad Pro Keyboard screen',
    orientation: 'portrait',
  },
  {
    id: 'show-on-pc',
    label: 'Show on PC',
    image: '/screenshots/show-on-pc.png',
    alt: 'Remote Trackpad Pro Show on PC screen',
    orientation: 'portrait',
  },
  {
    id: 'gamepad',
    label: 'Gamepad',
    image: '/screenshots/gamepad.png',
    alt: 'Remote Trackpad Pro Gamepad screen in landscape mode',
    orientation: 'landscape',
  },
  {
    id: 'media',
    label: 'Media',
    image: '/screenshots/media.png',
    alt: 'Remote Trackpad Pro Media screen',
    orientation: 'portrait',
  },
  {
    id: 'presentation',
    label: 'Slides',
    image: '/screenshots/presentation.png',
    alt: 'Remote Trackpad Pro Presentation screen',
    orientation: 'portrait',
  },
  {
    id: 'macros',
    label: 'Macros',
    image: '/screenshots/macros.png',
    alt: 'Remote Trackpad Pro Macros screen',
    orientation: 'portrait',
  },
  {
    id: 'settings',
    label: 'Settings',
    image: '/screenshots/settings.png',
    alt: 'Remote Trackpad Pro Settings screen',
    orientation: 'portrait',
  },
];

const AUTO_INTERVAL_MS = 2800;

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export const HeroCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPaused, setIsPaused] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const touchStartX = useRef<number | null>(null);
  const total = SLIDES.length;

  useEffect(() => {
    if (isPaused || isHovered || isFocused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [total, isPaused, isHovered, isFocused]);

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
      aria-label="Remote Trackpad Pro app screens"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
    >
      <div className="pcarousel-stage">
        <button
          type="button"
          className="pcarousel-arrow is-prev"
          onClick={handlePrev}
          aria-label="Previous screen"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M10 3.5L5.5 8L10 12.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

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

              return (
                <article
                  key={slide.id}
                  className={`pcarousel-card obsidian-surface ${slotClass}`}
                  aria-hidden={offset !== 0}
                  onClick={absOffset === 1 ? () => setActiveIndex(idx) : undefined}
                >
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

                  <div className="pcarousel-card-label">{slide.label}</div>
                </article>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          className="pcarousel-arrow is-next"
          onClick={handleNext}
          aria-label="Next screen"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M6 3.5L10.5 8L6 12.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="pcarousel-controls">
        <div className="pcarousel-dots" role="tablist" aria-label="Choose app screen">
          {SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={slide.label}
                className={`pcarousel-dot ${isActive ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              />
            );
          })}
        </div>

        <button
          type="button"
          className="pcarousel-pause-btn"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
          title={isPaused ? 'Play slideshow' : 'Pause slideshow'}
        >
          {isPaused ? (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
              <path d="M2.5 1.5L8.5 5L2.5 8.5V1.5Z" />
            </svg>
          ) : (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
              <rect x="2" y="1.75" width="2" height="6.5" rx="0.5" />
              <rect x="6" y="1.75" width="2" height="6.5" rx="0.5" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
};
