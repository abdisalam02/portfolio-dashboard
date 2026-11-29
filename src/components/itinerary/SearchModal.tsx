"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { FiSearch, FiX, FiShield } from "react-icons/fi";
import { chinaItineraryData } from "@/data/chinaItineraryData";
import CopyChineseChip from "./CopyChineseChip";
import { DetailTarget } from "./SpotDetailSheet";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectTarget: (target: DetailTarget) => void;
}

interface SearchEntry {
  id: string;
  city: string;
  kindLabel: string;
  title: string;
  chineseName: string;
  image: string;
  halal: boolean;
  searchText: string;
  target: DetailTarget;
}

/**
 * Instant global search across all 11 China days, backups, and hotels.
 */
export default function SearchModal({
  open,
  onClose,
  onSelectTarget,
}: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const allEntries = useMemo<SearchEntry[]>(() => {
    const entries: SearchEntry[] = [];
    const { regions, days } = chinaItineraryData;

    for (const day of days) {
      const reg = regions.find((r) => r.id === day.regionId);
      const cityLabel = reg?.name || "";
      for (const step of day.steps) {
        entries.push({
          id: step.id,
          city: cityLabel,
          kindLabel: `Day ${day.dayNumber}`,
          title: step.title,
          chineseName: step.chineseName,
          image: step.image,
          halal: step.halalStatus === "halal-bonus",
          searchText: `${cityLabel} ${step.title} ${step.chineseName} ${step.winterTip} ${step.halalStatus}`.toLowerCase(),
          target: { kind: "step", item: step },
        });
      }
      for (const bk of day.dayBackups) {
        entries.push({
          id: bk.id,
          city: cityLabel,
          kindLabel: `Day ${day.dayNumber} Backup`,
          title: bk.title,
          chineseName: bk.chineseName,
          image: bk.image,
          halal: false,
          searchText: `${cityLabel} ${bk.title} ${bk.chineseName} ${bk.notes}`.toLowerCase(),
          target: { kind: "backup", item: bk },
        });
      }
    }

    for (const reg of regions) {
      for (const hotel of reg.hotels) {
        entries.push({
          id: `hotel-${hotel.name}`,
          city: reg.name,
          kindLabel: "Stay",
          title: hotel.name,
          chineseName: hotel.chineseName,
          image: hotel.image,
          halal: false,
          searchText: `${reg.name} ${hotel.name} ${hotel.chineseName} ${hotel.area} ${hotel.notes}`.toLowerCase(),
          target: { kind: "hotel", item: hotel },
        });
      }
    }

    return entries;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 12);
    return allEntries.filter((e) => e.searchText.includes(q)).slice(0, 20);
  }, [allEntries, query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search itinerary places and Chinese names"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 sm:items-start sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-[20px] bg-[var(--it-bg)] text-[var(--it-ink)] sm:mt-8 sm:rounded-[20px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[var(--it-border)] bg-[var(--it-surface)] px-4 py-3">
          <FiSearch className="h-4 w-4 shrink-0 text-[var(--it-muted)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Chengdu, Wulong, halal, hotpot, hotel..."
            className="min-h-[38px] w-full bg-transparent text-sm text-[var(--it-ink)] outline-none placeholder:text-[var(--it-muted)]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--it-soft)] text-[var(--it-ink)]"
          >
            <FiX className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-[var(--it-border)] bg-[var(--it-surface)] px-4 py-2">
          {["Halal", "Hotpot", "Panda", "Drone", "Wulong", "Train"].map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setQuery(chip)}
              className="shrink-0 rounded-full bg-[var(--it-soft)] px-3 py-1 text-[11px] font-medium text-[var(--it-ink)]"
            >
              {chip}
            </button>
          ))}
        </div>

        <div className="itinerary-scroll-hide divide-y divide-[var(--it-border)] overflow-y-auto px-4 py-2">
          {results.length === 0 ? (
            <p className="py-8 text-center text-xs text-[var(--it-muted)]">
              No matching places found.
            </p>
          ) : (
            results.map((entry) => (
              <div
                key={entry.id}
                onClick={() => {
                  onSelectTarget(entry.target);
                  onClose();
                }}
                className="flex cursor-pointer items-center justify-between gap-3 py-2.5 hover:opacity-90"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src={entry.image}
                    alt={entry.title}
                    className="h-12 w-12 shrink-0 rounded-[10px] bg-[var(--it-track)] object-cover"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-medium text-[var(--it-muted)]">
                        {entry.city} / {entry.kindLabel}
                      </span>
                      {entry.halal ? (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-[var(--it-accent)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--it-accent-fg)]">
                          <FiShield className="h-2.5 w-2.5" aria-hidden="true" />
                          清真
                        </span>
                      ) : null}
                    </div>
                    <p className="truncate text-sm font-semibold text-[var(--it-ink)]">
                      {entry.title}
                    </p>
                  </div>
                </div>

                <div className="max-w-[44%] shrink-0">
                  <CopyChineseChip text={entry.chineseName} compact />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
