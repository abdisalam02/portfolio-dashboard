"use client";

import { useEffect, useMemo, useState } from "react";
import {
  FiArrowUpRight,
  FiCheck,
  FiChevronDown,
  FiChevronUp,
  FiExternalLink,
} from "react-icons/fi";
import {
  CHINA_HOTELS_STATUS,
  ChecklistGroup,
  FLIGHTS_STATUS,
  THAILAND_HOTELS_STATUS,
  TRIP_CHECKLIST_ITEMS,
} from "@/data/tripChecklist";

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
 * Compact pre-trip status and interactive checklist pinned at the top of Explore.
 * Shares checkedIds with BookingsPageView via ag_china_checklist_v1 in localStorage.
 */
export default function TripReadinessCard({
  checkedIds,
  onToggleCheck,
  onOpenBookings,
}: TripReadinessCardProps) {
  const [filter, setFilter] = useState<ReadinessFilter>("next");
  const [expanded, setExpanded] = useState(false);
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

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

  const visibleItems = expanded ? filteredItems : filteredItems.slice(0, 4);
  const hiddenCount = Math.max(0, filteredItems.length - visibleItems.length);

  return (
    <section
      aria-label="Getting ready checklist"
      className="rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] p-3.5 sm:p-4"
    >
      {/* Top Row: Title + Countdown + Bookings Shortcut */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-semibold text-[var(--it-ink)] sm:text-lg">
              Getting ready
            </h2>
            {daysLeft !== null ? (
              <span className="rounded-full bg-[var(--it-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--it-accent-deep)]">
                {daysLeft === 0
                  ? "Departure day"
                  : `${daysLeft}d to Chengdu`}
              </span>
            ) : null}
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenBookings}
          className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] px-3 text-xs font-medium text-[var(--it-ink)] transition-colors hover:border-[var(--it-ink)]"
        >
          <span>Full bookings</span>
          <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Where We Are Status Pills + Progress Bar */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] font-medium">
        <span className="rounded-full bg-[var(--it-accent)] px-2.5 py-0.5 text-[var(--it-accent-fg)]">
          Flights {FLIGHTS_STATUS.booked}/{FLIGHTS_STATUS.total}
        </span>
        <span className="rounded-full bg-[var(--it-accent)] px-2.5 py-0.5 text-[var(--it-accent-fg)]">
          Thailand {THAILAND_HOTELS_STATUS.booked}/{THAILAND_HOTELS_STATUS.total} stays
        </span>
        <span className="rounded-full bg-[#FCEEE8] px-2.5 py-0.5 text-[#B94122]">
          China {CHINA_HOTELS_STATUS.booked}/{CHINA_HOTELS_STATUS.total} stays (Shuhe open)
        </span>
        <span className="rounded-full bg-[var(--it-bg)] px-2.5 py-0.5 text-[var(--it-muted)]">
          {doneCount}/{totalCount} checked ({pct}%)
        </span>
      </div>

      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Trip readiness progress"
        className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--it-track)]"
      >
        <div
          className="h-full rounded-full bg-[var(--it-accent)] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Filter Chips */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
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
              className={`min-h-[30px] rounded-full px-3 text-xs font-medium transition-colors ${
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

      {/* Compact Checklist Rows */}
      <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
        {visibleItems.map((item) => {
          const checked = checkedIds.includes(item.id);
          return (
            <div
              key={item.id}
              className={`flex min-w-0 items-start gap-2.5 rounded-[12px] border p-2.5 transition-colors ${
                checked
                  ? "border-[var(--it-accent)] bg-[var(--it-soft)]"
                  : "border-[var(--it-border)] bg-[var(--it-bg)]"
              }`}
            >
              <button
                type="button"
                onClick={() => onToggleCheck(item.id)}
                aria-pressed={checked}
                aria-label={`Mark ${item.title} ${checked ? "incomplete" : "done"}`}
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  checked
                    ? "border-[var(--it-accent)] bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                    : "border-[var(--it-muted)] bg-[var(--it-surface)] text-transparent hover:border-[var(--it-ink)]"
                }`}
              >
                <FiCheck className="h-3 w-3" aria-hidden="true" />
              </button>

              <div className="min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => onToggleCheck(item.id)}
                  className="block w-full text-left"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span
                      className={`text-xs font-semibold leading-snug ${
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
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[var(--it-muted)]">
                    {item.note}
                  </p>
                </button>

                {item.linkUrl ? (
                  <a
                    href={item.linkUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[var(--it-accent-deep)] underline-offset-2 hover:underline"
                  >
                    <span>{item.linkLabel || "Official portal"}</span>
                    <FiExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      {/* Expand / Collapse Footer */}
      {filteredItems.length > 4 ? (
        <div className="mt-2.5 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-full bg-[var(--it-bg)] px-3.5 text-xs font-medium text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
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
  );
}
