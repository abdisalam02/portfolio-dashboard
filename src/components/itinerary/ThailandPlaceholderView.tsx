"use client";

import { useState } from "react";
import {
  FiCalendar,
  FiCheckCircle,
  FiArrowUpRight,
  FiExternalLink,
  FiMapPin,
  FiShield,
} from "react-icons/fi";
import { chinaItineraryData } from "@/data/chinaItineraryData";
import ItineraryImage from "./ItineraryImage";

/**
 * Part 2 Thailand view displaying all 4 booked stays (Krabi Town, Koh Ngai,
 * Ao Nang, Naiyang Beach Phuket), entry rules, and Phuket to Oslo return flight.
 */
export default function ThailandPlaceholderView() {
  const { part2ThailandPlaceholder } = chinaItineraryData;
  const [idx, setIdx] = useState(0);
  const photos = part2ThailandPlaceholder.heroImages;
  const safeIdx = Math.min(idx, photos.length - 1);
  const stays = part2ThailandPlaceholder.stays || [];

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
              All 4 Stays Booked (9/9n)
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
            <span>Inbound Transition (Sat Jan 23)</span>
          </div>
          <p className="mt-2 text-sm font-medium text-[var(--it-ink)]">
            {part2ThailandPlaceholder.inboundTarget}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--it-muted)]">
            {part2ThailandPlaceholder.note}
          </p>
        </div>
      </div>

      {stays.length > 0 ? (
        <section aria-label="Thailand Stays" className="space-y-2.5">
          <h2 className="text-lg font-semibold text-[var(--it-ink)]">
            All Booked Stays (9/9 Nights)
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stays.map((stay) => (
              <article
                key={stay.id}
                className="flex flex-col justify-between rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] p-4"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--it-muted)]">
                      {stay.dateRange} ({stay.nights})
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        stay.status === "booked"
                          ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                          : "bg-[var(--it-soft)] text-[var(--it-accent-deep)]"
                      }`}
                    >
                      {stay.status === "booked" ? "Booked" : "Pending"}
                    </span>
                  </div>

                  <div>
                    <p className="flex items-center gap-1 text-xs font-medium text-[var(--it-accent-deep)]">
                      <FiMapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{stay.location}</span>
                    </p>
                    <h3 className="mt-0.5 text-base font-semibold text-[var(--it-ink)]">
                      {stay.hotelName}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--it-muted)]">
                      {stay.address}
                    </p>
                  </div>
                </div>

                <div className="mt-3 space-y-2 border-t border-[var(--it-border)] pt-3 text-xs">
                  <p className="font-medium text-[var(--it-ink)]">
                    Next hop: {stay.transitNote}
                  </p>
                  <p className="rounded-[12px] bg-[var(--it-bg)] p-2.5 leading-relaxed text-[var(--it-muted)]">
                    {stay.tip}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section
        aria-label="Thailand entry and legal checklist"
        className="rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--it-accent-deep)]">
            <FiShield className="h-4 w-4" aria-hidden="true" />
            <span>THAILAND ENTRY &amp; LEGAL CHECK (NORWEGIAN PASSPORT)</span>
          </div>
          <a
            href="https://tdac.immigration.go.th"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1 rounded-full bg-[var(--it-soft)] px-3 py-1 text-xs font-medium text-[var(--it-accent-deep)] hover:underline"
          >
            <span>Free TDAC portal</span>
            <FiExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-3 grid gap-2.5 text-xs sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[12px] bg-[var(--it-bg)] p-3">
            <p className="font-semibold text-[var(--it-ink)]">30-day visa exemption</p>
            <p className="mt-1 leading-relaxed text-[var(--it-muted)]">
              Ordinary Norwegian passport only (6m+ validity). Reverted from 60d to 30d in Sep 2026; 9 nights fits easily.
            </p>
          </div>
          <div className="rounded-[12px] bg-[var(--it-bg)] p-3">
            <p className="font-semibold text-[var(--it-ink)]">Mandatory TDAC (Jan 20–22)</p>
            <p className="mt-1 leading-relaxed text-[var(--it-muted)]">
              Submit free within 72h before Sat Jan 23 KBV arrival and save the QR email. Skip paid agency sites.
            </p>
          </div>
          <div className="rounded-[12px] bg-[var(--it-bg)] p-3">
            <p className="font-semibold text-[var(--it-ink)]">Ticket &amp; funds proof</p>
            <p className="mt-1 leading-relaxed text-[var(--it-muted)]">
              Keep HKT to OSL (Feb 1) return PDF and be able to show 20,000 THB equivalent if requested at immigration.
            </p>
          </div>
          <div className="rounded-[12px] bg-[#FCEEE8] p-3">
            <p className="font-semibold text-[#B94122]">Strict vape / e-cig ban</p>
            <p className="mt-1 leading-relaxed text-[var(--it-ink)]">
              No vapes, pods, or IQOS in luggage or carry-on. Possession or import triggers confiscation and heavy fines.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
