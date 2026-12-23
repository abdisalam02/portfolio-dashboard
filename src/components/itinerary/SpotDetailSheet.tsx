"use client";

import { useState, useEffect, useRef, TouchEvent } from "react";
import {
  LuBedDouble,
  LuCamera,
  LuCar,
  LuCheck,
  LuChevronLeft,
  LuChevronRight,
  LuClock,
  LuCopy,
  LuExternalLink,
  LuInfo,
  LuMapPin,
  LuNavigation,
  LuPlane,
  LuPlay,
  LuSearch,
  LuShield,
  LuTrainFront,
  LuX,
} from "react-icons/lu";
import { DayBackup, HotelPick, TimelineStep, VideoPreview } from "@/data/chinaItineraryData";
import { formatTransitDuration, isUtilityStep } from "@/lib/formatTransit";
import {
  isPlaceholderSavedPlace,
  resolveSavedPlaceImages,
  SAVED_CATEGORY_META,
  SavedPlaceRegion,
  SavedReelPlace,
} from "@/data/savedReelsPlaces";
import CopyChineseChip from "./CopyChineseChip";
import ItineraryImage from "./ItineraryImage";
import SwipePhotoDeck from "./skiper/SwipePhotoDeck";

export type DetailTarget =
  | { kind: "step"; item: TimelineStep }
  | { kind: "hotel"; item: HotelPick }
  | { kind: "backup"; item: DayBackup }
  | { kind: "saved"; item: SavedReelPlace }
  | null;

interface SpotDetailSheetProps {
  target: DetailTarget;
  onClose: () => void;
  visited?: boolean;
  onToggleVisited?: (id: string) => void;
  onViewSavedOnMap?: (place: SavedReelPlace) => void;
  onUpdateSavedRegion?: (id: string, region: SavedPlaceRegion) => void;
  onDeleteSavedPlace?: (id: string) => void;
}

type DetailTab = "plan" | "swaps" | "nearby" | "tips";

function deriveCutoffOrCost(step: TimelineStep): { label: string; value: string } {
  const hay = `${step.winterTip} ${step.notes || ""}`;
  const closeMatch = hay.match(/closes?\s+(?:strictly\s+at\s+|at\s+)?(\d{1,2}:\d{2})/i);
  if (closeMatch) return { label: "Cutoff", value: `Closes ${closeMatch[1]}` };
  const openMatch = hay.match(/opens?\s+(\d{1,2}:\d{2})/i);
  if (openMatch) return { label: "Hours", value: `Opens ${openMatch[1]}` };
  const priceMatch = hay.match(/(¥\s?\d+(?:[–-]\s?¥?\d+)?|\$\d+(?:[–-]\$\d+)?)/);
  if (priceMatch) return { label: "Est. cost", value: priceMatch[1].replace(/\s+/g, "") };
  if (/\bfree\b/i.test(hay)) return { label: "Cost", value: "Free" };
  return { label: "Stay", value: step.stepType === "hotel" ? "Booked" : step.isOptional ? "Optional" : "Planned" };
}

function shortNextHop(step: TimelineStep): string {
  const hop = step.transitToNext;
  if (!hop) return "Final stop";
  const dur = formatTransitDuration(hop.estMinutes).replace(" min", "m");
  if (hop.mode === "Walk") return `${dur} walk`;
  if (hop.mode === "On-Site") return "On-site";
  return `${dur} ${hop.mode}`;
}

function nonDuplicateRouteDetail(hop: NonNullable<TimelineStep["transitToNext"]>): string | null {
  const primary = (hop.shortInstruction || "").toLowerCase().trim();
  const detail = (hop.routeDetail || "").trim();
  if (!detail) return null;
  if (primary && detail.toLowerCase().includes(primary)) return null;
  if (primary && primary.includes(detail.toLowerCase())) return null;
  return detail;
}

function VideoPreviewStrip({ items }: { items?: VideoPreview[] }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="space-y-2">
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--it-muted)]">
        Video Previews
      </p>
      <div className="flex flex-wrap gap-1.5">
        {items.map((vid, idx) => {
          const isDirect = !vid.isSearch;
          return (
            <a
              key={`${vid.url}-${idx}`}
              href={vid.url}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex min-h-[34px] max-w-full items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors ${
                isDirect
                  ? "border-[var(--it-accent)]/30 bg-[var(--it-soft)] text-[var(--it-accent)] hover:border-[var(--it-accent)]"
                  : "border-[var(--it-border)] bg-[var(--it-bg)] text-[var(--it-ink)] hover:border-[var(--it-ink)]"
              }`}
            >
              {isDirect ? (
                <LuPlay className="h-3 w-3 shrink-0" aria-hidden="true" />
              ) : (
                <LuSearch className="h-3 w-3 shrink-0 text-[var(--it-muted)]" aria-hidden="true" />
              )}
              <span className="truncate">{vid.label}</span>
              <LuExternalLink className="h-2.5 w-2.5 shrink-0 opacity-60" aria-hidden="true" />
            </a>
          );
        })}
      </div>
    </div>
  );
}

function ShotListCard({
  shotList,
  lookForNote,
}: {
  shotList?: string[];
  lookForNote?: string;
}) {
  if ((!shotList || shotList.length === 0) && !lookForNote) return null;
  return (
    <div className="space-y-3">
      {lookForNote ? (
        <div className="rounded-[12px] border border-[var(--it-border)] bg-[var(--it-bg)] p-3 text-xs leading-relaxed text-[var(--it-ink)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--it-accent)]">
            Look For / Skip
          </p>
          <p className="mt-1">{lookForNote}</p>
        </div>
      ) : null}
      {shotList && shotList.length > 0 ? (
        <div className="rounded-[12px] border border-[var(--it-border)] bg-[var(--it-surface)] p-3 text-xs">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--it-muted)]">
            <LuCamera className="h-3.5 w-3.5" aria-hidden="true" />
            What to expect / Gallery shots
          </p>
          <ul className="mt-2 space-y-1.5 leading-relaxed text-[var(--it-ink)]">
            {shotList.map((shot, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--it-soft)] text-[10px] font-bold text-[var(--it-accent)]">
                  {idx + 1}
                </span>
                <span>{shot}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Editorial Spot Detail Sheet inspired by TripGlide & La Selva:
 * clean hero photo with vertical thumbnail rail, serif title below,
 * 3-column scannable metric strip, segmented tabs (Plan | Swaps | Nearby | Tips),
 * and sticky 2-button footer (Copy Chinese + Open Amap).
 */
export default function SpotDetailSheet({
  target,
  onClose,
  visited = false,
  onToggleVisited,
  onViewSavedOnMap,
  onUpdateSavedRegion,
  onDeleteSavedPlace,
}: SpotDetailSheetProps) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<DetailTab>("plan");
  const [copiedFooter, setCopiedFooter] = useState(false);
  const [overrideTarget, setOverrideTarget] = useState<DetailTarget>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setPhotoIdx(0);
    setLightboxOpen(false);
    setActiveTab("plan");
    setCopiedFooter(false);
    setOverrideTarget(null);
  }, [target]);

  const current = overrideTarget ?? target;

  const resolvedSavedImages =
    current?.kind === "saved" ? resolveSavedPlaceImages(current.item) : [];
  const imagesLength =
    current?.kind === "saved"
      ? resolvedSavedImages.length || 1
      : current?.item.images?.length || 1;

  useEffect(() => {
    if (!current) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxOpen) setLightboxOpen(false);
        else if (overrideTarget) setOverrideTarget(null);
        else onClose();
      } else if (e.key === "ArrowLeft" && imagesLength > 1) {
        setPhotoIdx((i) => (i - 1 + imagesLength) % imagesLength);
      } else if (e.key === "ArrowRight" && imagesLength > 1) {
        setPhotoIdx((i) => (i + 1) % imagesLength);
      }
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [current, lightboxOpen, overrideTarget, imagesLength, onClose]);

  if (!current) return null;

  const images =
    current.kind === "saved"
      ? resolvedSavedImages
      : current.item.images && current.item.images.length > 0
        ? current.item.images
        : [current.item.image];
  const safeIdx = Math.min(photoIdx, images.length - 1);
  const title =
    current.kind === "hotel" || current.kind === "saved"
      ? current.item.name
      : current.item.title;
  const chineseName = current.item.chineseName || title;
  const amapHref = `https://uri.amap.com/search?keyword=${encodeURIComponent(chineseName)}`;
  const appleMapsHref = `https://maps.apple.com/?q=${encodeURIComponent(chineseName)}`;

  const handleCopyFooter = async () => {
    try {
      await navigator.clipboard.writeText(chineseName);
    } catch {
      const el = document.createElement("textarea");
      el.value = chineseName;
      el.setAttribute("readonly", "");
      el.style.position = "absolute";
      el.style.left = "-9999px";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopiedFooter(true);
    window.setTimeout(() => setCopiedFooter(false), 1800);
  };

  const prevPhoto = () =>
    setPhotoIdx((i) => (i - 1 + images.length) % images.length);
  const nextPhoto = () => setPhotoIdx((i) => (i + 1) % images.length);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || images.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta > 0) prevPhoto();
    else nextPhoto();
  };

  const stepItem = current.kind === "step" ? current.item : null;
  const swapList = stepItem?.swaps || [];
  const nearbyList = stepItem?.nearbySpots || [];

  const availableTabs: { id: DetailTab; label: string }[] = stepItem
    ? [
        { id: "plan", label: "Plan" },
        ...(swapList.length > 0 ? [{ id: "swaps" as const, label: `Swaps (${swapList.length})` }] : []),
        ...(nearbyList.length > 0 ? [{ id: "nearby" as const, label: `Nearby (${nearbyList.length})` }] : []),
        { id: "tips", label: "Tips" },
      ]
    : [];

  const thirdMetric = stepItem ? deriveCutoffOrCost(stepItem) : null;
  const routeDetailUnique = stepItem?.transitToNext
    ? nonDuplicateRouteDetail(stepItem.transitToNext)
    : null;

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4"
        onClick={onClose}
      >
        <div
          className="flex max-h-[92dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)] sm:rounded-[20px]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Scrollable Content */}
          <div className="itinerary-scroll-hide min-h-0 flex-1 overflow-y-auto pb-24">
            {/* Hero Image (clean — title lives below so arrows never collide) */}
            <div className="p-2.5 pb-0">
              {current.kind === "step" && isUtilityStep(current.item) ? (
                <div className="flex items-center justify-between gap-3 rounded-[16px] bg-[var(--it-ink)] p-4 text-white">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[var(--it-accent)] text-white">
                      {current.item.title.toLowerCase().includes("flight") ||
                      current.item.title.toLowerCase().includes("land") ||
                      current.item.title.toLowerCase().includes("airport") ? (
                        <LuPlane className="h-5 w-5" aria-hidden="true" />
                      ) : current.item.title.toLowerCase().includes("train") ||
                        current.item.title.toLowerCase().includes("metro") ? (
                        <LuTrainFront className="h-5 w-5" aria-hidden="true" />
                      ) : current.item.stepType === "hotel" ||
                        current.item.title.toLowerCase().includes("reset") ? (
                        <LuBedDouble className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <LuCar className="h-5 w-5" aria-hidden="true" />
                      )}
                    </span>
                    <p className="text-xs font-medium text-white/80">
                      {current.item.timeSlot} ({current.item.duration})
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {onToggleVisited ? (
                      <button
                        type="button"
                        onClick={() => onToggleVisited(current.item.id)}
                        aria-label={visited ? "Marked visited" : "Mark visited"}
                        className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                          visited
                            ? "bg-[var(--it-accent)] text-white"
                            : "bg-white/15 text-white hover:bg-white/25"
                        }`}
                      >
                        <LuCheck className="h-4 w-4" aria-hidden="true" />
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Close details"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                    >
                      <LuX className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : (
                <SwipePhotoDeck
                  images={images}
                  activeIdx={safeIdx}
                  onChangeIdx={setPhotoIdx}
                  title={title}
                  chineseLabel={chineseName}
                  onOpenLightbox={() => setLightboxOpen(true)}
                  verticalThumbRail
                  topLeftSlot={
                    <button
                      type="button"
                      onClick={overrideTarget ? () => setOverrideTarget(null) : onClose}
                      aria-label={overrideTarget ? "Back to main stop" : "Close details"}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/75"
                    >
                      {overrideTarget ? (
                        <LuChevronLeft className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <LuX className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  }
                  topRightSlot={
                    current.kind === "step" && onToggleVisited ? (
                      <button
                        type="button"
                        onClick={() => onToggleVisited(current.item.id)}
                        aria-label={visited ? "Visited" : "Mark visited"}
                        aria-pressed={visited}
                        className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                          visited
                            ? "bg-[var(--it-accent)] text-white"
                            : "bg-black/50 text-white hover:bg-black/75"
                        }`}
                      >
                        <LuCheck className="h-4 w-4" aria-hidden="true" />
                      </button>
                    ) : null
                  }
                />
              )}
            </div>

            {/* Body Header: Quiet Meta + Serif Title + Copy Chinese */}
            <div className="space-y-4 px-4 pt-4 sm:px-5">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[var(--it-muted)]">
                  {current.kind === "step" ? (
                    <>
                      <span>{current.item.timeSlot}</span>
                      <span aria-hidden="true" className="opacity-45">
                        ·
                      </span>
                      <span>
                        {current.item.stepType === "free-time"
                          ? "Explore"
                          : current.item.stepType === "hotel"
                            ? "Stay"
                            : current.item.stepType.charAt(0).toUpperCase() +
                              current.item.stepType.slice(1)}
                      </span>
                      {current.item.halalStatus === "halal-bonus" ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--it-terra)] px-2 py-0.5 text-[10px] font-semibold text-white">
                          <LuShield className="h-3 w-3" aria-hidden="true" />
                          Halal 清真
                        </span>
                      ) : null}
                    </>
                  ) : current.kind === "saved" ? (
                    <>
                      <span>{current.item.neighborhood}</span>
                      <span aria-hidden="true" className="opacity-45">
                        ·
                      </span>
                      <span>
                        {SAVED_CATEGORY_META[current.item.category]?.label || "Saved"}
                      </span>
                      {isPlaceholderSavedPlace(current.item) ? (
                        <span className="rounded-full bg-[var(--it-soft)] px-2 py-0.5 text-[10px] text-[var(--it-muted)]">
                          Placeholder img
                        </span>
                      ) : null}
                    </>
                  ) : current.kind === "hotel" ? (
                    <span>
                      {current.item.status === "booked"
                        ? "Confirmed stay"
                        : `${current.item.estNokPerPersonNight} pp`}
                    </span>
                  ) : (
                    <span>Backup option</span>
                  )}
                </div>

                <h2 className="font-editorial mt-1 text-2xl font-medium leading-tight text-[var(--it-ink)]">
                  {title}
                </h2>
              </div>

              <CopyChineseChip text={chineseName} label="Tap to copy Chinese name" />

              {/* STEP VIEW: 3-Column Metric Strip + Segmented Tabs */}
              {stepItem ? (
                <>
                  <div className="grid grid-cols-3 divide-x divide-[var(--it-border)] overflow-hidden rounded-[14px] border border-[var(--it-border)] bg-[var(--it-bg)] py-2.5 text-center">
                    <div className="px-2">
                      <p className="text-[10px] font-medium text-[var(--it-muted)]">
                        Duration
                      </p>
                      <p className="mt-0.5 truncate text-xs font-semibold text-[var(--it-ink)]">
                        {stepItem.duration}
                      </p>
                    </div>
                    <div className="px-2">
                      <p className="text-[10px] font-medium text-[var(--it-muted)]">
                        Next Hop
                      </p>
                      <p className="mt-0.5 truncate text-xs font-semibold text-[var(--it-accent)]">
                        {shortNextHop(stepItem)}
                      </p>
                    </div>
                    <div className="px-2">
                      <p className="text-[10px] font-medium text-[var(--it-muted)]">
                        {thirdMetric?.label || "Status"}
                      </p>
                      <p className="mt-0.5 truncate text-xs font-semibold text-[var(--it-ink)]">
                        {thirdMetric?.value || "Planned"}
                      </p>
                    </div>
                  </div>

                  {/* TripGlide Segmented Tabs */}
                  <div
                    role="tablist"
                    aria-label="Spot details"
                    className="flex items-center gap-5 border-b border-[var(--it-border)]"
                  >
                    {availableTabs.map((t) => {
                      const active = activeTab === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveTab(t.id)}
                          className={`relative pb-2 text-xs font-semibold transition-colors ${
                            active ? "text-[var(--it-accent)]" : "text-[var(--it-muted)]"
                          }`}
                        >
                          {t.label}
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

                  {activeTab === "plan" ? (
                    <div className="space-y-3 text-xs leading-relaxed">
                      <p className="text-[13px] text-[var(--it-ink)]">
                        {stepItem.winterTip}
                      </p>

                      {stepItem.transitToNext ? (
                        <div className="flex items-start gap-2.5 rounded-[12px] bg-[var(--it-bg)] p-3">
                          <LuNavigation
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--it-accent)]"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="font-semibold text-[var(--it-ink)]">
                              {stepItem.transitToNext.shortInstruction ||
                                `${shortNextHop(stepItem)} (${stepItem.transitToNext.mode})`}
                            </p>
                            {routeDetailUnique ? (
                              <p className="mt-0.5 text-[var(--it-muted)]">
                                {routeDetailUnique}
                                {stepItem.transitToNext.estRmb
                                  ? ` (${stepItem.transitToNext.estRmb})`
                                  : ""}
                              </p>
                            ) : null}
                          </div>
                        </div>
                      ) : null}

                      <VideoPreviewStrip items={stepItem.videoPreviews} />

                      <a
                        href={appleMapsHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--it-muted)] underline-offset-2 hover:text-[var(--it-ink)] hover:underline"
                      >
                        <span>Open in Apple Maps</span>
                        <LuExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  ) : null}

                  {activeTab === "swaps" ? (
                    <ul className="divide-y divide-[var(--it-border)]">
                      {swapList.map((sw) => (
                        <li key={sw.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setPhotoIdx(0);
                              setOverrideTarget({ kind: "backup", item: sw });
                            }}
                            className="flex w-full items-center gap-3 py-2.5 text-left hover:opacity-80"
                          >
                            <div className="h-12 w-14 shrink-0 overflow-hidden rounded-[10px] bg-[var(--it-track)]">
                              <ItineraryImage
                                src={sw.image}
                                alt={sw.title}
                                chineseLabel={sw.chineseName}
                                aspectClass="aspect-[7/6]"
                                radiusClass="rounded-[10px]"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-editorial line-clamp-1 text-sm font-medium text-[var(--it-ink)]">
                                {sw.title}
                              </p>
                              <p className="truncate text-[11px] text-[var(--it-muted)]">
                                {sw.transitFromPath}
                              </p>
                            </div>
                            <LuChevronRight className="h-4 w-4 shrink-0 text-[var(--it-muted)]" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {activeTab === "nearby" ? (
                    <ul className="divide-y divide-[var(--it-border)]">
                      {nearbyList.map((nb) => (
                        <li key={nb.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setPhotoIdx(0);
                              setOverrideTarget({ kind: "backup", item: nb });
                            }}
                            className="flex w-full items-center gap-3 py-2.5 text-left hover:opacity-80"
                          >
                            <div className="h-12 w-14 shrink-0 overflow-hidden rounded-[10px] bg-[var(--it-track)]">
                              <ItineraryImage
                                src={nb.image}
                                alt={nb.title}
                                chineseLabel={nb.chineseName}
                                aspectClass="aspect-[7/6]"
                                radiusClass="rounded-[10px]"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-editorial line-clamp-1 text-sm font-medium text-[var(--it-ink)]">
                                {nb.title}
                              </p>
                              <p className="truncate text-[11px] text-[var(--it-muted)]">
                                {nb.transitFromPath}
                              </p>
                            </div>
                            <LuChevronRight className="h-4 w-4 shrink-0 text-[var(--it-muted)]" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {activeTab === "tips" ? (
                    <div className="space-y-3 text-xs leading-relaxed">
                      <div className="rounded-[12px] bg-[var(--it-soft)] p-3.5 text-[var(--it-ink)]">
                        <p className="flex items-center gap-1.5 font-semibold text-[var(--it-accent)]">
                          <LuInfo className="h-3.5 w-3.5" aria-hidden="true" />
                          Logistics &amp; Tips
                        </p>
                        <p className="mt-1.5">{stepItem.notes || stepItem.winterTip}</p>
                      </div>
                      <ShotListCard
                        shotList={stepItem.shotList}
                        lookForNote={stepItem.lookForNote}
                      />
                      {stepItem.halalStatus !== "n/a" ? (
                        <p className="rounded-[12px] bg-[var(--it-terra-soft)] p-3 text-[var(--it-ink)]">
                          <strong className="font-semibold text-[var(--it-terra)]">
                            Dietary check:
                          </strong>{" "}
                          {stepItem.halalStatus === "halal-bonus"
                            ? "Halal (清真) friendly anchor — still confirm no lard."
                            : "Ask staff for strictly no pork and no lard (不要猪肉，不要猪油)."}
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                </>
              ) : current.kind === "hotel" ? (
                <div className="space-y-3 text-xs">
                  <div className="flex items-start gap-2 rounded-[12px] bg-[var(--it-bg)] p-3">
                    <LuMapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--it-accent)]" />
                    <div>
                      <p className="font-medium text-[var(--it-ink)]">
                        {current.item.area}
                      </p>
                      <p className="mt-1 leading-relaxed text-[var(--it-muted)]">
                        {current.item.notes}
                      </p>
                    </div>
                  </div>
                  <VideoPreviewStrip items={current.item.videoPreviews} />
                  <ShotListCard
                    shotList={current.item.shotList}
                    lookForNote={current.item.lookForNote}
                  />
                  <a
                    href={appleMapsHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[var(--it-muted)] hover:text-[var(--it-ink)]"
                  >
                    <span>Open in Apple Maps</span>
                    <LuExternalLink className="h-3 w-3" />
                  </a>
                </div>
              ) : current.kind === "saved" ? (
                <div className="space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-2 rounded-[12px] bg-[var(--it-bg)] p-3">
                    <div className="flex items-start gap-2">
                      <LuClock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--it-accent)]" />
                      <div>
                        <p className="text-[10px] text-[var(--it-muted)]">Best Time</p>
                        <p className="font-medium text-[var(--it-ink)]">
                          {current.item.bestTime || "Anytime"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <LuNavigation className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--it-accent)]" />
                      <div>
                        <p className="text-[10px] text-[var(--it-muted)]">Cost</p>
                        <p className="font-medium text-[var(--it-ink)]">
                          {current.item.estCost || "Varies"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="rounded-[12px] bg-[var(--it-soft)] p-3 leading-relaxed text-[var(--it-ink)]">
                    {current.item.note}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {current.item.sourceUrl ? (
                      <a
                        href={current.item.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] px-3 font-medium text-[var(--it-ink)]"
                      >
                        <span>Source Reel</span>
                        <LuExternalLink className="h-3 w-3" />
                      </a>
                    ) : null}
                    {onViewSavedOnMap && current.item.coords ? (
                      <button
                        type="button"
                        onClick={() => onViewSavedOnMap(current.item)}
                        className="min-h-[34px] rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] px-3 font-medium text-[var(--it-accent)]"
                      >
                        View on Map
                      </button>
                    ) : null}
                    {onUpdateSavedRegion ? (
                      <select
                        value={current.item.regionId}
                        onChange={(e) =>
                          onUpdateSavedRegion(
                            current.item.id,
                            e.target.value as SavedPlaceRegion
                          )
                        }
                        className="min-h-[34px] rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] px-2.5 text-xs text-[var(--it-ink)]"
                      >
                        <option value="chengdu">Chengdu</option>
                        <option value="chongqing">Chongqing</option>
                        <option value="yunnan">Yunnan</option>
                        <option value="thailand">Thailand</option>
                      </select>
                    ) : null}
                    {onDeleteSavedPlace ? (
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteSavedPlace(current.item.id);
                          onClose();
                        }}
                        className="ml-auto text-xs font-medium text-[var(--it-terra)] hover:underline"
                      >
                        Delete
                      </button>
                    ) : null}
                  </div>
                </div>
              ) : current.kind === "backup" ? (
                <div className="space-y-3 text-xs">
                  <p className="font-medium text-[var(--it-accent)]">
                    {current.item.transitFromPath}
                  </p>
                  <p className="rounded-[12px] bg-[var(--it-soft)] p-3 leading-relaxed text-[var(--it-ink)]">
                    {current.item.notes}
                  </p>
                  <VideoPreviewStrip items={current.item.videoPreviews} />
                  <ShotListCard
                    shotList={current.item.shotList}
                    lookForNote={current.item.lookForNote}
                  />
                </div>
              ) : null}
            </div>
          </div>

          {/* Sticky 2-Button Editorial Footer */}
          <div className="grid grid-cols-2 gap-2.5 border-t border-[var(--it-border)] bg-[var(--it-surface)] px-4 py-3 sm:px-5">
            <button
              type="button"
              onClick={handleCopyFooter}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] px-4 text-xs font-semibold text-[var(--it-ink)] transition-colors hover:border-[var(--it-accent)]"
            >
              {copiedFooter ? (
                <>
                  <LuCheck className="h-3.5 w-3.5 text-[var(--it-accent)]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <LuCopy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Chinese</span>
                </>
              )}
            </button>
            <a
              href={amapHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[var(--it-accent)] px-4 text-xs font-semibold text-[var(--it-accent-fg)] transition-opacity hover:opacity-90"
            >
              <span>Open Amap</span>
              <LuExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen photo viewer"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/95 p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen photo"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <LuX className="h-5 w-5" />
          </button>
          <img
            src={images[safeIdx]}
            alt={title}
            className="max-h-[82dvh] max-w-full rounded-[12px] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          {images.length > 1 ? (
            <div className="mt-4 flex items-center gap-4" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={prevPhoto}
                aria-label="Previous photo"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white"
              >
                <LuChevronLeft className="h-5 w-5" />
              </button>
              <span className="text-xs font-medium text-white/80">
                {safeIdx + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={nextPhoto}
                aria-label="Next photo"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white"
              >
                <LuChevronRight className="h-5 w-5" />
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
