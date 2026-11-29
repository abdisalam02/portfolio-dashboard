"use client";

import { useEffect, useRef, useState } from "react";
import { FiCheck, FiSliders, FiX } from "react-icons/fi";
import { ITINERARY_THEMES, ItineraryTheme } from "@/data/itineraryThemes";

interface ThemePickerPopoverProps {
  activeTheme: ItineraryTheme;
  onSelectTheme: (themeId: string) => void;
}

/**
 * Compact header trigger + clean 10-palette Wada Sanzo swatch picker.
 * Lets the user compare 10 non-neon color combinations live before locking one.
 */
export default function ThemePickerPopover({
  activeTheme,
  onSelectTheme,
}: ThemePickerPopoverProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onMouseDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`Choose color theme (current: ${activeTheme.name})`}
        className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-[var(--it-border)] bg-[var(--it-surface)] px-2.5 text-xs font-medium text-[var(--it-ink)] transition-colors hover:bg-[var(--it-soft)] sm:px-3"
      >
        <span className="flex items-center -space-x-1" aria-hidden="true">
          <span
            className="h-3.5 w-3.5 rounded-full border border-white"
            style={{ backgroundColor: activeTheme.bg }}
          />
          <span
            className="h-3.5 w-3.5 rounded-full border border-white"
            style={{ backgroundColor: activeTheme.ink }}
          />
          <span
            className="h-3.5 w-3.5 rounded-full border border-white"
            style={{ backgroundColor: activeTheme.accent }}
          />
        </span>
        <span className="hidden md:inline">{activeTheme.name}</span>
        <FiSliders className="h-3.5 w-3.5 text-[var(--it-muted)] md:hidden" aria-hidden="true" />
      </button>

      {open ? (
        <div
          role="dialog"
          aria-label="Choose Wada Sanzo itinerary theme"
          className="fixed inset-x-3 top-14 z-50 rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] p-3.5 shadow-sm sm:absolute sm:inset-x-auto sm:right-0 sm:top-11 sm:w-96 sm:p-4"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[var(--it-ink)]">
                Wada Sanzo Color Themes
              </p>
              <p className="text-[11px] text-[var(--it-muted)]">
                Pick a combo to test across all pages, tabs, and timelines
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close theme picker"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--it-soft)] text-[var(--it-ink)] hover:opacity-80"
            >
              <FiX className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid max-h-[65dvh] grid-cols-1 gap-1.5 overflow-y-auto pr-0.5 sm:grid-cols-2">
            {ITINERARY_THEMES.map((theme) => {
              const selected = theme.id === activeTheme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => onSelectTheme(theme.id)}
                  className={`flex items-start gap-2.5 rounded-[14px] border p-2.5 text-left transition-colors ${
                    selected
                      ? "border-[var(--it-ink)] bg-[var(--it-soft)]"
                      : "border-[var(--it-border)] bg-[var(--it-surface)] hover:bg-[var(--it-bg)]"
                  }`}
                >
                  {/* Mini 3-chip Wada Sanzo swatch block */}
                  <div
                    className="flex h-10 w-10 shrink-0 flex-col overflow-hidden rounded-[10px] border border-black/10"
                    aria-hidden="true"
                  >
                    <span
                      className="h-3.5 w-full"
                      style={{ backgroundColor: theme.bg }}
                    />
                    <div className="flex flex-1">
                      <span
                        className="w-1/2"
                        style={{ backgroundColor: theme.ink }}
                      />
                      <span
                        className="w-1/2"
                        style={{ backgroundColor: theme.accent }}
                      />
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-medium text-[var(--it-muted)]">
                        {theme.label} / {theme.wadaRef}
                      </span>
                      {selected ? (
                        <FiCheck
                          className="h-3.5 w-3.5 shrink-0 text-[var(--it-accent-deep)]"
                          aria-hidden="true"
                        />
                      ) : null}
                    </div>
                    <p className="truncate text-xs font-semibold text-[var(--it-ink)]">
                      {theme.name}
                    </p>
                    <p className="truncate text-[10px] text-[var(--it-muted)]">
                      {theme.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
