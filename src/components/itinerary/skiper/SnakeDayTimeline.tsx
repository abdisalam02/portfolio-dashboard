"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  FiArrowUpRight,
  FiCamera,
  FiCheck,
  FiChevronRight,
  FiCoffee,
  FiHome,
  FiNavigation,
  FiShoppingBag,
  FiTruck,
} from "react-icons/fi";
import {
  MdDirectionsSubway,
  MdDirectionsWalk,
  MdFlight,
  MdLocalActivity,
  MdRestaurant,
  MdTrain,
} from "react-icons/md";
import {
  DayBackup,
  ItineraryDay,
  TimelineStep,
  TransitMode,
} from "@/data/chinaItineraryData";
import {
  formatTransitHuman,
  getTransitModeColor,
  isUtilityStep,
} from "@/lib/formatTransit";
import ItineraryImage from "../ItineraryImage";
import PhotoCard from "../PhotoCard";

interface SnakeDayTimelineProps {
  day: ItineraryDay;
  onSelectStep: (step: TimelineStep) => void;
  onSelectBackup: (backup: DayBackup) => void;
  visitedIds: string[];
}

function HopIcon({ mode }: { mode: TransitMode }) {
  if (mode === "Flight") return <MdFlight className="h-3.5 w-3.5" aria-hidden="true" />;
  if (mode === "Bullet Train") return <MdTrain className="h-3.5 w-3.5" aria-hidden="true" />;
  if (mode === "Metro") return <MdDirectionsSubway className="h-3.5 w-3.5" aria-hidden="true" />;
  if (mode === "Walk") return <MdDirectionsWalk className="h-3.5 w-3.5" aria-hidden="true" />;
  if (mode === "Private Car" || mode === "Park Shuttle" || mode === "DiDi")
    return <FiTruck className="h-3.5 w-3.5" aria-hidden="true" />;
  return <FiNavigation className="h-3.5 w-3.5" aria-hidden="true" />;
}

function StepUtilityIcon({ step }: { step: TimelineStep }) {
  const t = step.title.toLowerCase();
  if (t.includes("flight") || t.includes("land") || t.includes("airport") || t.includes("kmg") || t.includes("tfu")) {
    return <MdFlight className="h-5 w-5" aria-hidden="true" />;
  }
  if (t.includes("train") || t.includes("dujiangyan station") || t.includes("xipu")) {
    return <MdTrain className="h-5 w-5" aria-hidden="true" />;
  }
  if (t.includes("metro")) {
    return <MdDirectionsSubway className="h-5 w-5" aria-hidden="true" />;
  }
  if (step.stepType === "hotel" || t.includes("rest") || t.includes("recovery")) {
    return <FiHome className="h-5 w-5" aria-hidden="true" />;
  }
  if (t.includes("didi") || t.includes("car") || t.includes("shuttle") || t.includes("transfer")) {
    return <FiTruck className="h-5 w-5" aria-hidden="true" />;
  }
  return <FiNavigation className="h-5 w-5" aria-hidden="true" />;
}

function NearbyCategoryIcon({
  category,
}: {
  category?: DayBackup["category"];
}) {
  if (category === "food") return <MdRestaurant className="h-3 w-3" aria-hidden="true" />;
  if (category === "cafe") return <FiCoffee className="h-3 w-3" aria-hidden="true" />;
  if (category === "shopping") return <FiShoppingBag className="h-3 w-3" aria-hidden="true" />;
  if (category === "sight") return <FiCamera className="h-3 w-3" aria-hidden="true" />;
  return <MdLocalActivity className="h-3 w-3" aria-hidden="true" />;
}

const STEP_PILL: Record<
  TimelineStep["stepType"],
  { label: string; classes: string }
> = {
  transit: { label: "Transit", classes: "bg-[var(--it-soft)] text-[var(--it-ink)]" },
  sight: { label: "Sight", classes: "bg-black/75 text-white" },
  food: { label: "Food", classes: "bg-[var(--it-accent)] text-[var(--it-accent-fg)]" },
  "free-time": { label: "Free Time", classes: "bg-[var(--it-soft)] text-[var(--it-accent-deep)]" },
  hotel: { label: "Stay", classes: "bg-[var(--it-surface)] text-[var(--it-ink)]" },
};

/**
 * Skiper19-inspired curving accent SVG snake scroll timeline
 * modeled directly after Image 2: draws smoothly with scroll progress while
 * anchoring big image-first stop cards and inline transit connectors.
 */
export default function SnakeDayTimeline({
  day,
  onSelectStep,
  onSelectBackup,
  visitedIds,
}: SnakeDayTimelineProps) {
  const snakeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: snakeRef,
    offset: ["start 80%", "end 85%"],
  });
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 24,
    restDelta: 0.001,
  });

  // Smooth S-curve snake coordinates inside a 0..100 x 0..1000 SVG canvas
  const snakePath =
    "M 50 0 C 86 90, 14 210, 50 320 C 86 430, 14 550, 50 660 C 86 770, 14 890, 50 1000";

  return (
    <div className="space-y-8">
      {/* Compact Day Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] px-4 py-3.5 sm:px-5">
        <div>
          <p className="text-xs font-medium text-[var(--it-accent-deep)]">
            Day {day.dayNumber} / {day.weekdayLabel} / {day.baseLocation}
          </p>
          <h2 className="mt-0.5 text-xl font-semibold text-[var(--it-ink)] sm:text-2xl">
            {day.headline}
          </h2>
        </div>
        <span className="rounded-full bg-[var(--it-soft)] px-3 py-1 text-xs font-medium text-[var(--it-ink)]">
          {day.steps.length} stops
        </span>
      </div>

      {/* Curving Accent SVG Snake Container */}
      <div ref={snakeRef} className="relative py-2">
        {/* Desktop Center Snake SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 1000"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden h-full w-48 -translate-x-1/2 md:block"
        >
          <path
            d={snakePath}
            fill="none"
            stroke="var(--it-track)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <motion.path
            d={snakePath}
            fill="none"
            stroke="var(--it-accent)"
            strokeWidth="12"
            strokeLinecap="round"
            style={{ pathLength }}
          />
        </svg>

        {/* Mobile Left-Spine Flowing Snake SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 36 1000"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-1 top-0 h-full w-9 md:hidden"
        >
          <path
            d="M 18 0 C 32 120, 4 240, 18 360 C 32 480, 4 600, 18 720 C 32 840, 4 940, 18 1000"
            fill="none"
            stroke="var(--it-track)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <motion.path
            d="M 18 0 C 32 120, 4 240, 18 360 C 32 480, 4 600, 18 720 C 32 840, 4 940, 18 1000"
            fill="none"
            stroke="var(--it-accent)"
            strokeWidth="7"
            strokeLinecap="round"
            style={{ pathLength }}
          />
        </svg>

        {/* Chronological Stop Cards + Transit Connectors */}
        <div className="relative z-10 space-y-5 pl-10 md:space-y-6 md:pl-0">
          {day.steps.map((step, idx) => {
            const isLeft = idx % 2 === 0;
            const visited = visitedIds.includes(step.id);
            const pill = STEP_PILL[step.stepType];
            const utility = isUtilityStep(step);
            const nextStep = day.steps[idx + 1];

            const hasSwaps = Boolean(step.swaps && step.swaps.length > 0);
            const hasNearby = Boolean(step.nearbySpots && step.nearbySpots.length > 0);

            const primaryPhotoCard = (
              <article
                onClick={() => onSelectStep(step)}
                className="group relative cursor-pointer overflow-hidden rounded-[20px] border border-[var(--it-border)] bg-[var(--it-ink)]"
              >
                <ItineraryImage
                  src={step.image}
                  alt={step.title}
                  chineseLabel={step.chineseName}
                  aspectClass="aspect-[16/10]"
                  radiusClass="rounded-[20px]"
                  className="transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(16,16,16,0.90) 0%, rgba(16,16,16,0.18) 52%, rgba(16,16,16,0.14) 100%)",
                  }}
                />

                {/* Top Badges */}
                <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-medium text-white">
                      {step.timeSlot}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ${pill.classes}`}
                    >
                      {step.stepType === "free-time" ? (
                        <FiCoffee className="h-3 w-3" aria-hidden="true" />
                      ) : null}
                      {step.halalStatus === "halal-bonus"
                        ? "Halal 清真"
                        : pill.label}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {visited ? (
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--it-accent)] text-[var(--it-accent-fg)]">
                        <FiCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    ) : null}
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--it-accent)] text-[var(--it-accent-fg)]">
                      <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                {/* Bottom Title + Swipe Cue */}
                <div className="absolute bottom-3 left-3.5 right-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-medium text-white/80">
                      {step.duration}
                      {step.isOptional ? " / Optional" : ""}
                    </p>
                    {hasSwaps ? (
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-semibold text-[var(--it-accent)]">
                        <span>+{step.swaps!.length} swaps</span>
                        <FiChevronRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-0.5 line-clamp-2 text-base font-semibold leading-snug text-white sm:text-lg">
                    {step.title}
                  </h3>
                </div>
              </article>
            );

            return (
              <div key={step.id} className="space-y-4">
                <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-2 md:gap-14">
                  {/* Card Column (alternates left/right on desktop) */}
                  <div className={isLeft ? "min-w-0 md:col-start-1" : "min-w-0 md:col-start-2"}>
                    {utility ? (
                      <article
                        onClick={() => onSelectStep(step)}
                        className="group flex cursor-pointer items-center gap-3 rounded-[16px] border border-[var(--it-border)] bg-[var(--it-surface)] p-3.5 transition-colors hover:border-[var(--it-ink)]"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[var(--it-soft)] text-[var(--it-accent-deep)]">
                          <StepUtilityIcon step={step} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[var(--it-muted)]">
                            <span>{step.timeSlot}</span>
                            <span>/</span>
                            <span>{step.duration}</span>
                            <span className={`rounded-full px-2 py-0.5 text-[10px] ${pill.classes}`}>
                              {pill.label}
                            </span>
                          </div>
                          <h3 className="mt-0.5 line-clamp-1 text-sm font-semibold text-[var(--it-ink)] sm:text-base">
                            {step.title}
                          </h3>
                          <p className="mt-0.5 line-clamp-1 text-xs text-[var(--it-muted)]">
                            {step.winterTip}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          {visited ? (
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--it-accent)] text-[var(--it-accent-fg)]">
                              <FiCheck className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                          ) : null}
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--it-soft)] text-[var(--it-ink)] group-hover:bg-[var(--it-accent)] group-hover:text-[var(--it-accent-fg)]">
                            <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </article>
                    ) : hasSwaps ? (
                      /* Horizontal Scroll #1: Primary Stop + Swipeable Alternative Swaps */
                      <div className="itinerary-scroll-hide flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-0.5">
                        <div className="w-full shrink-0 snap-center">
                          {primaryPhotoCard}
                        </div>
                        {step.swaps!.map((swap) => (
                          <article
                            key={swap.id}
                            onClick={() => onSelectBackup(swap)}
                            className="group relative w-11/12 shrink-0 cursor-pointer snap-center overflow-hidden rounded-[20px] border border-[var(--it-border)] bg-[var(--it-ink)]"
                          >
                            <ItineraryImage
                              src={swap.image}
                              alt={swap.title}
                              chineseLabel={swap.chineseName}
                              aspectClass="aspect-[16/10]"
                              radiusClass="rounded-[20px]"
                              className="transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0"
                              style={{
                                background:
                                  "linear-gradient(to top, rgba(16,16,16,0.90) 0%, rgba(16,16,16,0.18) 52%, rgba(16,16,16,0.16) 100%)",
                              }}
                            />
                            <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
                              <span className="rounded-full bg-[var(--it-accent)] px-2.5 py-1 text-[11px] font-semibold text-[var(--it-accent-fg)]">
                                Swap Option
                              </span>
                              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[var(--it-ink)]">
                                <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </span>
                            </div>
                            <div className="absolute bottom-3 left-3.5 right-3.5">
                              <p className="text-[11px] font-medium text-white/80">
                                {swap.transitFromPath}
                              </p>
                              <h4 className="mt-0.5 line-clamp-1 text-base font-semibold text-white">
                                {swap.title}
                              </h4>
                              <p className="mt-0.5 line-clamp-1 text-xs text-white/75">
                                {swap.notes}
                              </p>
                            </div>
                          </article>
                        ))}
                      </div>
                    ) : (
                      primaryPhotoCard
                    )}

                    {/* Horizontal Scroll #2: Nearby Stop-By Mini-Boxes underneath this stop */}
                    {hasNearby ? (
                      <div className="mt-2 space-y-1">
                        <p className="px-0.5 text-[11px] font-medium text-[var(--it-muted)]">
                          Nearby stops ({step.nearbySpots!.length})
                        </p>
                        <div className="itinerary-scroll-hide flex items-stretch gap-2 overflow-x-auto pb-1">
                          {step.nearbySpots!.map((spot) => (
                            <button
                              key={spot.id}
                              type="button"
                              onClick={() => onSelectBackup(spot)}
                              className="flex w-44 shrink-0 items-center gap-2 rounded-[14px] border border-[var(--it-border)] bg-[var(--it-surface)] p-1.5 text-left transition-colors hover:border-[var(--it-ink)]"
                            >
                              <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[10px] bg-[var(--it-soft)]">
                                <img
                                  src={spot.image}
                                  alt={spot.title}
                                  className="h-full w-full object-cover"
                                />
                                <span className="absolute bottom-0.5 right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--it-ink)] text-white">
                                  <NearbyCategoryIcon category={spot.category} />
                                </span>
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-xs font-semibold text-[var(--it-ink)]">
                                  {spot.title}
                                </span>
                                <span className="block truncate text-[10px] text-[var(--it-muted)]">
                                  {spot.transitFromPath}
                                </span>
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>

                {/* Human-Readable Transit Connector Pill Riding the Snake */}
                {step.transitToNext ? (
                  <div className="flex justify-start md:justify-center">
                    <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--it-border)] bg-[var(--it-surface)] px-3 py-1.5 text-xs text-[var(--it-ink)]">
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white"
                        style={{
                          backgroundColor: getTransitModeColor(step.transitToNext.mode),
                        }}
                      >
                        <HopIcon mode={step.transitToNext.mode} />
                      </span>
                      <span className="truncate font-medium">
                        {formatTransitHuman(step.transitToNext, nextStep?.title)}
                      </span>
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      {/* Day Backups & Swaps Photo Grid */}
      {day.dayBackups.length > 0 ? (
        <section aria-label="Backups for this day" className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-[var(--it-ink)]">
              Backups &amp; Swaps for Day {day.dayNumber}
            </h3>
            <span className="text-xs text-[var(--it-muted)]">Tap for details</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
            {day.dayBackups.map((bk) => (
              <PhotoCard
                key={bk.id}
                title={bk.title}
                subtitle={bk.transitFromPath}
                chineseName={bk.chineseName}
                images={bk.images}
                badgeText="Backup"
                badgeVariant="default"
                aspectClass="aspect-[4/3]"
                onClick={() => onSelectBackup(bk)}
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
