import { useEffect, useRef } from 'react';
import { useThemeColor } from '../theme/ThemeColorProvider';

function buildParticlePalette(theme, tokens) {
  const toRgba = (c, alpha) =>
    `rgba(${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)}, ${alpha})`;

  if (theme === 'light') {
    return {
      dots: [
        toRgba(tokens.accentLight, 0.34),
        toRgba(tokens.baseRgb, 0.3),
        toRgba(tokens.glowBrightRgb, 0.28),
      ],
      lineRgb: `${Math.round(tokens.accentLight.r)}, ${Math.round(tokens.accentLight.g)}, ${Math.round(tokens.accentLight.b)}`,
      lineMaxAlpha: 0.11,
    };
  }

  return {
    dots: [
      toRgba(tokens.glowBrightRgb, 0.55),
      toRgba(tokens.accentDark, 0.5),
      toRgba(tokens.baseRgb, 0.45),
    ],
    lineRgb: `${Math.round(tokens.accentDark.r)}, ${Math.round(tokens.accentDark.g)}, ${Math.round(tokens.accentDark.b)}`,
    lineMaxAlpha: 0.16,
  };
}

export default function ParticleBackground({ theme, tier, reducedMotion, paused }) {
  const { animatedTokensRef } = useThemeColor();
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const counts = { desktop: 46, tablet: 28, mobile: 16 };
    const linkDist = tier === 'mobile' ? 95 : tier === 'tablet' ? 115 : 132;
    const particleCount = counts[tier] ?? 40;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particles = Array.from({ length: particleCount }, (_, i) => {
      const speed = 0.16 + Math.random() * 0.24;
      const angle = Math.random() * Math.PI * 2;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        baseVx: Math.cos(angle) * speed,
        baseVy: Math.sin(angle) * speed,
        r: 1.15 + Math.random() * 1.45,
        colorIndex: i % 3,
      };
    });

    const pointer = { x: -9999, y: -9999, active: false };

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const clearPointer = () => {
      pointer.active = false;
    };

    const renderFrame = (animate) => {
      const palette = buildParticlePalette(themeRef.current, animatedTokensRef.current);
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (animate) {
          if (pointer.active && tier !== 'mobile') {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            const outerR = 165;
            if (distSq > 1 && distSq < outerR * outerR) {
              const dist = Math.sqrt(distSq);
              // Gentle soft repulsion close to cursor, subtle swirl/attraction in outer halo
              if (dist < 68) {
                const force = (1 - dist / 68) * 0.085;
                p.vx += (dx / dist) * force;
                p.vy += (dy / dist) * force;
              } else {
                const force = (1 - dist / outerR) * 0.015;
                p.vx -= (dx / dist) * force;
                p.vy -= (dy / dist) * force;
              }
            }
          }

          // Smoothly relax velocity back to natural drift
          p.vx += (p.baseVx - p.vx) * 0.03;
          p.vy += (p.baseVy - p.vy) * 0.03;

          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -12) p.x = width + 12;
          else if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          else if (p.y > height + 12) p.y = -12;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = palette.dots[p.colorIndex];
        ctx.fill();
      }

      // Draw subtle constellation links
      const maxDistSq = linkDist * linkDist;
      ctx.lineWidth = 0.8;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / linkDist) * palette.lineMaxAlpha;
            ctx.strokeStyle = `rgba(${palette.lineRgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
    };

    if (reducedMotion) {
      const onStaticResize = () => {
        resize();
        renderFrame(false);
      };
      onStaticResize();
      window.addEventListener('resize', onStaticResize, { passive: true });
      return () => {
        window.removeEventListener('resize', onStaticResize);
      };
    }

    let rafId = 0;
    const loop = () => {
      if (!paused) {
        renderFrame(true);
        rafId = requestAnimationFrame(loop);
      }
    };

    if (!paused) {
      rafId = requestAnimationFrame(loop);
    } else {
      renderFrame(false);
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', clearPointer);
    window.addEventListener('blur', clearPointer);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', clearPointer);
      window.removeEventListener('blur', clearPointer);
    };
  }, [tier, reducedMotion, paused, theme]);

  return <canvas ref={canvasRef} className="ib-layer" aria-hidden="true" />;
}
