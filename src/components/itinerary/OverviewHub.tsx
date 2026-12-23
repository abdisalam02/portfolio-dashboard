"use client";

import { useState, useMemo } from "react";
import { LuArrowRight, LuCompass, LuPlane } from "react-icons/lu";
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
 * Editorial Explore hub modeled after TripGlide warm paper & forest-green hierarchy:
 * compact 3-task readiness card, deep-scrim serif hero card, snapshot bento, and highlights.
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
        sub: "3 nights, teahouses & street culture",
        src: regions[0].heroImages[0],
      },
      {
        regionId: "chongqing" as RegionId,
        label: "Chongqing",
        zh: "重庆",
        sub: "3 nights, 8D skyline & Wulong",
        src: regions[1].heroImages[0],
      },
      {
        regionId: "yunnan" as RegionId,
        label: "Yunnan",
        zh: "云南",
        sub: "5 nights, snow peaks & TLG Gorge",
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
      subtitle: `${region.dateRange} (${region.nights}n)`,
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

      {/* Editorial Destination Hero Card */}
      <section className="overflow-hidden rounded-[20px] border border-[var(--it-border)] bg-[var(--it-ink)] text-white">
        <div className="relative">
          <ItineraryImage
            src={activeHero.src}
            alt={activeHero.label}
            aspectClass="aspect-[4/3] sm:aspect-[21/9]"
            radiusClass="rounded-none"
            priority
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(15,24,20,0.92) 0%, rgba(15,24,20,0.42) 45%, rgba(15,24,20,0.12) 100%)",
            }}
          />

          <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-[11px] font-medium text-white/95">
              <span>{meta.dateRange}</span>
              <span aria-hidden="true" className="opacity-50">
                ·
              </span>
              <span>30d Visa-Free</span>
            </span>
          </div>

          <div className="absolute bottom-4 left-4 right-4 space-y-3 sm:bottom-5 sm:left-6 sm:right-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-white/80">
                  {activeHero.sub}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectTab(activeHero.regionId)}
                  className="mt-0.5 text-left hover:opacity-90"
                >
                  <h1 className="font-editorial text-3xl font-medium leading-tight text-white sm:text-4xl">
                    {activeHero.label} ({activeHero.zh})
                  </h1>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onSelectTab(activeHero.regionId)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[var(--it-accent)] px-4 text-xs font-semibold text-[var(--it-accent-fg)] transition-opacity hover:opacity-90"
              >
                <span>Open</span>
                <LuArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Clean Bottom Thumbnail Switcher */}
            <div className="flex items-center gap-2">
              {heroItems.map((item, idx) => (
                <button
                  key={item.regionId}
                  type="button"
                  onClick={() => setHeroIdx(idx)}
                  aria-label={`Preview ${item.label}`}
                  className={`relative h-11 w-16 overflow-hidden rounded-[10px] border-2 transition-all sm:h-12 sm:w-20 ${
                    idx === heroIdx
                      ? "border-[var(--it-surface)] opacity-100"
                      : "border-white/25 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.label}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Flight & Daylight Snapshot */}
      <section aria-label="Trip Snapshot" className="grid gap-3 md:grid-cols-12">
        <button
          type="button"
          onClick={() => onSelectTab("bookings")}
          className="flex flex-col justify-between rounded-[18px] border border-[var(--it-border)] bg-[var(--it-surface)] p-4 text-left transition-colors hover:border-[var(--it-accent)] md:col-span-6"
        >
          <div className="flex items-center justify-between gap-2 text-xs text-[var(--it-muted)]">
            <span className="font-medium text-[var(--it-ink)]">
              China Entry to Exit ({meta.totalChinaNights}n)
            </span>
            <span className="font-medium text-[var(--it-accent)]">
              {chinaItineraryData.bookByDeadlines.length} bookings
            </span>
          </div>

          <div className="my-3.5 flex items-center justify-between gap-3">
            <span className="font-editorial text-2xl font-medium text-[var(--it-ink)] sm:text-3xl">
              TFU
            </span>
            <div className="flex flex-1 items-center gap-2 text-[var(--it-accent)]">
              <span className="h-px flex-1 border-t border-dashed border-[var(--it-accent)]/45" />
              <LuPlane className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="h-px flex-1 border-t border-dashed border-[var(--it-accent)]/45" />
            </div>
            <span className="font-editorial text-2xl font-medium text-[var(--it-ink)] sm:text-3xl">
              KMG
            </span>
          </div>

          <div className="flex items-center justify-between text-xs text-[var(--it-muted)]">
            <span>In: Jan 12, 13:55</span>
            <span>Out: Jan 23, 13:00 (KBV)</span>
          </div>
        </button>

        <div className="flex flex-col justify-between rounded-[18px] border border-[var(--it-border)] bg-[var(--it-surface)] p-4 md:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[var(--it-ink)]">
              {bentoRegion.name} January Sky
            </span>
            <div className="flex items-center gap-1">
              {regions.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setBentoRegionId(r.id)}
                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium transition-colors ${
                    bentoRegionId === r.id
                      ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                      : "text-[var(--it-muted)] hover:bg-[var(--it-soft)]"
                  }`}
                >
                  {r.name}
                </button>
              ))}
            </div>
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 220 52"
            className="my-1.5 h-12 w-full"
          >
            <path
              d="M 12 44 Q 110 -6 208 44"
              fill="none"
              stroke="var(--it-track)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M 12 44 Q 80 12 135 20"
              fill="none"
              stroke="var(--it-accent)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle
              cx="135"
              cy="20"
              r="4.5"
              fill="var(--it-surface)"
              stroke="var(--it-accent)"
              strokeWidth="2.5"
            />
          </svg>

          <div className="flex items-baseline justify-between gap-2">
            <p className="font-editorial text-2xl font-medium text-[var(--it-ink)]">
              {bentoRegion.weather.tempRangeC}
            </p>
            <p className="text-xs text-[var(--it-muted)]">
              {bentoRegion.weather.sunrise} to {bentoRegion.weather.sunset}
            </p>
          </div>
        </div>
      </section>

      {/* Explore Route */}
      <section aria-label="Explore Route" className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="font-editorial text-2xl font-medium text-[var(--it-ink)]">
            Explore Route
          </h2>
          <span className="inline-flex items-center gap-1 text-xs text-[var(--it-muted)]">
            <LuCompass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tap a region</span>
          </span>
        </div>

        <ExpandGalleryRow items={desktopPanels} />

        <div className="md:hidden">
          <FadeScrollTrack showIndicator className="gap-2.5 pb-1">
            {regions.map((region) => (
              <div key={region.id} className="w-44 shrink-0">
                <PhotoCard
                  title={`${region.name} (${region.chineseName})`}
                  subtitle={`${region.dateRange}`}
                  images={region.heroImages}
                  badgeText={`${region.nights} Nights`}
                  badgeVariant="forest"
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
                badgeText={`${part2ThailandPlaceholder.nights} Nights`}
                badgeVariant="dark"
                aspectClass="aspect-[4/5]"
                onClick={() => onSelectTab("thailand")}
              />
            </div>
          </FadeScrollTrack>
        </div>
      </section>

      {/* Visual Highlights */}
      <section aria-label="Key China Highlights" className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="font-editorial text-2xl font-medium text-[var(--it-ink)]">
            Highlights
          </h2>
          <span className="text-xs text-[var(--it-muted)]">
            Tap any stop for details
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
                step.halalStatus === "halal-bonus" ? "halal" : "dark"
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
