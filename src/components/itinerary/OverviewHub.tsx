"use client";

import { useState, useMemo } from "react";
import { FiArrowUpRight, FiCompass } from "react-icons/fi";
import { MdFlight } from "react-icons/md";
import {
  chinaItineraryData,
  RegionId,
  TabId,
  TimelineStep,
} from "@/data/chinaItineraryData";
import ItineraryImage from "./ItineraryImage";
import PhotoCard from "./PhotoCard";
import { DetailTarget } from "./SpotDetailSheet";
import TripReadinessCard from "./TripReadinessCard";
import ExpandGalleryRow from "./skiper/ExpandGalleryRow";
import FadeScrollTrack from "./skiper/FadeScrollTrack";

interface OverviewHubProps {
  onSelectTab: (tab: TabId) => void;
  onOpenDetail: (target: DetailTarget) => void;
  visitedIds: string[];
  checkedIds: string[];
  onToggleCheck: (id: string) => void;
}

/**
 * Image-heavy Overview modeled directly after Image 1 (charcoal & citron-lime hero card
 * with thumbnail strip) and Image 3 (asymmetric big-image bento + flight & sun-arc widgets).
 */
export default function OverviewHub({
  onSelectTab,
  onOpenDetail,
  visitedIds,
  checkedIds,
  onToggleCheck,
}: OverviewHubProps) {
  const { regions, days, part2ThailandPlaceholder, meta } = chinaItineraryData;
  const [heroIdx, setHeroIdx] = useState(0);
  const [bentoRegionId, setBentoRegionId] = useState<RegionId>("chengdu");

  const heroItems = useMemo(
    () => [
      {
        regionId: "chengdu" as RegionId,
        label: "Chengdu",
        zh: "成都",
        sub: "3 Nights / Pandas & Neon Towers",
        src: regions[0].heroImages[0],
      },
      {
        regionId: "chongqing" as RegionId,
        label: "Chongqing",
        zh: "重庆",
        sub: "3 Nights / 8D Skyline & Wulong",
        src: regions[1].heroImages[0],
      },
      {
        regionId: "yunnan" as RegionId,
        label: "Yunnan",
        zh: "云南",
        sub: "5 Nights / Snow Peaks & TLG Gorge",
        src: regions[2].heroImages[0],
      },
    ],
    [regions]
  );

  const activeHero = heroItems[heroIdx] || heroItems[0];
  const bentoRegion =
    regions.find((r) => r.id === bentoRegionId) || regions[0];

  const featuredSteps = useMemo(() => {
    const picked: { regionName: string; step: TimelineStep }[] = [];
    for (const day of days) {
      const reg = regions.find((r) => r.id === day.regionId);
      for (const step of day.steps) {
        if (step.stepType === "sight" && !step.isOptional) {
          picked.push({ regionName: reg?.name || "", step });
        }
      }
    }
    return picked.slice(0, 8);
  }, [days, regions]);

  const desktopPanels = [
    ...regions.map((region) => ({
      id: region.id,
      title: `${region.name} (${region.chineseName})`,
      subtitle: `${region.dateRange} / ${region.nights}n`,
      badgeText: region.weather.tempRangeC,
      image: region.heroImages[0],
      onClick: () => onSelectTab(region.id),
    })),
    {
      id: "thailand",
      title: "Thailand Part 2",
      subtitle: part2ThailandPlaceholder.dateRange,
      badgeText: `${part2ThailandPlaceholder.nights} Nights / 4/4 Booked`,
      image: part2ThailandPlaceholder.heroImages[0],
      onClick: () => onSelectTab("thailand"),
    },
  ];

  return (
    <div className="space-y-6">
      <TripReadinessCard
        checkedIds={checkedIds}
        onToggleCheck={onToggleCheck}
        onOpenBookings={() => onSelectTab("bookings")}
      />

      {/* IMAGE 1: Deep Ink Hero Showcase + Accent Circular Action + Thumb Strip */}
      <section className="rounded-[20px] bg-[var(--it-ink)] p-3 text-white sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <div>
            <p className="text-xs font-medium text-white/70">
              {meta.dateRange}
            </p>
            <h1 className="mt-0.5 text-2xl font-semibold text-white sm:text-4xl">
              China Winter Run
            </h1>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab("bookings")}
            aria-label="Open bookings and checklist"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--it-accent)] text-[var(--it-accent-fg)] transition-transform hover:scale-105"
          >
            <FiArrowUpRight className="h-5 w-5" />
          </button>
        </div>

        {/* Hero Photo Card */}
        <div className="relative overflow-hidden rounded-[20px] bg-black/25">
          <ItineraryImage
            src={activeHero.src}
            alt={activeHero.label}
            aspectClass="aspect-[16/10] sm:aspect-[21/8]"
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

          <div className="absolute left-3.5 top-3.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white">
              <span className="h-2 w-2 rounded-full bg-[var(--it-accent)] ring-1 ring-white/50" />
              {meta.totalChinaNights} Nights / 30d Visa-Free (NO)
            </span>
          </div>

          <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-end justify-between gap-3 sm:bottom-5 sm:left-5 sm:right-5">
            <div>
              <p className="text-xs font-medium text-white/80">
                {activeHero.sub}
              </p>
              <button
                type="button"
                onClick={() => onSelectTab(activeHero.regionId)}
                className="mt-0.5 text-left text-2xl font-semibold text-white hover:opacity-85 sm:text-3xl"
              >
                {activeHero.label} ({activeHero.zh})
              </button>
            </div>

            {/* Image 1 Bottom Thumbnail Strip */}
            <div className="flex items-center gap-2">
              {heroItems.map((item, idx) => (
                <button
                  key={item.regionId}
                  type="button"
                  onClick={() => setHeroIdx(idx)}
                  className={`relative h-12 w-16 overflow-hidden rounded-[12px] border-2 transition-all sm:h-14 sm:w-20 ${
                    idx === heroIdx
                      ? "border-[var(--it-accent)] ring-1 ring-white/40"
                      : "border-white/25 opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.label}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
              <button
                type="button"
                onClick={() => onSelectTab(activeHero.regionId)}
                className="flex h-12 items-center justify-center rounded-[12px] bg-[var(--it-accent)] px-3 text-xs font-semibold text-[var(--it-accent-fg)] hover:opacity-90 sm:h-14"
              >
                Open
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* IMAGE 3: Big Image Asymmetric Bento Grid (7 cols photo + 5 cols flight & sun-arc cards) */}
      <section aria-label="Trip Snapshot Bento" className="grid gap-3 md:grid-cols-12">
        {/* Left: Giant Photo Showcase */}
        <div
          onClick={() => onSelectTab(bentoRegion.id)}
          className="group relative cursor-pointer overflow-hidden rounded-[20px] bg-[var(--it-ink)] md:col-span-7"
        >
          <ItineraryImage
            src={bentoRegion.heroImages[1] || bentoRegion.heroImage}
            alt={bentoRegion.name}
            aspectClass="aspect-[4/3] md:h-full md:aspect-auto"
            radiusClass="rounded-[20px]"
            className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(16,16,16,0.86) 0%, rgba(16,16,16,0.12) 55%, rgba(16,16,16,0.15) 100%)",
            }}
          />

          <div
            className="absolute left-3.5 right-3.5 top-3.5 flex flex-wrap items-center justify-between gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-1.5">
              {regions.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setBentoRegionId(r.id)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    bentoRegionId === r.id
                      ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                      : "bg-black/65 text-white hover:bg-black/85"
                  }`}
                >
                  {r.name}
                </button>
              ))}
            </div>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--it-surface)] text-[var(--it-ink)]">
              <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-xs font-medium text-white/80">
              {bentoRegion.dateRange} / {bentoRegion.baseNeighborhood}
            </p>
            <h2 className="mt-0.5 text-2xl font-semibold text-white sm:text-3xl">
              {bentoRegion.name} ({bentoRegion.chineseName})
            </h2>
          </div>
        </div>

        {/* Right: Stacked Flight & Daylight Arc Cards (Image 3) */}
        <div className="grid gap-3 md:col-span-5">
          {/* Top Card: Flight & Exit Anchor */}
          <button
            type="button"
            onClick={() => onSelectTab("bookings")}
            className="flex flex-col justify-between rounded-[20px] border border-[var(--it-border)] bg-[var(--it-soft)] p-4 text-left transition-colors hover:border-[var(--it-ink)] sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[var(--it-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--it-ink)]">
                China Entry to Exit ({meta.totalChinaNights}n)
              </span>
              <span className="text-xs font-medium text-[var(--it-accent-deep)]">
                {chinaItineraryData.bookByDeadlines.length} Deadlines
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2">
              <span className="text-2xl font-semibold text-[var(--it-ink)] sm:text-3xl">
                TFU
              </span>
              <div className="flex flex-1 items-center justify-center gap-1.5 px-2 text-[var(--it-accent-deep)]">
                <span className="h-px flex-1 border-t border-dashed border-[var(--it-accent-deep)] opacity-50" />
                <MdFlight className="h-5 w-5 shrink-0 rotate-90" aria-hidden="true" />
                <span className="h-px flex-1 border-t border-dashed border-[var(--it-accent-deep)] opacity-50" />
              </div>
              <span className="text-2xl font-semibold text-[var(--it-ink)] sm:text-3xl">
                KMG
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-[var(--it-muted)]">
              <span>In: Jan 12, 13:55</span>
              <span>Out: Jan 23, ~13:00 (KBV)</span>
            </div>
          </button>

          {/* Bottom Card: Weather & SVG Daylight Arc */}
          <div className="flex flex-col justify-between rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[var(--it-muted)]">
                {bentoRegion.name} January Sky
              </span>
              <span className="rounded-full bg-[var(--it-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--it-accent-deep)]">
                {bentoRegion.weather.conditions.split(",")[0]}
              </span>
            </div>

            <div className="my-2">
              <svg
                aria-hidden="true"
                viewBox="0 0 220 58"
                className="h-14 w-full"
              >
                <path
                  d="M 12 48 Q 110 -8 208 48"
                  fill="none"
                  stroke="var(--it-track)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M 12 48 Q 80 12 135 21"
                  fill="none"
                  stroke="var(--it-accent)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle
                  cx="135"
                  cy="21"
                  r="5"
                  fill="var(--it-surface)"
                  stroke="var(--it-accent)"
                  strokeWidth="3"
                />
              </svg>
            </div>

            <div className="flex items-baseline justify-between gap-2">
              <p className="text-2xl font-semibold text-[var(--it-ink)]">
                {bentoRegion.weather.tempRangeC}
              </p>
              <p className="text-xs text-[var(--it-muted)]">
                {bentoRegion.weather.sunrise} to {bentoRegion.weather.sunset}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skiper52 ExpandOnHover Route Showcase */}
      <section aria-label="Explore Route" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[var(--it-ink)]">
            Explore Route
          </h2>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--it-muted)]">
            <FiCompass className="h-3.5 w-3.5" aria-hidden="true" />
            Hover or tap a region
          </span>
        </div>

        <ExpandGalleryRow items={desktopPanels} />

        <div className="md:hidden">
          <FadeScrollTrack showIndicator className="gap-2.5 pb-1">
            {regions.map((region) => (
              <div key={region.id} className="w-44 shrink-0">
                <PhotoCard
                  title={`${region.name} (${region.chineseName})`}
                  subtitle={region.dateRange}
                  images={region.heroImages}
                  badgeText={`${region.nights} Nights`}
                  badgeVariant="lime"
                  aspectClass="aspect-[4/5]"
                  onClick={() => onSelectTab(region.id)}
                />
              </div>
            ))}
            <div className="w-44 shrink-0">
              <PhotoCard
                title="Thailand Part 2"
                subtitle={part2ThailandPlaceholder.dateRange}
                images={part2ThailandPlaceholder.heroImages}
                badgeText={`${part2ThailandPlaceholder.nights} Nights / 4/4 Booked`}
                badgeVariant="default"
                aspectClass="aspect-[4/5]"
                onClick={() => onSelectTab("thailand")}
              />
            </div>
          </FadeScrollTrack>
        </div>
      </section>

      {/* Big Image Highlights Grid */}
      <section aria-label="Key China Highlights" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[var(--it-ink)]">
            Visual Highlights
          </h2>
          <span className="text-xs font-medium text-[var(--it-muted)]">
            Tap any photo for tips &amp; DiDi name
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
          {featuredSteps.map(({ regionName, step }) => (
            <PhotoCard
              key={step.id}
              title={step.title}
              chineseName={step.chineseName}
              images={step.images}
              visited={visitedIds.includes(step.id)}
              badgeText={
                step.halalStatus === "halal-bonus" ? "Halal 清真" : regionName
              }
              badgeVariant={
                step.halalStatus === "halal-bonus" ? "lime" : "dark"
              }
              aspectClass="aspect-[4/5]"
              onClick={() => onOpenDetail({ kind: "step", item: step })}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
