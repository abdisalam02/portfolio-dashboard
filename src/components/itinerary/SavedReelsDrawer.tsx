"use client";

import { useEffect, useMemo, useState } from "react";
import {
  FiBookmark,
  FiCheck,
  FiCopy,
  FiExternalLink,
  FiLoader,
  FiMapPin,
  FiPlus,
  FiTrash2,
  FiX,
} from "react-icons/fi";
import {
  SAVED_CATEGORY_META,
  SAVED_REGION_LABELS,
  SavedPlaceCategory,
  SavedPlaceRegion,
  SavedReelPlace,
} from "@/data/savedReelsPlaces";
import CopyChineseChip from "./CopyChineseChip";

interface SavedReelsDrawerProps {
  open: boolean;
  onClose: () => void;
  places: SavedReelPlace[];
  storageMode: "local-repo" | "upstash" | "browser-only";
  onAddPlaces: (newPlaces: SavedReelPlace[]) => Promise<void>;
  onUpdatePlaceRegion: (id: string, nextRegion: SavedPlaceRegion) => Promise<void>;
  onDeletePlace: (id: string) => Promise<void>;
  onViewOnMap: (place: SavedReelPlace) => void;
}

/**
 * Modal drawer to paste TikTok / Instagram Reel URLs, extract cafes/activities
 * via free-tier Gemini Flash-Lite + free oEmbed/OpenFreeMap/Nominatim, and pin them on city maps.
 */
export default function SavedReelsDrawer({
  open,
  onClose,
  places,
  storageMode,
  onAddPlaces,
  onUpdatePlaceRegion,
  onDeletePlace,
  onViewOnMap,
}: SavedReelsDrawerProps) {
  const [urlsText, setUrlsText] = useState("");
  const [captionHint, setCaptionHint] = useState("");
  const [regionHint, setRegionHint] = useState<SavedPlaceRegion | "auto">("auto");
  const [deepScrape, setDeepScrape] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [regionFilter, setRegionFilter] = useState<SavedPlaceRegion | "all">("all");
  const [catFilter, setCatFilter] = useState<SavedPlaceCategory | "all">("all");
  const [copiedJson, setCopiedJson] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const filteredPlaces = useMemo(() => {
    return places.filter((p) => {
      if (regionFilter !== "all" && p.regionId !== regionFilter) return false;
      if (catFilter !== "all" && p.category !== catFilter) return false;
      return true;
    });
  }, [places, regionFilter, catFilter]);

  if (!open) return null;

  const handleExtract = async () => {
    setErrorMsg(null);
    setStatusMsg(null);

    const lines = urlsText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    if (lines.length === 0 && captionHint.trim().length < 4) {
      setErrorMsg("Paste at least one TikTok / Instagram URL or type a place caption.");
      return;
    }

    const targets = lines.length > 0 ? lines.slice(0, 8) : [""];
    setExtracting(true);

    try {
      const collected: SavedReelPlace[] = [];
      let modelLabel = "gemini-2.5-flash-lite";
      const failures: string[] = [];

      for (let i = 0; i < targets.length; i++) {
        const targetUrl = targets[i];
        setStatusMsg(
          `Extracting ${i + 1} of ${targets.length} using Gemini Flash-Lite...`
        );

        const res = await fetch("/api/itinerary/extract-url", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            url: targetUrl,
            captionHint: i === 0 || targets.length === 1 ? captionHint : "",
            regionHint,
            deepScrape,
          }),
        });

        const data = (await res.json()) as {
          ok?: boolean;
          error?: string;
          modelUsed?: string;
          places?: SavedReelPlace[];
        };

        if (!res.ok || !data.ok || !Array.isArray(data.places)) {
          failures.push(data.error || `Failed link ${i + 1}`);
          continue;
        }
        if (data.modelUsed) modelLabel = data.modelUsed;
        collected.push(...data.places);
      }

      if (collected.length > 0) {
        await onAddPlaces(collected);
        setUrlsText("");
        setCaptionHint("");
        setStatusMsg(
          `Saved ${collected.length} place${collected.length === 1 ? "" : "s"} (${modelLabel}).`
        );
      }

      if (failures.length > 0) {
        setErrorMsg(failures[0]);
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Network error while extracting places."
      );
    } finally {
      setExtracting(false);
    }
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(places, null, 2));
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const storageBadge =
    storageMode === "upstash"
      ? "Cloud Sync (Upstash)"
      : storageMode === "local-repo"
      ? "Repo JSON Sync (Local)"
      : "Browser Local + Repo JSON";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Saved Reels and Custom Spots"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[20px] bg-[var(--it-bg)] text-[var(--it-ink)] sm:rounded-[20px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--it-border)] bg-[var(--it-surface)] px-4 py-3.5 sm:px-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--it-accent-deep)]">
                <FiBookmark className="h-3.5 w-3.5" aria-hidden="true" />
                SAVED REELS &amp; TIKTOKS
              </span>
              <span className="rounded-full bg-[var(--it-soft)] px-2 py-0.5 text-[10px] font-medium text-[var(--it-ink)]">
                {storageBadge}
              </span>
            </div>
            <h2 className="mt-0.5 truncate text-lg font-semibold text-[var(--it-ink)] sm:text-xl">
              Extract Cafes &amp; Spots to Map ({places.length})
            </h2>
            <p className="text-[11px] text-[var(--it-muted)]">
              Auto-saved to src/data/savedReelsPlaces.json locally; push to git to publish live.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Saved Reels drawer"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--it-soft)] text-[var(--it-ink)] hover:opacity-80"
          >
            <FiX className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="itinerary-scroll-hide flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
          {/* Paste & Extract Card */}
          <div className="min-w-0 space-y-3 rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[var(--it-ink)]">
                Paste TikTok or Instagram Reel URLs (up to 8 lines)
              </p>
              <span className="rounded-full bg-[var(--it-soft)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--it-accent-deep)]">
                Free oEmbed + Gemini Flash-Lite
              </span>
            </div>

            <textarea
              rows={2}
              value={urlsText}
              onChange={(e) => setUrlsText(e.target.value)}
              placeholder={"https://www.tiktok.com/@.../video/...\nhttps://www.instagram.com/reel/..."}
              className="w-full min-w-0 rounded-[14px] border border-[var(--it-border)] bg-[var(--it-bg)] p-3 text-xs text-[var(--it-ink)] outline-none placeholder:text-[var(--it-muted)] focus:border-[var(--it-ink)]"
            />

            <input
              type="text"
              value={captionHint}
              onChange={(e) => setCaptionHint(e.target.value)}
              placeholder="Optional caption or spot names (helpful if a Reel is private or audio-only)"
              className="min-h-[38px] w-full min-w-0 rounded-[14px] border border-[var(--it-border)] bg-[var(--it-bg)] px-3 text-xs text-[var(--it-ink)] outline-none placeholder:text-[var(--it-muted)] focus:border-[var(--it-ink)]"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={regionHint}
                  onChange={(e) =>
                    setRegionHint(e.target.value as SavedPlaceRegion | "auto")
                  }
                  aria-label="Target city"
                  className="min-h-[36px] rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] px-3 text-xs font-medium text-[var(--it-ink)]"
                >
                  <option value="auto">Auto-detect city</option>
                  <option value="chengdu">Chengdu</option>
                  <option value="chongqing">Chongqing</option>
                  <option value="yunnan">Yunnan</option>
                  <option value="thailand">Thailand</option>
                </select>

                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] px-3 py-1.5 text-[11px] font-medium text-[var(--it-muted)]">
                  <input
                    type="checkbox"
                    checked={deepScrape}
                    onChange={(e) => setDeepScrape(e.target.checked)}
                    className="h-3.5 w-3.5 accent-[var(--it-accent)]"
                  />
                  <span>Deep Scrape (Apify)</span>
                </label>
              </div>

              <button
                type="button"
                disabled={extracting}
                onClick={handleExtract}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[var(--it-accent)] px-4 text-xs font-semibold text-[var(--it-accent-fg)] hover:opacity-90 disabled:opacity-60"
              >
                {extracting ? (
                  <FiLoader className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <FiPlus className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{extracting ? "Extracting..." : "Extract & Pin"}</span>
              </button>
            </div>

            {statusMsg ? (
              <p className="rounded-[12px] bg-[var(--it-soft)] px-3 py-2 text-xs font-medium text-[var(--it-accent-deep)]">
                {statusMsg}
              </p>
            ) : null}
            {errorMsg ? (
              <p className="rounded-[12px] bg-[#FCEEE8] px-3 py-2 text-xs font-medium text-[#B94122]">
                {errorMsg}
              </p>
            ) : null}
          </div>

          {/* Saved Spots Filter Bar */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {(["all", "chengdu", "chongqing", "yunnan", "thailand"] as const).map(
                  (r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRegionFilter(r)}
                      className={`min-h-[30px] rounded-full px-3 text-[11px] font-medium transition-colors ${
                        regionFilter === r
                          ? "bg-[var(--it-ink)] text-white"
                          : "border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-muted)]"
                      }`}
                    >
                      {r === "all" ? "All Regions" : SAVED_REGION_LABELS[r]}
                    </button>
                  )
                )}
              </div>

              {places.length > 0 ? (
                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="inline-flex min-h-[30px] items-center gap-1 rounded-full border border-[var(--it-border)] bg-[var(--it-surface)] px-2.5 text-[11px] font-medium text-[var(--it-muted)] hover:text-[var(--it-ink)]"
                >
                  {copiedJson ? (
                    <FiCheck className="h-3 w-3 text-[var(--it-accent-deep)]" />
                  ) : (
                    <FiCopy className="h-3 w-3" />
                  )}
                  <span>{copiedJson ? "Copied JSON" : "Copy JSON"}</span>
                </button>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                ["all", "cafe", "food", "activity", "sight", "shopping", "other"] as const
              ).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCatFilter(c)}
                  className={`min-h-[28px] rounded-full px-2.5 text-[11px] font-medium ${
                    catFilter === c
                      ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                      : "bg-[var(--it-soft)] text-[var(--it-muted)]"
                  }`}
                >
                  {c === "all" ? "All Types" : SAVED_CATEGORY_META[c].label}
                </button>
              ))}
            </div>
          </div>

          {/* Saved Cards List */}
          {filteredPlaces.length === 0 ? (
            <div className="rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] p-6 text-center text-xs text-[var(--it-muted)]">
              No saved places here yet. Paste a TikTok or Instagram Reel link above to add cafes, food spots, or activities straight onto your city maps.
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredPlaces.map((place) => {
                const cat = SAVED_CATEGORY_META[place.category] || SAVED_CATEGORY_META.other;
                const amapHref = `https://uri.amap.com/search?keyword=${encodeURIComponent(
                  place.chineseName || place.name
                )}`;

                return (
                  <article
                    key={place.id}
                    className="min-w-0 rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] p-3.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className="rounded-full px-2 py-0.5 text-[10px] font-semibold text-white"
                            style={{ backgroundColor: cat.color }}
                          >
                            {cat.label}
                          </span>
                          <span className="rounded-full bg-[var(--it-soft)] px-2 py-0.5 text-[10px] font-medium text-[var(--it-ink)]">
                            {place.neighborhood}
                          </span>
                          <select
                            value={place.regionId}
                            onChange={(e) =>
                              onUpdatePlaceRegion(
                                place.id,
                                e.target.value as SavedPlaceRegion
                              )
                            }
                            aria-label={`Change city for ${place.name}`}
                            className="rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--it-ink)]"
                          >
                            <option value="chengdu">Chengdu</option>
                            <option value="chongqing">Chongqing</option>
                            <option value="yunnan">Yunnan</option>
                            <option value="thailand">Thailand</option>
                          </select>
                          {place.halalHint ? (
                            <span className="rounded-full bg-[var(--it-accent)] px-2 py-0.5 text-[10px] font-semibold text-[var(--it-accent-fg)]">
                              Halal / No-Pork
                            </span>
                          ) : null}
                        </div>
                        <h3 className="mt-1.5 break-words text-sm font-semibold text-[var(--it-ink)]">
                          {place.name}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => onDeletePlace(place.id)}
                        aria-label={`Remove ${place.name}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--it-bg)] text-[var(--it-muted)] hover:text-[#B94122]"
                      >
                        <FiTrash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <p className="mt-1 break-words text-xs leading-relaxed text-[var(--it-muted)]">
                      {place.note}
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      <CopyChineseChip text={place.chineseName || place.name} compact />
                      <a
                        href={amapHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] px-3 text-[11px] font-medium text-[var(--it-ink)]"
                      >
                        <span>Amap</span>
                        <FiExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                      {place.sourceUrl ? (
                        <a
                          href={place.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] px-3 text-[11px] font-medium text-[var(--it-ink)]"
                        >
                          <span>Source Reel</span>
                          <FiExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : null}
                      {place.regionId !== "thailand" ? (
                        <button
                          type="button"
                          onClick={() => onViewOnMap(place)}
                          className="ml-auto inline-flex min-h-[34px] items-center gap-1 rounded-full bg-[var(--it-ink)] px-3 text-[11px] font-semibold text-white hover:opacity-90"
                        >
                          <FiMapPin className="h-3 w-3" aria-hidden="true" />
                          <span>Show on Map</span>
                        </button>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
