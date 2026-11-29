"use client";

import { ReactNode } from "react";
import { FiChevronDown } from "react-icons/fi";

interface MinimalExpandCardProps {
  expanded: boolean;
  onToggle: () => void;
  header: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Lightweight collapsible card using CSS grid row transitions so toggling
 * inside long booking lists never triggers sibling layout jitter.
 */
export default function MinimalExpandCard({
  expanded,
  onToggle,
  header,
  children,
  className = "",
}: MinimalExpandCardProps) {
  return (
    <div
      className={`min-w-0 overflow-hidden rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] ${className}`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        className="flex w-full min-w-0 items-center justify-between gap-3 p-3.5 text-left transition-colors hover:bg-[var(--it-bg)] sm:p-4"
      >
        <div className="min-w-0 flex-1">{header}</div>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--it-soft)] text-[var(--it-ink)] transition-transform duration-200 ${
            expanded ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        >
          <FiChevronDown className="h-4 w-4" />
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-200 ease-out ${
          expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-w-0 overflow-hidden">
          <div className="border-t border-[var(--it-border)] p-3.5 pt-3 sm:p-4 sm:pt-3.5">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
