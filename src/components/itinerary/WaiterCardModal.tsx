"use client";

import { useEffect } from "react";
import { FiX, FiShield } from "react-icons/fi";
import { chinaItineraryData } from "@/data/chinaItineraryData";
import CopyChineseChip from "./CopyChineseChip";

interface WaiterCardModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * High-contrast Waiter Card in Wada #077 Citron Lime & Charcoal
 * displaying large readable Chinese no-pork instructions for restaurant staff.
 */
export default function WaiterCardModal({ open, onClose }: WaiterCardModalProps) {
  const { waiterCard } = chinaItineraryData;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Restaurant No-Pork Waiter Card"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-[20px] bg-[var(--it-bg)] p-5 text-[var(--it-ink)] sm:rounded-[20px] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--it-border)] pb-4">
          <div>
            <p className="text-xs font-medium text-[var(--it-accent-deep)]">
              SHOW TO RESTAURANT STAFF
            </p>
            <h2 className="mt-0.5 text-2xl font-semibold text-[var(--it-ink)]">
              No-Pork Waiter Card
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close waiter card"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)]"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          <div className="rounded-[20px] bg-[var(--it-ink)] p-5 text-white">
            <p className="text-[11px] font-medium text-white/75">
              PRIMARY MESSAGE
            </p>
            <p className="mt-2 text-2xl font-semibold leading-snug sm:text-3xl">
              {waiterCard.primaryZh}
            </p>
            <p className="mt-2 text-sm text-white/80">{waiterCard.primaryEn}</p>
          </div>

          <div className="rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] p-4">
            <p className="text-[11px] font-medium text-[var(--it-accent-deep)]">WHAT WE EAT</p>
            <p className="mt-1.5 text-xl font-semibold leading-snug text-[var(--it-ink)]">
              {waiterCard.allowedZh}
            </p>
            <p className="mt-1 text-sm text-[var(--it-muted)]">{waiterCard.allowedEn}</p>
          </div>

          <div className="rounded-[20px] bg-[var(--it-soft)] p-4">
            <div className="flex items-center gap-2">
              <FiShield className="h-4 w-4 shrink-0 text-[var(--it-accent-deep)]" aria-hidden="true" />
              <span className="text-sm font-semibold text-[var(--it-ink)]">
                Halal Sign: {waiterCard.halalBadgeZh} (Qingzhen)
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--it-muted)]">
              Look for green or white Qingzhen signs in Chengdu, Chongqing, and Yunnan Hui neighborhoods for eat-everything dining.
            </p>
          </div>

          <CopyChineseChip
            text={`${waiterCard.primaryZh} ${waiterCard.allowedZh}`}
            label="Tap to copy full Chinese request"
          />
        </div>
      </div>
    </div>
  );
}
