"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  LuBedDouble,
  LuCar,
  LuCheck,
  LuChevronRight,
  LuCoffee,
  LuFootprints,
  LuGlasses,
  LuLandmark,
  LuNavigation,
  LuPlane,
  LuShoppingBag,
  LuTrainFront,
  LuUtensils,
} from "react-icons/lu";
import {
  DayBackup,
  ItineraryDay,
  TimelineStep,
  TransitHop,
} from "@/data/chinaItineraryData";
import { formatTransitDuration, isUtilityStep } from "@/lib/formatTransit";
import ItineraryImage from "../ItineraryImage";
import StepOptionsSheet from "../StepOptionsSheet";

interface SnakeDayTimelineProps {
  day: ItineraryDay;
  onSelectStep: (step: TimelineStep) => void;
  onSelectBackup: (backup: DayBackup) => void;
  visitedIds: string[];
}

type CategoryMeta = {
  label: string;
  kind: "optical" | "shopping" | "cafe" | "food" | "halal" | "sight" | "stay" | "transit" | "activity";
};

function resolveStepCategory(step: TimelineStep): CategoryMeta {
  const t = `${step.title} ${step.winterTip}`.toLowerCase();
  if (step.stepType === "hotel") return { label: "Stay", kind: "stay" };
  if (step.stepType === "transit") return { label: "Transit", kind: "transit" };
  if (step.halalStatus === "halal-bonus") return { label: "Halal 清真", kind: "halal" };
  if (
    (t.includes("optical") && !t.includes("optical illusion")) ||
    t.includes("glasses") ||
    t.includes("ciniao") ||
    t.includes("jins")
  ) {
    return { label: "Optical", kind: "optical" };
  }
  if (step.stepType === "sight") return { label: "Sight", kind: "sight" };
  if (step.stepType === "food") return { label: "Food", kind: "food" };
  if (
    t.includes("shopping") ||
    t.includes("vintage") ||
    t.includes("atrium") ||
    t.includes("mixc") ||
    t.includes("triple major") ||
    t.includes("dachuan") ||
    t.includes("dongjiao") ||
    t.includes("skp") ||
    t.includes("taikoo li") ||
    t.includes("yulin") ||
    t.includes("snd") ||
    t.includes("3re") ||
    t.includes("fangyuan") ||
    t.includes("beicang") ||
    t.includes("the ring") ||
    t.includes("daijia")
  ) {
    return { label: "Shopping", kind: "shopping" };
  }
  if (
    t.includes("teahouse") ||
    t.includes("tea garden") ||
    t.includes("heming") ||
    t.includes("coffee") ||
    t.includes("cafe") ||
    t.includes("bakery") ||
    t.includes("wadingding") ||
    t.includes("jiaotong") ||
    t.includes("capybara")
  ) {
    return { label: "Tea & Cafe", kind: "cafe" };
  }
  return { label: "Activity", kind: "activity" };
}

function CategoryIcon({ kind }: { kind: CategoryMeta["kind"] }) {
  if (kind === "optical") return <LuGlasses className="h-3 w-3" aria-hidden="true" />;
  if (kind === "shopping") return <LuShoppingBag className="h-3 w-3" aria-hidden="true" />;
  if (kind === "cafe") return <LuCoffee className="h-3 w-3" aria-hidden="true" />;
  if (kind === "food" || kind === "halal") return <LuUtensils className="h-3 w-3" aria-hidden="true" />;
  if (kind === "stay") return <LuBedDouble className="h-3 w-3" aria-hidden="true" />;
  if (kind === "transit") return <LuTrainFront className="h-3 w-3" aria-hidden="true" />;
  return <LuLandmark className="h-3 w-3" aria-hidden="true" />;
}

function UtilityIcon({ step }: { step: TimelineStep }) {
  const t = step.title.toLowerCase();
  if (
    t.includes("flight") ||
    t.includes("land") ||
    t.includes("airport") ||
    t.includes("tfu") ||
    t.includes("kmg") ||
    t.includes("ckg") ||
    t.includes("ljg") ||
    t.includes("3u8011")
  ) {
    return <LuPlane className="h-4 w-4" aria-hidden="true" />;
  }
  if (t.includes("train") || t.includes("metro") || t.includes("xipu") || t.includes("dujiangyan station")) {
    return <LuTrainFront className="h-4 w-4" aria-hidden="true" />;
  }
  if (step.stepType === "hotel" || t.includes("check-in") || t.includes("reset") || t.includes("recovery")) {
    return <LuBedDouble className="h-4 w-4" aria-hidden="true" />;
  }
  return <LuCar className="h-4 w-4" aria-hidden="true" />;
}

function HopModeIcon({ mode }: { mode: TransitHop["mode"] }) {
  if (mode === "Flight") return <LuPlane className="h-3 w-3 shrink-0" aria-hidden="true" />;
  if (mode === "Bullet Train" || mode === "Metro") return <LuTrainFront className="h-3 w-3 shrink-0" aria-hidden="true" />;
  if (mode === "Walk" || mode === "On-Site") return <LuFootprints className="h-3 w-3 shrink-0" aria-hidden="true" />;
  if (mode === "DiDi" || mode === "Private Car" || mode === "Park Shuttle") return <LuCar className="h-3 w-3 shrink-0" aria-hidden="true" />;
  return <LuNavigation className="h-3 w-3 shrink-0" aria-hidden="true" />;
}

function formatCompactHop(hop: TransitHop): string {
  const dur = formatTransitDuration(hop.estMinutes).replace(" min", "m");
  if (hop.mode === "Walk") return `${dur} walk`;
  if (hop.mode === "On-Site") return "On-site";
  if (hop.mode === "DiDi") return `${dur} DiDi`;
  if (hop.mode === "Metro") return `${dur} Metro`;
  if (hop.mode === "Bullet Train") return `${dur} train`;
  if (hop.mode === "Private Car") return `${dur} car`;
  if (hop.mode === "Park Shuttle") return `${dur} shuttle`;
  if (hop.mode === "Flight") return `${dur} flight`;
  return `${dur} ${hop.mode}`;
}

function shortDestination(title?: string): string {
  if (!title) return "";
  const cleaned = title
    .replace(/\([^)]*\)/g, "")
    .replace(/^(Lunch|Dinner|Breakfast|Optional|Check-In &|Late Check-In|Bullet Train|Flight|Day \d Priority):\s*/i, "")
    .split("/")[0]
    .split("+")[0]
    .split("—")[0]
    .trim();
  return cleaned.length > 26 ? `${cleaned.slice(0, 24).trim()}...` : cleaned;
}

/**
 * TripLinq-inspired 1.5px hairline vertical timeline with crisp 18px numbered nodes,
 * clean serif photo cards, 1-line transit labels, and drawer-based Swaps/Nearby options.
 */
export default function SnakeDayTimeline({
  day,
  onSelectStep,
  onSelectBackup,
  visitedIds,
}: SnakeDayTimelineProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const [optionsStep, setOptionsStep] = useState<TimelineStep | null>(null);
  const [optionsTab, setOptionsTab] = useState<"swaps" | "nearby">("swaps");
  const [showBackupsDrawer, setShowBackupsDrawer] = useState(false);

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 80%", "end 85%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div className="space-y-5">
      {/* Compact Editorial Day Header */}
      <div className="rounded-[18px] border border-[var(--it-border)] bg-[var(--it-surface)] px-4 py-3.5">
        <p className="flex flex-wrap items-center gap-x-1.5 text-xs font-medium text-[var(--it-accent)]">
          <span>Day {day.dayNumber}</span>
          <span aria-hidden="true" className="opacity-45">
            ·
          </span>
          <span>{day.weekdayLabel}</span>
          <span aria-hidden="true" className="opacity-45">
            ·
          </span>
          <span className="text-[var(--it-muted)]">{day.baseLocation}</span>
          <span aria-hidden="true" className="opacity-45">
            ·
          </span>
          <span className="text-[var(--it-muted)]">{day.steps.length} stops</span>
        </p>
        <h2 className="font-editorial mt-1 text-2xl font-medium leading-tight text-[var(--it-ink)]">
          {day.headline}
        </h2>
      </div>

      {/* Hairline Vertical Rail + Numbered Stop Nodes */}
      <div ref={railRef} className="relative">
        {/* 1.5px stone base rail */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-[9px] top-4 w-[1.5px] bg-[#DDD6C9]"
        />
        {/* 1.5px forest-green scroll progress rail */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY, transformOrigin: "top" }}
          className="pointer-events-none absolute bottom-4 left-[9px] top-4 w-[1.5px] bg-[var(--it-accent)]"
        />

        <ol className="relative z-10 space-y-4">
          {day.steps.map((step, idx) => {
            const visited = visitedIds.includes(step.id);
            const utility = isUtilityStep(step);
            const cat = resolveStepCategory(step);
            const nextStep = day.steps[idx + 1];
            const swapCount = step.swaps?.length || 0;
            const nearbyCount = step.nearbySpots?.length || 0;
            const startTime = step.timeSlot.split(/[–-]/)[0]?.trim() || step.timeSlot;

            return (
              <li key={step.id} className="space-y-3">
                <div className="flex items-start gap-3.5">
                  {/* 18px Numbered Circular Node */}
                  <div className="flex w-5 shrink-0 justify-center pt-3">
                    <span
                      className={`flex h-[18px] w-[18px] items-center justify-center rounded-full text-[10px] font-semibold leading-none ${
                        visited
                          ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                          : step.stepType === "hotel"
                            ? "border-[1.5px] border-[var(--it-gold)] bg-[var(--it-surface)] text-[var(--it-gold)]"
                            : "border-[1.5px] border-[var(--it-accent)] bg-[var(--it-surface)] text-[var(--it-accent)]"
                      }`}
                    >
                      {visited ? <LuCheck className="h-2.5 w-2.5" aria-hidden="true" /> : idx + 1}
                    </span>
                  </div>

                  {/* Stop Card Column */}
                  <div className="min-w-0 flex-1 space-y-1.5">
                    {utility ? (
                      <button
                        type="button"
                        onClick={() => onSelectStep(step)}
                        className="flex w-full items-center gap-3 rounded-[16px] border border-[var(--it-border)] bg-[var(--it-surface)] p-3 text-left transition-colors hover:border-[var(--it-accent)]"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[var(--it-soft)] text-[var(--it-accent)]">
                          <UtilityIcon step={step} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--it-muted)]">
                            <span>{startTime}</span>
                            <span aria-hidden="true" className="opacity-45">
                              ·
                            </span>
                            <span>{step.duration}</span>
                            <span aria-hidden="true" className="opacity-45">
                              ·
                            </span>
                            <span>{cat.label}</span>
                          </p>
                          <h3 className="font-editorial mt-0.5 line-clamp-1 text-base font-medium text-[var(--it-ink)]">
                            {step.title}
                          </h3>
                        </div>
                        <LuChevronRight
                          className="h-4 w-4 shrink-0 text-[var(--it-muted)]/60"
                          aria-hidden="true"
                        />
                      </button>
                    ) : (
                      <article
                        onClick={() => onSelectStep(step)}
                        className="group relative cursor-pointer overflow-hidden rounded-[18px] border border-[var(--it-border)] bg-[var(--it-ink)]"
                      >
                        <ItineraryImage
                          src={step.image}
                          alt={step.title}
                          chineseLabel={step.chineseName}
                          aspectClass="aspect-[16/9]"
                          radiusClass="rounded-[18px]"
                          className="transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(to top, rgba(15,24,20,0.88) 0%, rgba(15,24,20,0.28) 42%, transparent 72%)",
                          }}
                        />

                        {/* Quiet Top-Left Meta + Optional Halal/Visited */}
                        <div className="absolute left-3 right-3 top-2.5 flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                              cat.kind === "halal"
                                ? "bg-[var(--it-terra)] text-white"
                                : "bg-black/55 text-white/95"
                            }`}
                          >
                            <CategoryIcon kind={cat.kind} />
                            <span>{startTime}</span>
                            <span aria-hidden="true" className="opacity-55">
                              ·
                            </span>
                            <span>{cat.label}</span>
                          </span>

                          {step.isOptional ? (
                            <span className="rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white/90">
                              Optional
                            </span>
                          ) : null}
                        </div>

                        {/* Clean Serif Title (1–2 lines) */}
                        <div className="absolute bottom-3 left-3.5 right-3.5">
                          <p className="text-[11px] font-medium text-white/75">
                            {step.duration}
                          </p>
                          <h3 className="font-editorial mt-0.5 line-clamp-2 text-[19px] font-medium leading-snug text-white">
                            {step.title}
                          </h3>
                        </div>
                      </article>
                    )}

                    {/* Quiet Single Footer Bar for Swaps & Nearby (opens tabbed drawer) */}
                    {swapCount > 0 || nearbyCount > 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          setOptionsTab(swapCount > 0 ? "swaps" : "nearby");
                          setOptionsStep(step);
                        }}
                        className="flex w-full items-center justify-between rounded-[12px] border border-[var(--it-border)] bg-[var(--it-surface)] px-3 py-2 text-xs font-medium text-[var(--it-accent)] transition-colors hover:bg-[var(--it-soft)]"
                      >
                        <span className="flex items-center gap-1.5">
                          {swapCount > 0 ? (
                            <span>
                              {swapCount} {swapCount === 1 ? "Swap" : "Swaps"}
                            </span>
                          ) : null}
                          {swapCount > 0 && nearbyCount > 0 ? (
                            <span aria-hidden="true" className="text-[var(--it-muted)] opacity-60">
                              ·
                            </span>
                          ) : null}
                          {nearbyCount > 0 ? (
                            <span className="text-[var(--it-muted)]">
                              {nearbyCount} Nearby
                            </span>
                          ) : null}
                        </span>
                        <LuChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    ) : null}
                  </div>
                </div>

                {/* Single-line Non-Wrapping Transit Hop along the Rail */}
                {step.transitToNext && nextStep ? (
                  <div className="flex items-center gap-3.5 pl-8">
                    <p className="inline-flex max-w-full items-center gap-1.5 truncate text-[11px] font-medium text-[var(--it-muted)]">
                      <HopModeIcon mode={step.transitToNext.mode} />
                      <span className="shrink-0 text-[var(--it-ink)]">
                        {formatCompactHop(step.transitToNext)}
                      </span>
                      <span aria-hidden="true" className="opacity-45">
                        ·
                      </span>
                      <span className="truncate">
                        to {shortDestination(nextStep.title)}
                      </span>
                    </p>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>

      {/* Quiet Day Backups Footer Button */}
      {day.dayBackups && day.dayBackups.length > 0 ? (
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setShowBackupsDrawer((v) => !v)}
            className="flex w-full items-center justify-between rounded-[14px] border border-[var(--it-border)] bg-[var(--it-surface)] px-4 py-3 text-xs font-medium text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
          >
            <span>
              Day {day.dayNumber} full-block swaps &amp; backups ({day.dayBackups.length})
            </span>
            <LuChevronRight
              className={`h-4 w-4 text-[var(--it-muted)] transition-transform ${
                showBackupsDrawer ? "rotate-90" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {showBackupsDrawer ? (
            <ul className="mt-2 divide-y divide-[var(--it-border)] overflow-hidden rounded-[16px] border border-[var(--it-border)] bg-[var(--it-surface)]">
              {day.dayBackups.map((bk) => (
                <li key={bk.id}>
                  <button
                    type="button"
                    onClick={() => onSelectBackup(bk)}
                    className="flex w-full items-center gap-3 p-3 text-left transition-colors hover:bg-[var(--it-soft)]"
                  >
                    <div className="h-12 w-14 shrink-0 overflow-hidden rounded-[10px] bg-[var(--it-track)]">
                      <ItineraryImage
                        src={bk.image}
                        alt={bk.title}
                        chineseLabel={bk.chineseName}
                        aspectClass="aspect-[7/6]"
                        radiusClass="rounded-[10px]"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-editorial line-clamp-1 text-sm font-medium text-[var(--it-ink)]">
                        {bk.title}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-[var(--it-muted)]">
                        {bk.transitFromPath}
                      </p>
                    </div>
                    <LuChevronRight
                      className="h-4 w-4 shrink-0 text-[var(--it-muted)]/60"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      <StepOptionsSheet
        step={optionsStep}
        initialTab={optionsTab}
        onClose={() => setOptionsStep(null)}
        onSelectBackup={onSelectBackup}
      />
    </div>
  );
}
