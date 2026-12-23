"use client";

import { AnimatePresence, motion, PanInfo } from "framer-motion";
import { LuChevronLeft, LuChevronRight, LuMaximize2 } from "react-icons/lu";
import { ReactNode } from "react";
import ItineraryImage from "../ItineraryImage";

interface SwipePhotoDeckProps {
  images: string[];
  activeIdx: number;
  onChangeIdx: (idx: number) => void;
  title: string;
  chineseLabel?: string;
  onOpenLightbox?: () => void;
  topLeftSlot?: ReactNode;
  topRightSlot?: ReactNode;
  bottomOverlay?: ReactNode;
  verticalThumbRail?: boolean;
}

/**
 * Clean editorial hero carousel with La Selva-inspired right-edge vertical thumbnail rail.
 * Keeps overlaid titles optional so carousel arrows never collide with timestamps.
 */
export default function SwipePhotoDeck({
  images,
  activeIdx,
  onChangeIdx,
  title,
  chineseLabel,
  onOpenLightbox,
  topLeftSlot,
  topRightSlot,
  bottomOverlay,
  verticalThumbRail = true,
}: SwipePhotoDeckProps) {
  const safeIdx = Math.min(activeIdx, Math.max(0, images.length - 1));
  const prev = () =>
    onChangeIdx((safeIdx - 1 + images.length) % images.length);
  const next = () => onChangeIdx((safeIdx + 1) % images.length);

  const handleDragEnd = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (images.length <= 1) return;
    if (info.offset.x < -45 || info.velocity.x < -300) {
      next();
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      prev();
    }
  };

  return (
    <div className="relative overflow-hidden rounded-[18px] bg-[var(--it-track)]">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={`${images[safeIdx]}-${safeIdx}`}
          drag={images.length > 1 ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={handleDragEnd}
          initial={{ opacity: 0.72, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.72 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="cursor-grab active:cursor-grabbing"
        >
          <ItineraryImage
            src={images[safeIdx]}
            alt={title}
            chineseLabel={chineseLabel}
            aspectClass="aspect-[4/3]"
            radiusClass="rounded-[18px]"
            priority
          />
        </motion.div>
      </AnimatePresence>

      {/* Top gradient keeps corner icon buttons legible without darkening center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: bottomOverlay
            ? "linear-gradient(to top, rgba(15,24,20,0.88) 0%, transparent 50%, rgba(15,24,20,0.28) 100%)"
            : "linear-gradient(to bottom, rgba(15,24,20,0.34) 0%, transparent 32%)",
        }}
      />

      {/* Top Controls */}
      <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
        <div>{topLeftSlot}</div>
        <div className="flex items-center gap-1.5">
          {topRightSlot}
          {onOpenLightbox ? (
            <button
              type="button"
              onClick={onOpenLightbox}
              aria-label="Open fullscreen photo"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/75"
            >
              <LuMaximize2 className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      {/* La Selva-style Vertical Thumbnail Rail inside Right Edge */}
      {verticalThumbRail && images.length > 1 ? (
        <div className="itinerary-scroll-hide absolute bottom-3 right-3 flex max-h-[66%] flex-col gap-1.5 overflow-y-auto">
          {images.slice(0, 4).map((img, i) => (
            <button
              key={`${img}-rail-${i}`}
              type="button"
              onClick={() => onChangeIdx(i)}
              aria-label={`View photo ${i + 1}`}
              className={`h-11 w-11 shrink-0 overflow-hidden rounded-[10px] border-2 transition-all ${
                i === safeIdx
                  ? "border-[var(--it-surface)] opacity-100"
                  : "border-white/40 opacity-75 hover:opacity-100"
              }`}
            >
              <img
                src={img}
                alt={`${title} view ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}

      {/* Minimal Arrow Nav (desktop / fallback when not using rail or bottom overlay) */}
      {images.length > 1 && !verticalThumbRail ? (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/75"
          >
            <LuChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/75"
          >
            <LuChevronRight className="h-5 w-5" />
          </button>
        </>
      ) : null}

      {/* Subtle dot indicator when vertical rail active */}
      {verticalThumbRail && images.length > 1 ? (
        <div className="absolute bottom-3 left-3.5 flex items-center gap-1.5">
          {images.slice(0, 4).map((_, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`h-1.5 rounded-full transition-all ${
                i === safeIdx ? "w-4 bg-white" : "w-1.5 bg-white/55"
              }`}
            />
          ))}
        </div>
      ) : null}

      {bottomOverlay ? (
        <div className="absolute bottom-3.5 left-4 right-16">{bottomOverlay}</div>
      ) : null}
    </div>
  );
}
