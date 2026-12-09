"use client";

import { useState, useEffect, useRef, TouchEvent } from "react";
import {
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiNavigation,
  FiShield,
  FiMapPin,
  FiCheck,
  FiExternalLink,
  FiInfo,
  FiHome,
  FiTruck,
} from "react-icons/fi";
import { MdFlight, MdTrain, MdDirectionsSubway } from "react-icons/md";
import {
  DayBackup,
  HotelPick,
  TimelineStep,
} from "@/data/chinaItineraryData";
import { formatTransitHuman, isUtilityStep } from "@/lib/formatTransit";
import {
  isPlaceholderSavedPlace,
  resolveSavedPlaceImages,
  SAVED_CATEGORY_META,
  SavedPlaceRegion,
  SavedReelPlace,
} from "@/data/savedReelsPlaces";
import CopyChineseChip from "./CopyChineseChip";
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

/**
 * Multi-photo detail modal using Skiper48 SwipePhotoDeck, fullscreen lightbox,
 * Mark Visited toggle, 1-tap Chinese copy, winterTip, and Amap / Apple Maps links.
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
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setPhotoIdx(0);
    setLightboxOpen(false);
  }, [target]);

  const resolvedSavedImages =
    target?.kind === "saved" ? resolveSavedPlaceImages(target.item) : [];

  const imagesLength =
    target?.kind === "saved"
      ? resolvedSavedImages.length || 1
      : target?.item.images?.length || 1;

  useEffect(() => {
    if (!target) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxOpen) setLightboxOpen(false);
        else onClose();
      } else if (e.key === "ArrowLeft" && imagesLength > 1) {
        setPhotoIdx((i) => (i - 1 + imagesLength) % imagesLength);
      } else if (e.key === "ArrowRight" && imagesLength > 1) {
        setPhotoIdx((i) => (i + 1) % imagesLength);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [target, lightboxOpen, imagesLength, onClose]);

  if (!target) return null;

  const images =
    target.kind === "saved"
      ? resolvedSavedImages
      : target.item.images && target.item.images.length > 0
      ? target.item.images
      : [target.item.image];
  const safeIdx = Math.min(photoIdx, images.length - 1);
  const title =
    target.kind === "hotel" || target.kind === "saved"
      ? target.item.name
      : target.item.title;
  const chineseName = target.item.chineseName || title;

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

  const amapHref = `https://uri.amap.com/search?keyword=${encodeURIComponent(chineseName)}`;
  const appleMapsHref = `https://maps.apple.com/?q=${encodeURIComponent(chineseName)}`;

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4"
        onClick={onClose}
      >
        <div
          className="itinerary-scroll-hide max-h-[94dvh] w-full max-w-xl overflow-y-auto rounded-t-[20px] bg-[var(--it-surface)] text-[var(--it-ink)] sm:rounded-[20px]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-2.5 pb-0">
            {target.kind === "step" && isUtilityStep(target.item) ? (
              <div className="relative rounded-[18px] bg-[var(--it-ink)] p-4 text-white sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[var(--it-accent)] text-[var(--it-accent-fg)]">
                      {target.item.title.toLowerCase().includes("flight") ||
                      target.item.title.toLowerCase().includes("land") ||
                      target.item.title.toLowerCase().includes("airport") ? (
                        <MdFlight className="h-6 w-6" aria-hidden="true" />
                      ) : target.item.title.toLowerCase().includes("train") ? (
                        <MdTrain className="h-6 w-6" aria-hidden="true" />
                      ) : target.item.title.toLowerCase().includes("metro") ? (
                        <MdDirectionsSubway className="h-6 w-6" aria-hidden="true" />
                      ) : target.item.title.toLowerCase().includes("rest") ||
                        target.item.title.toLowerCase().includes("recovery") ? (
                        <FiHome className="h-6 w-6" aria-hidden="true" />
                      ) : (
                        <FiTruck className="h-6 w-6" aria-hidden="true" />
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-medium text-white/75">
                        {target.item.timeSlot} ({target.item.duration})
                      </p>
                      <h2 className="mt-0.5 text-xl font-semibold leading-tight text-white">
                        {title}
                      </h2>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close details"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                  >
                    <FiX className="h-4 w-4" />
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
                topLeftSlot={
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close details"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-black/75 text-white hover:bg-black"
                  >
                    <FiX className="h-5 w-5" />
                  </button>
                }
                topRightSlot={
                  <div className="flex items-center gap-1.5">
                    {target.kind === "step" &&
                    target.item.halalStatus === "halal-bonus" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--it-accent)] px-3 py-1 text-xs font-medium text-[var(--it-accent-fg)]">
                        <FiShield className="h-3 w-3" aria-hidden="true" />
                        Halal 清真
                      </span>
                    ) : null}
                    {target.kind === "hotel" ? (
                      <span className="rounded-full bg-black/75 px-3 py-1 text-xs font-medium text-white">
                        {target.item.estNokPerPersonNight} pp
                      </span>
                    ) : null}
                    {target.kind === "saved" ? (
                      <>
                        {isPlaceholderSavedPlace(target.item) ? (
                          <span className="rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-medium text-white">
                            Placeholder img
                          </span>
                        ) : null}
                        <span
                          className="rounded-full px-3 py-1 text-xs font-semibold text-white"
                          style={{
                            backgroundColor:
                              SAVED_CATEGORY_META[target.item.category]?.color || "#0E7490",
                          }}
                        >
                          {SAVED_CATEGORY_META[target.item.category]?.label || "Saved"}
                        </span>
                      </>
                    ) : null}
                  </div>
                }
                bottomOverlay={
                  <div>
                    {target.kind === "step" ? (
                      <p className="text-xs font-medium text-white/85">
                        {target.item.timeSlot} ({target.item.duration})
                      </p>
                    ) : target.kind === "saved" ? (
                      <p className="text-xs font-medium text-white/85">
                        {target.item.neighborhood}
                      </p>
                    ) : null}
                    <h2 className="mt-0.5 text-2xl font-semibold leading-tight text-white">
                      {title}
                    </h2>
                  </div>
                }
              />
            )}
          </div>

          <div className="space-y-3.5 p-4 sm:p-5">
            <CopyChineseChip
              text={chineseName}
              label="Tap to copy Chinese name for DiDi / Amap"
            />

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={amapHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] px-3.5 text-xs font-medium text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
              >
                <span>Open in Amap (高德)</span>
                <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={appleMapsHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] px-3.5 text-xs font-medium text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
              >
                <span>Apple Maps</span>
                <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {target.kind === "step" && onToggleVisited ? (
                <button
                  type="button"
                  onClick={() => onToggleVisited(target.item.id)}
                  className={`ml-auto inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-colors ${
                    visited
                      ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                      : "bg-[var(--it-soft)] text-[var(--it-ink)]"
                  }`}
                >
                  <FiCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{visited ? "Visited" : "Mark Visited"}</span>
                </button>
              ) : null}
            </div>

            {target.kind === "step" ? (
              <>
                <div className="grid gap-2 rounded-[14px] bg-[var(--it-bg)] p-3.5 text-xs sm:grid-cols-2">
                  <div className="flex items-start gap-2">
                    <FiClock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--it-accent-deep)]" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] text-[var(--it-muted)]">Time &amp; Stay</p>
                      <p className="font-medium text-[var(--it-ink)]">
                        {target.item.timeSlot} ({target.item.duration})
                      </p>
                    </div>
                  </div>
                  {target.item.transitToNext ? (
                    <div className="flex items-start gap-2">
                      <FiNavigation className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--it-accent-deep)]" aria-hidden="true" />
                      <div>
                        <p className="text-[11px] text-[var(--it-muted)]">
                          Next Hop ({target.item.transitToNext.mode})
                        </p>
                        <p className="font-medium text-[var(--it-ink)]">
                          {formatTransitHuman(target.item.transitToNext)}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[var(--it-muted)]">
                          {target.item.transitToNext.routeDetail} ({target.item.transitToNext.estRmb})
                        </p>
                      </div>
                    </div>
                  ) : null}
                </div>

                <div className="rounded-[14px] bg-[var(--it-soft)] p-3.5 text-xs leading-relaxed text-[var(--it-ink)]">
                  <p className="flex items-center gap-1.5 font-semibold text-[var(--it-accent-deep)]">
                    <FiInfo className="h-3.5 w-3.5" aria-hidden="true" />
                    Winter Logistics Tip
                  </p>
                  <p className="mt-1">{target.item.winterTip}</p>
                </div>
              </>
            ) : target.kind === "hotel" ? (
              <>
                <div className="flex flex-wrap gap-1.5">
                  {target.item.vibeTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[var(--it-soft)] px-3 py-1 text-xs font-medium text-[var(--it-ink)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="space-y-2 rounded-[14px] bg-[var(--it-bg)] p-3.5 text-xs">
                  <div className="flex items-start gap-2">
                    <FiMapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--it-accent-deep)]" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] text-[var(--it-muted)]">
                        Area &amp; Est. Rate
                      </p>
                      <p className="font-medium text-[var(--it-ink)]">
                        {target.item.area} / {target.item.estNokPerRoomNight} room ({target.item.estNokPerPersonNight} pp)
                      </p>
                    </div>
                  </div>
                  <p className="leading-relaxed text-[var(--it-ink)]">
                    {target.item.notes}
                  </p>
                </div>
              </>
            ) : target.kind === "saved" ? (
              <>
                <div className="grid gap-2 rounded-[14px] bg-[var(--it-bg)] p-3.5 text-xs sm:grid-cols-2">
                  <div className="flex items-start gap-2">
                    <FiClock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--it-accent-deep)]" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] text-[var(--it-muted)]">Best Time &amp; Est. Cost</p>
                      <p className="font-medium text-[var(--it-ink)]">
                        {target.item.bestTime || "Anytime"} / {target.item.estCost || "Varies"}
                      </p>
                    </div>
                  </div>
                  {target.item.transitTip ? (
                    <div className="flex items-start gap-2">
                      <FiNavigation className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--it-accent-deep)]" aria-hidden="true" />
                      <div>
                        <p className="text-[11px] text-[var(--it-muted)]">Getting There</p>
                        <p className="font-medium text-[var(--it-ink)]">
                          {target.item.transitTip}
                        </p>
                      </div>
                    </div>
                  ) : null}
                </div>

                <div className="rounded-[14px] bg-[var(--it-soft)] p-3.5 text-xs leading-relaxed text-[var(--it-ink)]">
                  <p className="flex items-center gap-1.5 font-semibold text-[var(--it-accent-deep)]">
                    <FiInfo className="h-3.5 w-3.5" aria-hidden="true" />
                    Spot Summary {target.item.halalHint ? "(Halal / No-Pork Friendly)" : ""}
                  </p>
                  <p className="mt-1">{target.item.note}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-[var(--it-border)] pt-3">
                  {target.item.sourceUrl ? (
                    <a
                      href={target.item.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] px-3.5 text-xs font-medium text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
                    >
                      <span>Open Source Reel</span>
                      <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}

                  {onUpdateSavedRegion ? (
                    <select
                      value={target.item.regionId}
                      onChange={(e) =>
                        onUpdateSavedRegion(
                          target.item.id,
                          e.target.value as SavedPlaceRegion
                        )
                      }
                      aria-label="Move spot to another city"
                      className="min-h-[36px] rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] px-3 text-xs font-medium text-[var(--it-ink)]"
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
                        onDeleteSavedPlace(target.item.id);
                        onClose();
                      }}
                      className="inline-flex min-h-[36px] items-center rounded-full border border-[#B94122]/30 bg-[#FCEEE8] px-3 text-xs font-medium text-[#B94122]"
                    >
                      Remove
                    </button>
                  ) : null}

                  {onViewSavedOnMap && target.item.regionId !== "thailand" ? (
                    <button
                      type="button"
                      onClick={() => onViewSavedOnMap(target.item)}
                      className="ml-auto inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[var(--it-accent)] px-4 text-xs font-semibold text-[var(--it-accent-fg)] hover:opacity-90"
                    >
                      <FiMapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Show on Map</span>
                    </button>
                  ) : null}
                </div>
              </>
            ) : (
              <div className="space-y-2 rounded-[14px] bg-[var(--it-bg)] p-3.5 text-xs">
                <p className="font-medium text-[var(--it-accent-deep)]">
                  From main path: {target.item.transitFromPath}
                </p>
                <p className="leading-relaxed text-[var(--it-ink)]">
                  {target.item.notes}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Photo Lightbox */}
      {lightboxOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen photo viewer"
          onClick={() => setLightboxOpen(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-3"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen photo"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <FiX className="h-5 w-5" />
          </button>

          {images.length > 1 ? (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prevPhoto();
                }}
                aria-label="Previous fullscreen photo"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                <FiChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nextPhoto();
                }}
                aria-label="Next fullscreen photo"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                <FiChevronRight className="h-6 w-6" />
              </button>
            </>
          ) : null}

          <img
            src={images[safeIdx]}
            alt={title}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85dvh] max-w-full rounded-[14px] object-contain"
          />

          <p className="absolute bottom-5 left-4 right-4 text-center text-xs font-medium text-white/80">
            {title} ({safeIdx + 1} / {images.length})
          </p>
        </div>
      ) : null}
    </>
  );
}
