import { useEffect, useRef } from 'react';

export default function MouseGlow({ enabled, paused }) {
  const glowRef = useRef(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el || !enabled || paused) {
      if (el) el.style.opacity = '0';
      return;
    }

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let active = false;
    let rafId = 0;

    const tick = () => {
      rafId = 0;
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      el.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;

      const dx = Math.abs(targetX - currentX);
      const dy = Math.abs(targetY - currentY);
      if (active && (dx > 0.4 || dy > 0.4)) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!active) {
        active = true;
        currentX = targetX;
        currentY = targetY;
        el.style.opacity = '1';
      }
      scheduleTick();
    };

    const fadeOut = () => {
      active = false;
      el.style.opacity = '0';
    };

    const dimOnPress = (event) => {
      if (event.pointerType === 'touch') return;
      if (active) el.style.opacity = '0.45';
    };

    const restoreOnRelease = (event) => {
      if (event.pointerType === 'touch') return;
      if (active) el.style.opacity = '1';
    };

    const handleMouseLeave = (event) => {
      if (!event.relatedTarget) {
        fadeOut();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', dimOnPress, { passive: true });
    window.addEventListener('pointerup', restoreOnRelease, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('blur', fadeOut);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', dimOnPress);
      window.removeEventListener('pointerup', restoreOnRelease);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('blur', fadeOut);
    };
  }, [enabled, paused]);

  if (!enabled) return null;

  return <div ref={glowRef} className="ib-mouse-glow" aria-hidden="true" />;
}

