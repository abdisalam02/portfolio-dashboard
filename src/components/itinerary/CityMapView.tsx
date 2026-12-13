"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiBookmark,
  FiCamera,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiChevronUp,
  FiCoffee,
  FiCompass,
  FiExternalLink,
  FiGitBranch,
  FiLayers,
  FiMapPin,
  FiMessageSquare,
  FiMinus,
  FiNavigation,
  FiPlus,
  FiShoppingBag,
  FiTruck,
  FiX,
} from "react-icons/fi";
import {
  MdDirectionsSubway,
  MdDirectionsWalk,
  MdFlight,
  MdHotel,
  MdLocalActivity,
  MdRestaurant,
  MdTrain,
} from "react-icons/md";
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
  SAVED_CATEGORY_META,
  SavedReelPlace,
} from "@/data/savedReelsPlaces";
import {
  formatTransitHuman,
  formatTransitPill,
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
  | "activity"
  | "stay"
  | "saved";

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

const FALLBACK_STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";

const CATEGORY_PILLS: { id: MapCategoryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "food", label: "Food" },
  { id: "cafe", label: "Cafes" },
  { id: "sight", label: "Sights" },
  { id: "shopping", label: "Shopping" },
  { id: "activity", label: "Activities" },
  { id: "stay", label: "Stays" },
  { id: "saved", label: "Saved" },
];

const REGION_SWITCH_OPTIONS: { id: RegionId; label: string }[] = [
  { id: "chengdu", label: "Chengdu" },
  { id: "chongqing", label: "Chongqing" },
  { id: "yunnan", label: "Yunnan" },
];

function modeSvgString(mode: TransitMode): string {
  if (mode === "Flight") {
    return `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>`;
  }
  if (mode === "Bullet Train" || mode === "Metro") {
    return `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M12 2c-4 0-8 .5-8 4v9.5C4 17.43 5.57 19 7.5 19L6 20.5v.5h2l2-2h4l2 2h2v-.5L16.5 19c1.93 0 3.5-1.57 3.5-3.5V6c0-3.5-4-4-8-4zM7.5 17a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm9 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm1.5-6H6V6h12v5z"/></svg>`;
  }
  if (mode === "Walk" || mode === "On-Site") {
    return `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7"/></svg>`;
  }
  return `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm11 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM5 11l1.5-4.5h11L19 11H5z"/></svg>`;
}

function CategoryReactIcon({ id }: { id: MapCategoryFilter }) {
  if (id === "food") return <MdRestaurant className="h-3.5 w-3.5" aria-hidden="true" />;
  if (id === "cafe") return <FiCoffee className="h-3.5 w-3.5" aria-hidden="true" />;
  if (id === "sight") return <FiCamera className="h-3.5 w-3.5" aria-hidden="true" />;
  if (id === "shopping") return <FiShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />;
  if (id === "activity") return <MdLocalActivity className="h-3.5 w-3.5" aria-hidden="true" />;
  if (id === "stay") return <MdHotel className="h-3.5 w-3.5" aria-hidden="true" />;
  if (id === "saved") return <FiBookmark className="h-3.5 w-3.5" aria-hidden="true" />;
  return null;
}

const HOTEL_BED_SVG =
  '<svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor" aria-hidden="true"><path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"/></svg>';

const FOOD_SVG =
  '<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor" aria-hidden="true"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/></svg>';

const CAFE_SVG =
  '<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor" aria-hidden="true"><path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 5h-2V5h2v3zM4 19h16v2H4z"/></svg>';

const SIGHT_SVG =
  '<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/></svg>';

const SHOPPING_SVG =
  '<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor" aria-hidden="true"><path d="M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2zm6 16H6V8h2v2c0 .55.45 1 1 1s1-.45 1-1V8h4v2c0 .55.45 1 1 1s1-.45 1-1V8h2v12z"/></svg>';

const ACTIVITY_SVG =
  '<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor" aria-hidden="true"><path d="M12 2l2.6 5.9 6.4.6-4.8 4.2 1.4 6.3L12 15.8 6.4 19l1.4-6.3L3 8.5l6.4-.6z"/></svg>';

const BACKUP_SVG =
  '<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor" aria-hidden="true"><path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/></svg>';

function utilityPinSvg(step: TimelineStep): string {
  const t = step.title.toLowerCase();
  if (t.includes("flight") || t.includes("land") || t.includes("airport") || t.includes("kmg") || t.includes("tfu")) {
    return modeSvgString("Flight");
  }
  if (t.includes("train") || t.includes("metro") || t.includes("xipu") || t.includes("dujiangyan station")) {
    return modeSvgString("Bullet Train");
  }
  if (t.includes("rest") || t.includes("recovery") || step.stepType === "hotel") {
    return HOTEL_BED_SVG;
  }
  return modeSvgString("DiDi");
}

function ModeReactIcon({ mode }: { mode: TransitMode }) {
  if (mode === "Flight") return <MdFlight className="h-3 w-3" aria-hidden="true" />;
  if (mode === "Bullet Train") return <MdTrain className="h-3 w-3" aria-hidden="true" />;
  if (mode === "Metro") return <MdDirectionsSubway className="h-3 w-3" aria-hidden="true" />;
  if (mode === "Walk" || mode === "On-Site") return <MdDirectionsWalk className="h-3 w-3" aria-hidden="true" />;
  if (mode === "DiDi" || mode === "Private Car" || mode === "Park Shuttle") {
    return <FiTruck className="h-3 w-3" aria-hidden="true" />;
  }
  return <FiNavigation className="h-3 w-3" aria-hidden="true" />;
}

function pinColors(item: PinnedItem): { bg: string; fg: string } {
  if (item.kind === "saved") {
    const c = SAVED_CATEGORY_META[item.place.category]?.color || "#0E7490";
    return { bg: c, fg: "#FFFFFF" };
  }
  if (item.kind === "hotel") {
    return item.hotel.status === "booked"
      ? { bg: "#D97706", fg: "#FFFFFF" }
      : { bg: "#64748B", fg: "#FFFFFF" };
  }
  if (item.kind === "backup") return { bg: "#4B6366", fg: "#FFFFFF" };
  const st = item.step.stepType;
  if (st === "hotel") return { bg: "#D97706", fg: "#FFFFFF" };
  if (st === "food" || item.step.halalStatus === "halal-bonus") {
    return { bg: "#DF6A53", fg: "#FFFFFF" };
  }
  if (st === "free-time") return { bg: "#1D6F5A", fg: "#FFFFFF" };
  if (st === "transit") return { bg: "#2B5054", fg: "#FFFFFF" };
  return { bg: "#10282A", fg: "#FFFFFF" };
}

function pinCategoryIconSvg(item: PinnedItem): string {
  if (item.kind === "hotel") return HOTEL_BED_SVG;
  if (item.kind === "backup") return BACKUP_SVG;
  if (item.kind === "saved") {
    const c = item.place.category;
    if (c === "food") return FOOD_SVG;
    if (c === "cafe") return CAFE_SVG;
    if (c === "sight") return SIGHT_SVG;
    if (c === "shopping") return SHOPPING_SVG;
    return ACTIVITY_SVG;
  }
  const s = item.step;
  if (s.stepType === "hotel") return HOTEL_BED_SVG;
  if (s.stepType === "transit") return utilityPinSvg(s);
  const t = `${s.title} ${s.winterTip}`.toLowerCase();
  if (t.includes("cafe") || t.includes("coffee") || t.includes("tea") || t.includes("bakery")) {
    return CAFE_SVG;
  }
  if (s.stepType === "food" || s.halalStatus === "halal-bonus") return FOOD_SVG;
  if (
    t.includes("skp") ||
    t.includes("taikoo li") ||
    t.includes("mall") ||
    t.includes("market") ||
    t.includes("bookstore") ||
    t.includes("shopping")
  ) {
    return SHOPPING_SVG;
  }
  if (s.stepType === "sight") return SIGHT_SVG;
  return ACTIVITY_SVG;
}

function isHotelPin(item: PinnedItem): boolean {
  return (
    item.kind === "hotel" ||
    (item.kind === "step" && item.step.stepType === "hotel")
  );
}

function isBookedHotelPin(item: PinnedItem): boolean {
  if (item.kind === "hotel") return item.hotel.status === "booked";
  return item.kind === "step" && item.step.stepType === "hotel";
}

function pinThumbUrl(item: PinnedItem, fallbackImg: string): string {
  if (item.kind === "step") return item.step.image;
  if (item.kind === "hotel") return item.hotel.image;
  if (item.kind === "backup") return item.backup.image;
  return resolveSavedPlaceImages(item.place)[0] || fallbackImg;
}

function pinTitle(item: PinnedItem): string {
  if (item.kind === "step") return `${item.order}. ${item.step.title}`;
  if (item.kind === "hotel") return item.hotel.name;
  if (item.kind === "backup") return item.backup.title;
  return item.place.name;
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
      if (approxMetersApart(anchor.coords, pins[j].coords) < 25) {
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
              item.coords[0] + Math.cos(angle) * 0.00018,
              item.coords[1] + Math.sin(angle) * 0.00016,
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
  zoom: number
): ClusteredNode[] {
  if (zoom >= 12.6 || pins.length <= 6 || !map.getCanvas()) {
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
  const thresholdPx = 28;

  for (let i = 0; i < clusterable.length; i++) {
    if (visited.has(i)) continue;
    visited.add(i);
    const seed = clusterable[i];
    const group: PinnedItem[] = [seed.item];

    for (let j = i + 1; j < clusterable.length; j++) {
      if (visited.has(j)) continue;
      const cand = clusterable[j];
      const dist = Math.hypot(seed.px.x - cand.px.x, seed.px.y - cand.px.y);
      if (dist <= thresholdPx) {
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
  if (cat === "saved" || cat === "stay") return cat === "stay" && step.stepType === "hotel";
  const t = `${step.title} ${step.winterTip}`.toLowerCase();
  if (cat === "food") {
    return step.stepType === "food" || step.halalStatus === "halal-bonus";
  }
  if (cat === "cafe") {
    return t.includes("cafe") || t.includes("coffee") || t.includes("tea") || t.includes("bakery");
  }
  if (cat === "sight") return step.stepType === "sight";
  if (cat === "shopping") {
    return (
      t.includes("skp") ||
      t.includes("taikoo li") ||
      t.includes("mall") ||
      t.includes("market") ||
      t.includes("bookstore") ||
      t.includes("shopping")
    );
  }
  if (cat === "activity") {
    return step.stepType === "free-time" || (step.stepType === "transit" && !isUtilityStep(step));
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
  if (cat === "activity") return place.category === "activity" || place.category === "other";
  return true;
}

function compactStopTitle(title: string): string {
  return title
    .replace(/\([^)]*\)/g, "")
    .replace(/^(Lunch|Dinner|Breakfast|Optional|Check-In &|Bullet Train|Flight|Private Car|DiDi Transfer to|Airport Transfer):\s*/i, "")
    .split("/")[0]
    .trim();
}

/**
 * Map-first full-viewport MapLibre experience featuring floating day/category filters,
 * mode-styled per-leg polylines with inline SVG icons, horizontal bottom Snake Trail,
 * photo + utility SVG map pins, and floating preview cards.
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
  const snakeTrackRef = useRef<HTMLDivElement | null>(null);

  const [dayFilter, setDayFilter] = useState<number | "all">(
    dayRequest ? dayRequest.dayNumber : "all"
  );
  const [catFilter, setCatFilter] = useState<MapCategoryFilter>("all");
  const [showLines, setShowLines] = useState(true);
  const [showBackups, setShowBackups] = useState(false);
  const [trailMinimized, setTrailMinimized] = useState(false);
  const [is3D, setIs3D] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(focusedSavedId);
  const [usingFallback, setUsingFallback] = useState(false);
  const [styleVersion, setStyleVersion] = useState(0);
  const [mapZoom, setMapZoom] = useState<number>(
    REGION_MAP_PRESETS[region.id]?.[0]?.zoom ?? 10
  );

  // Sync incoming dayRequest cleanly from CityLegView or top bar
  useEffect(() => {
    if (!dayRequest) return;
    setDayFilter(dayRequest.dayNumber);
    setCatFilter("all");
    setTrailMinimized(false);
    if (!focusedSavedId) {
      setSelectedId(null);
    }
  }, [dayRequest, focusedSavedId]);

  // Reset day/selection cleanly when switching region without an explicit dayRequest
  useEffect(() => {
    setMapZoom(REGION_MAP_PRESETS[region.id]?.[0]?.zoom ?? 10);
    if (!dayRequest) {
      setDayFilter("all");
      setCatFilter("all");
    }
    if (!focusedSavedId) {
      setSelectedId(null);
    }
  }, [region.id, focusedSavedId, dayRequest]);

  const maptilerKey =
    process.env.NEXT_PUBLIC_MAPTILER_KEY ||
    process.env.NEXT_PUBLIC_MAPLIBRE_KEY ||
    "";

  const styleUrl =
    maptilerKey && !usingFallback
      ? `https://api.maptiler.com/maps/streets-v2/style.json?key=${maptilerKey}`
      : FALLBACK_STYLE_URL;

  const presets = REGION_MAP_PRESETS[region.id] || [];

  const filteredDays = useMemo(
    () =>
      dayFilter === "all"
        ? days
        : days.filter((d) => d.dayNumber === dayFilter),
    [days, dayFilter]
  );

  // Full chronological steps for active day (used by bottom horizontal Snake Trail)
  const dayTrailSteps = useMemo<Extract<PinnedItem, { kind: "step" }>[]>(() => {
    if (dayFilter === "all") return [];
    const targetDay = days.find((d) => d.dayNumber === dayFilter);
    if (!targetDay) return [];
    const list: Extract<PinnedItem, { kind: "step" }>[] = [];
    let counter = 1;
    for (const step of targetDay.steps) {
      const coords = STEP_COORDS[step.id];
      if (!coords) continue;
      list.push({
        id: step.id,
        kind: "step",
        order: counter++,
        day: targetDay,
        step,
        coords,
      });
    }
    return list;
  }, [days, dayFilter]);

  const stepPins = useMemo<Extract<PinnedItem, { kind: "step" }>[]>(() => {
    const out: Extract<PinnedItem, { kind: "step" }>[] = [];
    let counter = 1;
    for (const day of filteredDays) {
      for (const step of day.steps) {
        const coords = STEP_COORDS[step.id];
        const ord = counter++;
        if (!coords) continue;
        if (!matchesCategoryStep(step, catFilter)) continue;
        out.push({
          id: step.id,
          kind: "step",
          order: ord,
          day,
          step,
          coords,
        });
      }
    }
    return out;
  }, [filteredDays, catFilter]);

  const stayPins = useMemo<Extract<PinnedItem, { kind: "hotel" }>[]>(() => {
    // On single-day views, day stops already include check-in/hotel steps; keep extra stays isolated unless Stays filter is active.
    if (dayFilter !== "all" && catFilter !== "stay") return [];
    if (catFilter !== "all" && catFilter !== "stay") return [];
    const out: Extract<PinnedItem, { kind: "hotel" }>[] = [];
    for (const hotel of region.hotels) {
      if (hotel.status !== "booked" && catFilter !== "stay" && !showBackups) {
        continue;
      }
      const coords = HOTEL_COORDS[hotel.name];
      if (!coords) continue;
      out.push({
        id: `hotel-${hotel.name}`,
        kind: "hotel",
        hotel,
        coords,
      });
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
        out.push({
          id: backup.id,
          kind: "backup",
          day,
          backup,
          coords,
        });
      }
    }
    return out;
  }, [filteredDays, showBackups]);

  const regionSavedCount = useMemo(
    () =>
      savedPlaces.filter(
        (p) =>
          p.regionId === region.id &&
          Array.isArray(p.coords) &&
          p.coords.length === 2
      ).length,
    [savedPlaces, region.id]
  );

  const savedPins = useMemo<Extract<PinnedItem, { kind: "saved" }>[]>(() => {
    // Day views isolate that day's itinerary steps unless the user explicitly switches to Saved.
    if (dayFilter !== "all" && catFilter !== "saved") return [];
    const out: Extract<PinnedItem, { kind: "saved" }>[] = [];
    for (const place of savedPlaces) {
      if (
        place.regionId !== region.id ||
        !Array.isArray(place.coords) ||
        place.coords.length !== 2
      ) {
        continue;
      }
      if (!matchesCategorySaved(place, catFilter)) continue;
      out.push({
        id: place.id,
        kind: "saved",
        place,
        coords: place.coords,
      });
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
    const target = savedPlaces.find(
      (p) => p.id === focusedSavedId && p.regionId === region.id
    );
    if (target?.coords && mapRef.current) {
      mapRef.current.flyTo({
        center: target.coords,
        zoom: 13.6,
        duration: 600,
      });
    }
  }, [focusedSavedId, savedPlaces, region.id]);

  // Build filter-aware GeoJSON segments only between visible stops (zero leftover lines)
  const visibleStepIdSet = useMemo(
    () => new Set(stepPins.map((p) => p.id)),
    [stepPins]
  );

  const { routeGeoJson, midLegPills } = useMemo(() => {
    const features: {
      type: "Feature";
      properties: {
        dayNumber: number;
        mode: TransitMode;
        color: string;
        isDashed: boolean;
      };
      geometry: { type: "LineString"; coordinates: [number, number][] };
    }[] = [];

    const pills: {
      id: string;
      stepId: string;
      coords: [number, number];
      label: string;
      mode: TransitMode;
      color: string;
    }[] = [];

    if (!showLines || catFilter === "stay" || catFilter === "saved") {
      return {
        routeGeoJson: {
          type: "FeatureCollection" as const,
          features,
        },
        midLegPills: pills,
      };
    }

    for (const day of filteredDays) {
      for (let i = 0; i + 1 < day.steps.length; i++) {
        const s1 = day.steps[i];
        const s2 = day.steps[i + 1];
        if (!visibleStepIdSet.has(s1.id) || !visibleStepIdSet.has(s2.id)) {
          continue;
        }
        const c1 = STEP_COORDS[s1.id];
        const c2 = STEP_COORDS[s2.id];
        if (!c1 || !c2) continue;

        const hop = s1.transitToNext;
        const mode: TransitMode = hop?.mode || "DiDi";
        const color = getTransitModeColor(mode);
        const isDashed = mode === "Walk" || mode === "On-Site" || mode === "Flight";

        features.push({
          type: "Feature",
          properties: { dayNumber: day.dayNumber, mode, color, isDashed },
          geometry: { type: "LineString", coordinates: [c1, c2] },
        });

        if (dayFilter !== "all" && hop && approxMetersApart(c1, c2) > 160) {
          pills.push({
            id: `leg-${s1.id}-${s2.id}`,
            stepId: s1.id,
            coords: [(c1[0] + c2[0]) / 2, (c1[1] + c2[1]) / 2],
            label: formatTransitPill(hop),
            mode,
            color,
          });
        }
      }
    }

    return {
      routeGeoJson: {
        type: "FeatureCollection" as const,
        features,
      },
      midLegPills: pills,
    };
  }, [filteredDays, dayFilter, catFilter, showLines, visibleStepIdSet]);

  const fitBoundsToPins = (map: maplibregl.Map, items: PinnedItem[]) => {
    if (items.length === 0) return;
    if (items.length === 1) {
      map.flyTo({ center: items[0].coords, zoom: 13.4, duration: 550 });
      return;
    }
    const bounds = new maplibregl.LngLatBounds(items[0].coords, items[0].coords);
    for (const item of items) {
      bounds.extend(item.coords);
    }
    map.fitBounds(bounds, {
      padding: { top: 118, bottom: dayFilter !== "all" ? 130 : 48, left: 42, right: 42 },
      maxZoom: 14.2,
      duration: 650,
    });
  };

  // Initialize MapLibre instance
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    const initialPreset = presets[0];
    const map = new maplibregl.Map({
      container,
      style: styleUrl,
      center: initialPreset ? initialPreset.center : [104.07, 30.65],
      zoom: initialPreset ? initialPreset.zoom : 10,
      pitch: 0,
      attributionControl: { compact: true },
    });

    const addRouteLayers = () => {
      if (!map.getSource("itinerary-routes")) {
        map.addSource("itinerary-routes", {
          type: "geojson",
          data: routeGeoJson,
        });
        map.addLayer({
          id: "itinerary-routes-casing",
          type: "line",
          source: "itinerary-routes",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: {
            "line-color": "#FFFFFF",
            "line-width": 5.5,
            "line-opacity": 0.92,
          },
        });
        map.addLayer({
          id: "itinerary-routes-solid",
          type: "line",
          source: "itinerary-routes",
          filter: ["==", ["get", "isDashed"], false],
          layout: { "line-cap": "round", "line-join": "round" },
          paint: {
            "line-color": ["get", "color"],
            "line-width": 3.4,
            "line-opacity": 0.95,
          },
        });
        map.addLayer({
          id: "itinerary-routes-dashed",
          type: "line",
          source: "itinerary-routes",
          filter: ["==", ["get", "isDashed"], true],
          layout: { "line-cap": "round", "line-join": "round" },
          paint: {
            "line-color": ["get", "color"],
            "line-width": 3.2,
            "line-opacity": 0.92,
            "line-dasharray": [1.5, 1.8],
          },
        });
      }
      setStyleVersion((v) => v + 1);
    };

    map.on("load", () => {
      addRouteLayers();
      setMapZoom(Math.round(map.getZoom() * 2) / 2);
      const focusedTarget = focusedSavedId
        ? savedPins.find((p) => p.id === focusedSavedId)
        : undefined;
      if (focusedTarget) {
        map.flyTo({ center: focusedTarget.coords, zoom: 13.6, duration: 550 });
      } else {
        fitBoundsToPins(map, stepPins.length > 0 ? stepPins : allPins);
      }
    });

    const handleZoomEnd = () => {
      setMapZoom(Math.round(map.getZoom() * 2) / 2);
    };
    map.on("zoomend", handleZoomEnd);

    map.on("click", () => {
      setSelectedId(null);
    });

    map.on("error", (ev: { error?: { message?: string } }) => {
      if (maptilerKey && !usingFallback) {
        const msg = String(ev?.error?.message || "");
        if (msg.includes("401") || msg.includes("403") || msg.includes("Failed to fetch")) {
          setUsingFallback(true);
        }
      }
    });

    mapRef.current = map;

    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [region.id, styleUrl]);

  // Keep route source data and visibility in strict lockstep with filters
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const syncRoutes = () => {
      const src = map.getSource("itinerary-routes") as maplibregl.GeoJSONSource | undefined;
      if (src) {
        src.setData(routeGeoJson);
      }
      const vis = showLines && routeGeoJson.features.length > 0 ? "visible" : "none";
      for (const layerId of [
        "itinerary-routes-casing",
        "itinerary-routes-solid",
        "itinerary-routes-dashed",
      ]) {
        if (map.getLayer(layerId)) {
          map.setLayoutProperty(layerId, "visibility", vis);
        }
      }
    };

    if (map.getSource("itinerary-routes")) {
      syncRoutes();
    } else {
      map.once("idle", syncRoutes);
    }
  }, [routeGeoJson, showLines, styleVersion]);

  // Fit bounds when region, day filter, or category filter changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const activeItems =
      allPins.length > 0 ? (stepPins.length > 0 && catFilter === "all" && dayFilter !== "all" ? stepPins : allPins) : [];
    const focusedOnLoad = Boolean(focusedSavedId && selectedId === focusedSavedId);
    if (map.isStyleLoaded() && activeItems.length > 0 && !focusedOnLoad) {
      fitBoundsToPins(map, activeItems);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dayFilter, catFilter, region.id, styleVersion]);

  // Keep 3D pitch smooth
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.easeTo({ pitch: is3D ? 45 : 0, duration: 450 });
  }, [is3D]);

  // Center selected step node inside horizontal bottom Snake Trail
  useEffect(() => {
    if (!selectedId || !snakeTrackRef.current) return;
    const node = snakeTrackRef.current.querySelector<HTMLElement>(
      `[data-trail-id="${CSS.escape(selectedId)}"]`
    );
    if (node) {
      node.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    }
  }, [selectedId, dayFilter]);

  // Render photo pins, utility SVG icon pins, and mid-leg SVG transport badges
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    // 1. Mid-leg transport pills with SVG icon
    for (const leg of midLegPills) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.innerHTML = `<span style="display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:9999px;background:${leg.color};color:#FFFFFF;flex-shrink:0;">${modeSvgString(leg.mode)}</span><span>${leg.label}</span>`;
      btn.style.cssText = [
        "display:inline-flex",
        "align-items:center",
        "gap:4px",
        "background:#FFFFFF",
        "color:#10282A",
        `border:1.5px solid ${leg.color}`,
        "border-radius:9999px",
        "padding:2px 7px 2px 2px",
        "font-size:10px",
        "font-weight:700",
        "line-height:1.2",
        "white-space:nowrap",
        "cursor:pointer",
        "box-shadow:0 2px 6px rgba(16,40,42,0.16)",
      ].join(";");

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        setSelectedId(leg.stepId);
        const found = stepPins.find((s) => s.id === leg.stepId);
        if (found) {
          map.easeTo({
            center: found.coords,
            zoom: Math.max(map.getZoom(), 12.6),
            padding: { top: 120, bottom: 200, left: 20, right: 20 },
            duration: 450,
          });
        }
      });

      const marker = new maplibregl.Marker({ element: btn, anchor: "center" })
        .setLngLat(leg.coords)
        .addTo(map);
      markersRef.current.push(marker);
    }

    // 2. Zoom-aware clustering + standout booked hotels + overlap spread
    const fallbackHero = region.heroImages[0] || "/itinerary/images/chengdu-hero.jpg";
    const clusteredNodes = clusterPinsByScreenDistance(
      map,
      allPins,
      selectedPin?.id || null,
      mapZoom
    );

    for (const node of clusteredNodes) {
      if (node.type === "cluster") {
        const clusterBtn = document.createElement("button");
        clusterBtn.type = "button";
        clusterBtn.setAttribute("aria-label", `${node.count} clustered places — tap to zoom in`);
        clusterBtn.textContent = String(node.count);
        clusterBtn.style.cssText = [
          "width:36px",
          "height:36px",
          "border-radius:9999px",
          "background:#10282A",
          "color:#FFFFFF",
          "border:2.5px solid #FFFFFF",
          "box-shadow:0 0 0 3px rgba(212,240,86,0.55), 0 4px 10px rgba(16,40,42,0.3)",
          "font-size:12px",
          "font-weight:800",
          "display:flex",
          "align-items:center",
          "justify-content:center",
          "cursor:pointer",
          "z-index:12",
        ].join(";");

        clusterBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          map.easeTo({
            center: node.coords,
            zoom: Math.max(map.getZoom() + 2.4, 13.4),
            duration: 480,
          });
        });

        const marker = new maplibregl.Marker({ element: clusterBtn, anchor: "center" })
          .setLngLat(node.coords)
          .addTo(map);
        markersRef.current.push(marker);
        continue;
      }

      const item = node.item;
      const { bg, fg } = pinColors(item);
      const isSelected = selectedPin?.id === item.id;
      const isVisited = item.kind === "step" && visitedIds.includes(item.step.id);
      const utility = item.kind === "step" && isUtilityStep(item.step);
      const hotel = isHotelPin(item);
      const bookedHotel = isBookedHotelPin(item);
      const size = isSelected
        ? 44
        : bookedHotel
        ? 39
        : utility
        ? 30
        : mapZoom < 12.8 && dayFilter === "all"
        ? 31
        : 35;

      const wrapper = document.createElement("button");
      wrapper.type = "button";
      wrapper.setAttribute("aria-label", pinTitle(item));
      wrapper.style.cssText = [
        `width:${size}px`,
        `height:${size}px`,
        "display:block",
        "padding:0",
        "border:none",
        "background:transparent",
        "cursor:pointer",
        isSelected
          ? "z-index:25"
          : bookedHotel
          ? "z-index:16"
          : utility
          ? "z-index:4"
          : "z-index:8",
      ].join(";");

      const borderCss =
        hotel && bookedHotel === false
          ? "border:2px dashed #64748B"
          : `border:2.5px solid ${isSelected ? "#DF6A53" : utility ? "#FFFFFF" : bg}`;

      const frame = document.createElement("div");
      frame.style.cssText = [
        "width:100%",
        "height:100%",
        `border-radius:${hotel || item.kind === "saved" ? "12px" : "9999px"}`,
        borderCss,
        `background:${utility ? bg : "#FFFFFF"}`,
        "color:#FFFFFF",
        "overflow:hidden",
        "position:relative",
        utility ? "display:flex;align-items:center;justify-content:center;" : "",
        isSelected
          ? "box-shadow:0 0 0 4px rgba(223,106,83,0.34), 0 6px 14px rgba(16,40,42,0.32);"
          : bookedHotel
          ? "box-shadow:0 0 0 3px rgba(217,119,6,0.30), 0 4px 10px rgba(16,40,42,0.28);"
          : "box-shadow:0 3px 8px rgba(16,40,42,0.28);",
      ].join(";");

      if (utility && item.kind === "step") {
        frame.innerHTML = utilityPinSvg(item.step);
      } else {
        const imgEl = document.createElement("img");
        imgEl.src = pinThumbUrl(item, fallbackHero);
        imgEl.alt = "";
        imgEl.loading = "lazy";
        imgEl.style.cssText = "width:100%;height:100%;object-fit:cover;display:block;";
        frame.appendChild(imgEl);
      }
      wrapper.appendChild(frame);

      const badge = document.createElement("span");
      const showStepNumber = dayFilter !== "all" && item.kind === "step";
      if (showStepNumber) {
        badge.textContent = String(item.order);
      } else {
        badge.innerHTML = pinCategoryIconSvg(item);
      }
      badge.style.cssText = [
        "position:absolute",
        "top:-5px",
        "left:-5px",
        "min-width:19px",
        "height:19px",
        "padding:0 4px",
        "border-radius:9999px",
        `background:${bg}`,
        `color:${fg}`,
        "border:1.5px solid #FFFFFF",
        "font-size:10px",
        "font-weight:700",
        "display:flex",
        "align-items:center",
        "justify-content:center",
        "line-height:1",
      ].join(";");
      wrapper.appendChild(badge);

      // On single-day view, also add an unmistakable gold bed corner pill on hotel steps
      if (showStepNumber && hotel) {
        const hotelCorner = document.createElement("span");
        hotelCorner.innerHTML = HOTEL_BED_SVG;
        hotelCorner.style.cssText = [
          "position:absolute",
          "top:-5px",
          "right:-5px",
          "width:18px",
          "height:18px",
          "border-radius:9999px",
          "background:#D97706",
          "color:#FFFFFF",
          "border:1.5px solid #FFFFFF",
          "display:flex",
          "align-items:center",
          "justify-content:center",
        ].join(";");
        wrapper.appendChild(hotelCorner);
      }

      if (isVisited) {
        const dot = document.createElement("span");
        dot.style.cssText =
          "position:absolute;bottom:-2px;right:-2px;width:10px;height:10px;border-radius:9999px;background:#22C55E;border:1.5px solid #FFFFFF;";
        wrapper.appendChild(dot);
      }

      if (isSelected) {
        const caption = document.createElement("span");
        caption.textContent = pinTitle(item);
        caption.style.cssText = [
          "position:absolute",
          "top:100%",
          "left:50%",
          "margin-top:4px",
          "margin-left:-70px",
          "width:140px",
          "background:#10282A",
          "color:#FFFFFF",
          "font-size:10px",
          "font-weight:600",
          "padding:2px 7px",
          "border-radius:9999px",
          "white-space:nowrap",
          "overflow:hidden",
          "text-overflow:ellipsis",
          "text-align:center",
          "pointer-events:none",
        ].join(";");
        wrapper.appendChild(caption);
      }

      wrapper.addEventListener("click", (e) => {
        e.stopPropagation();
        setSelectedId(item.id);
        map.easeTo({
          center: node.coords,
          zoom: Math.max(map.getZoom(), 13.0),
          padding: { top: 120, bottom: dayFilter !== "all" ? 240 : 160, left: 20, right: 20 },
          duration: 480,
        });
      });

      const marker = new maplibregl.Marker({ element: wrapper, anchor: "center" })
        .setLngLat(node.coords)
        .addTo(map);
      markersRef.current.push(marker);
    }
  }, [
    allPins,
    midLegPills,
    selectedPin?.id,
    visitedIds,
    stepPins,
    region.heroImages,
    styleVersion,
    dayFilter,
    mapZoom,
  ]);

  const handlePresetClick = (preset: MapClusterPreset) => {
    const map = mapRef.current;
    if (!map) return;
    if (preset.id === "all") {
      setDayFilter("all");
      fitBoundsToPins(map, allPins);
      return;
    }
    map.flyTo({
      center: preset.center,
      zoom: preset.zoom,
      pitch: is3D ? Math.max(35, preset.pitch ?? 35) : preset.pitch ?? 0,
      duration: 700,
    });
  };

  const focusTrailItem = (item: PinnedItem) => {
    setSelectedId(item.id);
    mapRef.current?.easeTo({
      center: item.coords,
      zoom: Math.max(mapRef.current.getZoom(), 13.2),
      padding: { top: 120, bottom: 240, left: 20, right: 20 },
      duration: 480,
    });
  };

  const selectedStepIndex =
    selectedPin?.kind === "step"
      ? stepPins.findIndex((s) => s.id === selectedPin.id)
      : -1;

  const stepByDelta = (delta: -1 | 1) => {
    if (stepPins.length === 0) return;
    const baseIdx = selectedStepIndex >= 0 ? selectedStepIndex : 0;
    const nextIdx = (baseIdx + delta + stepPins.length) % stepPins.length;
    focusTrailItem(stepPins[nextIdx]);
  };

  const selectedMeta = useMemo(() => {
    if (!selectedPin) return null;
    if (selectedPin.kind === "step") {
      const s = selectedPin.step;
      const daySteps = selectedPin.day.steps;
      const idx = daySteps.findIndex((x) => x.id === s.id);
      const nextTitle = idx >= 0 && idx + 1 < daySteps.length ? daySteps[idx + 1]?.title : undefined;
      return {
        title: s.title,
        chineseName: s.chineseName,
        image: s.image,
        utilityStep: isUtilityStep(s) ? s : null,
        badge: `Stop ${selectedPin.order} / Day ${selectedPin.day.dayNumber}`,
        sub: `${s.timeSlot} (${s.duration})`,
        tip: s.winterTip,
        transit: s.transitToNext,
        nextTitle,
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
        badge: h.status === "booked" ? "Stay / Booked" : `Stay / ${h.estNokPerPersonNight} pp`,
        sub: h.area,
        tip: h.notes,
        transit: undefined,
        nextTitle: undefined,
        openDetail: () => onOpenDetail({ kind: "hotel", item: h }),
      };
    }
    if (selectedPin.kind === "saved") {
      const p = selectedPin.place;
      const cat = SAVED_CATEGORY_META[p.category] || SAVED_CATEGORY_META.other;
      return {
        title: p.name,
        chineseName: p.chineseName || p.name,
        image: resolveSavedPlaceImages(p)[0] || region.heroImages[0],
        utilityStep: null,
        badge: `${cat.label} / Saved Reel`,
        sub: p.neighborhood,
        tip: p.note,
        transit: undefined,
        nextTitle: undefined,
        openDetail: () => onOpenDetail({ kind: "saved", item: p }),
      };
    }
    const b = selectedPin.backup;
    return {
      title: b.title,
      chineseName: b.chineseName,
      image: b.image,
      utilityStep: null,
      badge: `Day ${selectedPin.day.dayNumber} Backup`,
      sub: b.transitFromPath,
      tip: b.notes,
      transit: undefined,
      nextTitle: undefined,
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
          ? "fixed inset-0 z-40 h-dvh w-full overflow-hidden bg-[var(--it-track)]"
          : "relative h-[74dvh] min-h-[480px] w-full overflow-hidden rounded-[20px] border border-[var(--it-border)] bg-[var(--it-track)]"
      }
    >
      {/* Full-Viewport MapLibre Canvas */}
      <div ref={mapContainerRef} className="absolute inset-0 h-full w-full" />

      {/* Floating Top HUD: Back, City Switcher, Days & Category Filters */}
      <div className="pointer-events-none absolute inset-x-2.5 top-2.5 z-20 space-y-1.5 sm:inset-x-4 sm:top-3.5">
        <div className="pointer-events-auto flex items-center gap-1.5">
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Exit full-screen map"
              className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full border border-[var(--it-border)] bg-[var(--it-ink)] px-3 text-xs font-semibold text-white shadow-sm hover:opacity-90"
            >
              <FiArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Back</span>
            </button>
          ) : null}

          <div className="min-w-0 flex-1">
            <FadeScrollTrack showIndicator={false} className="gap-1.5">
              {onSwitchRegion ? (
                <div className="flex shrink-0 items-center gap-1 rounded-full border border-[var(--it-border)] bg-[var(--it-surface)] p-0.5 shadow-sm">
                  {REGION_SWITCH_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onSwitchRegion(opt.id)}
                      className={`h-7 rounded-full px-2.5 text-[11px] font-semibold transition-colors ${
                        region.id === opt.id
                          ? "bg-[var(--it-ink)] text-white"
                          : "text-[var(--it-muted)] hover:text-[var(--it-ink)]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              ) : null}

              <button
                type="button"
                onClick={() => setDayFilter("all")}
                className={`min-h-[34px] shrink-0 rounded-full border px-3 text-xs font-semibold shadow-sm transition-colors ${
                  dayFilter === "all"
                    ? "border-[var(--it-accent)] bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                    : "border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)]"
                }`}
              >
                All Days
              </button>

              {days.map((d) => (
                <button
                  key={d.dayNumber}
                  type="button"
                  onClick={() => {
                    setDayFilter(d.dayNumber);
                    if (catFilter === "saved" || catFilter === "stay") {
                      setCatFilter("all");
                    }
                  }}
                  className={`min-h-[34px] shrink-0 rounded-full border px-3 text-xs font-semibold shadow-sm transition-colors ${
                    dayFilter === d.dayNumber
                      ? "border-[var(--it-accent)] bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                      : "border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)]"
                  }`}
                >
                  Day {d.dayNumber}
                </button>
              ))}
            </FadeScrollTrack>
          </div>
        </div>

        {/* Category Filters (icon pills) + Backups + Zone Jumps */}
        <div className="pointer-events-auto">
          <FadeScrollTrack showIndicator={false} className="gap-1.5">
            {CATEGORY_PILLS.map((pill) => {
              const label =
                pill.id === "saved" ? `Saved (${regionSavedCount})` : pill.label;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setCatFilter(pill.id)}
                  className={`inline-flex min-h-[30px] shrink-0 items-center gap-1 rounded-full border px-2.5 text-[11px] font-medium shadow-sm transition-colors ${
                    catFilter === pill.id
                      ? "border-[var(--it-ink)] bg-[var(--it-ink)] text-white"
                      : "border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)]"
                  }`}
                >
                  <CategoryReactIcon id={pill.id} />
                  <span>{label}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setShowBackups((v) => !v)}
              className={`min-h-[30px] shrink-0 rounded-full border px-2.5 text-[11px] font-medium shadow-sm transition-colors ${
                showBackups
                  ? "border-[var(--it-ink)] bg-[var(--it-soft)] text-[var(--it-ink)]"
                  : "border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-muted)]"
              }`}
            >
              Backups
            </button>

            {dayFilter === "all"
              ? presets.slice(1).map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePresetClick(preset)}
                    className="inline-flex min-h-[30px] shrink-0 items-center gap-1 rounded-full border border-[var(--it-border)] bg-[var(--it-surface)] px-2.5 text-[11px] font-medium text-[var(--it-muted)] shadow-sm hover:text-[var(--it-ink)]"
                  >
                    <FiCompass className="h-3 w-3" aria-hidden="true" />
                    {preset.label}
                  </button>
                ))
              : null}
          </FadeScrollTrack>
        </div>
      </div>

      {/* Floating Right Control Rail: Zoom + / -, Lines, 3D, and No-Pork Waiter Card */}
      <div className="pointer-events-auto absolute right-2.5 top-28 z-20 flex flex-col items-end gap-1.5 sm:right-4 sm:top-32">
        <div className="flex flex-col overflow-hidden rounded-[14px] border border-[var(--it-border)] bg-[var(--it-surface)] shadow-sm">
          <button
            type="button"
            onClick={() => mapRef.current?.zoomIn({ duration: 250 })}
            aria-label="Zoom in"
            className="flex h-9 w-9 items-center justify-center border-b border-[var(--it-border)] text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
          >
            <FiPlus className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => mapRef.current?.zoomOut({ duration: 250 })}
            aria-label="Zoom out"
            className="flex h-9 w-9 items-center justify-center text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
          >
            <FiMinus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowLines((v) => !v)}
          aria-label={showLines ? "Hide route lines" : "Show route lines"}
          className={`inline-flex h-9 items-center gap-1 rounded-[14px] border px-2.5 text-[11px] font-semibold shadow-sm transition-colors ${
            showLines
              ? "border-[var(--it-accent-deep)] bg-[var(--it-soft)] text-[var(--it-accent-deep)]"
              : "border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-muted)]"
          }`}
        >
          <FiGitBranch className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{showLines ? "Lines" : "Off"}</span>
        </button>

        <button
          type="button"
          onClick={() => setIs3D((v) => !v)}
          aria-label="Toggle 3D tilt"
          className={`inline-flex h-9 items-center gap-1 rounded-[14px] border px-2.5 text-[11px] font-semibold shadow-sm transition-colors ${
            is3D
              ? "border-[var(--it-ink)] bg-[var(--it-ink)] text-white"
              : "border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)]"
          }`}
        >
          <FiLayers className="h-3.5 w-3.5" aria-hidden="true" />
          <span>3D</span>
        </button>

        {onOpenWaiter ? (
          <button
            type="button"
            onClick={onOpenWaiter}
            aria-label="Open No-Pork Waiter Card"
            className="inline-flex h-9 items-center gap-1 rounded-[14px] border border-[var(--it-ink)] bg-[var(--it-accent)] px-2.5 text-[11px] font-semibold text-[var(--it-accent-fg)] shadow-sm hover:opacity-95"
          >
            <FiMessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            <span>清真</span>
          </button>
        ) : null}
      </div>

      {/* Bottom Floating Container: Selected Spot Popup + Horizontal Snake Trail */}
      <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 z-20 space-y-2 sm:inset-x-4 sm:bottom-3.5">
        {/* Selected Pin Preview Card */}
        {selectedMeta ? (
          <div className="pointer-events-auto rounded-[18px] border border-[var(--it-border)] bg-[var(--it-surface)] p-3 shadow-sm sm:max-w-md">
            <div className="flex items-start gap-2.5">
              {selectedMeta.utilityStep ? (
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[12px] bg-[var(--it-soft)] text-[var(--it-accent-deep)]">
                  {selectedMeta.utilityStep.title.toLowerCase().includes("flight") ||
                  selectedMeta.utilityStep.title.toLowerCase().includes("land") ? (
                    <MdFlight className="h-6 w-6" aria-hidden="true" />
                  ) : selectedMeta.utilityStep.title.toLowerCase().includes("train") ? (
                    <MdTrain className="h-6 w-6" aria-hidden="true" />
                  ) : (
                    <FiTruck className="h-6 w-6" aria-hidden="true" />
                  )}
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
                  <span className="inline-flex items-center gap-1 truncate rounded-full bg-[var(--it-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--it-accent-deep)]">
                    <FiMapPin className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                    {selectedMeta.badge}
                  </span>

                  <div className="flex shrink-0 items-center gap-1">
                    {stepPins.length > 1 && selectedPin?.kind === "step" ? (
                      <>
                        <button
                          type="button"
                          onClick={() => stepByDelta(-1)}
                          aria-label="Previous stop on map"
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
                        >
                          <FiChevronLeft className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepByDelta(1)}
                          aria-label="Next stop on map"
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
                        >
                          <FiChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      aria-label="Close map pin popup"
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--it-soft)] text-[var(--it-ink)] hover:opacity-80"
                    >
                      <FiX className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="mt-1 truncate text-sm font-semibold text-[var(--it-ink)]">
                  {selectedMeta.title}
                </h3>
                <p className="truncate text-[11px] text-[var(--it-muted)]">
                  {selectedMeta.sub}
                </p>
              </div>
            </div>

            {selectedMeta.transit ? (
              <div className="mt-2 flex items-center gap-2 rounded-[10px] bg-[var(--it-soft)] px-2.5 py-1.5 text-[11px] text-[var(--it-ink)]">
                <span
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: getTransitModeColor(selectedMeta.transit.mode) }}
                >
                  <ModeReactIcon mode={selectedMeta.transit.mode} />
                </span>
                <span className="truncate font-medium">
                  {formatTransitHuman(selectedMeta.transit, selectedMeta.nextTitle)}
                </span>
              </div>
            ) : (
              <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-[var(--it-muted)]">
                {selectedMeta.tip}
              </p>
            )}

            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <CopyChineseChip text={selectedMeta.chineseName} compact />
              <a
                href={amapHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-[var(--it-border)] bg-[var(--it-bg)] px-2.5 text-[11px] font-medium text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
              >
                <span>Amap</span>
                <FiExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={selectedMeta.openDetail}
                className="ml-auto inline-flex min-h-[34px] items-center gap-1 rounded-full bg-[var(--it-accent)] px-3.5 text-xs font-semibold text-[var(--it-accent-fg)] hover:opacity-90"
              >
                <span>More</span>
                <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}

        {/* Horizontal Bottom Snake Trail (shown when a specific Day is focused) */}
        {dayFilter !== "all" && dayTrailSteps.length > 0 ? (
          <div className="pointer-events-auto rounded-[18px] border border-[var(--it-border)] bg-[var(--it-surface)] p-2 shadow-sm">
            <div className="mb-1 flex items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--it-accent)]" />
                <span className="text-[11px] font-semibold text-[var(--it-ink)]">
                  Day {dayFilter} Trail ({dayTrailSteps.length} stops)
                </span>
              </div>
              <button
                type="button"
                onClick={() => setTrailMinimized((v) => !v)}
                aria-label={trailMinimized ? "Expand day trail" : "Minimize day trail"}
                className="inline-flex h-6 items-center gap-1 rounded-full bg-[var(--it-soft)] px-2 text-[10px] font-semibold text-[var(--it-ink)]"
              >
                <span>{trailMinimized ? "Show Trail" : "Hide"}</span>
                {trailMinimized ? (
                  <FiChevronUp className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <FiChevronDown className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
            </div>

            {!trailMinimized ? (
              <div
                ref={snakeTrackRef}
                className="itinerary-scroll-hide overflow-x-auto pb-0.5"
              >
                <div className="relative flex w-max min-w-full items-center gap-2.5 px-1 py-2">
                  {/* Flowing Horizontal S-Curve SVG Snake Spine inside the scrolling strip */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 1200 44"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-x-0 top-1/2 h-11 w-full -translate-y-1/2"
                  >
                    <path
                      d="M 0 22 C 75 2, 150 42, 225 22 C 300 2, 375 42, 450 22 C 525 2, 600 42, 675 22 C 750 2, 825 42, 900 22 C 975 2, 1050 42, 1125 22 L 1200 22"
                      fill="none"
                      stroke="var(--it-track)"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 0 22 C 75 2, 150 42, 225 22 C 300 2, 375 42, 450 22 C 525 2, 600 42, 675 22 C 750 2, 825 42, 900 22 C 975 2, 1050 42, 1125 22 L 1200 22"
                      fill="none"
                      stroke="var(--it-accent)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>

                  {dayTrailSteps.map((item, idx) => {
                    const isSelected = selectedId === item.id;
                    const utility = isUtilityStep(item.step);
                    const isHotelStop = item.step.stepType === "hotel";
                    const hop = item.step.transitToNext;
                    const modeColor = hop ? getTransitModeColor(hop.mode) : "#10282A";
                    const startTime = item.step.timeSlot.split(/[–-]/)[0]?.trim() || "";

                    return (
                      <div
                        key={item.id}
                        className="relative z-10 flex shrink-0 items-center gap-2"
                      >
                        <button
                          type="button"
                          data-trail-id={item.id}
                          onClick={() => focusTrailItem(item)}
                          className={`flex items-center gap-2 rounded-[14px] border px-2 py-1.5 text-left transition-colors ${
                            isSelected
                              ? "border-[var(--it-ink)] bg-[var(--it-ink)] text-white"
                              : isHotelStop
                              ? "border-[#D97706] bg-[#FFFBEB] text-[var(--it-ink)]"
                              : "border-[var(--it-border)] bg-[var(--it-bg)] text-[var(--it-ink)] hover:border-[var(--it-ink)]"
                          }`}
                        >
                          <span className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-[var(--it-soft)] text-[var(--it-accent-deep)]">
                            {utility ? (
                              <span className="text-[11px] font-bold">
                                {item.step.title.toLowerCase().includes("flight") ||
                                item.step.title.toLowerCase().includes("land") ? (
                                  <MdFlight className="h-4 w-4" aria-hidden="true" />
                                ) : item.step.title.toLowerCase().includes("train") ? (
                                  <MdTrain className="h-4 w-4" aria-hidden="true" />
                                ) : isHotelStop ? (
                                  <MdHotel className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                                ) : (
                                  <FiTruck className="h-4 w-4" aria-hidden="true" />
                                )}
                              </span>
                            ) : (
                              <img
                                src={item.step.image}
                                alt=""
                                className="h-full w-full object-cover"
                              />
                            )}
                            <span
                              className={`absolute left-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold ${
                                isSelected
                                  ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                                  : isHotelStop
                                  ? "bg-[#D97706] text-white"
                                  : "bg-[var(--it-ink)] text-white"
                              }`}
                            >
                              {item.order}
                            </span>
                          </span>

                          <div className="min-w-0 max-w-28">
                            <p
                              className={`text-[10px] font-medium ${
                                isSelected ? "text-white/75" : "text-[var(--it-muted)]"
                              }`}
                            >
                              {startTime}
                            </p>
                            <p className="truncate text-[11px] font-semibold">
                              {compactStopTitle(item.step.title)}
                            </p>
                          </div>
                        </button>

                        {hop && idx + 1 < dayTrailSteps.length ? (
                          <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--it-border)] bg-[var(--it-surface)] px-2 py-1 text-[10px] font-semibold text-[var(--it-ink)]">
                            <span
                              className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-white"
                              style={{ backgroundColor: modeColor }}
                            >
                              <ModeReactIcon mode={hop.mode} />
                            </span>
                            <span className="whitespace-nowrap">{formatTransitPill(hop)}</span>
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
