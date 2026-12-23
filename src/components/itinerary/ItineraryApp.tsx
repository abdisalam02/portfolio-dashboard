"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import {
  LuBookmark,
  LuCalendarDays,
  LuCompass,
  LuMap,
  LuMessageSquare,
  LuSearch,
} from "react-icons/lu";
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

const CityMapView = dynamic(() => import("./CityMapView"), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 z-40 flex h-dvh items-center justify-center bg-[var(--it-bg)] text-xs font-medium text-[var(--it-muted)]">
      Loading map...
    </div>
  ),
});

const VISITED_KEY = "ag_china_visited_v1";

type StorageMode = "supabase" | "local-repo" | "upstash" | "browser-only";
type ActiveCity = "chengdu" | "chongqing" | "yunnan" | "thailand";

const CITY_TABS: { id: ActiveCity; label: string }[] = [
  { id: "chengdu", label: "Chengdu" },
  { id: "chongqing", label: "Chongqing" },
  { id: "yunnan", label: "Yunnan" },
  { id: "thailand", label: "Krabi" },
];

/**
 * Mobile-first editorial travel shell at /itinerary.
 * Top bar: City switcher + Halal quick-card + Search (zero clipped labels at 375px).
 * Bottom bar: Explore | Map | Trip | Saved on frosted warm paper.
 */
export default function ItineraryApp() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [activeCity, setActiveCity] = useState<ActiveCity>("chengdu");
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
        localStorage.setItem(
          SAVED_PLACES_DELETED_KEY,
          JSON.stringify(deletedIds)
        );
      }
    } catch {
      // Ignore storage errors
    }
  };

  const handleAddSavedPlaces = async (newPlaces: SavedReelPlace[]) => {
    const deletedIds: string[] = (() => {
      try {
        return JSON.parse(
          localStorage.getItem(SAVED_PLACES_DELETED_KEY) || "[]"
        );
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
      setActiveCity("thailand");
      setActiveTab("thailand");
      return;
    }
    setMapReturnTab(activeTab === "map" ? "places" : activeTab);
    setActiveCity(place.regionId);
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
    } else if (
      tab === "chengdu" ||
      tab === "chongqing" ||
      tab === "yunnan" ||
      tab === "thailand"
    ) {
      setActiveCity(tab);
      if (tab !== "thailand") {
        setMapRegionId(tab);
      }
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCitySwitch = (city: ActiveCity) => {
    setActiveCity(city);
    if (city !== "thailand") {
      setMapRegionId(city);
    }
    setActiveTab(city);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenCityMap = (
    regionId: RegionId,
    dayNumber: number | "all" = "all"
  ) => {
    setMapReturnTab(activeTab === "map" ? "overview" : activeTab);
    setActiveCity(regionId);
    setMapRegionId(regionId);
    setMapRequest(null);
    setMapDayTarget({ dayNumber, seq: Date.now() });
    setActiveTab("map");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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

  const isOnTripTab =
    activeTab === "chengdu" ||
    activeTab === "chongqing" ||
    activeTab === "yunnan" ||
    activeTab === "thailand";

  return (
    <div className="min-h-dvh overflow-x-clip bg-[var(--it-bg)] text-[var(--it-ink)] selection:bg-[var(--it-accent)] selection:text-[var(--it-accent-fg)]">
      {/* Top Bar: Unclipped City Switcher + Halal Quick Card + Search */}
      {activeTab !== "map" ? (
        <header className="sticky top-0 z-30 border-b border-[var(--it-border)] bg-[#F7F4EF]/95 backdrop-blur-md"> {/* design-ok */}
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-1.5 px-2.5 py-2 sm:px-5 lg:px-6">
            <nav
              aria-label="Destination switcher"
              className="itinerary-scroll-hide flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto"
            >
              {CITY_TABS.map((city) => {
                const isSelected = isOnTripTab && activeCity === city.id;
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => handleCitySwitch(city.id)}
                    className={`relative shrink-0 rounded-full px-2 py-1.5 text-[12px] font-medium transition-colors sm:px-3.5 sm:text-[13px] ${
                      isSelected
                        ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                        : "text-[var(--it-muted)] hover:bg-[var(--it-soft)] hover:text-[var(--it-ink)]"
                    }`}
                  >
                    {city.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => setWaiterOpen(true)}
                aria-label="Open No-Pork Halal Waiter Card"
                className="inline-flex h-8 items-center gap-1 rounded-full border border-[var(--it-terra)]/25 bg-[var(--it-terra-soft)] px-2 text-[11px] font-semibold text-[var(--it-terra)] transition-colors hover:bg-[var(--it-terra)] hover:text-white"
              >
                <LuMessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span>清真</span>
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search spots and Chinese names"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)] transition-colors hover:bg-[var(--it-soft)]"
              >
                <LuSearch className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </header>
      ) : null}

      <main className={activeTab === "map" ? "" : "mx-auto max-w-7xl px-3 pb-28 pt-3.5 sm:px-5 lg:px-6"}>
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
            onClose={() =>
              setActiveTab(mapReturnTab === "map" ? "overview" : mapReturnTab)
            }
            onSwitchRegion={(nextReg) => {
              setActiveCity(nextReg);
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

      {/* Fixed Frosted-Warm Bottom Navigation Bar (Explore | Map | Trip | Saved) */}
      {activeTab !== "map" ? (
        <nav
          aria-label="Primary itinerary navigation"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--it-border)] bg-[#FCFBF8]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md" /* design-ok */
        >
          <div className="mx-auto grid max-w-xl grid-cols-4 px-2 py-1.5">
            {[
              {
                id: "overview" as const,
                label: "Explore",
                active: activeTab === "overview" || activeTab === "bookings",
                icon: LuCompass,
                onClick: () => handleTabSelect("overview"),
              },
              {
                id: "map" as const,
                label: "Map",
                active: false,
                icon: LuMap,
                onClick: () => handleTabSelect("map"),
              },
              {
                id: "trip" as const,
                label: "Trip",
                active: isOnTripTab,
                icon: LuCalendarDays,
                onClick: () => handleTabSelect(activeCity),
              },
              {
                id: "places" as const,
                label: "Saved",
                active: activeTab === "places",
                icon: LuBookmark,
                onClick: () => handleTabSelect("places"),
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onClick}
                  aria-current={item.active ? "page" : undefined}
                  className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-[12px] text-[11px] font-medium transition-colors ${
                    item.active
                      ? "text-[var(--it-accent)]"
                      : "text-[var(--it-muted)] hover:text-[var(--it-ink)]"
                  }`}
                >
                  <span className="relative flex h-6 w-10 items-center justify-center rounded-full">
                    {item.active ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[var(--it-accent)]/12"
                      />
                    ) : null}
                    <Icon
                      className={`relative h-[18px] w-[18px] ${item.active ? "stroke-[2.2]" : "stroke-[1.75]"}`}
                      aria-hidden="true"
                    />
                    {item.id === "places" && savedPlaces.length > 0 ? (
                      <span className="absolute right-1.5 top-0.5 h-1.5 w-1.5 rounded-full bg-[var(--it-terra)]" />
                    ) : null}
                  </span>
                  <span className={item.active ? "font-semibold" : ""}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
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
