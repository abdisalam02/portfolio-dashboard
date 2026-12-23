"use client";

import { useEffect, useState } from "react";
import {
  LuCamera,
  LuChevronRight,
  LuCoffee,
  LuCompass,
  LuShoppingBag,
  LuUtensils,
  LuX,
} from "react-icons/lu";
import { DayBackup, TimelineStep } from "@/data/chinaItineraryData";
import ItineraryImage from "./ItineraryImage";

interface StepOptionsSheetProps {
  step: TimelineStep | null;
  initialTab?: "swaps" | "nearby";
  onClose: () => void;
  onSelectBackup: (backup: DayBackup) => void;
}

function OptionIcon({ category }: { category?: DayBackup["category"] }) {
  if (category === "food") return <LuUtensils className="h-3.5 w-3.5" aria-hidden="true" />;
  if (category === "cafe") return <LuCoffee className="h-3.5 w-3.5" aria-hidden="true" />;
  if (category === "shopping") return <LuShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />;
  if (category === "sight") return <LuCamera className="h-3.5 w-3.5" aria-hidden="true" />;
  return <LuCompass className="h-3.5 w-3.5" aria-hidden="true" />;
}

/**
 * Quiet bottom drawer holding a stop's Swap and Nearby options so the main
 * vertical timeline stays uncluttered with zero nested horizontal carousels.
 */
export default function StepOptionsSheet({
  step,
  initialTab = "swaps",
  onClose,
  onSelectBackup,
}: StepOptionsSheetProps) {
  const swaps = step?.swaps || [];
  const nearby = step?.nearbySpots || [];
  const [tab, setTab] = useState<"swaps" | "nearby">(initialTab);

  useEffect(() => {
    if (!step) return;
    if (initialTab === "swaps" && swaps.length > 0) setTab("swaps");
    else if (initialTab === "nearby" && nearby.length > 0) setTab("nearby");
    else if (swaps.length > 0) setTab("swaps");
    else setTab("nearby");
  }, [step, initialTab, swaps.length, nearby.length]);

  useEffect(() => {
    if (!step) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [step, onClose]);

  if (!step) return null;

  const list = tab === "swaps" ? swaps : nearby;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Options for ${step.title}`}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[82dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)] sm:rounded-[20px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-[var(--it-track)]" />
        </div>

        <div className="flex items-start justify-between gap-3 border-b border-[var(--it-border)] px-4 pb-3 pt-3 sm:px-5">
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-[var(--it-muted)]">
              Alternatives &amp; nearby stops
            </p>
            <h3 className="font-editorial mt-0.5 line-clamp-1 text-lg font-medium text-[var(--it-ink)]">
              {step.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close options"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
          >
            <LuX className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {swaps.length > 0 && nearby.length > 0 ? (
          <div
            role="tablist"
            className="flex items-center gap-5 border-b border-[var(--it-border)] px-4 sm:px-5"
          >
            {[
              { id: "swaps" as const, label: `Swaps (${swaps.length})` },
              { id: "nearby" as const, label: `Nearby (${nearby.length})` },
            ].map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={`relative py-2.5 text-xs font-semibold transition-colors ${
                    active ? "text-[var(--it-accent)]" : "text-[var(--it-muted)]"
                  }`}
                >
                  {item.label}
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
        ) : null}

        <ul className="itinerary-scroll-hide min-h-0 flex-1 divide-y divide-[var(--it-border)] overflow-y-auto px-4 pb-6 pt-1 sm:px-5">
          {list.map((opt) => (
            <li key={opt.id}>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSelectBackup(opt);
                }}
                className="flex w-full items-center gap-3 py-3 text-left transition-opacity hover:opacity-80"
              >
                <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-[12px] bg-[var(--it-track)]">
                  <ItineraryImage
                    src={opt.image}
                    alt={opt.title}
                    chineseLabel={opt.chineseName}
                    aspectClass="aspect-[8/7]"
                    radiusClass="rounded-[12px]"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--it-accent)]">
                    <OptionIcon category={opt.category} />
                    <span className="truncate">{opt.transitFromPath}</span>
                  </p>
                  <p className="font-editorial mt-0.5 line-clamp-1 text-[15px] font-medium text-[var(--it-ink)]">
                    {opt.title}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-[11px] text-[var(--it-muted)]">
                    {opt.notes}
                  </p>
                </div>

                <LuChevronRight
                  className="h-4 w-4 shrink-0 text-[var(--it-muted)]/70"
                  aria-hidden="true"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
