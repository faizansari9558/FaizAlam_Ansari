import { useEffect, useState } from 'react';
import AuroraBackground from './AuroraBackground';
import ParticleBackground from './ParticleBackground';
import LiquidTrail from './LiquidTrail';
import MouseGlow from './MouseGlow';
import './background.css';

function resolveTheme() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const content = meta?.getAttribute('content') || 'light dark';
  if (content === 'light' || content === 'dark') {
    return content;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function resolveTier() {
  const w = window.innerWidth;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  if (w < 640 || (coarse && w < 900)) return 'mobile';
  if (w < 1024) return 'tablet';
  return 'desktop';
}

export default function InteractiveBackground() {
  const [theme, setTheme] = useState(resolveTheme);
  const [tier, setTier] = useState(resolveTier);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [paused, setPaused] = useState(() => document.hidden);

  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const colorMedia = window.matchMedia('(prefers-color-scheme: dark)');
    const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerMedia = window.matchMedia('(pointer: coarse)');

    const syncTheme = () => setTheme(resolveTheme());
    const syncTier = () => setTier(resolveTier());
    const syncMotion = () => setReducedMotion(motionMedia.matches);
    const syncVisibility = () => setPaused(document.hidden);

    const observer = meta
      ? new MutationObserver(syncTheme)
      : null;
    if (observer && meta) {
      observer.observe(meta, { attributes: true, attributeFilter: ['content'] });
    }

    colorMedia.addEventListener('change', syncTheme);
    motionMedia.addEventListener('change', syncMotion);
    pointerMedia.addEventListener('change', syncTier);
    window.addEventListener('resize', syncTier, { passive: true });
    document.addEventListener('visibilitychange', syncVisibility);

    return () => {
      observer?.disconnect();
      colorMedia.removeEventListener('change', syncTheme);
      motionMedia.removeEventListener('change', syncMotion);
      pointerMedia.removeEventListener('change', syncTier);
      window.removeEventListener('resize', syncTier);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  const enablePointerEffects = !reducedMotion && tier !== 'mobile';

  return (
    <div
      className="ib-root"
      data-theme={theme}
      data-tier={tier}
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      aria-hidden="true"
    >
      <AuroraBackground />
      <ParticleBackground
        theme={theme}
        tier={tier}
        reducedMotion={reducedMotion}
        paused={paused}
      />
      <LiquidTrail
        enabled={enablePointerEffects}
        theme={theme}
        tier={tier}
        paused={paused}
      />
      <MouseGlow enabled={enablePointerEffects} paused={paused} />
    </div>
  );
}

