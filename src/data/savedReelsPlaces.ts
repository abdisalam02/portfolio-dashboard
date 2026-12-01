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

export type SavedImageStatus = "placeholder" | "seeded";

export interface SavedReelPlace {
  id: string;
  name: string;
  chineseName: string;
  regionId: SavedPlaceRegion;
  category: SavedPlaceCategory;
  neighborhood: string;
  note: string;
  bestTime?: string;
  estCost?: string;
  transitTip?: string;
  halalHint: boolean;
  coords?: [number, number];
  image?: string;
  images?: string[];
  imageStatus?: SavedImageStatus;
  sourceUrl: string;
  sourcePlatform: SavedSourcePlatform;
  sourceAuthor?: string;
  thumbnail?: string;
  createdAt: string;
}

export function isPlaceholderSavedPlace(place: SavedReelPlace): boolean {
  return place.imageStatus !== "seeded";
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

/**
 * Returns local licensed Wikimedia Commons photos matched to region + category
 * so saved spots never depend on expiring social CDN hotlinks.
 */
export function getFallbackImagesForSavedPlace(
  regionId: SavedPlaceRegion,
  category: SavedPlaceCategory
): string[] {
  if (category === "cafe") {
    return [
      "/itinerary/images/saved-cafe-1.jpg",
      "/itinerary/images/saved-cafe-2.jpg",
      "/itinerary/images/saved-bakery-1.jpg",
    ];
  }
  if (category === "food") {
    if (regionId === "chongqing") {
      return [
        "/itinerary/images/chongqing-hotpot.jpg",
        "/itinerary/images/saved-noodles-1.jpg",
        "/itinerary/images/chongqing-hotpot-2.jpg",
      ];
    }
    if (regionId === "yunnan") {
      return [
        "/itinerary/images/yunnan-mushroom-hotpot.jpg",
        "/itinerary/images/yunnan-food-2.jpg",
        "/itinerary/images/saved-noodles-1.jpg",
      ];
    }
    return [
      "/itinerary/images/saved-noodles-1.jpg",
      "/itinerary/images/saved-potato-1.jpg",
      "/itinerary/images/chengdu-sichuan-food-2.jpg",
    ];
  }
  if (category === "shopping") {
    if (regionId === "chengdu") {
      return [
        "/itinerary/images/chengdu-taikooli.jpg",
        "/itinerary/images/saved-market-1.jpg",
        "/itinerary/images/chengdu-skp-2.jpg",
      ];
    }
    return [
      "/itinerary/images/saved-market-1.jpg",
      "/itinerary/images/chengdu-taikooli-2.jpg",
    ];
  }
  if (regionId === "chongqing") {
    return [
      "/itinerary/images/chongqing-hongyadong.jpg",
      "/itinerary/images/chongqing-skyline-view.jpg",
      "/itinerary/images/chongqing-jiefangbei.jpg",
    ];
  }
  if (regionId === "yunnan") {
    return [
      "/itinerary/images/yunnan-lijiang-oldtown.jpg",
      "/itinerary/images/yunnan-blue-moon.jpg",
      "/itinerary/images/yunnan-shuhe.jpg",
    ];
  }
  if (regionId === "thailand") {
    return [
      "/itinerary/images/thailand-hero.jpg",
      "/itinerary/images/thailand-2.jpg",
      "/itinerary/images/thailand-3.jpg",
    ];
  }
  return [
    "/itinerary/images/saved-park-1.jpg",
    "/itinerary/images/chengdu-taikooli.jpg",
    "/itinerary/images/chengdu-kuanzhai.jpg",
  ];
}

export function resolveSavedPlaceImages(place: SavedReelPlace): string[] {
  if (Array.isArray(place.images) && place.images.length > 0) {
    return place.images.filter((src) => src.startsWith("/itinerary/"));
  }
  if (place.image && place.image.startsWith("/itinerary/")) {
    return [place.image];
  }
  return getFallbackImagesForSavedPlace(place.regionId, place.category);
}

export const INITIAL_SAVED_PLACES: SavedReelPlace[] = Array.isArray(rawSavedPlaces)
  ? (rawSavedPlaces as SavedReelPlace[])
  : [];

export const SAVED_PLACES_STORAGE_KEY = "ag_itinerary_saved_places_v1";
export const SAVED_PLACES_DELETED_KEY = "ag_itinerary_saved_deleted_v1";

/**
 * Merges repo/server saved places with client-added places while respecting deleted IDs.
 * Base/repo entries win when IDs collide so corrected coordinates propagate cleanly.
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
