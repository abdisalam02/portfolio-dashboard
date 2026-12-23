"use client";

import { useState, MouseEvent } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";

interface CopyChineseChipProps {
  text: string;
  compact?: boolean;
  dark?: boolean;
  label?: string;
}

/**
 * One-tap clipboard chip so Chinese place names paste cleanly into DiDi or Amap.
 */
export default function CopyChineseChip({
  text,
  compact = false,
  dark = false,
  label,
}: CopyChineseChipProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      el.setAttribute("readonly", "");
      el.style.position = "absolute";
      el.style.left = "-9999px";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy ${text} for DiDi or Amap`}
        className={`inline-flex min-h-[36px] min-w-0 max-w-full items-center gap-1.5 rounded-full border px-3 py-1.5 text-left text-xs font-medium transition-colors ${
          copied
            ? "border-[var(--it-accent)] bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
            : dark
            ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
            : "border-[var(--it-border)] bg-[var(--it-soft)] text-[var(--it-ink)] hover:border-[var(--it-ink)]"
        }`}
      >
        <span className="truncate">{text}</span>
        {copied ? (
          <FiCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <FiCopy className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-[14px] border px-4 py-3 text-left transition-colors ${
        copied
          ? "border-[var(--it-accent-deep)] bg-[var(--it-soft)] text-[var(--it-ink)]"
          : "border-[var(--it-border)] bg-[var(--it-bg)] text-[var(--it-ink)] hover:border-[var(--it-ink)]"
      }`}
    >
      <div className="min-w-0">
        <p className="text-[11px] font-medium text-[var(--it-muted)]">
          {label || "Tap to copy for DiDi / Amap"}
        </p>
        <p className="mt-0.5 truncate text-base font-semibold text-[var(--it-ink)]">
          {text}
        </p>
      </div>
      <span
        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
          copied
            ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
            : "bg-[var(--it-ink)] text-white"
        }`}
      >
        {copied ? (
          <>
            <FiCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Copied
          </>
        ) : (
          <>
            <FiCopy className="h-3.5 w-3.5" aria-hidden="true" />
            Copy
          </>
        )}
      </span>
    </button>
  );
}
