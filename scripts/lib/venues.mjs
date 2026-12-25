import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const REPO_ROOT = path.resolve(__dirname, "..", "..");
export const VENUES_JSON_PATH = path.resolve(__dirname, "..", "spot-venues.json");
export const CANONICAL_PUBLIC_PREFIX = "/itinerary/images/venues";
export const STAGING_DIR = ".image-staging";

/**
 * Loads the full parsed `scripts/spot-venues.json` registry.
 * Returns `{ schemaVersion, canonicalPublicPrefix, stagingDir, canarySlugs, excludedTransitIds, mandatoryReplaceFiles, venues }`.
 */
export function loadVenueRegistry() {
  const raw = fs.readFileSync(VENUES_JSON_PATH, "utf8");
  return JSON.parse(raw);
}

/**
 * Loads canonical venues as an array, optionally filtered.
 * @param {{ city?: "chengdu"|"chongqing"|"all", group?: "core"|"secondary", slugs?: string[], mandatoryOnly?: boolean }} [opts]
 */
export function loadVenues(opts = {}) {
  const { city, group, slugs, mandatoryOnly } = opts;
  const registry = loadVenueRegistry();
  let list = registry.venues;

  if (city && city !== "all") {
    list = list.filter((v) => v.city === city);
  }
  if (group) {
    list = list.filter((v) => v.group === group);
  }
  if (Array.isArray(slugs) && slugs.length > 0) {
    const allowed = new Set(slugs.map((s) => s.trim()).filter(Boolean));
    list = list.filter((v) => allowed.has(v.slug));
  }
  if (mandatoryOnly) {
    list = list.filter((v) => v.mandatoryReplace);
  }

  return list;
}

export function getVenuePublicPath(city, slug, filename = "01.webp") {
  return `${CANONICAL_PUBLIC_PREFIX}/${city}/${slug}/${filename}`;
}

export function getVenueStagingDir(city, slug) {
  return path.join(REPO_ROOT, STAGING_DIR, city, slug);
}

export function getVenuePublicDir(city, slug) {
  return path.join(REPO_ROOT, "public", "itinerary", "images", "venues", city, slug);
}
