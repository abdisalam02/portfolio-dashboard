"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { FiBookmark, FiMessageSquare, FiPlus, FiSearch } from "react-icons/fi";
import { chinaItineraryData, RegionId, TabId } from "@/data/chinaItineraryData";
import { CHECKLIST_STORAGE_KEY } from "@/data/tripChecklist";
import {
  INITIAL_SAVED_PLACES,
  mergeSavedPlaces,
  SAVED_PLACES_DELETED_KEY,
  SAVED_PLACES_STORAGE_KEY,
  SavedPlaceRegion,
  SavedReelPlace,
} from "@/data/savedReelsPlaces";
import OverviewHub from "./OverviewHub";
import CityLegView from "./CityLegView";
import ThailandPlaceholderView from "./ThailandPlaceholderView";
import BookingsPageView from "./BookingsPageView";
import SavedPlacesPageView from "./SavedPlacesPageView";
import SpotDetailSheet, { DetailTarget } from "./SpotDetailSheet";
import WaiterCardModal from "./WaiterCardModal";
import SearchModal from "./SearchModal";
import FadeScrollTrack from "./skiper/FadeScrollTrack";
import MorphTabs from "./skiper/MorphTabs";

const CityMapView = dynamic(() => import("./CityMapView"), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 z-40 flex h-dvh items-center justify-center bg-[var(--it-bg)] text-xs font-medium text-[var(--it-muted)]">
      Loading interactive map...
    </div>
  ),
});

const VISITED_KEY = "ag_china_visited_v1";

type StorageMode = "supabase" | "local-repo" | "upstash" | "browser-only";

/**
 * Standalone Peacock Teal & Coral (Wada #247) travel app shell at /itinerary.
 * Top sticky navigation bar with Explore, Map, City tabs, Places, Bookings, Thailand.
 */
export default function ItineraryApp() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [mapRegionId, setMapRegionId] = useState<RegionId>("chengdu");
  const [mapReturnTab, setMapReturnTab] = useState<TabId>("overview");
  const [mapDayTarget, setMapDayTarget] = useState<{
    dayNumber: number | "all";
    seq: number;
  } | null>(null);
  const [detailTarget, setDetailTarget] = useState<DetailTarget>(null);
  const [waiterOpen, setWaiterOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [autoOpenImport, setAutoOpenImport] = useState(false);
  const [visitedIds, setVisitedIds] = useState<string[]>([]);
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [savedPlaces, setSavedPlaces] = useState<SavedReelPlace[]>(
    INITIAL_SAVED_PLACES
  );
  const [storageMode, setStorageMode] = useState<StorageMode>("browser-only");
  const [mapRequest, setMapRequest] = useState<{
    placeId: string;
    seq: number;
  } | null>(null);

  useEffect(() => {
    try {
      const savedVisited = localStorage.getItem(VISITED_KEY);
      if (savedVisited) {
        setVisitedIds(JSON.parse(savedVisited));
      }
      const savedChecklist = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (savedChecklist) {
        setCheckedIds(JSON.parse(savedChecklist));
      }
      const localSavedRaw = localStorage.getItem(SAVED_PLACES_STORAGE_KEY);
      const deletedRaw = localStorage.getItem(SAVED_PLACES_DELETED_KEY);
      const localList: SavedReelPlace[] = localSavedRaw
        ? JSON.parse(localSavedRaw)
        : [];
      const deletedIds: string[] = deletedRaw ? JSON.parse(deletedRaw) : [];
      setSavedPlaces(
        mergeSavedPlaces(INITIAL_SAVED_PLACES, localList, deletedIds)
      );
    } catch {
      // Ignore storage errors
    }

    fetch("/api/itinerary/saved-places")
      .then((res) => res.json())
      .then(
        (data: {
          ok?: boolean;
          storageMode?: StorageMode;
          places?: SavedReelPlace[];
        }) => {
          if (!data?.ok) return;
          if (data.storageMode) setStorageMode(data.storageMode);
          if (Array.isArray(data.places)) {
            try {
              const localRaw = localStorage.getItem(SAVED_PLACES_STORAGE_KEY);
              const deletedRaw = localStorage.getItem(SAVED_PLACES_DELETED_KEY);
              const localList: SavedReelPlace[] = localRaw
                ? JSON.parse(localRaw)
                : [];
              const deletedIds: string[] = deletedRaw
                ? JSON.parse(deletedRaw)
                : [];
              setSavedPlaces(
                mergeSavedPlaces(data.places, localList, deletedIds)
              );
            } catch {
              setSavedPlaces(data.places);
            }
          }
        }
      )
      .catch(() => {
        // Offline fallback keeps localStorage + INITIAL_SAVED_PLACES
      });
  }, []);

  const persistLocalSaved = (list: SavedReelPlace[], deletedIds?: string[]) => {
    try {
      localStorage.setItem(SAVED_PLACES_STORAGE_KEY, JSON.stringify(list));
      if (deletedIds) {
        localStorage.setItem(SAVED_PLACES_DELETED_KEY, JSON.stringify(deletedIds));
      }
    } catch {
      // Ignore storage errors
    }
  };

  const handleAddSavedPlaces = async (newPlaces: SavedReelPlace[]) => {
    const deletedIds: string[] = (() => {
      try {
        return JSON.parse(localStorage.getItem(SAVED_PLACES_DELETED_KEY) || "[]");
      } catch {
        return [];
      }
    })();

    const merged = mergeSavedPlaces(savedPlaces, newPlaces, deletedIds);
    setSavedPlaces(merged);
    persistLocalSaved(merged);

    try {
      const res = await fetch("/api/itinerary/saved-places", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ places: newPlaces }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        storageMode?: StorageMode;
      };
      if (data?.storageMode) setStorageMode(data.storageMode);
    } catch {
      // Offline mode still keeps browser state
    }
  };

  const handleDeleteSavedPlace = async (id: string) => {
    const next = savedPlaces.filter((p) => p.id !== id);
    let deletedIds: string[] = [];
    try {
      deletedIds = JSON.parse(
        localStorage.getItem(SAVED_PLACES_DELETED_KEY) || "[]"
      );
    } catch {
      deletedIds = [];
    }
    if (!deletedIds.includes(id)) deletedIds.push(id);
    setSavedPlaces(next);
    persistLocalSaved(next, deletedIds);

    try {
      await fetch(`/api/itinerary/saved-places?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
    } catch {
      // Offline fallback still removes locally
    }
  };

  const handleUpdatePlaceRegion = async (
    id: string,
    nextRegion: SavedPlaceRegion
  ) => {
    const target = savedPlaces.find((p) => p.id === id);
    if (!target || target.regionId === nextRegion) return;
    const updated: SavedReelPlace = { ...target, regionId: nextRegion };
    const next = savedPlaces.map((p) => (p.id === id ? updated : p));
    setSavedPlaces(next);
    persistLocalSaved(next);
    setDetailTarget((cur) =>
      cur?.kind === "saved" && cur.item.id === id
        ? { kind: "saved", item: updated }
        : cur
    );

    try {
      const res = await fetch("/api/itinerary/saved-places", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ places: [updated] }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        storageMode?: StorageMode;
      };
      if (data?.storageMode) setStorageMode(data.storageMode);
    } catch {
      // Offline fallback keeps browser update
    }
  };

  const handleViewSavedOnMap = (place: SavedReelPlace) => {
    setDetailTarget(null);
    if (place.regionId === "thailand") {
      setActiveTab("thailand");
      return;
    }
    setMapReturnTab(activeTab === "map" ? "places" : activeTab);
    setMapRegionId(place.regionId);
    setMapDayTarget({ dayNumber: "all", seq: Date.now() });
    setMapRequest({ placeId: place.id, seq: Date.now() });
    setActiveTab("map");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleToggleVisited = (spotId: string) => {
    setVisitedIds((prev) => {
      const next = prev.includes(spotId)
        ? prev.filter((id) => id !== spotId)
        : [...prev, spotId];
      try {
        localStorage.setItem(VISITED_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const handleToggleChecklist = (itemId: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId];
      try {
        localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const handleTabSelect = (tab: TabId) => {
    if (tab === "map") {
      setMapReturnTab(activeTab === "map" ? mapReturnTab : activeTab);
      setMapDayTarget({ dayNumber: "all", seq: Date.now() });
      setMapRequest(null);
    } else if (tab === "chengdu" || tab === "chongqing" || tab === "yunnan") {
      setMapRegionId(tab);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenCityMap = (
    regionId: RegionId,
    dayNumber: number | "all" = "all"
  ) => {
    setMapReturnTab(activeTab === "map" ? "overview" : activeTab);
    setMapRegionId(regionId);
    setMapRequest(null);
    setMapDayTarget({ dayNumber, seq: Date.now() });
    setActiveTab("map");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenPlacesImport = () => {
    setAutoOpenImport(true);
    setActiveTab("places");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navItems: { id: TabId; label: string }[] = [
    { id: "overview", label: "Explore" },
    { id: "map", label: "Map" },
    { id: "chengdu", label: "Chengdu (3n)" },
    { id: "chongqing", label: "Chongqing (3n)" },
    { id: "yunnan", label: "Yunnan (5n)" },
    { id: "places", label: `Places (${savedPlaces.length})` },
    { id: "bookings", label: "Bookings" },
    { id: "thailand", label: "Thailand" },
  ];

  const activeRegion = chinaItineraryData.regions.find(
    (r) => r.id === activeTab
  );
  const activeRegionDays = activeRegion
    ? chinaItineraryData.days.filter((d) => d.regionId === activeRegion.id)
    : [];

  const mapRegion =
    chinaItineraryData.regions.find((r) => r.id === mapRegionId) ||
    chinaItineraryData.regions[0];
  const mapRegionDays = chinaItineraryData.days.filter(
    (d) => d.regionId === mapRegion.id
  );
  const hideFloatingDock = activeTab === "map";

  return (
    <div className="min-h-dvh overflow-x-clip bg-[var(--it-bg)] pb-24 text-[var(--it-ink)] selection:bg-[var(--it-accent)] selection:text-[var(--it-accent-fg)]">
      {/* Uncluttered Sticky Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-[var(--it-border)] bg-[var(--it-bg)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-5 lg:px-6">
          <div className="min-w-0 flex-1">
            <FadeScrollTrack showIndicator={false}>
              <MorphTabs
                layoutId="top-phase-tabs"
                tone="lime"
                activeId={activeTab}
                onChange={handleTabSelect}
                items={navItems}
              />
            </FadeScrollTrack>
          </div>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search spots and Chinese names"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
          >
            <FiSearch className="h-4 w-4" />
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-3 pt-4 sm:px-5 lg:px-6">
        {activeTab === "overview" ? (
          <OverviewHub
            onSelectTab={handleTabSelect}
            onOpenDetail={setDetailTarget}
            visitedIds={visitedIds}
            checkedIds={checkedIds}
            onToggleCheck={handleToggleChecklist}
          />
        ) : null}

        {activeTab === "map" ? (
          <CityMapView
            region={mapRegion}
            days={mapRegionDays}
            onOpenDetail={setDetailTarget}
            visitedIds={visitedIds}
            savedPlaces={savedPlaces}
            focusedSavedId={mapRequest?.placeId || null}
            dayRequest={mapDayTarget}
            fullScreen
            onClose={() => setActiveTab(mapReturnTab === "map" ? "overview" : mapReturnTab)}
            onSwitchRegion={(nextReg) => {
              setMapRegionId(nextReg);
              setMapRequest(null);
              setMapDayTarget({ dayNumber: "all", seq: Date.now() });
            }}
            onOpenWaiter={() => setWaiterOpen(true)}
          />
        ) : null}

        {activeRegion ? (
          <CityLegView
            key={activeRegion.id}
            region={activeRegion}
            days={activeRegionDays}
            onOpenDetail={setDetailTarget}
            visitedIds={visitedIds}
            onOpenMap={handleOpenCityMap}
          />
        ) : null}

        {activeTab === "places" ? (
          <SavedPlacesPageView
            places={savedPlaces}
            storageMode={storageMode}
            autoOpenImport={autoOpenImport}
            onImportConsumed={() => setAutoOpenImport(false)}
            onAddPlaces={handleAddSavedPlaces}
            onOpenDetail={setDetailTarget}
          />
        ) : null}

        {activeTab === "bookings" ? (
          <BookingsPageView
            checkedIds={checkedIds}
            onToggleCheck={handleToggleChecklist}
          />
        ) : null}

        {activeTab === "thailand" ? <ThailandPlaceholderView /> : null}
      </main>

      {/* Compact Floating Bottom-Right Actions (hidden during full-screen map) */}
      {!hideFloatingDock ? (
        <div className="fixed bottom-4 right-3 z-40 flex items-center gap-2 sm:right-5">
        <button
          type="button"
          onClick={handleOpenPlacesImport}
          aria-label="Add TikTok or Instagram spot link"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--it-border)] bg-[var(--it-ink)] px-3.5 text-xs font-semibold text-white shadow-sm hover:opacity-95"
        >
          {activeTab === "places" ? (
            <FiPlus className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <FiBookmark className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>Save Link</span>
          {savedPlaces.length > 0 ? (
            <span className="rounded-full bg-white/15 px-1.5 py-0.5 text-[10px]">
              {savedPlaces.length}
            </span>
          ) : null}
        </button>

        <button
          type="button"
          onClick={() => setWaiterOpen(true)}
          aria-label="Open No-Pork Waiter Card"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--it-accent)] px-3.5 text-xs font-semibold text-[var(--it-accent-fg)] shadow-sm hover:opacity-95"
        >
          <FiMessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Waiter Card</span>
          <span className="sm:hidden">清真</span>
        </button>
        </div>
      ) : null}

      <SpotDetailSheet
        target={detailTarget}
        onClose={() => setDetailTarget(null)}
        visited={
          detailTarget?.kind === "step"
            ? visitedIds.includes(detailTarget.item.id)
            : false
        }
        onToggleVisited={handleToggleVisited}
        onViewSavedOnMap={handleViewSavedOnMap}
        onUpdateSavedRegion={handleUpdatePlaceRegion}
        onDeleteSavedPlace={handleDeleteSavedPlace}
      />
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectTarget={setDetailTarget}
      />
      <WaiterCardModal
        open={waiterOpen}
        onClose={() => setWaiterOpen(false)}
      />
    </div>
  );
}
