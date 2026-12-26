"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import {
  LuArrowLeft,
  LuBedDouble,
  LuBookmark,
  LuCar,
  LuChevronDown,
  LuChevronLeft,
  LuChevronRight,
  LuCoffee,
  LuCompass,
  LuExternalLink,
  LuFootprints,
  LuGlasses,
  LuLandmark,
  LuLayers,
  LuMessageSquare,
  LuMinus,
  LuPlane,
  LuPlus,
  LuRoute,
  LuShoppingBag,
  LuTrainFront,
  LuUtensils,
  LuX,
} from "react-icons/lu";
import {
  DayBackup,
  HotelPick,
  ItineraryDay,
  RegionId,
  RegionInfo,
  TimelineStep,
  TransitMode,
} from "@/data/chinaItineraryData";
import {
  BACKUP_COORDS,
  HOTEL_COORDS,
  MapClusterPreset,
  REGION_MAP_PRESETS,
  STEP_COORDS,
} from "@/data/itineraryMapCoords";
import {
  resolveSavedPlaceImages,
  SavedReelPlace,
} from "@/data/savedReelsPlaces";
import {
  formatTransitDuration,
  getTransitModeColor,
  isUtilityStep,
} from "@/lib/formatTransit";
import CopyChineseChip from "./CopyChineseChip";
import { DetailTarget } from "./SpotDetailSheet";
import FadeScrollTrack from "./skiper/FadeScrollTrack";

interface CityMapViewProps {
  region: RegionInfo;
  days: ItineraryDay[];
  onOpenDetail: (target: DetailTarget) => void;
  visitedIds: string[];
  savedPlaces?: SavedReelPlace[];
  focusedSavedId?: string | null;
  dayRequest?: { dayNumber: number | "all"; seq: number } | null;
  fullScreen?: boolean;
  onClose?: () => void;
  onSwitchRegion?: (regionId: RegionId) => void;
  onOpenWaiter?: () => void;
}

type MapCategoryFilter =
  | "all"
  | "food"
  | "cafe"
  | "sight"
  | "shopping"
  | "stay"
  | "saved";

type PinCategoryKey = "sight" | "cafe" | "food" | "shopping" | "optical" | "stay" | "transit" | "backup";

type PinnedItem =
  | {
      id: string;
      kind: "step";
      order: number;
      day: ItineraryDay;
      step: TimelineStep;
      coords: [number, number];
    }
  | {
      id: string;
      kind: "hotel";
      hotel: HotelPick;
      coords: [number, number];
    }
  | {
      id: string;
      kind: "backup";
      day: ItineraryDay;
      backup: DayBackup;
      coords: [number, number];
    }
  | {
      id: string;
      kind: "saved";
      place: SavedReelPlace;
      coords: [number, number];
    };

const FALLBACK_STYLE_URL = "https://tiles.openfreemap.org/styles/positron";

const PIN_HUE: Record<PinCategoryKey, string> = {
  sight: "#234F3E",
  cafe: "#6B4F3B",
  food: "#C85A3A",
  shopping: "#2C3A38",
  optical: "#2C3A38",
  stay: "#B8863B",
  transit: "#6B7C78",
  backup: "#6B7C78",
};

const CATEGORY_PILLS: { id: MapCategoryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "food", label: "Food" },
  { id: "cafe", label: "Cafes" },
  { id: "sight", label: "Sights" },
  { id: "shopping", label: "Shop" },
  { id: "stay", label: "Stays" },
  { id: "saved", label: "Saved" },
];

const REGION_OPTIONS: { id: RegionId; label: string }[] = [
  { id: "chengdu", label: "Chengdu" },
  { id: "chongqing", label: "Chongqing" },
  { id: "yunnan", label: "Yunnan" },
];

// Exclude remote airport arrival/departure & (on All view) far-east Wulong pins from urban bounds
function isOutlierStepPin(
  regionId: RegionId,
  stepId: string,
  dayFilter: number | "all"
): boolean {
  if (regionId === "chengdu" && stepId === "d1-s1") return true;
  if (regionId === "chongqing") {
    if (stepId === "d7-s5") return true;
    if (
      dayFilter === "all" &&
      (stepId === "d6-s2" ||
        stepId === "d6-s3" ||
        stepId === "d6-s4" ||
        stepId === "d6-s5" ||
        stepId === "d6-s6")
    ) {
      return true;
    }
  }
  return false;
}

function lucideSvg(inner: string, size = 15): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}

const PIN_ICONS: Record<PinCategoryKey, string> = {
  sight: lucideSvg(
    '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>'
  ),
  cafe: lucideSvg(
    '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>'
  ),
  food: lucideSvg(
    '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>'
  ),
  shopping: lucideSvg(
    '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>'
  ),
  optical: lucideSvg(
    '<circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2"/><path d="M2.5 13 5 7c.7-1.3 1.4-2 3-2"/><path d="M21.5 13 19 7c-.7-1.3-1.5-2-3-2"/>'
  ),
  stay: lucideSvg(
    '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>'
  ),
  transit: lucideSvg(
    '<rect width="16" height="16" x="4" y="3" rx="2"/><path d="M4 11h16"/><path d="M12 3v8"/><path d="m8 19-2 3"/><path d="m18 22-2-3"/><circle cx="8" cy="15" r="1"/><circle cx="16" cy="15" r="1"/>'
  ),
  backup: lucideSvg(
    '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>'
  ),
};

function modeSvg(mode: TransitMode): string {
  if (mode === "Walk" || mode === "On-Site") {
    return lucideSvg(
      '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/>',
      11
    );
  }
  if (mode === "Flight") {
    return lucideSvg(
      '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
      11
    );
  }
  if (mode === "Bullet Train" || mode === "Metro") {
    return lucideSvg(
      '<rect width="16" height="16" x="4" y="3" rx="2"/><path d="M4 11h16"/><path d="M12 3v8"/>',
      11
    );
  }
  return lucideSvg(
    '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    11
  );
}

function CategoryIcon({ id }: { id: MapCategoryFilter }) {
  if (id === "food") return <LuUtensils className="h-3.5 w-3.5" aria-hidden="true" />;
  if (id === "cafe") return <LuCoffee className="h-3.5 w-3.5" aria-hidden="true" />;
  if (id === "sight") return <LuLandmark className="h-3.5 w-3.5" aria-hidden="true" />;
  if (id === "shopping") return <LuShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />;
  if (id === "stay") return <LuBedDouble className="h-3.5 w-3.5" aria-hidden="true" />;
  if (id === "saved") return <LuBookmark className="h-3.5 w-3.5" aria-hidden="true" />;
  return null;
}

function ModeReactIcon({ mode }: { mode: TransitMode }) {
  if (mode === "Flight") return <LuPlane className="h-3 w-3" aria-hidden="true" />;
  if (mode === "Bullet Train" || mode === "Metro") return <LuTrainFront className="h-3 w-3" aria-hidden="true" />;
  if (mode === "Walk" || mode === "On-Site") return <LuFootprints className="h-3 w-3" aria-hidden="true" />;
  return <LuCar className="h-3 w-3" aria-hidden="true" />;
}

function resolvePinCategory(item: PinnedItem): PinCategoryKey {
  if (item.kind === "hotel") return "stay";
  if (item.kind === "backup") return "backup";
  if (item.kind === "saved") {
    const c = item.place.category;
    if (c === "food") return "food";
    if (c === "cafe") return "cafe";
    if (c === "shopping") return "shopping";
    return "sight";
  }
  const s = item.step;
  if (s.stepType === "hotel") return "stay";
  if (s.stepType === "transit") return "transit";
  const t = `${s.title} ${s.winterTip}`.toLowerCase();
  if (
    (t.includes("optical") && !t.includes("optical illusion")) ||
    t.includes("glasses") ||
    t.includes("ciniao") ||
    t.includes("jins")
  ) {
    return "optical";
  }
  if (s.halalStatus === "halal-bonus" || s.stepType === "food") return "food";
  if (
    t.includes("coffee") ||
    t.includes("cafe") ||
    t.includes("tea garden") ||
    t.includes("teahouse") ||
    t.includes("heming") ||
    t.includes("bakery") ||
    t.includes("wadingding") ||
    t.includes("dede") ||
    t.includes("jiaotong") ||
    t.includes("capybara")
  ) {
    return "cafe";
  }
  if (
    t.includes("shopping") ||
    t.includes("atrium") ||
    t.includes("vintage") ||
    t.includes("mixc") ||
    t.includes("triple major") ||
    t.includes("dongjiao") ||
    t.includes("skp") ||
    t.includes("dachuan") ||
    t.includes("taikoo li") ||
    t.includes("snd") ||
    t.includes("3re") ||
    t.includes("fangyuan") ||
    t.includes("beicang") ||
    t.includes("the ring") ||
    t.includes("testbed") ||
    t.includes("daijia") ||
    t.includes("streetwear")
  ) {
    return "shopping";
  }
  return "sight";
}

function isBookedHotelPin(item: PinnedItem): boolean {
  if (item.kind === "hotel") return item.hotel.status === "booked";
  return item.kind === "step" && item.step.stepType === "hotel";
}

function compactPinLabel(item: PinnedItem): string {
  const raw =
    item.kind === "step"
      ? item.step.title
      : item.kind === "hotel"
        ? item.hotel.name
        : item.kind === "backup"
          ? item.backup.title
          : item.place.name;
  const cleaned = raw
    .replace(/\([^)]*\)/g, "")
    .replace(/^(Lunch|Dinner|Breakfast|Optional|Check-In|Late Check-In|Day \d Priority):\s*/i, "")
    .split("/")[0]
    .split("+")[0]
    .split("—")[0]
    .trim();
  return cleaned.length > 15 ? `${cleaned.slice(0, 14).trim()}...` : cleaned;
}

function compactHopLabel(mode: TransitMode, estMinutes: number): string {
  const dur = formatTransitDuration(estMinutes).replace(" min", "m");
  if (mode === "Walk") return `${dur} walk`;
  if (mode === "On-Site") return "On-site";
  if (mode === "DiDi") return `${dur} DiDi`;
  if (mode === "Metro") return `${dur} Metro`;
  if (mode === "Bullet Train") return `${dur} train`;
  if (mode === "Private Car") return `${dur} car`;
  if (mode === "Park Shuttle") return `${dur} shuttle`;
  return `${dur} fly`;
}

function approxMetersApart(a: [number, number], b: [number, number]): number {
  const dx = (a[0] - b[0]) * 96000;
  const dy = (a[1] - b[1]) * 111000;
  return Math.hypot(dx, dy);
}

type ClusteredNode =
  | { type: "single"; item: PinnedItem; coords: [number, number] }
  | { type: "cluster"; count: number; items: PinnedItem[]; coords: [number, number] };

function spreadNearDuplicates(pins: PinnedItem[]): ClusteredNode[] {
  const used = new Set<number>();
  const out: ClusteredNode[] = [];
  for (let i = 0; i < pins.length; i++) {
    if (used.has(i)) continue;
    const anchor = pins[i];
    const group: PinnedItem[] = [anchor];
    used.add(i);
    for (let j = i + 1; j < pins.length; j++) {
      if (used.has(j)) continue;
      if (approxMetersApart(anchor.coords, pins[j].coords) < 48) {
        group.push(pins[j]);
        used.add(j);
      }
    }
    if (group.length === 1) {
      out.push({ type: "single", item: anchor, coords: anchor.coords });
    } else {
      group.forEach((item, idx) => {
        if (idx === 0) {
          out.push({ type: "single", item, coords: item.coords });
        } else {
          const angle = ((idx - 1) / (group.length - 1)) * Math.PI * 2;
          out.push({
            type: "single",
            item,
            coords: [
              item.coords[0] + Math.cos(angle) * 0.00045,
              item.coords[1] + Math.sin(angle) * 0.0004,
            ],
          });
        }
      });
    }
  }
  return out;
}

function clusterPinsByScreenDistance(
  map: maplibregl.Map,
  pins: PinnedItem[],
  selectedId: string | null,
  zoom: number,
  isSingleDay: boolean
): ClusteredNode[] {
  // Never cluster numbered stops on single-day views
  if (isSingleDay || zoom >= 13.0 || pins.length <= 6 || !map.getCanvas()) {
    return spreadNearDuplicates(pins);
  }
  const alwaysVisible: PinnedItem[] = [];
  const clusterable: { item: PinnedItem; px: maplibregl.Point }[] = [];
  for (const item of pins) {
    if (isBookedHotelPin(item) || item.id === selectedId) {
      alwaysVisible.push(item);
    } else {
      clusterable.push({ item, px: map.project(item.coords) });
    }
  }
  const out: ClusteredNode[] = spreadNearDuplicates(alwaysVisible);
  const visited = new Set<number>();
  const thresholdPx = 30;
  for (let i = 0; i < clusterable.length; i++) {
    if (visited.has(i)) continue;
    visited.add(i);
    const seed = clusterable[i];
    const group: PinnedItem[] = [seed.item];
    for (let j = i + 1; j < clusterable.length; j++) {
      if (visited.has(j)) continue;
      const cand = clusterable[j];
      if (Math.hypot(seed.px.x - cand.px.x, seed.px.y - cand.px.y) <= thresholdPx) {
        visited.add(j);
        group.push(cand.item);
      }
    }
    if (group.length === 1) {
      out.push({ type: "single", item: seed.item, coords: seed.item.coords });
    } else {
      let sumLng = 0;
      let sumLat = 0;
      for (const g of group) {
        sumLng += g.coords[0];
        sumLat += g.coords[1];
      }
      out.push({
        type: "cluster",
        count: group.length,
        items: group,
        coords: [sumLng / group.length, sumLat / group.length],
      });
    }
  }
  return out;
}

function matchesCategoryStep(step: TimelineStep, cat: MapCategoryFilter): boolean {
  if (cat === "all") return true;
  if (cat === "stay") return step.stepType === "hotel";
  if (cat === "saved") return false;
  const t = `${step.title} ${step.winterTip}`.toLowerCase();
  if (cat === "food") return step.stepType === "food" || step.halalStatus === "halal-bonus";
  if (cat === "cafe") {
    return (
      t.includes("cafe") ||
      t.includes("coffee") ||
      t.includes("tea") ||
      t.includes("bakery") ||
      t.includes("heming") ||
      t.includes("wadingding") ||
      t.includes("dede") ||
      t.includes("jiaotong") ||
      t.includes("capybara")
    );
  }
  if (cat === "sight") return step.stepType === "sight";
  if (cat === "shopping") {
    return (
      (t.includes("optical") && !t.includes("optical illusion")) ||
      t.includes("ciniao") ||
      t.includes("atrium") ||
      t.includes("vintage") ||
      t.includes("mixc") ||
      t.includes("triple major") ||
      t.includes("dongjiao") ||
      t.includes("skp") ||
      t.includes("shopping") ||
      t.includes("dachuan") ||
      t.includes("snd") ||
      t.includes("3re") ||
      t.includes("fangyuan") ||
      t.includes("beicang") ||
      t.includes("the ring") ||
      t.includes("testbed") ||
      t.includes("daijia") ||
      t.includes("streetwear")
    );
  }
  return true;
}

function matchesCategorySaved(place: SavedReelPlace, cat: MapCategoryFilter): boolean {
  if (cat === "all" || cat === "saved") return true;
  if (cat === "stay") return false;
  if (cat === "food") return place.category === "food" || place.halalHint;
  if (cat === "cafe") return place.category === "cafe";
  if (cat === "sight") return place.category === "sight";
  if (cat === "shopping") return place.category === "shopping";
  return true;
}

/**
 * Applies warm editorial paper overrides onto OpenFreeMap Positron vector layers.
 */
function applyWarmPaperStyle(map: maplibregl.Map) {
  const safePaint = (id: string, prop: string, val: unknown) => {
    try {
      if (map.getLayer(id)) map.setPaintProperty(id, prop, val as never);
    } catch {
      // Layer property unsupported on current style
    }
  };
  const safeVis = (id: string, vis: "visible" | "none") => {
    try {
      if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", vis);
    } catch {
      // Ignore missing layers
    }
  };

  safePaint("background", "background-color", "#F5F1E8");
  safePaint("landuse_residential", "fill-color", "#EFEAE0");
  safePaint("park", "fill-color", "#DCE7D4");
  safePaint("park", "fill-opacity", 0.9);
  safePaint("landcover_wood", "fill-color", "#D2E0C7");
  safePaint("water", "fill-color", "#C7DFEE");
  safePaint("waterway", "line-color", "#B8D3E4");
  safePaint("building", "fill-color", "#E9E2D4");
  safePaint("building", "fill-outline-color", "#DDD4C4");
  safePaint("highway_path", "line-color", "#E3DBCC");
  safePaint("highway_minor", "line-color", "#FFFFFF");
  safePaint("highway_major_casing", "line-color", "#E4DCD0");
  safePaint("highway_major_inner", "line-color", "#FFFFFF");
  safePaint("highway_motorway_casing", "line-color", "#DFD5C5");
  safePaint("highway_motorway_inner", "line-color", "#FAF7F0");
  safePaint("highway_motorway_bridge_casing", "line-color", "#DFD5C5");
  safePaint("highway_motorway_bridge_inner", "line-color", "#FAF7F0");
  safePaint("highway_major_subtle", "line-color", "#EFE9DC");
  safePaint("highway_motorway_subtle", "line-color", "#E8E0D2");
  safePaint("railway", "line-color", "#D2CDC2");
  safePaint("railway_transit", "line-color", "#D2CDC2");

  // Hide noisy transit shields / POI clutter so user itinerary pins stay primary
  const layers = map.getStyle()?.layers || [];
  for (const layer of layers) {
    if (
      layer.id.startsWith("poi") ||
      layer.id.includes("shield") ||
      layer.id === "airport"
    ) {
      safeVis(layer.id, "none");
    }
  }
}

/**
 * Editorial MapLibre experience inspired by Paris Warm Paper Map & Warsaw 3-State Bottom Sheet:
 * single-row top HUD (Back + City dropdown + Days + Halal), unified vertical right control pill,
 * tactile 32px circular category pins, cohesive forest/slate routes, and ONE bottom surface at a time.
 */
export default function CityMapView({
  region,
  days,
  onOpenDetail,
  visitedIds,
  savedPlaces = [],
  focusedSavedId = null,
  dayRequest = null,
  fullScreen = false,
  onClose,
  onSwitchRegion,
  onOpenWaiter,
}: CityMapViewProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const trailRef = useRef<HTMLDivElement | null>(null);

  const [dayFilter, setDayFilter] = useState<number | "all">(
    dayRequest ? dayRequest.dayNumber : "all"
  );
  const [catFilter, setCatFilter] = useState<MapCategoryFilter>("all");
  const [showLines, setShowLines] = useState(true);
  const [showBackups, setShowBackups] = useState(false);
  const [is3D, setIs3D] = useState(false);
  const [cityMenuOpen, setCityMenuOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(focusedSavedId);
  const [styleVersion, setStyleVersion] = useState(0);
  const [mapZoom, setMapZoom] = useState<number>(
    REGION_MAP_PRESETS[region.id]?.[0]?.zoom ?? 12.2
  );

  useEffect(() => {
    if (!dayRequest) return;
    setDayFilter(dayRequest.dayNumber);
    setCatFilter("all");
    if (!focusedSavedId) setSelectedId(null);
  }, [dayRequest, focusedSavedId]);

  useEffect(() => {
    setMapZoom(REGION_MAP_PRESETS[region.id]?.[0]?.zoom ?? 12.2);
    setCityMenuOpen(false);
    if (!dayRequest) {
      setDayFilter("all");
      setCatFilter("all");
    }
    if (!focusedSavedId) setSelectedId(null);
  }, [region.id, focusedSavedId, dayRequest]);

  const presets = REGION_MAP_PRESETS[region.id] || [];

  const filteredDays = useMemo(
    () => (dayFilter === "all" ? days : days.filter((d) => d.dayNumber === dayFilter)),
    [days, dayFilter]
  );

  // Remote airport arrival/departure step shown as compact edge chip
  const airportEdgeInfo = useMemo(() => {
    if (region.id === "chengdu" && dayFilter === 1) {
      const d1 = days.find((d) => d.dayNumber === 1);
      const step = d1?.steps.find((s) => s.id === "d1-s1");
      return step ? { step, label: "TFU Airport to Kaiman", sub: "60m DiDi" } : null;
    }
    if (region.id === "chongqing" && dayFilter === 7) {
      const d7 = days.find((d) => d.dayNumber === 7);
      const step = d7?.steps.find((s) => s.id === "d7-s5");
      return step ? { step, label: "CKG T3 to Lijiang (3U8011)", sub: "20:30 flight" } : null;
    }
    return null;
  }, [region.id, days, dayFilter]);

  const dayTrailSteps = useMemo<Extract<PinnedItem, { kind: "step" }>[]>(() => {
    if (dayFilter === "all") return [];
    const targetDay = days.find((d) => d.dayNumber === dayFilter);
    if (!targetDay) return [];
    const list: Extract<PinnedItem, { kind: "step" }>[] = [];
    let counter = 1;
    for (const step of targetDay.steps) {
      if (isOutlierStepPin(region.id, step.id, dayFilter)) continue;
      const coords = STEP_COORDS[step.id];
      if (!coords) continue;
      list.push({ id: step.id, kind: "step", order: counter++, day: targetDay, step, coords });
    }
    return list;
  }, [days, dayFilter, region.id]);

  const stepPins = useMemo<Extract<PinnedItem, { kind: "step" }>[]>(() => {
    const out: Extract<PinnedItem, { kind: "step" }>[] = [];
    let counter = 1;
    for (const day of filteredDays) {
      for (const step of day.steps) {
        if (isOutlierStepPin(region.id, step.id, dayFilter)) continue;
        const coords = STEP_COORDS[step.id];
        if (!coords) continue;
        const ord = counter++;
        if (!matchesCategoryStep(step, catFilter)) continue;
        out.push({ id: step.id, kind: "step", order: ord, day, step, coords });
      }
    }
    return out;
  }, [filteredDays, catFilter, region.id, dayFilter]);

  const stayPins = useMemo<Extract<PinnedItem, { kind: "hotel" }>[]>(() => {
    if (dayFilter !== "all" && catFilter !== "stay") return [];
    if (catFilter !== "all" && catFilter !== "stay") return [];
    const out: Extract<PinnedItem, { kind: "hotel" }>[] = [];
    for (const hotel of region.hotels) {
      if (hotel.status !== "booked" && catFilter !== "stay" && !showBackups) continue;
      const coords = HOTEL_COORDS[hotel.name];
      if (!coords) continue;
      out.push({ id: `hotel-${hotel.name}`, kind: "hotel", hotel, coords });
    }
    return out;
  }, [region.hotels, catFilter, dayFilter, showBackups]);

  const backupPins = useMemo<Extract<PinnedItem, { kind: "backup" }>[]>(() => {
    if (!showBackups) return [];
    const out: Extract<PinnedItem, { kind: "backup" }>[] = [];
    for (const day of filteredDays) {
      for (const backup of day.dayBackups) {
        const coords = BACKUP_COORDS[backup.id];
        if (!coords) continue;
        out.push({ id: backup.id, kind: "backup", day, backup, coords });
      }
    }
    return out;
  }, [filteredDays, showBackups]);

  const regionSavedCount = useMemo(
    () =>
      savedPlaces.filter(
        (p) => p.regionId === region.id && Array.isArray(p.coords) && p.coords.length === 2
      ).length,
    [savedPlaces, region.id]
  );

  const savedPins = useMemo<Extract<PinnedItem, { kind: "saved" }>[]>(() => {
    if (dayFilter !== "all" && catFilter !== "saved") return [];
    const out: Extract<PinnedItem, { kind: "saved" }>[] = [];
    for (const place of savedPlaces) {
      if (place.regionId !== region.id || !Array.isArray(place.coords) || place.coords.length !== 2) {
        continue;
      }
      if (!matchesCategorySaved(place, catFilter)) continue;
      out.push({ id: place.id, kind: "saved", place, coords: place.coords });
    }
    return out;
  }, [savedPlaces, region.id, catFilter, dayFilter]);

  const allPins = useMemo<PinnedItem[]>(
    () => [...stepPins, ...stayPins, ...backupPins, ...savedPins],
    [stepPins, stayPins, backupPins, savedPins]
  );

  const selectedPin = useMemo(
    () => (selectedId ? allPins.find((p) => p.id === selectedId) || null : null),
    [allPins, selectedId]
  );

  useEffect(() => {
    if (!focusedSavedId) return;
    setCatFilter("all");
    setSelectedId(focusedSavedId);
    const target = savedPlaces.find((p) => p.id === focusedSavedId && p.regionId === region.id);
    if (target?.coords && mapRef.current) {
      mapRef.current.flyTo({ center: target.coords, zoom: 14.2, duration: 550 });
    }
  }, [focusedSavedId, savedPlaces, region.id]);

  const visibleStepIdSet = useMemo(() => new Set(stepPins.map((p) => p.id)), [stepPins]);

  // Cohesive Forest/Slate route lines + active-leg-only walk-time pill
  const { routeGeoJson, activeLegPill } = useMemo(() => {
    const features: {
      type: "Feature";
      properties: { color: string; isDashed: boolean };
      geometry: { type: "LineString"; coordinates: [number, number][] };
    }[] = [];

    let pill: {
      id: string;
      coords: [number, number];
      label: string;
      mode: TransitMode;
      color: string;
    } | null = null;

    if (!showLines || catFilter === "stay" || catFilter === "saved") {
      return { routeGeoJson: { type: "FeatureCollection" as const, features }, activeLegPill: null };
    }

    for (const day of filteredDays) {
      const urbanSteps = day.steps.filter(
        (s) =>
          !isOutlierStepPin(region.id, s.id, dayFilter) &&
          visibleStepIdSet.has(s.id) &&
          Boolean(STEP_COORDS[s.id])
      );
      for (let i = 0; i + 1 < urbanSteps.length; i++) {
        const s1 = urbanSteps[i];
        const s2 = urbanSteps[i + 1];
        const c1 = STEP_COORDS[s1.id];
        const c2 = STEP_COORDS[s2.id];
        if (!c1 || !c2) continue;

        const hop = s1.transitToNext;
        const mode: TransitMode = hop?.mode || "DiDi";
        const isWalk = mode === "Walk" || mode === "On-Site";
        const color = getTransitModeColor(mode);
        const isDashed = !isWalk;

        features.push({
          type: "Feature",
          properties: { color, isDashed },
          geometry: { type: "LineString", coordinates: [c1, c2] },
        });

        // Show walk/transit pill ONLY on the currently selected stop's leg
        const isSelectedOutgoing = selectedId === s1.id;
        const isSelectedLastIncoming = selectedId === s2.id && i + 1 === urbanSteps.length - 1;
        if (
          dayFilter !== "all" &&
          hop &&
          (isSelectedOutgoing || isSelectedLastIncoming) &&
          approxMetersApart(c1, c2) > 120
        ) {
          pill = {
            id: `leg-${s1.id}-${s2.id}`,
            coords: [(c1[0] + c2[0]) / 2, (c1[1] + c2[1]) / 2],
            label: compactHopLabel(mode, hop.estMinutes),
            mode,
            color,
          };
        }
      }
    }

    return { routeGeoJson: { type: "FeatureCollection" as const, features }, activeLegPill: pill };
  }, [filteredDays, dayFilter, catFilter, showLines, visibleStepIdSet, selectedId, region.id]);

  const fitBoundsToPins = (map: maplibregl.Map, items: PinnedItem[]) => {
    if (items.length === 0) return;
    if (items.length === 1) {
      map.flyTo({ center: items[0].coords, zoom: 14.0, duration: 520 });
      return;
    }
    const bounds = new maplibregl.LngLatBounds(items[0].coords, items[0].coords);
    for (const item of items) bounds.extend(item.coords);
    map.fitBounds(bounds, {
      padding: { top: 96, bottom: 168, left: 48, right: 64 },
      maxZoom: 14.4,
      duration: 560,
    });
  };

  // Initialize MapLibre with warm-paper OpenFreeMap Positron
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    const initialPreset = presets[0];
    const map = new maplibregl.Map({
      container,
      style: FALLBACK_STYLE_URL,
      center: initialPreset ? initialPreset.center : [104.075, 30.652],
      zoom: initialPreset ? initialPreset.zoom : 12.2,
      pitch: 0,
      attributionControl: { compact: true },
    });

    const addRouteLayers = () => {
      if (!map.getSource("itinerary-routes")) {
        map.addSource("itinerary-routes", { type: "geojson", data: routeGeoJson });
        map.addLayer({
          id: "itinerary-routes-casing",
          type: "line",
          source: "itinerary-routes",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: { "line-color": "#FCFBF8", "line-width": 5, "line-opacity": 0.9 },
        });
        map.addLayer({
          id: "itinerary-routes-solid",
          type: "line",
          source: "itinerary-routes",
          filter: ["==", ["get", "isDashed"], false],
          layout: { "line-cap": "round", "line-join": "round" },
          paint: { "line-color": ["get", "color"], "line-width": 3, "line-opacity": 0.92 },
        });
        map.addLayer({
          id: "itinerary-routes-dashed",
          type: "line",
          source: "itinerary-routes",
          filter: ["==", ["get", "isDashed"], true],
          layout: { "line-cap": "round", "line-join": "round" },
          paint: {
            "line-color": ["get", "color"],
            "line-width": 2.4,
            "line-opacity": 0.85,
            "line-dasharray": [2, 2],
          },
        });
      }
      setStyleVersion((v) => v + 1);
    };

    map.on("style.load", () => {
      applyWarmPaperStyle(map);
      // Optional 3D building layer starts hidden (default OFF)
      if (!map.getLayer("itinerary-buildings-3d") && map.getSource("openmaptiles")) {
        try {
          map.addLayer({
            id: "itinerary-buildings-3d",
            type: "fill-extrusion",
            source: "openmaptiles",
            "source-layer": "building",
            minzoom: 13.5,
            layout: { visibility: "none" },
            paint: {
              "fill-extrusion-color": "#E2DACE",
              "fill-extrusion-height": ["coalesce", ["get", "render_height"], 12],
              "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0],
              "fill-extrusion-opacity": 0.7,
            },
          });
        } catch {
          // Ignore if style source schema differs
        }
      }
    });

    map.on("load", () => {
      addRouteLayers();
      setMapZoom(Math.round(map.getZoom() * 2) / 2);
      const focusedTarget = focusedSavedId ? savedPins.find((p) => p.id === focusedSavedId) : undefined;
      if (focusedTarget) {
        map.flyTo({ center: focusedTarget.coords, zoom: 14.2, duration: 500 });
      } else {
        fitBoundsToPins(map, stepPins.length > 0 ? stepPins : allPins);
      }
    });

    map.on("zoomend", () => setMapZoom(Math.round(map.getZoom() * 2) / 2));
    map.on("click", () => {
      setSelectedId(null);
      setCityMenuOpen(false);
    });

    mapRef.current = map;
    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [region.id]);

  // Sync route source & visibility
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const sync = () => {
      const src = map.getSource("itinerary-routes") as maplibregl.GeoJSONSource | undefined;
      if (src) src.setData(routeGeoJson);
      const vis = showLines && routeGeoJson.features.length > 0 ? "visible" : "none";
      for (const layerId of [
        "itinerary-routes-casing",
        "itinerary-routes-solid",
        "itinerary-routes-dashed",
      ]) {
        if (map.getLayer(layerId)) map.setLayoutProperty(layerId, "visibility", vis);
      }
    };
    if (map.getSource("itinerary-routes")) sync();
    else map.once("idle", sync);
  }, [routeGeoJson, showLines, styleVersion]);

  // Fit bounds when switching day, category, or region (never skip if tiles are loading)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const targetItems =
      dayFilter !== "all" && stepPins.length > 0 ? stepPins : allPins.length > 0 ? allPins : [];
    const focusedOnLoad = Boolean(focusedSavedId && selectedId === focusedSavedId);
    if (targetItems.length > 0 && !focusedOnLoad) {
      fitBoundsToPins(map, targetItems);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dayFilter, catFilter, region.id, styleVersion]);

  // Toggle optional 3D extrusion buildings & pitch
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (map.getLayer("itinerary-buildings-3d")) {
      map.setLayoutProperty("itinerary-buildings-3d", "visibility", is3D ? "visible" : "none");
    }
    map.easeTo({ pitch: is3D ? 45 : 0, duration: 420 });
  }, [is3D]);

  // Keep selected stop centered in bottom trail strip
  useEffect(() => {
    if (!selectedId || !trailRef.current) return;
    const node = trailRef.current.querySelector<HTMLElement>(
      `[data-trail-id="${CSS.escape(selectedId)}"]`
    );
    if (node) node.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [selectedId, dayFilter]);

  // Render tactile 32px circular semantic pins, tonal clusters, and active-leg pill ONLY
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    // Active-leg walk/transit pill ONLY (zero pedestrian corridor pileups)
    if (activeLegPill) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.innerHTML = `<span style="display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:9999px;background:${activeLegPill.color};color:#FCFBF8;">${modeSvg(activeLegPill.mode)}</span><span>${activeLegPill.label}</span>`;
      btn.style.cssText = [
        "display:inline-flex",
        "align-items:center",
        "gap:5px",
        "background:#FCFBF8",
        "color:#162621",
        "border:1px solid #E6E0D6",
        "border-radius:9999px",
        "padding:2px 8px 2px 3px",
        "font-size:11px",
        "font-weight:600",
        "white-space:nowrap",
        "box-shadow:0 2px 8px rgba(22,38,33,0.12)",
        "pointer-events:none",
      ].join(";");
      markersRef.current.push(
        new maplibregl.Marker({ element: btn, anchor: "center" }).setLngLat(activeLegPill.coords).addTo(map)
      );
    }

    const isSingleDay = dayFilter !== "all";
    const nodes = clusterPinsByScreenDistance(map, allPins, selectedPin?.id || null, mapZoom, isSingleDay);

    for (const node of nodes) {
      if (node.type === "cluster") {
        const el = document.createElement("button");
        el.type = "button";
        el.setAttribute("aria-label", `${node.count} places — zoom in`);
        el.textContent = String(node.count);
        el.style.cssText = [
          "width:34px",
          "height:34px",
          "border-radius:9999px",
          "background:#FCFBF8",
          "color:#234F3E",
          "border:2px solid #234F3E",
          "box-shadow:0 2px 8px rgba(22,38,33,0.16)",
          "font-size:12px",
          "font-weight:700",
          "display:flex",
          "align-items:center",
          "justify-content:center",
          "cursor:pointer",
          "z-index:12",
        ].join(";");
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          map.easeTo({ center: node.coords, zoom: Math.max(map.getZoom() + 2.2, 13.8), duration: 450 });
        });
        markersRef.current.push(new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat(node.coords).addTo(map));
        continue;
      }

      const item = node.item;
      const catKey = resolvePinCategory(item);
      const hue = PIN_HUE[catKey];
      const isSelected = selectedPin?.id === item.id;
      const isVisited = item.kind === "step" && visitedIds.includes(item.step.id);
      const showNumber = isSingleDay && item.kind === "step";
      const size = isSelected ? 38 : isSingleDay || isBookedHotelPin(item) ? 34 : 32;

      const wrapper = document.createElement("button");
      wrapper.type = "button";
      wrapper.setAttribute("aria-label", compactPinLabel(item));
      wrapper.style.cssText = [
        "display:flex",
        "align-items:center",
        "justify-content:center",
        `width:${size}px`,
        `height:${size}px`,
        "padding:0",
        "border-radius:9999px",
        showNumber
          ? `background:${catKey === "stay" ? "#B8863B" : "#234F3E"};color:#FCFBF8;border:2px solid #FCFBF8;`
          : isSelected
            ? `background:${hue};color:#FCFBF8;border:2.5px solid #FCFBF8;`
            : `background:#FCFBF8;color:${hue};border:1.5px solid ${hue};`,
        isSelected
          ? `box-shadow:0 0 0 4px rgba(35,79,62,0.22), 0 4px 12px rgba(22,38,33,0.26);`
          : "box-shadow:0 2px 8px rgba(22,38,33,0.18);",
        "cursor:pointer",
        `z-index:${isSelected ? 25 : isBookedHotelPin(item) ? 16 : 8}`,
      ].join(";");

      if (showNumber && item.kind === "step") {
        wrapper.innerHTML = `<span style="font-size:12px;font-weight:700;line-height:1;">${item.order}</span>`;
      } else {
        wrapper.innerHTML = PIN_ICONS[catKey];
      }

      if (isVisited && !isSelected) {
        const dot = document.createElement("span");
        dot.style.cssText =
          "position:absolute;bottom:-1px;right:-1px;width:9px;height:9px;border-radius:9999px;background:#234F3E;border:1.5px solid #FCFBF8;";
        wrapper.appendChild(dot);
      }

      // Soft inline street-zoom label (>= 14.5) — zero black caption below selected pin
      if (mapZoom >= 14.5 && !isSelected) {
        const lbl = document.createElement("span");
        lbl.textContent = compactPinLabel(item);
        lbl.style.cssText = [
          "position:absolute",
          "left:calc(100% + 5px)",
          "top:50%",
          "transform:translateY(-50%)",
          "font-size:11px",
          "font-weight:600",
          "color:#162621",
          "white-space:nowrap",
          "pointer-events:none",
          "text-shadow:0 0 3px #F5F1E8, 0 0 6px #F5F1E8, 0 1px 2px #F5F1E8",
        ].join(";");
        wrapper.appendChild(lbl);
      }

      wrapper.addEventListener("click", (e) => {
        e.stopPropagation();
        setSelectedId(item.id);
        map.easeTo({
          center: node.coords,
          zoom: Math.max(map.getZoom(), 14.0),
          padding: { top: 88, bottom: 210, left: 32, right: 56 },
          duration: 420,
        });
      });

      markersRef.current.push(
        new maplibregl.Marker({ element: wrapper, anchor: "center" }).setLngLat(node.coords).addTo(map)
      );
    }
  }, [allPins, activeLegPill, selectedPin?.id, visitedIds, dayFilter, mapZoom, styleVersion]);

  const handlePresetClick = (preset: MapClusterPreset) => {
    const map = mapRef.current;
    if (!map) return;
    if (preset.id === "all") {
      setDayFilter("all");
      fitBoundsToPins(map, allPins);
      return;
    }
    map.flyTo({ center: preset.center, zoom: preset.zoom, pitch: is3D ? 45 : 0, duration: 600 });
  };

  const focusTrailItem = (item: PinnedItem) => {
    setSelectedId(item.id);
    mapRef.current?.easeTo({
      center: item.coords,
      zoom: Math.max(mapRef.current.getZoom(), 14.2),
      padding: { top: 88, bottom: 210, left: 32, right: 56 },
      duration: 420,
    });
  };

  const selectedStepIndex =
    selectedPin?.kind === "step" ? stepPins.findIndex((s) => s.id === selectedPin.id) : -1;

  const stepByDelta = (delta: -1 | 1) => {
    if (stepPins.length === 0) return;
    const baseIdx = selectedStepIndex >= 0 ? selectedStepIndex : 0;
    focusTrailItem(stepPins[(baseIdx + delta + stepPins.length) % stepPins.length]);
  };

  const selectedMeta = useMemo(() => {
    if (!selectedPin) return null;
    if (selectedPin.kind === "step") {
      const s = selectedPin.step;
      const startTime = s.timeSlot.split(/[–-]/)[0]?.trim() || s.timeSlot;
      return {
        title: s.title,
        chineseName: s.chineseName,
        image: s.image,
        utilityStep: isUtilityStep(s) ? s : null,
        metaLine: `Stop ${selectedPin.order} / ${startTime} (${s.duration})`,
        hopLine: s.transitToNext ? compactHopLabel(s.transitToNext.mode, s.transitToNext.estMinutes) : null,
        tip: s.winterTip,
        openDetail: () => onOpenDetail({ kind: "step", item: s }),
      };
    }
    if (selectedPin.kind === "hotel") {
      const h = selectedPin.hotel;
      return {
        title: h.name,
        chineseName: h.chineseName,
        image: h.image,
        utilityStep: null,
        metaLine: h.status === "booked" ? "Booked stay" : `${h.estNokPerPersonNight} pp`,
        hopLine: null,
        tip: h.notes,
        openDetail: () => onOpenDetail({ kind: "hotel", item: h }),
      };
    }
    if (selectedPin.kind === "saved") {
      const p = selectedPin.place;
      return {
        title: p.name,
        chineseName: p.chineseName || p.name,
        image: resolveSavedPlaceImages(p)[0] || region.heroImages[0],
        utilityStep: null,
        metaLine: p.neighborhood,
        hopLine: p.estCost || null,
        tip: p.note,
        openDetail: () => onOpenDetail({ kind: "saved", item: p }),
      };
    }
    const b = selectedPin.backup;
    return {
      title: b.title,
      chineseName: b.chineseName,
      image: b.image,
      utilityStep: null,
      metaLine: `Day ${selectedPin.day.dayNumber} backup`,
      hopLine: b.transitFromPath,
      tip: b.notes,
      openDetail: () => onOpenDetail({ kind: "backup", item: b }),
    };
  }, [selectedPin, onOpenDetail, region.heroImages]);

  const amapHref = selectedMeta
    ? `https://uri.amap.com/search?keyword=${encodeURIComponent(selectedMeta.chineseName)}`
    : "#";

  return (
    <section
      aria-label={`${region.name} interactive route map`}
      className={
        fullScreen
          ? "fixed inset-0 z-40 h-dvh w-full overflow-hidden bg-[#F5F1E8]"
          : "relative h-[74dvh] min-h-[480px] w-full overflow-hidden rounded-[20px] border border-[var(--it-border)] bg-[#F5F1E8]"
      }
    >
      <div ref={mapContainerRef} className="absolute inset-0 h-full w-full" />

      {/* SINGLE-ROW Top HUD: Back + City Dropdown + Day Segmented Strip + Halal */}
      <div className="pointer-events-none absolute inset-x-2.5 top-2.5 z-20 space-y-1.5 sm:inset-x-4 sm:top-3.5">
        <div className="pointer-events-auto flex items-center gap-1.5">
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Exit map"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--it-border)] bg-[#FCFBF8]/95 text-[var(--it-ink)] shadow-sm backdrop-blur-md" /* design-ok */
            >
              <LuArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}

          {/* City Dropdown */}
          {onSwitchRegion ? (
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => setCityMenuOpen((v) => !v)}
                aria-expanded={cityMenuOpen}
                className="inline-flex h-9 items-center gap-1 rounded-full border border-[var(--it-border)] bg-[#FCFBF8]/95 px-3 text-xs font-semibold text-[var(--it-ink)] shadow-sm backdrop-blur-md" /* design-ok */
              >
                <span>{region.name}</span>
                <LuChevronDown className="h-3.5 w-3.5 text-[var(--it-muted)]" aria-hidden="true" />
              </button>

              {cityMenuOpen ? (
                <div className="absolute left-0 top-11 z-30 min-w-[132px] overflow-hidden rounded-[14px] border border-[var(--it-border)] bg-[var(--it-surface)] py-1 shadow-md">
                  {REGION_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setCityMenuOpen(false);
                        onSwitchRegion(opt.id);
                      }}
                      className={`flex w-full items-center justify-between px-3 py-2 text-left text-xs font-medium ${
                        opt.id === region.id
                          ? "bg-[var(--it-soft)] text-[var(--it-accent)]"
                          : "text-[var(--it-ink)] hover:bg-[var(--it-bg)]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Compact Segmented Day Strip */}
          <div className="itinerary-scroll-hide flex w-fit max-w-full min-w-0 items-center gap-0.5 overflow-x-auto rounded-full border border-[var(--it-border)] bg-[#FCFBF8]/95 p-0.5 shadow-sm backdrop-blur-md"> {/* design-ok */}
            <button
              type="button"
              onClick={() => setDayFilter("all")}
              className={`h-8 shrink-0 rounded-full px-2.5 text-[11px] font-semibold transition-colors ${
                dayFilter === "all"
                  ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                  : "text-[var(--it-muted)] hover:text-[var(--it-ink)]"
              }`}
            >
              All
            </button>
            {days.map((d) => (
              <button
                key={d.dayNumber}
                type="button"
                onClick={() => {
                  setDayFilter(d.dayNumber);
                  if (catFilter === "saved" || catFilter === "stay") setCatFilter("all");
                }}
                className={`h-8 shrink-0 rounded-full px-2.5 text-[11px] font-semibold transition-colors ${
                  dayFilter === d.dayNumber
                    ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                    : "text-[var(--it-muted)] hover:text-[var(--it-ink)]"
                }`}
              >
                D{d.dayNumber}
              </button>
            ))}
          </div>

          {onOpenWaiter ? (
            <button
              type="button"
              onClick={onOpenWaiter}
              aria-label="Open Halal Waiter Card"
              className="flex h-9 shrink-0 items-center justify-center gap-1 rounded-full border border-[var(--it-terra)]/25 bg-[var(--it-terra-soft)] px-2.5 text-xs font-semibold text-[var(--it-terra)] shadow-sm"
            >
              <LuMessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">清真</span>
            </button>
          ) : null}
        </div>

        {/* Remote Airport Arrival / Departure Edge Chip */}
        {airportEdgeInfo ? (
          <button
            type="button"
            onClick={() => onOpenDetail({ kind: "step", item: airportEdgeInfo.step })}
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-[var(--it-border)] bg-[#FCFBF8]/95 px-3 py-1 text-[11px] font-medium text-[var(--it-ink)] shadow-sm backdrop-blur-md" /* design-ok */
          >
            <LuPlane className="h-3 w-3 text-[var(--it-accent)]" aria-hidden="true" />
            <span>{airportEdgeInfo.label}</span>
            <span aria-hidden="true" className="opacity-45">
              ·
            </span>
            <span className="text-[var(--it-muted)]">{airportEdgeInfo.sub}</span>
          </button>
        ) : null}
      </div>

      {/* Warsaw-Style Unified Slim Vertical Right Control Pill */}
      <div className="pointer-events-auto absolute right-2.5 top-20 z-20 flex flex-col overflow-hidden rounded-full border border-[var(--it-border)] bg-[#FCFBF8]/95 shadow-sm backdrop-blur-md sm:right-4"> {/* design-ok */}
        <button
          type="button"
          onClick={() => mapRef.current?.zoomIn({ duration: 240 })}
          aria-label="Zoom in"
          className="flex h-10 w-10 items-center justify-center border-b border-[var(--it-border)] text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
        >
          <LuPlus className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => mapRef.current?.zoomOut({ duration: 240 })}
          aria-label="Zoom out"
          className="flex h-10 w-10 items-center justify-center border-b border-[var(--it-border)] text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
        >
          <LuMinus className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setShowLines((v) => !v)}
          aria-label={showLines ? "Hide route lines" : "Show route lines"}
          className={`flex h-10 w-10 items-center justify-center border-b border-[var(--it-border)] transition-colors ${
            showLines ? "text-[var(--it-accent)]" : "text-[var(--it-muted)]"
          }`}
        >
          <LuRoute className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setIs3D((v) => !v)}
          aria-label={is3D ? "Switch to 2D map" : "Switch to 3D map"}
          className={`flex h-10 w-10 items-center justify-center transition-colors ${
            is3D ? "bg-[var(--it-accent)] text-white" : "text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
          }`}
        >
          <LuLayers className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* ONE BOTTOM SURFACE STATE MACHINE (Preview Card OR Day Trail OR Category Filter Tray) */}
      <div className="pointer-events-none absolute inset-x-2.5 bottom-3 z-20 pb-[env(safe-area-inset-bottom)] sm:inset-x-4 sm:bottom-4">
        {selectedMeta ? (
          /* STATE 1: Single Compact Spot Preview Card (~60% map stays clear) */
          <div className="pointer-events-auto rounded-[18px] border border-[var(--it-border)] bg-[var(--it-surface)] p-3 shadow-md sm:max-w-md">
            <div className="flex items-start gap-2.5">
              {selectedMeta.utilityStep ? (
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[12px] bg-[var(--it-soft)] text-[var(--it-accent)]">
                  <LuTrainFront className="h-6 w-6" aria-hidden="true" />
                </div>
              ) : (
                <img
                  src={selectedMeta.image}
                  alt={selectedMeta.title}
                  className="h-14 w-14 shrink-0 rounded-[12px] bg-[var(--it-track)] object-cover"
                />
              )}

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1.5">
                  <p className="truncate text-[11px] font-medium text-[var(--it-accent)]">
                    {selectedMeta.metaLine}
                    {selectedMeta.hopLine ? ` / ${selectedMeta.hopLine}` : ""}
                  </p>

                  <div className="flex shrink-0 items-center gap-1">
                    {stepPins.length > 1 && selectedPin?.kind === "step" ? (
                      <>
                        <button
                          type="button"
                          onClick={() => stepByDelta(-1)}
                          aria-label="Previous stop"
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] text-[var(--it-ink)]"
                        >
                          <LuChevronLeft className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepByDelta(1)}
                          aria-label="Next stop"
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] text-[var(--it-ink)]"
                        >
                          <LuChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      aria-label="Close preview"
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--it-soft)] text-[var(--it-ink)]"
                    >
                      <LuX className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="font-editorial mt-0.5 truncate text-base font-medium text-[var(--it-ink)]">
                  {selectedMeta.title}
                </h3>
                <p className="truncate text-[11px] text-[var(--it-muted)]">
                  {selectedMeta.chineseName}
                </p>
              </div>
            </div>

            <div className="mt-2.5 flex items-center gap-1.5">
              <div className="flex min-w-0 flex-1">
                <CopyChineseChip text={selectedMeta.chineseName} compact />
              </div>
              <a
                href={amapHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] px-3 text-[11px] font-semibold text-[var(--it-ink)]"
              >
                <span>Amap</span>
                <LuExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={selectedMeta.openDetail}
                className="ml-auto inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-full bg-[var(--it-accent)] px-3.5 text-xs font-semibold text-[var(--it-accent-fg)]"
              >
                <span>Details</span>
              </button>
            </div>
          </div>
        ) : dayFilter !== "all" && dayTrailSteps.length > 0 ? (
          /* STATE 2: Slim Horizontal Day Trail Strip (single-day overview) */
          <div className="pointer-events-auto rounded-[18px] border border-[var(--it-border)] bg-[#FCFBF8]/95 p-2.5 shadow-sm backdrop-blur-md"> {/* design-ok */}
            <div ref={trailRef} className="itinerary-scroll-hide flex items-center gap-2 overflow-x-auto">
              {dayTrailSteps.map((item, idx) => {
                const startTime = item.step.timeSlot.split(/[–-]/)[0]?.trim() || "";
                const hop = item.step.transitToNext;
                const isHotel = item.step.stepType === "hotel";
                return (
                  <div key={item.id} className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      data-trail-id={item.id}
                      onClick={() => focusTrailItem(item)}
                      className="flex items-center gap-2 rounded-[12px] border border-[var(--it-border)] bg-[var(--it-surface)] px-2.5 py-1.5 text-left transition-colors hover:border-[var(--it-accent)]"
                    >
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white"
                        style={{ backgroundColor: isHotel ? "#B8863B" : "#234F3E" }}
                      >
                        {item.order}
                      </span>
                      <div className="min-w-0 max-w-28">
                        <p className="text-[10px] font-medium text-[var(--it-muted)]">
                          {startTime}
                        </p>
                        <p className="truncate text-[11px] font-semibold text-[var(--it-ink)]">
                          {compactPinLabel(item)}
                        </p>
                      </div>
                    </button>

                    {hop && idx + 1 < dayTrailSteps.length ? (
                      <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-medium text-[var(--it-muted)]">
                        <ModeReactIcon mode={hop.mode} />
                        <span className="whitespace-nowrap">
                          {compactHopLabel(hop.mode, hop.estMinutes)}
                        </span>
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* STATE 3: Paris-Style Bottom Category Filter & Zone Tray (All Days overview) */
          <div className="pointer-events-auto rounded-[18px] border border-[var(--it-border)] bg-[#FCFBF8]/95 p-2 shadow-sm backdrop-blur-md"> {/* design-ok */}
            <FadeScrollTrack showIndicator={false} className="gap-1.5">
              {CATEGORY_PILLS.map((pill) => {
                const label = pill.id === "saved" ? `Saved (${regionSavedCount})` : pill.label;
                const active = catFilter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setCatFilter(pill.id)}
                    className={`inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors ${
                      active
                        ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                        : "border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)]"
                    }`}
                  >
                    <CategoryIcon id={pill.id} />
                    <span>{label}</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setShowBackups((v) => !v)}
                className={`min-h-[34px] shrink-0 rounded-full px-3 text-xs font-medium transition-colors ${
                  showBackups
                    ? "bg-[var(--it-soft)] text-[var(--it-accent)]"
                    : "border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-muted)]"
                }`}
              >
                Backups
              </button>
              {presets.slice(1).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handlePresetClick(preset)}
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-full border border-[var(--it-border)] bg-[var(--it-surface)] px-2.5 text-[11px] font-medium text-[var(--it-muted)] hover:text-[var(--it-ink)]"
                >
                  <LuCompass className="h-3 w-3" aria-hidden="true" />
                  <span>{preset.label}</span>
                </button>
              ))}
            </FadeScrollTrack>
          </div>
        )}
      </div>
    </section>
  );
}
