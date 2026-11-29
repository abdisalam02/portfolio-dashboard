"use client";

import {
  FiCoffee,
  FiNavigation,
  FiTruck,
  FiClock,
  FiArrowRight,
} from "react-icons/fi";
import { MdFlight, MdTrain, MdDirectionsWalk } from "react-icons/md";
import {
  DayBackupItem,
  DayPathStep,
  DayPlan,
  SpotItem,
} from "@/data/itineraryData";
import FadeScrollTrack from "./FadeScrollTrack";
import ItineraryImage from "../ItineraryImage";
import CopyChineseChip from "../CopyChineseChip";
import PhotoCard from "../PhotoCard";

interface HorizontalDayPathProps {
  day: DayPlan;
  allSpots: SpotItem[];
  onSelectSpot: (spot: SpotItem) => void;
  visitedIds: string[];
}

function StepTransitIcon({
  mode,
}: {
  mode: NonNullable<DayPathStep["transitToNext"]>["mode"];
}) {
  if (mode === "Flight") return <MdFlight className="h-3.5 w-3.5" aria-hidden="true" />;
  if (mode === "Bullet Train") return <MdTrain className="h-3.5 w-3.5" aria-hidden="true" />;
  if (mode === "Walk") return <MdDirectionsWalk className="h-3.5 w-3.5" aria-hidden="true" />;
  if (mode === "Private Car" || mode === "Shuttle")
    return <FiTruck className="h-3.5 w-3.5" aria-hidden="true" />;
  return <FiNavigation className="h-3.5 w-3.5" aria-hidden="true" />;
}

const STEP_BADGE: Record<
  DayPathStep["stepType"],
  { label: string; classes: string }
> = {
  transit: { label: "Transit", classes: "bg-[#EFEFEF] text-[#111113]" },
  sight: { label: "Explore", classes: "bg-[#111113] text-white" },
  food: { label: "Eat", classes: "bg-[#DCFCE7] text-[#15803D]" },
  "free-time": { label: "Free Time", classes: "bg-[#FEF3C7] text-[#92400E]" },
  hotel: { label: "Stay", classes: "bg-[#EFEFEF] text-[#111113]" },
};

/**
 * Single-day Horizontal Suggested Path view with timeslot photo cards,
 * animated SVG route connectors showing walk/metro/train durations between stops,
 * intentional free-time buffers, and day-specific backup cards below.
 */
export default function HorizontalDayPath({
  day,
  allSpots,
  onSelectSpot,
  visitedIds,
}: HorizontalDayPathProps) {
  const steps = day.pathSteps || [];
  const backups = day.dayBackups || [];

  const handleOpenStep = (step: DayPathStep) => {
    if (!step.spotId) return;
    const found = allSpots.find((s) => s.id === step.spotId);
    if (found) onSelectSpot(found);
  };

  const handleOpenBackup = (bk: DayBackupItem) => {
    if (bk.spotId) {
      const found = allSpots.find((s) => s.id === bk.spotId);
      if (found) {
        onSelectSpot(found);
        return;
      }
    }
    onSelectSpot({
      id: bk.id,
      title: bk.title,
      chineseName: bk.chineseName,
      category: "sight",
      tier: "backup",
      bestTime: "Flexible swap",
      transitFromBase: bk.transitFromPath,
      estCost: "Varies",
      dietaryTag: "n/a",
      notes: bk.reason,
      image: bk.image,
      images: [bk.image],
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Summary */}
      <div className="rounded-[20px] border border-[#111113]/10 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p
              className="text-[11px] font-semibold text-[#15803D]"
              style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
            >
              DAY {day.dayNumber} / {day.dateLabel.toUpperCase()}
            </p>
            <h2 className="mt-0.5 text-xl font-bold text-[#111113]">
              {day.title}
            </h2>
          </div>
          <span className="rounded-full bg-[#F2F2F4] px-3 py-1 text-xs font-semibold text-[#111113]">
            {steps.length} stops in path
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[#71717A]">
          {day.summary}
        </p>
      </div>

      {/* Horizontal Suggested Path + SVG Connectors */}
      <section aria-label="Suggested Horizontal Path">
        <FadeScrollTrack showArrows showIndicator className="items-stretch pb-1">
          {steps.map((step, idx) => {
            const badge = STEP_BADGE[step.stepType];
            const clickable = Boolean(
              step.spotId && allSpots.some((s) => s.id === step.spotId)
            );
            const isFree = step.stepType === "free-time";
            const visited = step.spotId ? visitedIds.includes(step.spotId) : false;

            return (
              <div key={step.id} className="flex shrink-0 items-center">
                {/* Path Step Card */}
                <article
                  onClick={() => handleOpenStep(step)}
                  className={`flex w-64 flex-col justify-between overflow-hidden rounded-[20px] border bg-white p-2.5 sm:w-72 ${
                    clickable
                      ? "cursor-pointer border-[#111113]/12 hover:border-[#111113]/35"
                      : "border-[#111113]/10"
                  }`}
                >
                  <div>
                    <div className="relative">
                      <ItineraryImage
                        src={step.image}
                        alt={step.title}
                        chineseLabel={step.chineseName}
                        aspectClass="aspect-[16/10]"
                        radiusClass="rounded-[14px]"
                      />
                      <div className="absolute left-2.5 right-2.5 top-2.5 flex items-center justify-between gap-1.5">
                        <span
                          className="rounded-full bg-[#111113]/80 px-2.5 py-0.5 text-[10px] font-semibold text-white"
                          style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
                        >
                          {step.timeSlot}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${badge.classes}`}
                        >
                          {isFree ? (
                            <FiCoffee className="h-3 w-3" aria-hidden="true" />
                          ) : null}
                          {visited ? "Done" : badge.label}
                        </span>
                      </div>
                    </div>

                    <div className="mt-2.5 px-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#71717A]"
                          style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
                        >
                          <FiClock className="h-3 w-3" aria-hidden="true" />
                          {step.duration}
                        </span>
                        {clickable ? (
                          <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#15803D]">
                            Photos <FiArrowRight className="h-3 w-3" aria-hidden="true" />
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-1 text-sm font-bold leading-snug text-[#111113]">
                        {step.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#71717A]">
                        {step.note}
                      </p>
                    </div>
                  </div>

                  {step.chineseName ? (
                    <div className="mt-2.5 px-1 pt-1">
                      <CopyChineseChip text={step.chineseName} compact />
                    </div>
                  ) : null}
                </article>

                {/* Inline SVG Connector & Transit Pill to Next Stop */}
                {idx < steps.length - 1 && step.transitToNext ? (
                  <div className="flex w-36 shrink-0 flex-col items-center justify-center px-2 text-center">
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#111113]/15 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#111113]">
                      <StepTransitIcon mode={step.transitToNext.mode} />
                      <span>{step.transitToNext.duration}</span>
                    </span>

                    <svg
                      aria-hidden="true"
                      viewBox="0 0 120 18"
                      className="my-1.5 h-4 w-full text-[#15803D]"
                    >
                      <line
                        x1="4"
                        y1="9"
                        x2="110"
                        y2="9"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                        strokeLinecap="round"
                      />
                      <circle cx="4" cy="9" r="3" fill="currentColor" />
                      <path
                        d="M 106 4 L 114 9 L 106 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <p className="text-[11px] font-medium leading-tight text-[#71717A]">
                      {step.transitToNext.mode}
                      {step.transitToNext.estCost
                        ? ` / ${step.transitToNext.estCost}`
                        : ""}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[10px] leading-tight text-[#71717A]">
                      {step.transitToNext.detail}
                    </p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </FadeScrollTrack>
      </section>

      {/* Backups & Swaps for This Day */}
      {backups.length > 0 ? (
        <section aria-label="Backups for this day" className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#111113]">
              Backups &amp; Swaps for Day {day.dayNumber}
            </h3>
            <span className="text-xs text-[#71717A]">
              Tap for photo &amp; transit note
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
            {backups.map((bk) => (
              <PhotoCard
                key={bk.id}
                title={bk.title}
                subtitle={bk.transitFromPath}
                chineseName={bk.chineseName}
                images={[bk.image]}
                badgeText="Backup"
                badgeVariant="default"
                aspectClass="aspect-[4/3]"
                onClick={() => handleOpenBackup(bk)}
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
