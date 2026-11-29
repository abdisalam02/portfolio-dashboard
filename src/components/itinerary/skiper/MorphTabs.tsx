"use client";

import { motion } from "framer-motion";

export interface MorphTabItem<T extends string> {
  id: T;
  label: string;
}

interface MorphTabsProps<T extends string> {
  items: MorphTabItem<T>[];
  activeId: T;
  onChange: (id: T) => void;
  layoutId: string;
  tone?: "light" | "lime";
}

/**
 * Skiper96-inspired animated morphing pill tab bar using Wada #077 Citron Lime & Charcoal.
 */
export default function MorphTabs<T extends string>({
  items,
  activeId,
  onChange,
  layoutId,
  tone = "light",
}: MorphTabsProps<T>) {
  const isLime = tone === "lime";

  return (
    <div className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--it-soft)] p-1">
      {items.map((item) => {
        const active = item.id === activeId;
        const activeText = isLime
          ? "text-[var(--it-accent-fg)]"
          : "text-[var(--it-ink)]";
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={`relative min-h-[34px] shrink-0 rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
              active
                ? activeText
                : "text-[var(--it-muted)] hover:text-[var(--it-ink)]"
            }`}
          >
            {active ? (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className={`absolute inset-0 rounded-full ${
                  isLime ? "bg-[var(--it-accent)]" : "bg-[var(--it-surface)]"
                }`}
              />
            ) : null}
            <span className="relative z-10">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
