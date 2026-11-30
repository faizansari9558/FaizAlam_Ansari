import { Check } from 'lucide-react';
import { getReadableButtonText, hexToRgb } from './themeColors';

export default function ColorSwatch({ name, hex, selected, onSelect, style, sizeClass = 'size-8' }) {
  const checkColor = getReadableButtonText(hexToRgb(hex));

  return (
    <button
      type="button"
      onClick={() => onSelect(hex)}
      style={{
        ...style,
        backgroundColor: hex,
        boxShadow: selected
          ? `0 0 0 2px var(--surface), 0 0 0 4px ${hex}, 0 0 18px ${hex}88`
          : `0 2px 10px -2px ${hex}55`,
      }}
      aria-label={`${name} theme colour (${hex})`}
      aria-pressed={selected}
      title={`${name} · ${hex}`}
      className={`${sizeClass} rounded-full inline-flex items-center justify-center border border-white/25 cursor-pointer transition-transform duration-200 hover:scale-115 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent-bright)]`}
    >
      {selected && (
        <Check
          className="size-4 stroke-[3] transition-transform duration-150 scale-100"
          style={{ color: checkColor }}
          aria-hidden="true"
        />
      )}
    </button>
  );
}

