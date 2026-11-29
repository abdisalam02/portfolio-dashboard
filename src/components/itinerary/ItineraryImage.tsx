"use client";

import { useState } from "react";
import { FiImage } from "react-icons/fi";

interface ItineraryImageProps {
  src: string;
  alt: string;
  chineseLabel?: string;
  aspectClass?: string;
  radiusClass?: string;
  className?: string;
  priority?: boolean;
}

/**
 * Displays a local itinerary photograph with a graceful editorial placeholder
 * showing the expected local path if an image has not been swapped in yet.
 */
export default function ItineraryImage({
  src,
  alt,
  chineseLabel,
  aspectClass = "aspect-[16/10]",
  radiusClass = "rounded-[20px]",
  className = "",
  priority = false,
}: ItineraryImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden bg-[var(--it-track)] ${aspectClass} ${radiusClass} ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-center transition-transform duration-500"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--it-soft)] p-4 text-center text-[var(--it-ink)]">
          <FiImage className="mb-2 h-6 w-6 text-[var(--it-accent-deep)]" aria-hidden="true" />
          {chineseLabel ? (
            <p className="text-sm font-semibold text-[var(--it-ink)]">{chineseLabel}</p>
          ) : null}
          <p className="mt-0.5 text-xs font-medium text-[var(--it-muted)]">{alt}</p>
          <p
            className="mt-2 max-w-full truncate rounded-full bg-[var(--it-bg)] px-2.5 py-1 text-[10px] text-[var(--it-muted)]"
            style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
          >
            {src}
          </p>
        </div>
      )}
    </div>
  );
}
