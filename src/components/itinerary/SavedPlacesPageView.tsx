"use client";

import { useEffect, useMemo, useState } from "react";
import {
  FiBookmark,
  FiCheck,
  FiChevronDown,
  FiChevronUp,
  FiCopy,
  FiLoader,
  FiPlus,
} from "react-icons/fi";
import {
  isPlaceholderSavedPlace,
  resolveSavedPlaceImages,
  SAVED_CATEGORY_META,
  SAVED_REGION_LABELS,
  SavedPlaceCategory,
  SavedPlaceRegion,
  SavedReelPlace,
} from "@/data/savedReelsPlaces";
import ItineraryImage from "./ItineraryImage";
import PhotoCard from "./PhotoCard";
import { DetailTarget } from "./SpotDetailSheet";
import FadeScrollTrack from "./skiper/FadeScrollTrack";

interface SavedPlacesPageViewProps {
  places: SavedReelPlace[];
  storageMode: "supabase" | "local-repo" | "upstash" | "browser-only";
  autoOpenImport?: boolean;
  onImportConsumed?: () => void;
  onAddPlaces: (newPlaces: SavedReelPlace[]) => Promise<void>;
  onOpenDetail: (target: DetailTarget) => void;
}

/**
 * Dedicated image-rich Places page showcasing saved TikTok / Instagram Reel spots
 * with inline URL extraction, city & category filters, and PhotoCard gallery.
 */
export default function SavedPlacesPageView({
  places,
  storageMode,
  autoOpenImport = false,
  onImportConsumed,
  onAddPlaces,
  onOpenDetail,
}: SavedPlacesPageViewProps) {
  const [importOpen, setImportOpen] = useState(autoOpenImport || places.length === 0);
  const [urlsText, setUrlsText] = useState("");
  const [captionHint, setCaptionHint] = useState("");
  const [regionHint, setRegionHint] = useState<SavedPlaceRegion | "auto">("auto");
  const [deepScrape, setDeepScrape] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [regionFilter, setRegionFilter] = useState<SavedPlaceRegion | "all">("all");
  const [catFilter, setCatFilter] = useState<SavedPlaceCategory | "all">("all");
  const [onlyPlaceholders, setOnlyPlaceholders] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  useEffect(() => {
    if (autoOpenImport) {
      setImportOpen(true);
      onImportConsumed?.();
    }
  }, [autoOpenImport, onImportConsumed]);

  const placeholderCount = useMemo(
    () => places.filter(isPlaceholderSavedPlace).length,
    [places]
  );

  const filteredPlaces = useMemo(() => {
    return places.filter((p) => {
      if (regionFilter !== "all" && p.regionId !== regionFilter) return false;
      if (catFilter !== "all" && p.category !== catFilter) return false;
      if (onlyPlaceholders && !isPlaceholderSavedPlace(p)) return false;
      return true;
    });
  }, [places, regionFilter, catFilter, onlyPlaceholders]);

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
      let modelLabel = "gemini-flash-lite-latest";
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

  const storageLabel =
    storageMode === "supabase"
      ? "Supabase Cloud Sync"
      : storageMode === "upstash"
      ? "Upstash Cloud Sync"
      : storageMode === "local-repo"
      ? "Repo JSON Sync"
      : "Local + Repo JSON";

  return (
    <div className="space-y-5">
      {/* Deep Ink Photo Hero Showcase */}
      <section className="rounded-[20px] bg-[var(--it-ink)] p-3 text-white sm:p-5">
        <div className="relative overflow-hidden rounded-[20px] bg-black/25">
          <ItineraryImage
            src="/itinerary/images/spot-chuan-na-1.jpg"
            alt="Saved Cafes and Spots from Reels"
            aspectClass="aspect-[16/9] sm:aspect-[21/6]"
            radiusClass="rounded-[20px]"
            priority
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(16,16,16,0.88) 0%, rgba(16,16,16,0.20) 55%, rgba(16,16,16,0.12) 100%)",
            }}
          />

          <div className="absolute left-3.5 right-3.5 top-3.5 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white">
              <FiBookmark className="h-3.5 w-3.5" aria-hidden="true" />
              {places.length} Saved / {storageLabel}
            </span>

            <button
              type="button"
              onClick={() => setImportOpen((v) => !v)}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-[var(--it-accent)] px-3.5 text-xs font-semibold text-[var(--it-accent-fg)] hover:opacity-90"
            >
              <FiPlus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add TikTok / IG Link</span>
              {importOpen ? (
                <FiChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <FiChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-6">
            <p className="text-xs font-medium text-white/80">
              Cafes, Food, Markets &amp; Backups
            </p>
            <h1 className="mt-0.5 text-2xl font-semibold text-white sm:text-4xl">
              Saved Places &amp; Reels
            </h1>
          </div>
        </div>
      </section>

      {/* Collapsible Paste TikTok / IG Extractor */}
      {importOpen ? (
        <section
          aria-label="Extract places from TikTok or Instagram URL"
          className="min-w-0 space-y-3 rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-[var(--it-ink)]">
                Paste TikTok or Instagram Reel URLs (up to 8 lines)
              </h2>
              <p className="text-[11px] text-[var(--it-muted)]">
                Uses free oEmbed + Gemini Flash-Lite and pins spots directly onto each city map.
              </p>
            </div>
            <span className="rounded-full bg-[var(--it-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--it-accent-deep)]">
              Free-Tier Pipeline
            </span>
          </div>

          <textarea
            rows={2}
            value={urlsText}
            onChange={(e) => setUrlsText(e.target.value)}
            placeholder={"https://www.instagram.com/reel/...\nhttps://www.tiktok.com/@.../video/..."}
            className="w-full min-w-0 rounded-[14px] border border-[var(--it-border)] bg-[var(--it-bg)] p-3 text-xs text-[var(--it-ink)] outline-none placeholder:text-[var(--it-muted)] focus:border-[var(--it-ink)]"
          />

          <input
            type="text"
            value={captionHint}
            onChange={(e) => setCaptionHint(e.target.value)}
            placeholder="Optional caption or spot names (use if Reel is private or audio-only)"
            className="min-h-[38px] w-full min-w-0 rounded-[14px] border border-[var(--it-border)] bg-[var(--it-bg)] px-3 text-xs text-[var(--it-ink)] outline-none placeholder:text-[var(--it-muted)] focus:border-[var(--it-ink)]"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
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
        </section>
      ) : null}

      {/* City & Category Filter Strips */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <FadeScrollTrack showIndicator={false} className="gap-1.5 pb-0.5">
            {(["all", "chengdu", "chongqing", "yunnan", "thailand"] as const).map(
              (r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRegionFilter(r)}
                  className={`min-h-[34px] shrink-0 rounded-full px-3.5 text-xs font-medium transition-colors ${
                    regionFilter === r
                      ? "bg-[var(--it-ink)] text-white"
                      : "border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-muted)] hover:text-[var(--it-ink)]"
                  }`}
                >
                  {r === "all" ? `All Cities (${places.length})` : SAVED_REGION_LABELS[r]}
                </button>
              )
            )}
          </FadeScrollTrack>

          {places.length > 0 ? (
            <button
              type="button"
              onClick={handleCopyJson}
              className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full border border-[var(--it-border)] bg-[var(--it-surface)] px-3 text-xs font-medium text-[var(--it-muted)] hover:text-[var(--it-ink)]"
            >
              {copiedJson ? (
                <FiCheck className="h-3.5 w-3.5 text-[var(--it-accent-deep)]" />
              ) : (
                <FiCopy className="h-3.5 w-3.5" />
              )}
              <span>{copiedJson ? "Copied JSON" : "Copy JSON"}</span>
            </button>
          ) : null}
        </div>

        <FadeScrollTrack showIndicator={false} className="gap-1.5 pb-0.5">
          {(
            ["all", "cafe", "food", "activity", "sight", "shopping", "other"] as const
          ).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCatFilter(c)}
              className={`min-h-[32px] shrink-0 rounded-full px-3 text-xs font-medium transition-colors ${
                catFilter === c
                  ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                  : "bg-[var(--it-soft)] text-[var(--it-muted)] hover:text-[var(--it-ink)]"
              }`}
            >
              {c === "all" ? "All Types" : SAVED_CATEGORY_META[c].label}
            </button>
          ))}
          {placeholderCount > 0 ? (
            <button
              type="button"
              onClick={() => setOnlyPlaceholders((v) => !v)}
              className={`min-h-[32px] shrink-0 rounded-full px-3 text-xs font-medium transition-colors ${
                onlyPlaceholders
                  ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                  : "border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)]"
              }`}
            >
              Needs Photos ({placeholderCount})
            </button>
          ) : null}
        </FadeScrollTrack>
      </div>

      {/* Image-Rich PhotoCard Showcase Grid */}
      {filteredPlaces.length === 0 ? (
        <div className="rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] p-8 text-center text-xs text-[var(--it-muted)]">
          No saved spots match this filter yet. Tap Add TikTok / IG Link above to extract cafes, restaurants, or activities.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
          {filteredPlaces.map((place) => {
            const cat = SAVED_CATEGORY_META[place.category] || SAVED_CATEGORY_META.other;
            const gallery = resolveSavedPlaceImages(place);
            const isPlaceholder = isPlaceholderSavedPlace(place);
            const badgeParts = [cat.label];
            if (place.halalHint) badgeParts.push("Halal");
            if (isPlaceholder) badgeParts.push("Placeholder");
            return (
              <PhotoCard
                key={place.id}
                title={place.name}
                subtitle={`${SAVED_REGION_LABELS[place.regionId]} / ${place.neighborhood}`}
                chineseName={place.chineseName || place.name}
                images={gallery}
                badgeText={badgeParts.join(" / ")}
                badgeVariant={place.halalHint ? "lime" : "dark"}
                aspectClass="aspect-[4/5]"
                onClick={() => onOpenDetail({ kind: "saved", item: place })}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
