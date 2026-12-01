"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import {
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiCompass,
  FiExternalLink,
  FiLayers,
  FiMapPin,
  FiNavigation,
  FiX,
} from "react-icons/fi";
import {
  DayBackup,
  HotelPick,
  ItineraryDay,
  RegionInfo,
  TimelineStep,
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
}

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

function pinColors(item: PinnedItem): { bg: string; fg: string } {
  if (item.kind === "saved") {
    const c = SAVED_CATEGORY_META[item.place.category]?.color || "#0E7490";
    return { bg: c, fg: "#FFFFFF" };
  }
  if (item.kind === "hotel") {
    return { bg: "#C4842A", fg: "#FFFFFF" };
  }
  if (item.kind === "backup") {
    return { bg: "#4B6366", fg: "#FFFFFF" };
  }
  const st = item.step.stepType;
  if (st === "food" || item.step.halalStatus === "halal-bonus") {
    return { bg: "#DF6A53", fg: "#FFFFFF" };
  }
  if (st === "free-time") {
    return { bg: "#1D6F5A", fg: "#FFFFFF" };
  }
  if (st === "transit") {
    return { bg: "#2B5054", fg: "#FFFFFF" };
  }
  if (st === "hotel") {
    return { bg: "#C4842A", fg: "#FFFFFF" };
  }
  return { bg: "#10282A", fg: "#FFFFFF" };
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

function pinShortBadge(item: PinnedItem): string {
  if (item.kind === "hotel") return "H";
  if (item.kind === "backup") return "B";
  if (item.kind === "saved") {
    return SAVED_CATEGORY_META[item.place.category]?.shortCode || "O";
  }
  return String(item.order);
}

function approxMetersApart(a: [number, number], b: [number, number]): number {
  const dx = (a[0] - b[0]) * 96000;
  const dy = (a[1] - b[1]) * 111000;
  return Math.hypot(dx, dy);
}

/**
 * Interactive MapLibre GL + MapTiler city planner with rich photo pins,
 * floating in-map detail popups, day route paths, mid-leg transit pills,
 * Saved Reels pins, Stays, Backups, and Amap links.
 */
export default function CityMapView({
  region,
  days,
  onOpenDetail,
  visitedIds,
  savedPlaces = [],
  focusedSavedId = null,
}: CityMapViewProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);

  const [dayFilter, setDayFilter] = useState<number | "all">("all");
  const [showStays, setShowStays] = useState(true);
  const [showBackups, setShowBackups] = useState(false);
  const [showSaved, setShowSaved] = useState(true);
  const [is3D, setIs3D] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(focusedSavedId);
  const [usingFallback, setUsingFallback] = useState(false);
  const [styleVersion, setStyleVersion] = useState(0);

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

  const stepPins = useMemo<Extract<PinnedItem, { kind: "step" }>[]>(() => {
    const out: Extract<PinnedItem, { kind: "step" }>[] = [];
    let counter = 1;
    for (const day of filteredDays) {
      for (const step of day.steps) {
        const coords = STEP_COORDS[step.id];
        if (!coords) continue;
        out.push({
          id: step.id,
          kind: "step",
          order: counter++,
          day,
          step,
          coords,
        });
      }
    }
    return out;
  }, [filteredDays]);

  const stayPins = useMemo<Extract<PinnedItem, { kind: "hotel" }>[]>(() => {
    if (!showStays) return [];
    const out: Extract<PinnedItem, { kind: "hotel" }>[] = [];
    for (const hotel of region.hotels) {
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
  }, [region.hotels, showStays]);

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
    if (!showSaved) return [];
    const out: Extract<PinnedItem, { kind: "saved" }>[] = [];
    for (const place of savedPlaces) {
      if (
        place.regionId !== region.id ||
        !Array.isArray(place.coords) ||
        place.coords.length !== 2
      ) {
        continue;
      }
      out.push({
        id: place.id,
        kind: "saved",
        place,
        coords: place.coords,
      });
    }
    return out;
  }, [savedPlaces, region.id, showSaved]);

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
    setShowSaved(true);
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

  // Build route GeoJSON + mid-leg transit pills for filtered days
  const { routeGeoJson, midLegPills } = useMemo(() => {
    const features: {
      type: "Feature";
      properties: { dayNumber: number };
      geometry: { type: "LineString"; coordinates: [number, number][] };
    }[] = [];

    const pills: {
      id: string;
      stepId: string;
      coords: [number, number];
      label: string;
    }[] = [];

    for (const day of filteredDays) {
      const dayCoords: [number, number][] = [];
      for (let i = 0; i < day.steps.length; i++) {
        const step = day.steps[i];
        const c1 = STEP_COORDS[step.id];
        if (!c1) continue;
        dayCoords.push(c1);

        if (dayFilter !== "all" && step.transitToNext && i + 1 < day.steps.length) {
          const nextStep = day.steps[i + 1];
          const c2 = STEP_COORDS[nextStep.id];
          if (c2 && approxMetersApart(c1, c2) > 180) {
            pills.push({
              id: `leg-${step.id}-${nextStep.id}`,
              stepId: step.id,
              coords: [(c1[0] + c2[0]) / 2, (c1[1] + c2[1]) / 2],
              label: `${step.transitToNext.mode} / ${step.transitToNext.estMinutes}m`,
            });
          }
        }
      }
      if (dayCoords.length >= 2) {
        features.push({
          type: "Feature",
          properties: { dayNumber: day.dayNumber },
          geometry: { type: "LineString", coordinates: dayCoords },
        });
      }
    }

    return {
      routeGeoJson: {
        type: "FeatureCollection" as const,
        features,
      },
      midLegPills: pills,
    };
  }, [filteredDays, dayFilter]);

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
    map.fitBounds(bounds, { padding: 54, maxZoom: 14.2, duration: 650 });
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

    map.addControl(new maplibregl.NavigationControl({ showCompass: true }), "top-right");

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
            "line-width": 5,
            "line-opacity": 0.9,
          },
        });
        map.addLayer({
          id: "itinerary-routes-line",
          type: "line",
          source: "itinerary-routes",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: {
            "line-color": "#DF6A53",
            "line-width": 3,
            "line-opacity": 0.92,
          },
        });
      }
      setStyleVersion((v) => v + 1);
    };

    map.on("load", () => {
      addRouteLayers();
      const focusedTarget = focusedSavedId
        ? savedPins.find((p) => p.id === focusedSavedId)
        : undefined;
      if (focusedTarget) {
        map.flyTo({ center: focusedTarget.coords, zoom: 13.6, duration: 550 });
      } else {
        fitBoundsToPins(map, stepPins.length > 0 ? stepPins : allPins);
      }
    });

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

  // Update GeoJSON routes & fit bounds when dayFilter changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const src = map.getSource("itinerary-routes") as maplibregl.GeoJSONSource | undefined;
    if (src) {
      src.setData(routeGeoJson);
    }

    const activeItems = stepPins.length > 0 ? stepPins : allPins;
    const focusedOnLoad = Boolean(
      focusedSavedId && selectedId === focusedSavedId
    );
    if (map.isStyleLoaded() && activeItems.length > 0 && !focusedOnLoad) {
      fitBoundsToPins(map, activeItems);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dayFilter, styleVersion]);

  // Update 3D pitch cleanly
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.easeTo({ pitch: is3D ? 45 : 0, duration: 450 });
  }, [is3D]);

  // Render rich circular photo pins and mid-leg transit badges
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    // 1. Mid-leg transit pills
    for (const leg of midLegPills) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = leg.label;
      btn.style.cssText = [
        "background:#FFFFFF",
        "color:#10282A",
        "border:1px solid rgba(16,40,42,0.22)",
        "border-radius:9999px",
        "padding:2px 8px",
        "font-size:10px",
        "font-weight:600",
        "line-height:1.3",
        "white-space:nowrap",
        "cursor:pointer",
        "box-shadow:0 2px 6px rgba(16,40,42,0.14)",
      ].join(";");

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        setSelectedId(leg.stepId);
        const found = stepPins.find((s) => s.id === leg.stepId);
        if (found) {
          map.easeTo({
            center: found.coords,
            zoom: Math.max(map.getZoom(), 12.6),
            duration: 450,
          });
        }
      });

      const marker = new maplibregl.Marker({ element: btn, anchor: "center" })
        .setLngLat(leg.coords)
        .addTo(map);
      markersRef.current.push(marker);
    }

    // 2. Detailed photo-thumbnail markers with role badge
    const fallbackHero = region.heroImages[0] || "/itinerary/images/chengdu-hero.jpg";

    for (const item of allPins) {
      const { bg, fg } = pinColors(item);
      const isSelected = selectedPin?.id === item.id;
      const isVisited = item.kind === "step" && visitedIds.includes(item.step.id);
      const size = isSelected ? 42 : 34;
      const thumb = pinThumbUrl(item, fallbackHero);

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
        isSelected ? "z-index:25" : "z-index:5",
      ].join(";");

      const frame = document.createElement("div");
      frame.style.cssText = [
        "width:100%",
        "height:100%",
        `border-radius:${item.kind === "hotel" || item.kind === "saved" ? "11px" : "9999px"}`,
        `border:2.5px solid ${isSelected ? "#DF6A53" : bg}`,
        "background:#FFFFFF",
        "overflow:hidden",
        "position:relative",
        isSelected
          ? "box-shadow:0 0 0 4px rgba(223,106,83,0.34), 0 6px 14px rgba(16,40,42,0.32);"
          : "box-shadow:0 3px 8px rgba(16,40,42,0.28);",
      ].join(";");

      const imgEl = document.createElement("img");
      imgEl.src = thumb;
      imgEl.alt = "";
      imgEl.loading = "lazy";
      imgEl.style.cssText =
        "width:100%;height:100%;object-fit:cover;display:block;";
      frame.appendChild(imgEl);
      wrapper.appendChild(frame);

      // Role / number corner badge
      const badge = document.createElement("span");
      badge.textContent = pinShortBadge(item);
      badge.style.cssText = [
        "position:absolute",
        "top:-5px",
        "left:-5px",
        "min-width:17px",
        "height:17px",
        "padding:0 4px",
        "border-radius:9999px",
        `background:${bg}`,
        `color:${fg}`,
        "border:1.5px solid #FFFFFF",
        "font-size:9px",
        "font-weight:700",
        "display:flex",
        "align-items:center",
        "justify-content:center",
        "line-height:1",
      ].join(";");
      wrapper.appendChild(badge);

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
          center: item.coords,
          zoom: Math.max(map.getZoom(), 13.0),
          padding: { top: 20, bottom: 140, left: 20, right: 20 },
          duration: 480,
        });
      });

      const marker = new maplibregl.Marker({ element: wrapper, anchor: "center" })
        .setLngLat(item.coords)
        .addTo(map);
      markersRef.current.push(marker);
    }
  }, [allPins, midLegPills, selectedPin?.id, visitedIds, stepPins, region.heroImages, styleVersion]);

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

  const selectedStepIndex =
    selectedPin?.kind === "step"
      ? stepPins.findIndex((s) => s.id === selectedPin.id)
      : -1;

  const stepByDelta = (delta: -1 | 1) => {
    if (stepPins.length === 0) return;
    const baseIdx = selectedStepIndex >= 0 ? selectedStepIndex : 0;
    const nextIdx = (baseIdx + delta + stepPins.length) % stepPins.length;
    const target = stepPins[nextIdx];
    setSelectedId(target.id);
    mapRef.current?.easeTo({
      center: target.coords,
      zoom: Math.max(mapRef.current.getZoom(), 13.0),
      padding: { top: 20, bottom: 140, left: 20, right: 20 },
      duration: 480,
    });
  };

  const selectedMeta = useMemo(() => {
    if (!selectedPin) return null;
    if (selectedPin.kind === "step") {
      const s = selectedPin.step;
      return {
        title: s.title,
        chineseName: s.chineseName,
        image: s.image,
        badge: `Stop ${selectedPin.order} / Day ${selectedPin.day.dayNumber}`,
        sub: `${s.timeSlot} (${s.duration})`,
        tip: s.winterTip,
        transit: s.transitToNext,
        openDetail: () => onOpenDetail({ kind: "step", item: s }),
      };
    }
    if (selectedPin.kind === "hotel") {
      const h = selectedPin.hotel;
      return {
        title: h.name,
        chineseName: h.chineseName,
        image: h.image,
        badge: `Stay / ${h.estNokPerPersonNight} pp`,
        sub: h.area,
        tip: h.notes,
        transit: undefined,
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
        badge: `${cat.label} / Saved Reel`,
        sub: p.neighborhood,
        tip: p.note,
        transit: undefined,
        openDetail: () => onOpenDetail({ kind: "saved", item: p }),
      };
    }
    const b = selectedPin.backup;
    return {
      title: b.title,
      chineseName: b.chineseName,
      image: b.image,
      badge: `Day ${selectedPin.day.dayNumber} Backup`,
      sub: b.transitFromPath,
      tip: b.notes,
      transit: undefined,
      openDetail: () => onOpenDetail({ kind: "backup", item: b }),
    };
  }, [selectedPin, onOpenDetail, region.heroImages]);

  const amapHref = selectedMeta
    ? `https://uri.amap.com/search?keyword=${encodeURIComponent(selectedMeta.chineseName)}`
    : "#";

  return (
    <section aria-label={`${region.name} interactive route map`} className="min-w-0 space-y-2.5">
      {/* Row 1: Day Filter & Layer Toggles */}
      <FadeScrollTrack showIndicator={false} className="gap-1.5 pb-0.5">
        <button
          type="button"
          onClick={() => setDayFilter("all")}
          className={`min-h-[34px] shrink-0 rounded-full px-3 text-xs font-medium transition-colors ${
            dayFilter === "all"
              ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
              : "border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
          }`}
        >
          All Days ({days.length})
        </button>
        {days.map((d) => (
          <button
            key={d.dayNumber}
            type="button"
            onClick={() => setDayFilter(d.dayNumber)}
            className={`min-h-[34px] shrink-0 rounded-full px-3 text-xs font-medium transition-colors ${
              dayFilter === d.dayNumber
                ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                : "border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
          }`}
          >
            Day {d.dayNumber}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setShowSaved((v) => !v)}
          className={`min-h-[34px] shrink-0 rounded-full border px-3 text-xs font-medium transition-colors ${
            showSaved
              ? "border-[var(--it-ink)] bg-[var(--it-soft)] text-[var(--it-ink)]"
              : "border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-muted)]"
          }`}
        >
          Saved ({regionSavedCount})
        </button>
        <button
          type="button"
          onClick={() => setShowStays((v) => !v)}
          className={`min-h-[34px] shrink-0 rounded-full border px-3 text-xs font-medium transition-colors ${
            showStays
              ? "border-[var(--it-ink)] bg-[var(--it-soft)] text-[var(--it-ink)]"
              : "border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-muted)]"
          }`}
        >
          Stays
        </button>
        <button
          type="button"
          onClick={() => setShowBackups((v) => !v)}
          className={`min-h-[34px] shrink-0 rounded-full border px-3 text-xs font-medium transition-colors ${
            showBackups
              ? "border-[var(--it-ink)] bg-[var(--it-soft)] text-[var(--it-ink)]"
              : "border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-muted)]"
          }`}
        >
          Backups
        </button>
        <button
          type="button"
          onClick={() => setIs3D((v) => !v)}
          className={`inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-full border px-3 text-xs font-medium transition-colors ${
            is3D
              ? "border-[var(--it-ink)] bg-[var(--it-ink)] text-white"
              : "border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)]"
          }`}
        >
          <FiLayers className="h-3 w-3" aria-hidden="true" />
          3D
        </button>
      </FadeScrollTrack>

      {/* Row 2: Camera Zone Quick Jumps */}
      <FadeScrollTrack showIndicator={false} className="gap-1.5 pb-0.5">
        {presets.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => handlePresetClick(preset)}
            className="inline-flex min-h-[30px] shrink-0 items-center gap-1 rounded-full border border-[var(--it-border)] bg-[var(--it-surface)] px-2.5 text-[11px] font-medium text-[var(--it-muted)] hover:border-[var(--it-ink)] hover:text-[var(--it-ink)]"
          >
            <FiCompass className="h-3 w-3" aria-hidden="true" />
            {preset.label}
          </button>
        ))}
      </FadeScrollTrack>

      {/* Tall Mobile-First Map Canvas + Floating In-Map Pin Popup */}
      <div className="relative overflow-hidden rounded-[20px] border border-[var(--it-border)] bg-[var(--it-track)]">
        <div
          ref={mapContainerRef}
          className="h-[72dvh] min-h-[460px] w-full sm:h-[74dvh]"
        />

        {/* Subtle Tile Provider Status Chip */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-[var(--it-ink)] px-2.5 py-1 text-[10px] font-medium text-white">
            {maptilerKey && !usingFallback ? "MapTiler Streets" : "OpenFreeMap Vector"} /{" "}
            {allPins.length} pins
          </span>
          {dayFilter !== "all" ? (
            <span className="rounded-full bg-[var(--it-accent)] px-2.5 py-1 text-[10px] font-semibold text-[var(--it-accent-fg)]">
              Day {dayFilter} Route
            </span>
          ) : null}
          {!selectedMeta ? (
            <span className="rounded-full bg-[var(--it-surface)] px-2.5 py-1 text-[10px] font-medium text-[var(--it-ink)]">
              Tap a photo pin
            </span>
          ) : null}
        </div>

        {/* Floating In-Map Selected Pin Popup */}
        {selectedMeta ? (
          <div className="absolute inset-x-2.5 bottom-2.5 z-20 rounded-[18px] border border-[var(--it-border)] bg-[var(--it-surface)] p-3 shadow-sm sm:left-3 sm:right-auto sm:w-96">
            <div className="flex items-start gap-2.5">
              <img
                src={selectedMeta.image}
                alt={selectedMeta.title}
                className="h-16 w-16 shrink-0 rounded-[12px] bg-[var(--it-track)] object-cover"
              />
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
              <div className="mt-2 flex items-center gap-1.5 rounded-[10px] bg-[var(--it-soft)] px-2.5 py-1.5 text-[11px] text-[var(--it-ink)]">
                <FiNavigation
                  className="h-3 w-3 shrink-0 text-[var(--it-accent-deep)]"
                  aria-hidden="true"
                />
                <span className="truncate">
                  {selectedMeta.transit.mode} / {selectedMeta.transit.estMinutes}m /{" "}
                  {selectedMeta.transit.estRmb} — {selectedMeta.transit.routeDetail}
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
      </div>

      {/* Inline Pin Legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-1 text-[11px] text-[var(--it-muted)]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#10282A]" />
          Sight
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#DF6A53]" />
          Food / Halal
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#1D6F5A]" />
          Free Time
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#2B5054]" />
          Transit
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[3px] bg-[#C4842A]" />
          Stay
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[3px] bg-[#0E7490]" />
          Saved Reel
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#4B6366]" />
          Backup
        </span>
      </div>
    </section>
  );
}
