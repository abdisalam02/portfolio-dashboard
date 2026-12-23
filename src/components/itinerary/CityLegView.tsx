"use client";

import { useState, useMemo } from "react";
import {
  LuArrowRight,
  LuChevronDown,
  LuChevronUp,
  LuCloud,
  LuTriangleAlert,
} from "react-icons/lu";
import {
  chinaItineraryData,
  DayBackup,
  ItineraryDay,
  RegionId,
  RegionInfo,
  TimelineStep,
} from "@/data/chinaItineraryData";
import { isUtilityStep } from "@/lib/formatTransit";
import ItineraryImage from "./ItineraryImage";
import PhotoCard from "./PhotoCard";
import CopyChineseChip from "./CopyChineseChip";
import { DetailTarget } from "./SpotDetailSheet";
import FadeScrollTrack from "./skiper/FadeScrollTrack";
import SnakeDayTimeline from "./skiper/SnakeDayTimeline";

interface CityLegViewProps {
  region: RegionInfo;
  days: ItineraryDay[];
  onOpenDetail: (target: DetailTarget) => void;
  visitedIds: string[];
  onOpenMap: (regionId: RegionId, dayNumber?: number | "all") => void;
}

type CitySectionTab = "days" | "stays" | "alerts";

/**
 * Editorial Region View: deep-scrim serif hero card, clean unified day/section selector
 * (no duplicate Map buttons), overview day grids, and TripLinq-style hairline day timeline.
 */
export default function CityLegView({
  region,
  days,
  onOpenDetail,
  visitedIds,
}: CityLegViewProps) {
  const [heroIdx, setHeroIdx] = useState(0);
  const [packingOpen, setPackingOpen] = useState(false);
  const [sectionTab, setSectionTab] = useState<CitySectionTab>("days");
  const [focusedDayNum, setFocusedDayNum] = useState<number | "all">("all");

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
      {/* Editorial Region Hero Card */}
      <section className="overflow-hidden rounded-[20px] border border-[var(--it-border)] bg-[var(--it-ink)] text-white">
        <div className="relative">
          <ItineraryImage
            src={heroPhotos[safeHeroIdx]}
            alt={region.name}
            chineseLabel={region.chineseName}
            aspectClass="aspect-[16/10] sm:aspect-[21/8]"
            radiusClass="rounded-none"
            priority
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(15,24,20,0.92) 0%, rgba(15,24,20,0.34) 48%, rgba(15,24,20,0.12) 100%)",
            }}
          />

          <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white/95">
              <LuCloud className="h-3.5 w-3.5 text-white/85" aria-hidden="true" />
              <span>{region.weather.tempRangeC}</span>
            </span>

            <button
              type="button"
              onClick={() => setPackingOpen((v) => !v)}
              className="inline-flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white/95 hover:bg-black/70"
            >
              <span>Packing</span>
              {packingOpen ? (
                <LuChevronUp className="h-3 w-3" aria-hidden="true" />
              ) : (
                <LuChevronDown className="h-3 w-3" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-end justify-between gap-3 sm:bottom-5 sm:left-5 sm:right-5">
            <div>
              <p className="flex flex-wrap items-center gap-x-1.5 text-xs font-medium text-white/80">
                <span>{region.dateRange}</span>
                <span aria-hidden="true" className="opacity-50">
                  ·
                </span>
                <span>{region.nights} nights</span>
              </p>
              <h1 className="font-editorial mt-0.5 text-3xl font-medium leading-tight text-white sm:text-4xl">
                {region.name} ({region.chineseName})
              </h1>
            </div>

            <div className="flex items-center gap-1.5">
              {heroPhotos.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setHeroIdx(i)}
                  aria-label={`City photo ${i + 1}`}
                  className={`h-9 w-12 overflow-hidden rounded-[8px] border-2 transition-all sm:h-11 sm:w-14 ${
                    i === safeHeroIdx
                      ? "border-[var(--it-surface)] opacity-100"
                      : "border-white/25 opacity-65 hover:opacity-100"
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

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-2.5 text-[11px] text-white/75">
          <span>{region.weather.conditions}</span>
          <span>
            Sun {region.weather.sunrise} to {region.weather.sunset}
          </span>
        </div>

        {packingOpen ? (
          <p className="border-t border-white/10 bg-white/5 px-4 py-2.5 text-xs leading-relaxed text-white/90">
            {region.weather.packingNote}
          </p>
        ) : null}
      </section>

      {/* Single Clean Control Bar: Days / Stays / Alerts + Day Rail */}
      <div className="space-y-3">
        <div
          role="tablist"
          aria-label="Region sections"
          className="flex items-center gap-5 border-b border-[var(--it-border)]"
        >
          {[
            { id: "days" as const, label: "Days" },
            { id: "stays" as const, label: `Stays (${region.hotels.length})` },
            { id: "alerts" as const, label: `Alerts (${regionAlerts.length})` },
          ].map((tab) => {
            const active = sectionTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSectionTab(tab.id)}
                className={`relative pb-2.5 text-[13px] font-medium transition-colors ${
                  active
                    ? "text-[var(--it-ink)]"
                    : "text-[var(--it-muted)] hover:text-[var(--it-ink)]"
                }`}
              >
                <span>{tab.label}</span>
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[var(--it-accent)]"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        {sectionTab === "days" ? (
          <FadeScrollTrack showIndicator={false} className="gap-1.5">
            <button
              type="button"
              onClick={() => setFocusedDayNum("all")}
              className={`min-h-[34px] shrink-0 rounded-full px-3.5 text-xs font-medium transition-colors ${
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
                className={`min-h-[34px] shrink-0 rounded-full px-3.5 text-xs font-medium transition-colors ${
                  focusedDayNum === day.dayNumber
                    ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                    : "border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
                }`}
              >
                D{day.dayNumber}{" "}
                <span className="opacity-75">{day.weekdayLabel}</span>
              </button>
            ))}
          </FadeScrollTrack>
        ) : null}
      </div>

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
          <div className="space-y-7">
            {days.map((day) => (
              <section key={day.dayNumber} className="space-y-3">
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-x-1.5 text-xs font-medium text-[var(--it-accent)]">
                      <span>Day {day.dayNumber}</span>
                      <span aria-hidden="true" className="opacity-45">
                        ·
                      </span>
                      <span>{day.weekdayLabel}</span>
                      <span aria-hidden="true" className="opacity-45">
                        ·
                      </span>
                      <span className="text-[var(--it-muted)]">
                        {day.baseLocation}
                      </span>
                    </p>
                    <h2 className="font-editorial mt-0.5 text-2xl font-medium leading-tight text-[var(--it-ink)]">
                      {day.headline}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setFocusedDayNum(day.dayNumber)}
                    className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full bg-[var(--it-accent)] px-3.5 text-xs font-medium text-[var(--it-accent-fg)] transition-opacity hover:opacity-90"
                  >
                    <span>Open Day {day.dayNumber} Timeline</span>
                    <LuArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
                            : undefined
                        }
                        badgeVariant={
                          step.halalStatus === "halal-bonus"
                            ? "halal"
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
            <span>Base area: {region.baseNeighborhood}</span>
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
                badgeText={
                  hotel.status === "booked"
                    ? "Booked"
                    : `${hotel.estNokPerPersonNight} pp`
                }
                badgeVariant={hotel.status === "booked" ? "forest" : "dark"}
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
            <div className="rounded-[18px] border border-[var(--it-border)] bg-[var(--it-surface)] p-5 text-sm text-[var(--it-muted)]">
              No timing alerts for this region.
            </div>
          ) : (
            regionAlerts.map((alert) => (
              <div
                key={alert.id}
                className="rounded-[18px] border border-[var(--it-border)] bg-[var(--it-surface)] p-4 sm:p-5"
              >
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                    alert.severity === "critical"
                      ? "bg-[var(--it-terra-soft)] text-[var(--it-terra)]"
                      : "bg-[var(--it-soft)] text-[var(--it-accent)]"
                  }`}
                >
                  <LuTriangleAlert className="h-3 w-3" aria-hidden="true" />
                  <span>{alert.dayRef}</span>
                </span>
                <h3 className="font-editorial mt-2 text-lg font-medium text-[var(--it-ink)]">
                  {alert.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--it-muted)]">
                  {alert.detail}
                </p>
                <p className="mt-2.5 rounded-[12px] bg-[var(--it-soft)] px-3 py-2 text-xs text-[var(--it-ink)]">
                  {alert.fixApplied}
                </p>
              </div>
            ))
          )}
        </section>
      ) : null}
    </div>
  );
}
