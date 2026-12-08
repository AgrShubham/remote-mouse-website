import React, { useEffect, useRef } from 'react';

interface DotMatrixCanvasProps {
  isDark: boolean;
  className?: string;
  mode?: 'hero' | 'banner';
}

interface Particle {
  u: number;
  v: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  baseLength: number;
  thickness: number;
  colorIdx: number;
  baseAlpha: number;
  phase: number;
  driftSpeed: number;
  driftRadius: number;
}

// Antigravity-inspired multi-hue accent palette
const LIGHT_PALETTE = ['#3b82f6', '#6366f1', '#ec4899', '#f59e0b', '#0d9488'];
const DARK_PALETTE = ['#60a5fa', '#818cf8', '#f472b6', '#fbbf24', '#2dd4bf'];

function halton(index: number, base: number): number {
  let result = 0;
  let f = 1 / base;
  let i = index;
  while (i > 0) {
    result += f * (i % base);
    i = Math.floor(i / base);
    f /= base;
  }
  return result;
}

function lerpAngle(current: number, target: number, t: number): number {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * t;
}

export const DotMatrixCanvas: React.FC<DotMatrixCanvasProps> = ({
  isDark,
  className = '',
  mode = 'hero',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(isDark);
  themeRef.current = isDark;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;

    // Stratified organic distribution across the canvas
    const count = mode === 'hero' ? 480 : 160;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => {
      const u = halton(i + 1, 2);
      const v = halton(i + 1, 3);
      return {
        u,
        v,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        angle: (u - 0.5) * Math.PI,
        baseLength: 3.4 + (i % 4) * 1.1,
        thickness: 1.5 + (i % 3) * 0.3,
        colorIdx: i % 5,
        baseAlpha: 0.16 + (i % 5) * 0.045,
        phase: (i * 1.618) % (Math.PI * 2),
        driftSpeed: 0.00045 + (i % 7) * 0.00009,
        driftRadius: 7 + (i % 5) * 2.5,
      };
    });

    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
      strength: 0,
    };

    const syncPositionsToSize = (isInitial: boolean) => {
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const hx = p.u * width;
        const hy = p.v * height;
        if (isInitial) {
          p.x = hx;
          p.y = hy;
          const cx = width * 0.5;
          const cy = mode === 'hero' ? Math.min(height * 0.28, 250) : height * 0.5;
          p.angle = Math.atan2(hy - cy, hx - cx) + Math.PI * 0.5;
        }
      }
    };

    const resize = (isInitial = false) => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      syncPositionsToSize(isInitial);
    };

    resize(true);
    const onResize = () => resize(false);
    window.addEventListener('resize', onResize);

    const onMove = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;

      // Only engage magnetic field while pointer is within or near the canvas bounds
      if (lx >= -60 && lx <= width + 60 && ly >= -60 && ly <= height + 60) {
        if (!pointer.active) {
          pointer.x = lx;
          pointer.y = ly;
        }
        pointer.targetX = lx;
        pointer.targetY = ly;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const onLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    const startTime = performance.now();
    let lastTime = startTime;

    const draw = (now: number) => {
      const rawDt = now - lastTime;
      lastTime = now;
      const dt = Math.min(Math.max(rawDt / 16.667, 0.4), 2.2);
      const elapsed = prefersReducedMotion ? 0 : now - startTime;
      const palette = themeRef.current ? DARK_PALETTE : LIGHT_PALETTE;

      ctx.clearRect(0, 0, width, height);

      // Smoothly damp focal point and magnetic strength
      if (pointer.active && !prefersReducedMotion) {
        const nextX = pointer.x + (pointer.targetX - pointer.x) * Math.min(1, 0.22 * dt);
        const nextY = pointer.y + (pointer.targetY - pointer.y) * Math.min(1, 0.22 * dt);
        pointer.vx = nextX - pointer.x;
        pointer.vy = nextY - pointer.y;
        pointer.x = nextX;
        pointer.y = nextY;
        pointer.strength = Math.min(1, pointer.strength + 0.08 * dt);
      } else {
        pointer.vx *= 0.85;
        pointer.vy *= 0.85;
        pointer.strength = Math.max(0, pointer.strength - 0.045 * dt);
      }

      const pointerSpeed = Math.hypot(pointer.vx, pointer.vy);
      const influenceRadius = mode === 'hero' ? 360 : 240;
      const ringRadius = 118 + Math.min(pointerSpeed * 1.3, 46);
      const cx = width * 0.5;
      const cy = mode === 'hero' ? Math.min(height * 0.28, 250) : height * 0.5;
      const damp = Math.pow(0.88, dt);

      // Text breathing zone bounds (hero headline & CTAs)
      const textHalfW = Math.min(width * 0.34, 340);
      const textHalfH = 155;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const homeX = p.u * width + Math.cos(elapsed * p.driftSpeed + p.phase) * p.driftRadius;
        const homeY =
          p.v * height + Math.sin(elapsed * p.driftSpeed * 0.82 + p.phase) * p.driftRadius;

        let influence = 0;

        if (!prefersReducedMotion) {
          let dist = 9999;
          let dx = 0;
          let dy = 0;

          if (pointer.strength > 0.01) {
            dx = p.x - pointer.x;
            dy = p.y - pointer.y;
            dist = Math.hypot(dx, dy) || 0.001;

            if (dist < influenceRadius) {
              const norm = 1 - dist / influenceRadius;
              influence = norm * pointer.strength;
              const nx = dx / dist;
              const ny = dy / dist;

              // Magnetic halo: push out of inner eye (< ringRadius), pull strongly in from outer field
              let radialForce = 0;
              if (dist < ringRadius) {
                const innerNorm = (ringRadius - dist) / ringRadius;
                radialForce = innerNorm * 3.8;
              } else {
                const outerBand = (dist - ringRadius) / (influenceRadius - ringRadius);
                radialForce = -(1 - outerBand * 0.65) * 2.6;
              }

              // Tangential swirl around cursor
              const tx = -ny;
              const ty = nx;
              const swirlForce = norm * 0.95;

              // Velocity wake along moving cursor
              const wake = norm * 0.22;

              p.vx += (nx * radialForce + tx * swirlForce + pointer.vx * wake) * pointer.strength * dt;
              p.vy += (ny * radialForce + ty * swirlForce + pointer.vy * wake) * pointer.strength * dt;
            }
          }

          // Softer spring inside magnetic field so particles genuinely gather into the halo ring
          const springK = influence > 0 ? 0.014 : 0.042;
          p.vx += (homeX - p.x) * springK * dt;
          p.vy += (homeY - p.y) * springK * dt;

          p.vx *= damp;
          p.vy *= damp;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
        } else {
          p.x = homeX;
          p.y = homeY;
        }

        // Compute directional alignment: radial toward cursor inside the halo (like Antigravity)
        const restAngle = Math.atan2(p.y - cy, p.x - cx) + Math.PI * 0.5;
        let targetAngle = restAngle;
        if (influence > 0.02) {
          const radialToCursor = Math.atan2(p.y - pointer.y, p.x - pointer.x);
          targetAngle = lerpAngle(restAngle, radialToCursor, Math.min(1, influence * 1.55));
        }
        p.angle = prefersReducedMotion ? restAngle : lerpAngle(p.angle, targetAngle, 0.24 * dt);

        // Soft opacity fade over central headline text so readability stays crisp
        let textMask = 1;
        if (mode === 'hero') {
          const ex = (p.x - cx) / textHalfW;
          const ey = (p.y - cy) / textHalfH;
          const ellDist = ex * ex + ey * ey;
          if (ellDist < 1.25) {
            const fade = Math.max(0, Math.min(1, (ellDist - 0.35) / 0.9));
            textMask = 0.08 + fade * 0.92;
          }
        }

        const speed = Math.hypot(p.vx, p.vy);
        const stretch = 1 + influence * 1.75 + Math.min(speed / 10, 0.85);
        const drawLen = p.baseLength * stretch;
        const drawThick = p.thickness + influence * 0.7;
        const rawAlpha = Math.min(0.95, p.baseAlpha + influence * 0.74);
        const finalAlpha = rawAlpha * Math.max(textMask, influence * 0.48);

        if (finalAlpha < 0.03) continue;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = finalAlpha;
        ctx.strokeStyle = palette[p.colorIdx];
        ctx.lineWidth = drawThick;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-drawLen * 0.5, 0);
        ctx.lineTo(drawLen * 0.5, 0);
        ctx.stroke();
        ctx.restore();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
};
