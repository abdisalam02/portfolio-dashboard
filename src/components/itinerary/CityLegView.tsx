"use client";

import { useState, useMemo, useEffect } from "react";
import dynamic from "next/dynamic";
import {
  FiCloud,
  FiChevronDown,
  FiChevronUp,
  FiArrowUpRight,
  FiAlertTriangle,
} from "react-icons/fi";
import {
  chinaItineraryData,
  DayBackup,
  ItineraryDay,
  RegionInfo,
  TimelineStep,
} from "@/data/chinaItineraryData";
import { SavedReelPlace } from "@/data/savedReelsPlaces";
import { isUtilityStep } from "@/lib/formatTransit";
import ItineraryImage from "./ItineraryImage";
import PhotoCard from "./PhotoCard";
import CopyChineseChip from "./CopyChineseChip";
import { DetailTarget } from "./SpotDetailSheet";
import MorphTabs from "./skiper/MorphTabs";
import FadeScrollTrack from "./skiper/FadeScrollTrack";
import SnakeDayTimeline from "./skiper/SnakeDayTimeline";

const CityMapView = dynamic(() => import("./CityMapView"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[54dvh] min-h-[340px] items-center justify-center rounded-[20px] border border-[var(--it-border)] bg-[var(--it-soft)] text-xs font-medium text-[var(--it-muted)]">
      Loading interactive city map...
    </div>
  ),
});

interface CityLegViewProps {
  region: RegionInfo;
  days: ItineraryDay[];
  onOpenDetail: (target: DetailTarget) => void;
  visitedIds: string[];
  savedPlaces?: SavedReelPlace[];
  mapRequest?: { placeId: string; seq: number } | null;
  onFullscreenMapChange?: (open: boolean) => void;
  onOpenWaiter?: () => void;
}

type CitySectionTab = "days" | "map" | "stays" | "alerts";

/**
 * Clean Region View featuring Image 1 charcoal photo hero + thumbnail strip,
 * two clean controls (MorphTabs + Day Picker), All Days overview,
 * and Skiper19 curving Citron Lime SVG snake timeline on single-day selection.
 */
export default function CityLegView({
  region,
  days,
  onOpenDetail,
  visitedIds,
  savedPlaces = [],
  mapRequest,
  onFullscreenMapChange,
  onOpenWaiter,
}: CityLegViewProps) {
  const [heroIdx, setHeroIdx] = useState(0);
  const [packingOpen, setPackingOpen] = useState(false);
  const [sectionTab, setSectionTab] = useState<CitySectionTab>(
    mapRequest ? "map" : "days"
  );
  const [focusedDayNum, setFocusedDayNum] = useState<number | "all">("all");
  const [focusedSavedId, setFocusedSavedId] = useState<string | null>(
    mapRequest?.placeId || null
  );

  useEffect(() => {
    onFullscreenMapChange?.(sectionTab === "map");
  }, [sectionTab, onFullscreenMapChange]);

  useEffect(() => {
    if (!mapRequest) return;
    setSectionTab("map");
    setFocusedSavedId(mapRequest.placeId);
  }, [mapRequest]);

  const heroPhotos = region.heroImages;
  const safeHeroIdx = Math.min(heroIdx, heroPhotos.length - 1);

  const selectedDay = useMemo(
    () =>
      focusedDayNum === "all"
        ? null
        : days.find((d) => d.dayNumber === focusedDayNum) || null,
    [days, focusedDayNum]
  );

  const regionAlerts = useMemo(
    () =>
      chinaItineraryData.pacingAlerts.filter((a) =>
        days.some((d) => a.dayRef.includes(`Day ${d.dayNumber}`))
      ),
    [days]
  );

  return (
    <div className="space-y-5">
      {/* IMAGE 1 Style Showcase Card */}
      <section className="rounded-[20px] bg-[var(--it-ink)] p-3 text-white sm:p-5">
        <div className="relative overflow-hidden rounded-[20px] bg-black/25">
          <ItineraryImage
            src={heroPhotos[safeHeroIdx]}
            alt={region.name}
            chineseLabel={region.chineseName}
            aspectClass="aspect-[4/3] sm:aspect-[21/8]"
            radiusClass="rounded-[20px]"
            priority
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(16,16,16,0.88) 0%, rgba(16,16,16,0.16) 55%, rgba(16,16,16,0.14) 100%)",
            }}
          />

          <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white">
              <FiCloud className="h-3.5 w-3.5 text-white/85" aria-hidden="true" />
              {region.weather.tempRangeC}
            </span>

            <button
              type="button"
              onClick={() => setHeroIdx((i) => (i + 1) % heroPhotos.length)}
              aria-label="Next city photo"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--it-accent)] text-[var(--it-accent-fg)] transition-transform hover:scale-105"
            >
              <FiArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-end justify-between gap-3 sm:bottom-5 sm:left-5 sm:right-5">
            <div>
              <p className="text-xs font-medium text-white/80">
                {region.dateRange} / {region.nights} Nights
              </p>
              <h1 className="mt-0.5 text-3xl font-semibold leading-none text-white sm:text-4xl">
                {region.name} ({region.chineseName})
              </h1>
            </div>

            {/* Clickable City Hero Thumbnail Strip */}
            <div className="flex items-center gap-1.5">
              {heroPhotos.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setHeroIdx(i)}
                  aria-label={`City photo ${i + 1}`}
                  className={`h-11 w-14 overflow-hidden rounded-[10px] border-2 transition-all sm:h-12 sm:w-16 ${
                    i === safeHeroIdx
                      ? "border-[var(--it-accent)] ring-1 ring-white/40"
                      : "border-white/25 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${region.name} ${i + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Compact Weather & Packing Bar */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-white/75">
          <span>
            {region.weather.conditions} / Sun {region.weather.sunrise}-{region.weather.sunset}
          </span>
          <button
            type="button"
            onClick={() => setPackingOpen((v) => !v)}
            className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white hover:bg-white/20"
          >
            <span>Packing Note</span>
            {packingOpen ? <FiChevronUp /> : <FiChevronDown />}
          </button>
        </div>

        {packingOpen ? (
          <p className="mt-2.5 rounded-[14px] bg-white/10 px-3.5 py-2.5 text-xs leading-relaxed text-white/90">
            {region.weather.packingNote}
          </p>
        ) : null}
      </section>

      {/* Clean Two Controls: MorphTabs + Day Picker */}
      <div className="min-w-0 space-y-3">
        <div className="min-w-0">
          <FadeScrollTrack showIndicator={false}>
            <MorphTabs
              layoutId={`city-tabs-${region.id}`}
              activeId={sectionTab}
              onChange={setSectionTab}
              items={[
                { id: "days", label: "Days" },
                { id: "map", label: "Map" },
                { id: "stays", label: `Stays (${region.hotels.length})` },
                { id: "alerts", label: `Alerts (${regionAlerts.length})` },
              ]}
            />
          </FadeScrollTrack>
        </div>

        {sectionTab === "days" ? (
          <FadeScrollTrack showIndicator className="gap-1.5 pb-0.5">
            <button
              type="button"
              onClick={() => setFocusedDayNum("all")}
              className={`min-h-[36px] shrink-0 rounded-full px-3.5 text-xs font-medium transition-colors ${
                focusedDayNum === "all"
                  ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                  : "border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
              }`}
            >
              All Days
            </button>
            {days.map((day) => (
              <button
                key={day.dayNumber}
                type="button"
                onClick={() => setFocusedDayNum(day.dayNumber)}
                className={`min-h-[36px] shrink-0 rounded-full px-3.5 text-xs font-medium transition-colors ${
                  focusedDayNum === day.dayNumber
                    ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                    : "border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
                }`}
              >
                Day {day.dayNumber} ({day.weekdayLabel})
              </button>
            ))}
          </FadeScrollTrack>
        ) : null}
      </div>

      {/* SECTION MAP: FULL-SCREEN INTERACTIVE CITY MAP */}
      {sectionTab === "map" ? (
        <CityMapView
          region={region}
          days={days}
          onOpenDetail={onOpenDetail}
          visitedIds={visitedIds}
          savedPlaces={savedPlaces}
          focusedSavedId={focusedSavedId}
          fullScreen
          onClose={() => setSectionTab("days")}
          onOpenWaiter={onOpenWaiter}
        />
      ) : null}

      {/* SECTION 1: DAYS */}
      {sectionTab === "days" ? (
        selectedDay ? (
          <SnakeDayTimeline
            day={selectedDay}
            onSelectStep={(step: TimelineStep) =>
              onOpenDetail({ kind: "step", item: step })
            }
            onSelectBackup={(bk: DayBackup) =>
              onOpenDetail({ kind: "backup", item: bk })
            }
            visitedIds={visitedIds}
          />
        ) : (
          <div className="space-y-8">
            {days.map((day) => (
              <section key={day.dayNumber} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-[var(--it-accent-deep)]">
                      Day {day.dayNumber} / {day.weekdayLabel}
                    </p>
                    <h2 className="text-xl font-semibold text-[var(--it-ink)]">
                      {day.headline}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setFocusedDayNum(day.dayNumber)}
                    className="rounded-full bg-[var(--it-accent)] px-3.5 py-1.5 text-xs font-semibold text-[var(--it-accent-fg)] hover:opacity-90"
                  >
                    Open Snake Path
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
                  {day.steps
                    .filter((s) => s.stepType !== "hotel" && !isUtilityStep(s))
                    .map((step) => (
                      <PhotoCard
                        key={step.id}
                        title={step.title}
                        subtitle={step.timeSlot}
                        chineseName={step.chineseName}
                        images={step.images}
                        visited={visitedIds.includes(step.id)}
                        badgeText={
                          step.halalStatus === "halal-bonus"
                            ? "Halal 清真"
                            : step.stepType === "free-time"
                            ? "Free Time"
                            : undefined
                        }
                        badgeVariant={
                          step.halalStatus === "halal-bonus"
                            ? "lime"
                            : "default"
                        }
                        aspectClass="aspect-[4/5]"
                        onClick={() =>
                          onOpenDetail({ kind: "step", item: step })
                        }
                      />
                    ))}
                </div>
              </section>
            ))}
          </div>
        )
      ) : null}

      {/* SECTION 2: STAYS */}
      {sectionTab === "stays" ? (
        <section aria-label="Where to stay" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[16px] border border-[var(--it-border)] bg-[var(--it-surface)] px-4 py-3 text-xs text-[var(--it-muted)]">
            <span>Recommended base: {region.baseNeighborhood}</span>
            <CopyChineseChip text={region.chineseName} compact />
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
            {region.hotels.map((hotel) => (
              <PhotoCard
                key={hotel.name}
                title={hotel.name}
                subtitle={hotel.area}
                chineseName={hotel.chineseName}
                images={hotel.images}
                badgeText={`${hotel.estNokPerPersonNight} pp`}
                badgeVariant="dark"
                aspectClass="aspect-[4/5]"
                onClick={() => onOpenDetail({ kind: "hotel", item: hotel })}
              />
            ))}
          </div>
        </section>
      ) : null}

      {/* SECTION 3: PACING ALERTS */}
      {sectionTab === "alerts" ? (
        <section aria-label="Region pacing alerts" className="space-y-3">
          {regionAlerts.length === 0 ? (
            <div className="rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] p-5 text-sm text-[var(--it-muted)]">
              No special timing alerts on this region.
            </div>
          ) : (
            regionAlerts.map((alert) => (
              <div
                key={alert.id}
                className="rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      alert.severity === "critical"
                        ? "bg-[#FCEEE8] text-[#B94122]"
                        : "bg-[var(--it-soft)] text-[var(--it-accent-deep)]"
                    }`}
                  >
                    <FiAlertTriangle className="h-3 w-3" aria-hidden="true" />
                    {alert.dayRef}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-[var(--it-ink)]">
                  {alert.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--it-muted)]">
                  {alert.detail}
                </p>
                <p className="mt-2 rounded-[12px] bg-[var(--it-soft)] px-3 py-2 text-xs font-medium text-[var(--it-ink)]">
                  Applied fix: {alert.fixApplied}
                </p>
              </div>
            ))
          )}
        </section>
      ) : null}
    </div>
  );
}
