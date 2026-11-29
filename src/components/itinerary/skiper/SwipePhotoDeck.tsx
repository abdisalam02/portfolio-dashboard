"use client";

import { ReactNode } from "react";
import { AnimatePresence, motion, PanInfo } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiMaximize2 } from "react-icons/fi";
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
}

/**
 * Skiper48-inspired draggable & swipeable stacked photo carousel with clickable thumbnails.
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
    <div>
      <div className="relative overflow-hidden rounded-[16px] bg-[var(--it-track)]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={`${images[safeIdx]}-${safeIdx}`}
            drag={images.length > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            initial={{ opacity: 0.7, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.7 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="cursor-grab active:cursor-grabbing"
          >
            <ItineraryImage
              src={images[safeIdx]}
              alt={title}
              chineseLabel={chineseLabel}
              aspectClass="aspect-[4/3]"
              radiusClass="rounded-[16px]"
              priority
            />
          </motion.div>
        </AnimatePresence>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(14,14,16,0.88) 0%, rgba(14,14,16,0.16) 52%, rgba(14,14,16,0.16) 100%)",
          }}
        />

        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          <div>{topLeftSlot}</div>
          <div className="flex items-center gap-1.5">
            {topRightSlot}
            {onOpenLightbox ? (
              <button
                type="button"
                onClick={onOpenLightbox}
                aria-label="Open fullscreen photo"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111113]/75 text-white hover:bg-[#111113]"
              >
                <FiMaximize2 className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        </div>

        {images.length > 1 ? (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#111113]/65 text-white hover:bg-[#111113]"
            >
              <FiChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#111113]/65 text-white hover:bg-[#111113]"
            >
              <FiChevronRight className="h-5 w-5" />
            </button>
          </>
        ) : null}

        <div className="absolute bottom-3.5 left-4 right-4">
          {images.length > 1 ? (
            <div className="mb-2 flex items-center gap-1.5">
              {images.map((img, i) => (
                <button
                  key={`${img}-dot-${i}`}
                  type="button"
                  onClick={() => onChangeIdx(i)}
                  aria-label={`View photo ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === safeIdx ? "w-5 bg-white" : "w-1.5 bg-white/50"
                  }`}
                />
              ))}
            </div>
          ) : null}
          {bottomOverlay}
        </div>
      </div>

      {images.length > 1 ? (
        <div className="itinerary-scroll-hide mt-2 flex items-center gap-2 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={`${img}-thumb-${i}`}
              type="button"
              onClick={() => onChangeIdx(i)}
              className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-[10px] border-2 transition-all ${
                i === safeIdx
                  ? "border-[var(--it-accent)]"
                  : "border-transparent opacity-60 hover:opacity-100"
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
    </div>
  );
}
