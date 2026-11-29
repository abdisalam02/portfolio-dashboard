"use client";

import { useState } from "react";
import { FiCalendar, FiCheckCircle, FiArrowUpRight } from "react-icons/fi";
import { chinaItineraryData } from "@/data/chinaItineraryData";
import ItineraryImage from "./ItineraryImage";

/**
 * Clean Part 2 Thailand placeholder in Wada #077 Citron Lime & Charcoal
 * displaying anchor transition dates and booked Phuket (HKT) -> Oslo (OSL) return.
 */
export default function ThailandPlaceholderView() {
  const { part2ThailandPlaceholder } = chinaItineraryData;
  const [idx, setIdx] = useState(0);
  const photos = part2ThailandPlaceholder.heroImages;
  const safeIdx = Math.min(idx, photos.length - 1);

  return (
    <div className="space-y-5">
      <section className="rounded-[20px] bg-[var(--it-ink)] p-3 text-white sm:p-5">
        <div className="relative overflow-hidden rounded-[20px] bg-black/25">
          <ItineraryImage
            src={photos[safeIdx]}
            alt="Southern Thailand Coast"
            aspectClass="aspect-[4/3] sm:aspect-[21/8]"
            radiusClass="rounded-[20px]"
            priority
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(16,16,16,0.88) 0%, rgba(16,16,16,0.18) 55%, rgba(16,16,16,0.12) 100%)",
            }}
          />

          <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between">
            <span className="rounded-full bg-[var(--it-accent)] px-3 py-1 text-xs font-semibold text-[var(--it-accent-fg)]">
              Planning in Progress
            </span>
            <button
              type="button"
              onClick={() => setIdx((i) => (i + 1) % photos.length)}
              aria-label="Next Thailand photo"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
            >
              <FiArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="absolute bottom-4 left-4 right-4 sm:left-6">
            <p className="text-xs font-medium text-white/80">
              {part2ThailandPlaceholder.dateRange} ({part2ThailandPlaceholder.nights} Nights)
            </p>
            <h1 className="mt-0.5 text-3xl font-semibold text-white sm:text-4xl">
              Thailand Part 2
            </h1>
          </div>
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-[20px] border border-[var(--it-border)] bg-[var(--it-soft)] p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--it-accent-deep)]">
            <FiCheckCircle className="h-4 w-4" aria-hidden="true" />
            <span>BOOKED RETURN FLIGHT</span>
          </div>
          <p className="mt-2 text-lg font-semibold text-[var(--it-ink)]">
            {part2ThailandPlaceholder.bookedReturnFlight.route}
          </p>
          <p className="mt-0.5 text-xs text-[var(--it-muted)]">
            {part2ThailandPlaceholder.bookedReturnFlight.date}
          </p>
        </div>

        <div className="rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--it-ink)]">
            <FiCalendar className="h-4 w-4 text-[var(--it-accent-deep)]" aria-hidden="true" />
            <span>Inbound Transition</span>
          </div>
          <p className="mt-2 text-sm font-medium text-[var(--it-ink)]">
            {part2ThailandPlaceholder.inboundTarget}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--it-muted)]">
            {part2ThailandPlaceholder.note}
          </p>
        </div>
      </div>
    </div>
  );
}
