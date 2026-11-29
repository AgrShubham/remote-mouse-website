import React, { useEffect, useRef } from 'react';

interface DotMatrixCanvasProps {
  isDark: boolean;
  className?: string;
  mode?: 'hero' | 'banner';
}

interface Particle {
  baseAngle: number;
  baseRadius: number;
  speed: number;
  length: number;
  thickness: number;
  colorIdx: number;
  alpha: number;
  jitterOffset: number;
}

const LIGHT_PALETTE = ['#2563eb', '#0d9488', '#d97706', '#e11d48', '#7c3aed'];
const DARK_PALETTE = ['#60a5fa', '#2dd4bf', '#fbbf24', '#fb7185', '#a78bfa'];

export const DotMatrixCanvas: React.FC<DotMatrixCanvasProps> = ({
  isDark,
  className = '',
  mode = 'hero',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;

    // Generate deterministic orbital micro-dashes radiating around the perimeter
    const count = mode === 'hero' ? 210 : 120;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => {
      const ringBias = Math.pow((i % 17) / 17, 0.72);
      return {
        baseAngle: (i / count) * Math.PI * 2 + (i % 5) * 0.13,
        baseRadius: 0.34 + ringBias * 0.58,
        speed: (i % 2 === 0 ? 1 : -1) * (0.00018 + (i % 7) * 0.00004),
        length: 3.5 + (i % 4) * 1.4,
        thickness: 1.5 + (i % 3) * 0.35,
        colorIdx: i % 5,
        alpha: 0.32 + (i % 6) * 0.09,
        jitterOffset: (i % 11) * 0.7,
      };
    });

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };
    const onLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);

    const startTime = performance.now();

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      const elapsed = prefersReducedMotion ? 0 : now - startTime;
      const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;

      const cx = mode === 'hero' ? width * 0.5 : width * 0.74;
      const cy = mode === 'hero' ? height * 0.5 : height * 0.52;
      const maxDim = Math.max(width, height) * 0.62;
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const angle = p.baseAngle + elapsed * p.speed;
        const r = p.baseRadius * maxDim;
        let x = cx + Math.cos(angle) * r;
        let y = cy + Math.sin(angle) * r * 0.78;

        // Keep center headline area clean in hero mode
        if (mode === 'hero') {
          const dxCenter = Math.abs(x - width * 0.5);
          const dyCenter = Math.abs(y - height * 0.48);
          if (dxCenter < Math.min(280, width * 0.28) && dyCenter < 130) {
            continue;
          }
        }

        let tangent = angle + Math.PI / 2;

        if (pointerRef.current.active && !prefersReducedMotion) {
          const dx = x - px;
          const dy = y - py;
          const dist = Math.hypot(dx, dy);
          if (dist < 160 && dist > 1) {
            const push = (1 - dist / 160) * 22;
            x += (dx / dist) * push;
            y += (dy / dist) * push;
            tangent += (1 - dist / 160) * 0.45;
          }
        }

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(tangent);
        ctx.globalAlpha = p.alpha;
        ctx.strokeStyle = palette[p.colorIdx];
        ctx.lineWidth = p.thickness;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-p.length * 0.5, 0);
        ctx.lineTo(p.length * 0.5, 0);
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
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, [isDark, mode]);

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
