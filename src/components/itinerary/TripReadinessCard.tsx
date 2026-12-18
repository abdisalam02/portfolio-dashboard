"use client";

import { useEffect, useMemo, useState } from "react";
import {
  FiArrowUpRight,
  FiCheck,
  FiChevronDown,
  FiChevronRight,
  FiChevronUp,
} from "react-icons/fi";
import {
  CHINA_HOTELS_STATUS,
  ChecklistGroup,
  FLIGHTS_STATUS,
  THAILAND_HOTELS_STATUS,
  TRIP_CHECKLIST_ITEMS,
  TripChecklistItem,
} from "@/data/tripChecklist";
import ChecklistDetailSheet from "./ChecklistDetailSheet";

type ReadinessFilter = "next" | ChecklistGroup;

interface TripReadinessCardProps {
  checkedIds: string[];
  onToggleCheck: (id: string) => void;
  onOpenBookings: () => void;
}

const FILTER_TABS: { id: ReadinessFilter; label: string }[] = [
  { id: "next", label: "Next up" },
  { id: "booking", label: "To Book" },
  { id: "legal", label: "Legal" },
  { id: "prep", label: "Prep" },
];

/**
 * Compact 1-line pre-trip checklist pinned at the top of Explore.
 * Tapping a row opens ChecklistDetailSheet with full steps and 2-step confirm.
 */
export default function TripReadinessCard({
  checkedIds,
  onToggleCheck,
  onOpenBookings,
}: TripReadinessCardProps) {
  const [filter, setFilter] = useState<ReadinessFilter>("next");
  const [expanded, setExpanded] = useState(false);
  const [daysLeft, setDaysLeft] = useState<number | null>(null);
  const [activeItem, setActiveItem] = useState<TripChecklistItem | null>(null);

  useEffect(() => {
    const now = new Date();
    const startUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    const depUtc = Date.UTC(2027, 0, 12);
    setDaysLeft(Math.max(0, Math.round((depUtc - startUtc) / 86400000)));
  }, []);

  const doneCount = useMemo(
    () => TRIP_CHECKLIST_ITEMS.filter((i) => checkedIds.includes(i.id)).length,
    [checkedIds]
  );
  const totalCount = TRIP_CHECKLIST_ITEMS.length;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const filteredItems = useMemo(() => {
    if (filter === "next") {
      const pending = TRIP_CHECKLIST_ITEMS.filter(
        (i) => !checkedIds.includes(i.id)
      );
      if (pending.length === 0) return TRIP_CHECKLIST_ITEMS;
      return [...pending].sort(
        (a, b) => Number(Boolean(b.urgent)) - Number(Boolean(a.urgent))
      );
    }
    return TRIP_CHECKLIST_ITEMS.filter((i) => i.group === filter);
  }, [checkedIds, filter]);

  const visibleItems = expanded ? filteredItems : filteredItems.slice(0, 5);
  const hiddenCount = Math.max(0, filteredItems.length - visibleItems.length);

  return (
    <>
      <section
        aria-label="Getting ready checklist"
        className="rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] p-3.5 sm:p-4"
      >
        {/* Top Row: Title + Countdown + Bookings Shortcut */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <h2 className="text-base font-semibold text-[var(--it-ink)] sm:text-lg">
              Getting ready
            </h2>
            {daysLeft !== null ? (
              <span className="rounded-full bg-[var(--it-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--it-accent-deep)]">
                {daysLeft === 0 ? "Departure day" : `${daysLeft}d to Chengdu`}
              </span>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onOpenBookings}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] px-3 text-xs font-medium text-[var(--it-ink)] transition-colors hover:border-[var(--it-ink)]"
          >
            <span>Bookings</span>
            <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Status Summary Pills */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px] font-medium">
          <span className="rounded-full bg-[var(--it-accent)] px-2.5 py-0.5 text-[var(--it-accent-fg)]">
            Flights {FLIGHTS_STATUS.booked}/{FLIGHTS_STATUS.total}
          </span>
          <span className="rounded-full bg-[var(--it-accent)] px-2.5 py-0.5 text-[var(--it-accent-fg)]">
            Hotels {CHINA_HOTELS_STATUS.booked + THAILAND_HOTELS_STATUS.booked}/
            {CHINA_HOTELS_STATUS.total + THAILAND_HOTELS_STATUS.total}
          </span>
          <span className="rounded-full bg-[var(--it-bg)] px-2.5 py-0.5 text-[var(--it-muted)]">
            {doneCount}/{totalCount} checked ({pct}%)
          </span>
        </div>

        {/* Progress Bar */}
        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Trip readiness progress"
          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--it-track)]"
        >
          <div
            className="h-full rounded-full bg-[var(--it-accent)] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Filter Chips */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          {FILTER_TABS.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setFilter(tab.id);
                  setExpanded(false);
                }}
                className={`min-h-[28px] rounded-full px-3 text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-[var(--it-ink)] text-white"
                    : "bg-[var(--it-bg)] text-[var(--it-muted)] hover:text-[var(--it-ink)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Compact 1-Line Rows (tap to open details + confirm sheet) */}
        <ul className="mt-2.5 divide-y divide-[var(--it-border)] overflow-hidden rounded-[12px] border border-[var(--it-border)] bg-[var(--it-bg)]">
          {visibleItems.map((item) => {
            const checked = checkedIds.includes(item.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setActiveItem(item)}
                  className={`flex min-h-[42px] w-full items-center gap-2.5 px-3 text-left transition-colors hover:bg-[var(--it-soft)] ${
                    checked ? "bg-[var(--it-soft)]/50" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                      checked
                        ? "border-[var(--it-accent)] bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                        : item.urgent
                          ? "border-[#B94122] bg-[#FCEEE8]"
                          : "border-[var(--it-muted)] bg-[var(--it-surface)]"
                    }`}
                  >
                    {checked ? <FiCheck className="h-2.5 w-2.5" /> : null}
                  </span>

                  <span
                    className={`min-w-0 flex-1 truncate text-xs font-medium ${
                      checked
                        ? "text-[var(--it-accent-deep)] line-through"
                        : "text-[var(--it-ink)]"
                    }`}
                  >
                    {item.title}
                  </span>

                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                      checked
                        ? "bg-[var(--it-surface)] text-[var(--it-accent-deep)]"
                        : item.urgent
                          ? "bg-[#FCEEE8] text-[#B94122]"
                          : "bg-[var(--it-surface)] text-[var(--it-muted)]"
                    }`}
                  >
                    {checked ? "Done" : item.dueLabel}
                  </span>

                  <FiChevronRight
                    className="h-3.5 w-3.5 shrink-0 text-[var(--it-muted)]"
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
        </ul>

        {/* Expand / Collapse Footer */}
        {filteredItems.length > 5 ? (
          <div className="mt-2 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex min-h-[28px] items-center gap-1 rounded-full bg-[var(--it-bg)] px-3 text-[11px] font-medium text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
            >
              {expanded ? (
                <>
                  <FiChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Show fewer</span>
                </>
              ) : (
                <>
                  <FiChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Show {hiddenCount} more</span>
                </>
              )}
            </button>
          </div>
        ) : null}
      </section>

      <ChecklistDetailSheet
        item={activeItem}
        checked={activeItem ? checkedIds.includes(activeItem.id) : false}
        onClose={() => setActiveItem(null)}
        onToggleConfirm={onToggleCheck}
      />
    </>
  );
}
