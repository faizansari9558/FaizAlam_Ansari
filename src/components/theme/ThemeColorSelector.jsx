import { useEffect, useId, useRef, useState } from 'react';
import { Palette, RotateCcw, X } from 'lucide-react';
import ColorSwatch from './ColorSwatch';
import CustomColorPicker from './CustomColorPicker';
import { useThemeColor } from './ThemeColorProvider';

export default function ThemeColorSelector() {
  const {
    accentHex,
    activePreset,
    isDefault,
    presets,
    setAccentColor,
    resetAccentColor,
  } = useThemeColor();

  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [open]);

  const handleSelectPreset = (hex) => {
    setAccentColor(hex);
    setOpen(false);
  };

  // Arrange all 12 preset swatches along a true geometric circle around the custom picker core
  const ringRadius = 82;

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-haspopup="dialog"
        aria-label={`Customize theme colour (current: ${activePreset ? activePreset.name : accentHex})`}
        className="inline-flex items-center gap-1.5 min-h-11 px-3 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] text-xs sm:text-sm font-semibold hover:border-[var(--accent-bright)] transition-colors cursor-pointer"
      >
        <span
          className="size-3.5 rounded-full border border-white/30 shrink-0 transition-colors duration-200"
          style={{
            backgroundColor: accentHex,
            boxShadow: `0 0 10px ${accentHex}88`,
          }}
          aria-hidden="true"
        />
        <Palette className="size-4 text-[var(--accent-bright)] sm:hidden" aria-hidden="true" />
        <span className="hidden md:inline">Theme</span>
      </button>

      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label="Theme colour selector"
          className="fixed sm:absolute right-4 sm:right-0 top-[4.6rem] sm:top-[calc(100%+0.6rem)] z-50 w-[min(calc(100vw-2rem),19.5rem)] rounded-3xl border border-[var(--line)] bg-[var(--surface)]/95 backdrop-blur-xl text-[var(--text)] shadow-[0_24px_56px_-12px_rgba(6,4,18,0.55)] p-4 sm:p-5"
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="min-w-0">
              <p className="text-[0.68rem] font-bold tracking-[0.12em] uppercase text-[var(--accent-bright)] m-0">
                Accent palette
              </p>
              <p className="text-sm font-bold text-[var(--text)] m-0 truncate">
                {activePreset ? activePreset.name : 'Custom colour'}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {!isDefault && (
                <button
                  type="button"
                  onClick={resetAccentColor}
                  aria-label="Reset accent colour to default purple"
                  title="Reset to Purple"
                  className="inline-flex items-center gap-1 px-2.5 min-h-8 rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] text-xs font-semibold text-[var(--muted)] hover:text-[var(--accent-bright)] hover:border-[var(--accent)] cursor-pointer transition-colors"
                >
                  <RotateCcw className="size-3" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close theme colour selector"
                className="inline-flex items-center justify-center size-8 rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--accent)] cursor-pointer transition-colors"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Circular ring of 12 swatches surrounding the custom colour picker hub */}
          <div className="relative mx-auto my-2 size-[13.5rem] flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full border border-dashed border-[var(--line)]/80 pointer-events-none"
            />

            {presets.map((preset, index) => {
              const angleRad = ((index * (360 / presets.length) - 90) * Math.PI) / 180;
              const x = Math.cos(angleRad) * ringRadius;
              const y = Math.sin(angleRad) * ringRadius;
              return (
                <ColorSwatch
                  key={preset.id}
                  name={preset.name}
                  hex={preset.hex}
                  selected={accentHex === preset.hex}
                  onSelect={handleSelectPreset}
                  sizeClass="size-8"
                  style={{
                    position: 'absolute',
                    left: `calc(50% + ${x.toFixed(1)}px - 1rem)`,
                    top: `calc(50% + ${y.toFixed(1)}px - 1rem)`,
                  }}
                />
              );
            })}

            <div className="relative z-10 flex flex-col items-center justify-center">
              <CustomColorPicker
                value={accentHex}
                isCustom={!activePreset}
                onChange={setAccentColor}
              />
            </div>
          </div>

          {/* Selected HEX readout + custom picker hint */}
          <div className="mt-2 pt-3 border-t border-[var(--line)] flex items-center justify-between gap-2 text-xs">
            <span className="text-[var(--muted)] font-medium">
              Tap centre pipette for custom
            </span>
            <code className="px-2.5 py-1 rounded-full bg-[var(--surface-elevated)] border border-[var(--line)] font-mono font-bold text-[var(--accent-bright)]">
              {accentHex}
            </code>
          </div>
        </div>
      )}
    </div>
  );
}

