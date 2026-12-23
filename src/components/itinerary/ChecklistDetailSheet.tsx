"use client";

import { useEffect, useState } from "react";
import {
  FiAlertTriangle,
  FiCheck,
  FiExternalLink,
  FiRotateCcw,
  FiX,
} from "react-icons/fi";
import { TripChecklistItem } from "@/data/tripChecklist";
import CopyChineseChip from "./CopyChineseChip";

interface ChecklistDetailSheetProps {
  item: TripChecklistItem | null;
  checked: boolean;
  onClose: () => void;
  onToggleConfirm: (id: string) => void;
}

const GROUP_LABEL: Record<TripChecklistItem["group"], string> = {
  booking: "Booking",
  legal: "Legal & Entry",
  prep: "Prep & Gear",
};

/**
 * Bottom sheet showing full actionable details for one checklist item.
 * Requires explicit 2-step confirmation before checking or unchecking.
 */
export default function ChecklistDetailSheet({
  item,
  checked,
  onClose,
  onToggleConfirm,
}: ChecklistDetailSheetProps) {
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    setConfirming(false);
  }, [item?.id, checked]);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [item, onClose]);

  if (!item) return null;

  const handleConfirm = () => {
    onToggleConfirm(item.id);
    setConfirming(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checklist-sheet-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[85dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)] sm:rounded-[20px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle (mobile cue) */}
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-[var(--it-track)]" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[var(--it-border)] px-4 pb-3 pt-3 sm:px-5 sm:pt-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium">
              <span className="rounded-full bg-[var(--it-soft)] px-2.5 py-0.5 text-[var(--it-accent-deep)]">
                {GROUP_LABEL[item.group]}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 ${
                  checked
                    ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                    : item.urgent
                      ? "bg-[var(--it-terra-soft)] text-[var(--it-terra)]"
                      : "bg-[var(--it-bg)] text-[var(--it-muted)]"
                }`}
              >
                {checked ? "Done" : item.dueLabel}
              </span>
            </div>
            <h3
              id="checklist-sheet-title"
              className="mt-2 text-lg font-semibold leading-snug text-[var(--it-ink)]"
            >
              {item.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close checklist details"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
          >
            <FiX className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Details Body (extra pb-24 so Chinese copy chip clears sticky CTA) */}
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 pb-24 pt-4 sm:px-5">
          <p className="text-sm leading-relaxed text-[var(--it-ink)]">
            {item.summary}
          </p>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--it-muted)]">
              What to do
            </p>
            <ol className="mt-2 space-y-2">
              {item.steps.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-2.5 rounded-[12px] bg-[var(--it-bg)] p-2.5 text-xs leading-relaxed text-[var(--it-ink)]"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--it-surface)] text-[11px] font-semibold text-[var(--it-accent-deep)]">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {item.tip ? (
            <div className="flex items-start gap-2.5 rounded-[12px] bg-[var(--it-terra-soft)] p-3 text-xs leading-relaxed text-[var(--it-ink)]">
              <FiAlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--it-terra)]"
                aria-hidden="true"
              />
              <span>{item.tip}</span>
            </div>
          ) : null}

          {item.chineseRef ? (
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--it-muted)]">
                Chinese name / reference
              </p>
              <CopyChineseChip text={item.chineseRef} />
            </div>
          ) : null}

          {item.linkUrl ? (
            <a
              href={item.linkUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-[12px] border border-[var(--it-border)] bg-[var(--it-soft)] px-4 text-xs font-semibold text-[var(--it-accent-deep)] hover:border-[var(--it-accent-deep)]"
            >
              <span>{item.linkLabel || "Open official portal"}</span>
              <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>

        {/* Sticky 2-Step Confirm Footer */}
        <div className="border-t border-[var(--it-border)] bg-[var(--it-bg)] px-4 py-3 sm:px-5">
          {confirming ? (
            <div className="space-y-2">
              <p className="text-center text-xs font-medium text-[var(--it-ink)]">
                {checked
                  ? "Move this task back to open?"
                  : "Confirm you finished this task?"}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setConfirming(false)}
                  className="min-h-[42px] rounded-full border border-[var(--it-border)] bg-[var(--it-surface)] px-4 text-xs font-semibold text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirm}
                  className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full px-4 text-xs font-semibold ${
                    checked
                      ? "bg-[var(--it-terra)] text-white"
                      : "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                  }`}
                >
                  {checked ? (
                    <>
                      <FiRotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Confirm undo</span>
                    </>
                  ) : (
                    <>
                      <FiCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Confirm done</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors ${
                checked
                  ? "border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
                  : "bg-[var(--it-accent)] text-[var(--it-accent-fg)] hover:opacity-90"
              }`}
            >
              {checked ? (
                <>
                  <FiRotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Marked done — Undo</span>
                </>
              ) : (
                <>
                  <FiCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Mark as done</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
