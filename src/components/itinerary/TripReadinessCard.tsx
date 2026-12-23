"use client";

import { useEffect, useMemo, useState } from "react";
import {
  LuArrowRight,
  LuCheck,
  LuChevronDown,
  LuChevronRight,
  LuChevronUp,
} from "react-icons/lu";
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
  { id: "next", label: "Urgent" },
  { id: "booking", label: "To Book" },
  { id: "legal", label: "Legal" },
  { id: "prep", label: "Prep" },
];

/**
 * Quiet editorial pre-trip readiness card pinned at top of Explore.
 * Shows top 3 urgent tasks by default with a View all toggle so the hero stays visible.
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

  const visibleItems = expanded ? filteredItems : filteredItems.slice(0, 3);
  const hiddenCount = Math.max(0, filteredItems.length - visibleItems.length);

  return (
    <>
      <section
        aria-label="Getting ready checklist"
        className="rounded-[18px] border border-[var(--it-border)] bg-[var(--it-surface)] p-4"
      >
        {/* Header */}
        <div className="flex items-baseline justify-between gap-2">
          <div className="flex min-w-0 flex-wrap items-baseline gap-2">
            <h2 className="font-editorial text-xl font-medium text-[var(--it-ink)]">
              Getting ready
            </h2>
            {daysLeft !== null ? (
              <span className="text-xs font-medium text-[var(--it-accent)]">
                {daysLeft === 0 ? "Departure day" : `${daysLeft}d to Chengdu`}
              </span>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onOpenBookings}
            className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[var(--it-accent)] hover:underline"
          >
            <span>Bookings</span>
            <LuArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Quiet Inline Typographic Stats */}
        <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-[var(--it-muted)]">
          <span>
            Flights{" "}
            <strong className="font-semibold text-[var(--it-ink)]">
              {FLIGHTS_STATUS.booked}/{FLIGHTS_STATUS.total}
            </strong>
          </span>
          <span aria-hidden="true" className="opacity-45">
            ·
          </span>
          <span>
            Hotels{" "}
            <strong className="font-semibold text-[var(--it-ink)]">
              {CHINA_HOTELS_STATUS.booked + THAILAND_HOTELS_STATUS.booked}/
              {CHINA_HOTELS_STATUS.total + THAILAND_HOTELS_STATUS.total}
            </strong>
          </span>
          <span aria-hidden="true" className="opacity-45">
            ·
          </span>
          <span>
            <strong className="font-semibold text-[var(--it-ink)]">
              {doneCount}/{totalCount}
            </strong>{" "}
            done
          </span>
        </p>

        {/* Hairline Progress Bar */}
        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Trip readiness progress"
          className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-[var(--it-track)]"
        >
          <div
            className="h-full rounded-full bg-[var(--it-accent)] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Quiet Filter Row (shown when expanded or switched off default) */}
        {expanded || filter !== "next" ? (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {FILTER_TABS.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setFilter(tab.id);
                  }}
                  className={`min-h-[28px] rounded-full px-3 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                      : "bg-[var(--it-soft)] text-[var(--it-muted)] hover:text-[var(--it-ink)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Compact 1-Line Rows (default 3 urgent) */}
        <ul className="mt-2.5 divide-y divide-[var(--it-border)]">
          {visibleItems.map((item) => {
            const checked = checkedIds.includes(item.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setActiveItem(item)}
                  className="flex min-h-[42px] w-full items-center gap-2.5 py-1.5 text-left transition-colors hover:opacity-80"
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border ${
                      checked
                        ? "border-[var(--it-accent)] bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                        : item.urgent
                          ? "border-[var(--it-terra)] bg-[var(--it-terra-soft)]"
                          : "border-[var(--it-muted)]/60 bg-transparent"
                    }`}
                  >
                    {checked ? <LuCheck className="h-2.5 w-2.5" /> : null}
                  </span>

                  <span
                    className={`min-w-0 flex-1 truncate text-[13px] font-medium ${
                      checked
                        ? "text-[var(--it-muted)] line-through"
                        : "text-[var(--it-ink)]"
                    }`}
                  >
                    {item.title}
                  </span>

                  <span
                    className={`shrink-0 text-[11px] font-medium ${
                      checked
                        ? "text-[var(--it-accent)]"
                        : item.urgent
                          ? "text-[var(--it-terra)]"
                          : "text-[var(--it-muted)]"
                    }`}
                  >
                    {checked ? "Done" : item.dueLabel}
                  </span>

                  <LuChevronRight
                    className="h-3.5 w-3.5 shrink-0 text-[var(--it-muted)]/70"
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
        </ul>

        {/* Subtle Expand / Collapse Footer Link */}
        {filteredItems.length > 3 || expanded ? (
          <div className="mt-1.5 flex justify-end border-t border-[var(--it-border)] pt-2">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex min-h-[28px] items-center gap-1 text-xs font-medium text-[var(--it-accent)] hover:underline"
            >
              {expanded ? (
                <>
                  <span>Show fewer</span>
                  <LuChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>View all {totalCount}</span>
                  <LuArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
