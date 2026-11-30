import rawSavedPlaces from "./savedReelsPlaces.json";

export type SavedPlaceCategory =
  | "cafe"
  | "food"
  | "activity"
  | "sight"
  | "shopping"
  | "other";

export type SavedPlaceRegion =
  | "chengdu"
  | "chongqing"
  | "yunnan"
  | "thailand";

export type SavedSourcePlatform = "tiktok" | "instagram" | "web" | "manual";

export interface SavedReelPlace {
  id: string;
  name: string;
  chineseName: string;
  regionId: SavedPlaceRegion;
  category: SavedPlaceCategory;
  neighborhood: string;
  note: string;
  halalHint: boolean;
  coords?: [number, number];
  sourceUrl: string;
  sourcePlatform: SavedSourcePlatform;
  sourceAuthor?: string;
  thumbnail?: string;
  createdAt: string;
}

export const SAVED_CATEGORY_META: Record<
  SavedPlaceCategory,
  { label: string; shortCode: string; color: string }
> = {
  cafe: { label: "Cafe", shortCode: "C", color: "#0E7490" },
  food: { label: "Food", shortCode: "F", color: "#DF6A53" },
  activity: { label: "Activity", shortCode: "A", color: "#1D6F5A" },
  sight: { label: "Sight", shortCode: "S", color: "#10282A" },
  shopping: { label: "Shopping", shortCode: "B", color: "#B46927" },
  other: { label: "Other", shortCode: "O", color: "#4B6366" },
};

export const SAVED_REGION_LABELS: Record<SavedPlaceRegion, string> = {
  chengdu: "Chengdu",
  chongqing: "Chongqing",
  yunnan: "Yunnan",
  thailand: "Thailand",
};

export const INITIAL_SAVED_PLACES: SavedReelPlace[] = Array.isArray(rawSavedPlaces)
  ? (rawSavedPlaces as SavedReelPlace[])
  : [];

export const SAVED_PLACES_STORAGE_KEY = "ag_itinerary_saved_places_v1";
export const SAVED_PLACES_DELETED_KEY = "ag_itinerary_saved_deleted_v1";

/**
 * Merges repo/server saved places with client-added places while respecting deleted IDs.
 */
export function mergeSavedPlaces(
  baseList: SavedReelPlace[],
  localList: SavedReelPlace[],
  deletedIds: string[] = []
): SavedReelPlace[] {
  const deleted = new Set(deletedIds);
  const byId = new Map<string, SavedReelPlace>();

  for (const item of [...localList, ...baseList]) {
    if (!item || !item.id || deleted.has(item.id)) continue;
    byId.set(item.id, item);
  }

  return Array.from(byId.values()).sort((a, b) =>
    (b.createdAt || "").localeCompare(a.createdAt || "")
  );
}
