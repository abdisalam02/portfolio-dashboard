"use client";

import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import ItineraryImage from "./ItineraryImage";

interface PhotoCardProps {
  title: string;
  subtitle?: string;
  chineseName?: string;
  images: string[];
  badgeText?: string;
  badgeVariant?: "default" | "halal" | "dark" | "lime";
  visited?: boolean;
  aspectClass?: string;
  onClick: () => void;
  priority?: boolean;
}

/**
 * Clean, uncluttered photo card in Wada #077 Citron Lime & Charcoal:
 * full-bleed photography, optional single top-left badge, subtle arrow,
 * and refined white title at bottom. All extra details open in the modal.
 */
export default function PhotoCard({
  title,
  subtitle,
  chineseName,
  images,
  badgeText,
  badgeVariant = "default",
  visited = false,
  aspectClass = "aspect-[4/5]",
  onClick,
  priority = false,
}: PhotoCardProps) {
  const cover = images[0] || "/itinerary/images/chengdu-hero.jpg";

  const badgeClasses =
    badgeVariant === "halal" || badgeVariant === "lime"
      ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
      : badgeVariant === "dark"
      ? "bg-black/75 text-white"
      : "bg-[var(--it-surface)] text-[var(--it-ink)]";

  return (
    <article
      onClick={onClick}
      className="group relative cursor-pointer overflow-hidden rounded-[20px] bg-[var(--it-track)]"
    >
      <ItineraryImage
        src={cover}
        alt={title}
        chineseLabel={chineseName}
        aspectClass={aspectClass}
        radiusClass="rounded-[20px]"
        priority={priority}
        className="transition-transform duration-500 group-hover:scale-[1.03]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[20px]"
        style={{
          background:
            "linear-gradient(to top, rgba(16,16,16,0.85) 0%, rgba(16,16,16,0.14) 50%, rgba(16,16,16,0.04) 100%)",
        }}
      />

      <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5">
          {visited ? (
            <span
              aria-label="Visited"
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
            >
              <FiCheck className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          ) : null}
          {badgeText ? (
            <span
              className={`inline-block max-w-full truncate rounded-full px-2.5 py-0.5 text-[11px] font-medium ${badgeClasses}`}
            >
              {badgeText}
            </span>
          ) : null}
        </div>
        <FiArrowUpRight
          className="h-4 w-4 shrink-0 text-white/90"
          aria-hidden="true"
        />
      </div>

      <div className="absolute bottom-3 left-3.5 right-3.5">
        {subtitle ? (
          <p className="truncate text-[11px] font-medium text-white/80">
            {subtitle}
          </p>
        ) : null}
        <h3 className="mt-0.5 line-clamp-2 text-[15px] font-semibold leading-snug text-white sm:text-base">
          {title}
        </h3>
        {images.length > 1 ? (
          <div className="mt-1.5 flex items-center gap-1" aria-hidden="true">
            {images.slice(0, 4).map((_, i) => (
              <span
                key={i}
                className={`h-1 rounded-full ${
                  i === 0 ? "w-3 bg-[var(--it-accent)] ring-1 ring-white/40" : "w-1 bg-white/55"
                }`}
              />
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
