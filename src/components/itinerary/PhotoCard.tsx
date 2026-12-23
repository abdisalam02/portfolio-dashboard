"use client";

import { LuCheck } from "react-icons/lu";
import ItineraryImage from "./ItineraryImage";

interface PhotoCardProps {
  title: string;
  subtitle?: string;
  chineseName?: string;
  images: string[];
  badgeText?: string;
  badgeVariant?: "default" | "halal" | "dark" | "lime" | "forest";
  visited?: boolean;
  aspectClass?: string;
  onClick: () => void;
  priority?: boolean;
}

/**
 * Editorial photo card: full-bleed imagery, deep bottom gradient scrim,
 * serif 1-2 line title, optional single semantic badge, and no corner arrow noise.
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
    badgeVariant === "halal"
      ? "bg-[var(--it-terra)] text-white"
      : badgeVariant === "forest" || badgeVariant === "lime"
        ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
        : badgeVariant === "dark"
          ? "bg-black/55 text-white"
          : "bg-[var(--it-surface)]/95 text-[var(--it-ink)]";

  return (
    <article
      onClick={onClick}
      className="group relative cursor-pointer overflow-hidden rounded-[18px] bg-[var(--it-track)]"
    >
      <ItineraryImage
        src={cover}
        alt={title}
        chineseLabel={chineseName}
        aspectClass={aspectClass}
        radiusClass="rounded-[18px]"
        priority={priority}
        className="transition-transform duration-500 group-hover:scale-[1.03]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[18px]"
        style={{
          background:
            "linear-gradient(to top, rgba(15,24,20,0.86) 0%, rgba(15,24,20,0.22) 48%, transparent 100%)",
        }}
      />

      <div className="absolute left-2.5 right-2.5 top-2.5 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5">
          {badgeText ? (
            <span
              className={`inline-block max-w-full truncate rounded-full px-2.5 py-0.5 text-[11px] font-medium ${badgeClasses}`}
            >
              {badgeText}
            </span>
          ) : null}
        </div>
        {visited ? (
          <span
            aria-label="Visited"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
          >
            <LuCheck className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        ) : null}
      </div>

      <div className="absolute bottom-3 left-3 right-3">
        {subtitle ? (
          <p className="truncate text-[11px] font-medium text-white/80">
            {subtitle}
          </p>
        ) : null}
        <h3 className="font-editorial mt-0.5 line-clamp-2 text-[15px] font-medium leading-snug text-white sm:text-base">
          {title}
        </h3>
      </div>
    </article>
  );
}
