import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  ACCENT_STORAGE_KEY,
  applyAccentCssTokens,
  buildAccentTokens,
  clearAccentCssTokens,
  DEFAULT_ACCENT_HEX,
  getPresetByHex,
  getStoredAccentHex,
  hexToRgb,
  mixRgb,
  normalizeHex,
  THEME_COLOR_PRESETS,
} from './themeColors';

const ThemeColorContext = createContext(null);

// Apply persisted color immediately before React commits UI to prevent flashing
if (typeof document !== 'undefined') {
  const initialHex = getStoredAccentHex();
  if (initialHex !== DEFAULT_ACCENT_HEX) {
    applyAccentCssTokens(hexToRgb(initialHex));
  }
}

export function ThemeColorProvider({ children }) {
  const [accentHex, setAccentHexState] = useState(getStoredAccentHex);
  const currentRgbRef = useRef(hexToRgb(accentHex));
  const animatedTokensRef = useRef(buildAccentTokens(currentRgbRef.current));
  const rafRef = useRef(0);

  // Sync cross-tab localStorage changes for accent theme
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === ACCENT_STORAGE_KEY) {
        const next = normalizeHex(event.newValue) || DEFAULT_ACCENT_HEX;
        setAccentHexState(next);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Smoothly interpolate CSS tokens & canvas RGB refs whenever accentHex changes
  useEffect(() => {
    const targetRgb = hexToRgb(accentHex);
    const startRgb = { ...currentRgbRef.current };
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (
      prefersReduced ||
      (Math.abs(targetRgb.r - startRgb.r) < 1 &&
        Math.abs(targetRgb.g - startRgb.g) < 1 &&
        Math.abs(targetRgb.b - startRgb.b) < 1)
    ) {
      currentRgbRef.current = targetRgb;
      animatedTokensRef.current = buildAccentTokens(targetRgb);
      if (accentHex === DEFAULT_ACCENT_HEX) {
        clearAccentCssTokens();
      } else {
        applyAccentCssTokens(targetRgb);
      }
      return;
    }

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const duration = 300;
    const startTime = performance.now();

    const step = (now) => {
      const raw = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - raw, 3);
      const blended = mixRgb(startRgb, targetRgb, eased);
      currentRgbRef.current = blended;
      animatedTokensRef.current = buildAccentTokens(blended);
      applyAccentCssTokens(blended);

      if (raw < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = 0;
        currentRgbRef.current = targetRgb;
        animatedTokensRef.current = buildAccentTokens(targetRgb);
        if (accentHex === DEFAULT_ACCENT_HEX) {
          clearAccentCssTokens();
        } else {
          applyAccentCssTokens(targetRgb);
        }
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [accentHex]);

  const setAccentColor = useCallback((nextHex) => {
    const normalized = normalizeHex(nextHex);
    if (!normalized) return;
    setAccentHexState(normalized);
    try {
      if (normalized === DEFAULT_ACCENT_HEX) {
        window.localStorage.removeItem(ACCENT_STORAGE_KEY);
      } else {
        window.localStorage.setItem(ACCENT_STORAGE_KEY, normalized);
      }
    } catch {
      // Selected accent still applies for current page
    }
  }, []);

  const resetAccentColor = useCallback(() => {
    setAccentColor(DEFAULT_ACCENT_HEX);
  }, [setAccentColor]);

  const activePreset = useMemo(() => getPresetByHex(accentHex), [accentHex]);

  const value = useMemo(
    () => ({
      accentHex,
      activePreset,
      isDefault: accentHex === DEFAULT_ACCENT_HEX,
      presets: THEME_COLOR_PRESETS,
      animatedTokensRef,
      setAccentColor,
      resetAccentColor,
    }),
    [accentHex, activePreset, setAccentColor, resetAccentColor],
  );

  return <ThemeColorContext.Provider value={value}>{children}</ThemeColorContext.Provider>;
}

export function useThemeColor() {
  const ctx = useContext(ThemeColorContext);
  if (!ctx) {
    throw new Error('useThemeColor must be used within a ThemeColorProvider');
  }
  return ctx;
}
