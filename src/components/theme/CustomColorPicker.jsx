import { Pipette } from 'lucide-react';
import { getReadableButtonText, hexToRgb } from './themeColors';

export default function CustomColorPicker({ value, isCustom, onChange }) {
  const iconColor = getReadableButtonText(hexToRgb(value));

  return (
    <label
      className="group relative size-12 rounded-full inline-flex items-center justify-center cursor-pointer border-2 border-white/40 transition-transform duration-200 hover:scale-105 focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-[var(--accent-bright)]"
      style={{
        backgroundColor: value,
        boxShadow: isCustom
          ? `0 0 0 2px var(--surface), 0 0 0 4px ${value}, 0 0 22px ${value}88`
          : `0 6px 18px -4px ${value}77`,
      }}
      title={`Pick custom accent colour (current: ${value})`}
    >
      <input
        type="color"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Choose custom accent colour"
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer rounded-full"
      />
      <Pipette
        className="size-4.5 transition-transform duration-200 group-hover:scale-110"
        style={{ color: iconColor }}
        aria-hidden="true"
      />
    </label>
  );
}
