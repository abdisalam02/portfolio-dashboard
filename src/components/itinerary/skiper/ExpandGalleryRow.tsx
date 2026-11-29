"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import ItineraryImage from "./../ItineraryImage";

export interface ExpandGalleryItem {
  id: string;
  title: string;
  subtitle: string;
  badgeText: string;
  image: string;
  onClick: () => void;
}

interface ExpandGalleryRowProps {
  items: ExpandGalleryItem[];
}

/**
 * Skiper52-inspired ExpandOnHover horizontal gallery on desktop:
 * hovering/focusing any destination panel expands it smoothly with Framer Motion.
 */
export default function ExpandGalleryRow({ items }: ExpandGalleryRowProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id || "");

  return (
    <div className="hidden md:flex h-80 gap-2.5">
      {items.map((item) => {
        const isActive = activeId === item.id;
        return (
          <motion.button
            key={item.id}
            type="button"
            layout
            onMouseEnter={() => setActiveId(item.id)}
            onFocus={() => setActiveId(item.id)}
            onClick={item.onClick}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className={`group relative h-full overflow-hidden rounded-[20px] bg-[var(--it-ink)] text-left ${
              isActive ? "flex-[2.15]" : "flex-1"
            }`}
          >
            <ItineraryImage
              src={item.image}
              alt={item.title}
              aspectClass="h-full w-full"
              radiusClass="rounded-[20px]"
              className="h-full w-full"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(14,14,16,0.86) 0%, rgba(14,14,16,0.16) 55%, rgba(14,14,16,0.12) 100%)",
              }}
            />

            <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
              <span className="truncate rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-semibold text-white">
                {item.badgeText}
              </span>
              <FiArrowUpRight className="h-4 w-4 shrink-0 text-white/90" aria-hidden="true" />
            </div>

            <div className="absolute bottom-4 left-4 right-4">
              <p className="truncate text-xs font-medium text-white/80">
                {item.subtitle}
              </p>
              <h3 className="mt-0.5 truncate text-xl font-bold text-white">
                {item.title}
              </h3>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
