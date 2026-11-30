export const ACCENT_STORAGE_KEY = 'faiz-accent-color';
export const DEFAULT_ACCENT_HEX = '#7C3AED';

export const THEME_COLOR_PRESETS = [
  { id: 'purple', name: 'Purple', hex: '#7C3AED' },
  { id: 'indigo', name: 'Indigo', hex: '#6366F1' },
  { id: 'blue', name: 'Blue', hex: '#3B82F6' },
  { id: 'cyan', name: 'Cyan', hex: '#06B6D4' },
  { id: 'green', name: 'Green', hex: '#10B981' },
  { id: 'emerald', name: 'Emerald', hex: '#059669' },
  { id: 'yellow', name: 'Yellow', hex: '#EAB308' },
  { id: 'amber', name: 'Amber', hex: '#F59E0B' },
  { id: 'orange', name: 'Orange', hex: '#F97316' },
  { id: 'red', name: 'Red', hex: '#EF4444' },
  { id: 'rose', name: 'Rose', hex: '#F43F5E' },
  { id: 'pink', name: 'Pink', hex: '#EC4899' },
];

export function normalizeHex(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  const match = /^#?([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/.exec(trimmed);
  if (!match) return null;
  let raw = match[1].toUpperCase();
  if (raw.length === 3) {
    raw = raw
      .split('')
      .map((ch) => ch + ch)
      .join('');
  }
  return `#${raw}`;
}

export function hexToRgb(hex) {
  const normalized = normalizeHex(hex) || DEFAULT_ACCENT_HEX;
  const int = parseInt(normalized.slice(1), 16);
  return {
    r: (int >> 16) & 255,
    g: (int >> 8) & 255,
    b: int & 255,
  };
}

export function rgbToHex({ r, g, b }) {
  const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((n) => n.toString(16).padStart(2, '0').toUpperCase())
      .join('')
  );
}

export function mixRgb(a, b, t) {
  return {
    r: a.r + (b.r - a.r) * t,
    g: a.g + (b.g - a.g) * t,
    b: a.b + (b.b - a.b) * t,
  };
}

export function rgbToHsl({ r, g, b }) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

function relativeLuminance({ r, g, b }) {
  const toLinear = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function getReadableButtonText(rgb) {
  return relativeLuminance(rgb) > 0.44 ? '#161124' : '#ffffff';
}

export function buildAccentTokens(rgb) {
  const white = { r: 255, g: 255, b: 255 };
  const darkBase = { r: 20, g: 16, b: 32 };
  const lightCanvas = { r: 247, g: 246, b: 251 };
  const darkCanvas = { r: 18, g: 16, b: 27 };

  const lum = relativeLuminance(rgb);

  // Dark-mode accent tokens stay vivid against #09080f
  const accentDark = lum < 0.14 ? mixRgb(rgb, white, 0.28) : mixRgb(rgb, white, 0.14);
  const accentBrightDark = lum > 0.58 ? mixRgb(rgb, white, 0.22) : mixRgb(rgb, white, 0.48);
  const accentSoftDark = mixRgb(rgb, darkCanvas, 0.82);

  // Light-mode accent tokens deepen slightly if bright (e.g. Yellow/Cyan) so text remains legible
  const lightDeepen = lum > 0.36 ? 0.38 : lum > 0.2 ? 0.24 : 0.14;
  const accentLight = mixRgb(rgb, darkBase, lightDeepen);
  const accentBrightLight = accentLight;
  const accentSoftLight = mixRgb(rgb, lightCanvas, 0.86);

  const buttonLight = lum > 0.52 ? mixRgb(rgb, darkBase, 0.22) : rgb;
  const buttonDark = rgb;

  const deepRgb = mixRgb(rgb, darkBase, 0.34);
  const glowBrightRgb = mixRgb(rgb, white, 0.38);
  const hsl = rgbToHsl(rgb);

  return {
    baseRgb: rgb,
    accentDark,
    accentLight,
    accentBrightDark,
    accentBrightLight,
    accentSoftDark,
    accentSoftLight,
    buttonDark,
    buttonLight,
    buttonTextDark: getReadableButtonText(buttonDark),
    buttonTextLight: getReadableButtonText(buttonLight),
    deepRgb,
    glowBrightRgb,
    hue: hsl.h,
  };
}

export function applyAccentCssTokens(rgb) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const t = buildAccentTokens(rgb);

  const toRgbTuple = (c) => `${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)}`;

  root.style.setProperty('--accent-light', rgbToHex(t.accentLight));
  root.style.setProperty('--accent-dark', rgbToHex(t.accentDark));
  root.style.setProperty('--accent-bright-light', rgbToHex(t.accentBrightLight));
  root.style.setProperty('--accent-bright-dark', rgbToHex(t.accentBrightDark));
  root.style.setProperty('--accent-soft-light', rgbToHex(t.accentSoftLight));
  root.style.setProperty('--accent-soft-dark', rgbToHex(t.accentSoftDark));
  root.style.setProperty('--button-light', rgbToHex(t.buttonLight));
  root.style.setProperty('--button-dark', rgbToHex(t.buttonDark));
  root.style.setProperty('--button-text-light', t.buttonTextLight);
  root.style.setProperty('--button-text-dark', t.buttonTextDark);

  root.style.setProperty('--accent-rgb', toRgbTuple(t.baseRgb));
  root.style.setProperty('--accent-bright-rgb', toRgbTuple(t.glowBrightRgb));
  root.style.setProperty('--accent-deep-rgb', toRgbTuple(t.deepRgb));
  root.style.setProperty('--accent-light-rgb', toRgbTuple(t.accentLight));
}

export function clearAccentCssTokens() {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  [
    '--accent-light',
    '--accent-dark',
    '--accent-bright-light',
    '--accent-bright-dark',
    '--accent-soft-light',
    '--accent-soft-dark',
    '--button-light',
    '--button-dark',
    '--button-text-light',
    '--button-text-dark',
    '--accent-rgb',
    '--accent-bright-rgb',
    '--accent-deep-rgb',
    '--accent-light-rgb',
  ].forEach((prop) => root.style.removeProperty(prop));
}

export function getStoredAccentHex() {
  if (typeof window === 'undefined') return DEFAULT_ACCENT_HEX;
  try {
    const saved = window.localStorage.getItem(ACCENT_STORAGE_KEY);
    return normalizeHex(saved) || DEFAULT_ACCENT_HEX;
  } catch {
    return DEFAULT_ACCENT_HEX;
  }
}

export function getPresetByHex(hex) {
  const normalized = normalizeHex(hex);
  if (!normalized) return null;
  return THEME_COLOR_PRESETS.find((preset) => preset.hex === normalized) || null;
}
