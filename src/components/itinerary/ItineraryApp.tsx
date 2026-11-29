"use client";

import { useState, useEffect } from "react";
import { FiMessageSquare, FiSearch } from "react-icons/fi";
import { chinaItineraryData, TabId } from "@/data/chinaItineraryData";
import OverviewHub from "./OverviewHub";
import CityLegView from "./CityLegView";
import ThailandPlaceholderView from "./ThailandPlaceholderView";
import BookingsPageView from "./BookingsPageView";
import SpotDetailSheet, { DetailTarget } from "./SpotDetailSheet";
import WaiterCardModal from "./WaiterCardModal";
import SearchModal from "./SearchModal";
import FadeScrollTrack from "./skiper/FadeScrollTrack";
import MorphTabs from "./skiper/MorphTabs";

const VISITED_KEY = "ag_china_visited_v1";

/**
 * Standalone Peacock Teal & Coral (Wada #247) travel app shell at /itinerary.
 * Top sticky navigation only (floating bottom nav dock removed).
 */
export default function ItineraryApp() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [detailTarget, setDetailTarget] = useState<DetailTarget>(null);
  const [waiterOpen, setWaiterOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [visitedIds, setVisitedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const savedVisited = localStorage.getItem(VISITED_KEY);
      if (savedVisited) {
        setVisitedIds(JSON.parse(savedVisited));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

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

  const handleTabSelect = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navItems: { id: TabId; label: string }[] = [
    { id: "overview", label: "Explore" },
    { id: "chengdu", label: "Chengdu (3n)" },
    { id: "chongqing", label: "Chongqing (3n)" },
    { id: "yunnan", label: "Yunnan (4n)" },
    { id: "bookings", label: "Bookings" },
    { id: "thailand", label: "Thailand" },
  ];

  const activeRegion = chinaItineraryData.regions.find(
    (r) => r.id === activeTab
  );
  const activeRegionDays = activeRegion
    ? chinaItineraryData.days.filter((d) => d.regionId === activeRegion.id)
    : [];

  return (
    <div className="min-h-dvh overflow-x-clip bg-[var(--it-bg)] pb-14 text-[var(--it-ink)] selection:bg-[var(--it-accent)] selection:text-[var(--it-accent-fg)]">
      {/* Single Clean Sticky Top Navigation (No Bottom Dock) */}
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

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search spots and Chinese names"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-ink)] hover:bg-[var(--it-soft)]"
            >
              <FiSearch className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setWaiterOpen(true)}
              aria-label="Open No-Pork Waiter Card"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[var(--it-accent)] px-3.5 text-xs font-semibold text-[var(--it-accent-fg)] hover:opacity-90"
            >
              <FiMessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Waiter Card</span>
              <span className="sm:hidden">清真</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-3 pt-4 sm:px-5 lg:px-6">
        {activeTab === "overview" ? (
          <OverviewHub
            onSelectTab={handleTabSelect}
            onOpenDetail={setDetailTarget}
            visitedIds={visitedIds}
          />
        ) : null}

        {activeRegion ? (
          <CityLegView
            key={activeRegion.id}
            region={activeRegion}
            days={activeRegionDays}
            onOpenDetail={setDetailTarget}
            visitedIds={visitedIds}
          />
        ) : null}

        {activeTab === "bookings" ? <BookingsPageView /> : null}

        {activeTab === "thailand" ? <ThailandPlaceholderView /> : null}
      </main>

      <SpotDetailSheet
        target={detailTarget}
        onClose={() => setDetailTarget(null)}
        visited={
          detailTarget?.kind === "step"
            ? visitedIds.includes(detailTarget.item.id)
            : false
        }
        onToggleVisited={handleToggleVisited}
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
