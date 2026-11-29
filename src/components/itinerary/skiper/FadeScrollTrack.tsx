"use client";

import { useRef, useState, useEffect, useCallback, ReactNode } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface FadeScrollTrackProps {
  children: ReactNode;
  className?: string;
  showArrows?: boolean;
  showIndicator?: boolean;
  ariaLabel?: string;
}

/**
 * Skiper87-inspired horizontal scroll container that hides native scrollbars
 * and renders a slim, cleanly separated scroll progress track underneath.
 */
export default function FadeScrollTrack({
  children,
  className = "",
  showArrows = false,
  showIndicator = true,
  ariaLabel,
}: FadeScrollTrackProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState(false);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);
  const [thumbLeftPct, setThumbLeftPct] = useState(0);
  const [thumbWidthPct, setThumbWidthPct] = useState(35);

  const syncScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll <= 4) {
      setCanScroll(false);
      setCanLeft(false);
      setCanRight(false);
      return;
    }
    setCanScroll(true);
    setCanLeft(scrollLeft > 4);
    setCanRight(scrollLeft < maxScroll - 4);
    const widthRatio = Math.max(18, Math.min(85, (clientWidth / scrollWidth) * 100));
    const progress = scrollLeft / maxScroll;
    setThumbWidthPct(widthRatio);
    setThumbLeftPct(progress * (100 - widthRatio));
  }, []);

  useEffect(() => {
    syncScroll();
    const el = scrollRef.current;
    if (!el) return;
    const ro = new ResizeObserver(syncScroll);
    ro.observe(el);
    window.addEventListener("resize", syncScroll);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", syncScroll);
    };
  }, [syncScroll, children]);

  const scrollByAmount = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(240, el.clientWidth * 0.65), behavior: "smooth" });
  };

  return (
    <div className="relative w-full min-w-0">
      <div className="relative">
        <div
          ref={scrollRef}
          onScroll={syncScroll}
          aria-label={ariaLabel}
          className={`itinerary-scroll-hide flex overflow-x-auto scroll-smooth ${className}`}
        >
          {children}
        </div>

        {showArrows && canLeft ? (
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label="Scroll left"
            className="hidden sm:flex absolute left-1 top-1/2 z-10 h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
          >
            <FiChevronLeft className="h-4 w-4" />
          </button>
        ) : null}

        {showArrows && canRight ? (
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label="Scroll right"
            className="hidden sm:flex absolute right-1 top-1/2 z-10 h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
          >
            <FiChevronRight className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {showIndicator && canScroll ? (
        <div className="mt-2 px-1" aria-hidden="true">
          <div className="relative h-1 w-full overflow-hidden rounded-full bg-[var(--it-track)]">
            <div
              className="absolute top-0 h-full rounded-full bg-[var(--it-muted)] opacity-55 transition-[left,width] duration-150"
              style={{
                left: `${thumbLeftPct}%`,
                width: `${thumbWidthPct}%`,
              }}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
