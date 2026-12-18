"use client";

import { useState, useEffect, useMemo } from "react";
import {
  FiAlertTriangle,
  FiCheck,
  FiCheckCircle,
  FiChevronDown,
  FiChevronUp,
  FiClock,
  FiCopy,
  FiCreditCard,
  FiExternalLink,
  FiFileText,
  FiHome,
  FiMapPin,
  FiShield,
  FiSmartphone,
} from "react-icons/fi";
import { MdFlight, MdTrain } from "react-icons/md";
import {
  BookingCategory,
  BookingDeadline,
  BookingStatus,
  chinaItineraryData,
} from "@/data/chinaItineraryData";
import {
  CHECKLIST_STORAGE_KEY,
  TRIP_CHECKLIST_ITEMS,
} from "@/data/tripChecklist";
import ItineraryImage from "./ItineraryImage";
import CopyChineseChip from "./CopyChineseChip";
import FadeScrollTrack from "./skiper/FadeScrollTrack";
import MinimalExpandCard from "./skiper/MinimalExpandCard";
import MorphTabs from "./skiper/MorphTabs";

type BookingsSubTab = "deadlines" | "twov" | "checklist";
type CategoryFilter = "all" | "alarm-required" | BookingCategory;

interface BookingEdit {
  status: BookingStatus;
  bookingRef: string;
}

const DEADLINES_KEY = "ag_china_deadlines_v1";

const PHOTO_CREDITS = [
  {
    label: "Chengdu Taikoo Li & Global Center",
    author: "Baycrest / Supercarwaar (CC BY-SA)",
    href: "https://commons.wikimedia.org/wiki/File:Sino-Ocean_Taikoo_Li_Chengdu.jpg",
  },
  {
    label: "Chengdu Pandas, Zhongshuge & Dujiangyan",
    author: "Hyjk2000 / KangTyngrwey / Yumeto (CC BY / CC BY-SA)",
    href: "https://commons.wikimedia.org/wiki/File:Chengdu_pandas_eating.jpg",
  },
  {
    label: "Chongqing Hongyadong, Luohan, Liziba & Wulong",
    author: "Youyiy33 / Ecelan / Chen Hualin / Dbbrummel (CC BY-SA)",
    href: "https://commons.wikimedia.org/wiki/File:Hongyadong_in_Chongqing.jpg",
  },
  {
    label: "Yunnan Lijiang, Jade Dragon, TLG & Shuhe",
    author: "CEphoto Uwe Aranas / Gisling (CC BY / CC BY-SA)",
    href: "https://commons.wikimedia.org/wiki/File:Lijiang_Yunnan_Black-Dragon-Pool-01.jpg",
  },
  {
    label: "Krabi Coast",
    author: "kallerna (CC BY-SA 3.0)",
    href: "https://commons.wikimedia.org/wiki/File:Railay_Beach_5.jpg",
  },
];

function PrepIcon({ icon }: { icon: string }) {
  if (icon === "card") return <FiCreditCard className="h-5 w-5" aria-hidden="true" />;
  if (icon === "file") return <FiFileText className="h-5 w-5" aria-hidden="true" />;
  if (icon === "home") return <FiHome className="h-5 w-5" aria-hidden="true" />;
  if (icon === "phone") return <FiSmartphone className="h-5 w-5" aria-hidden="true" />;
  if (icon === "train") return <MdTrain className="h-5 w-5" aria-hidden="true" />;
  if (icon === "shield" || icon === "battery") return <FiShield className="h-5 w-5" aria-hidden="true" />;
  return <FiMapPin className="h-5 w-5" aria-hidden="true" />;
}

function StatusBadge({ status }: { status: BookingStatus }) {
  if (status === "booked") {
    return (
      <span className="rounded-full bg-[var(--it-accent)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--it-accent-fg)]">
        Booked
      </span>
    );
  }
  if (status === "alarm-required") {
    return (
      <span className="rounded-full bg-[#FCEEE8] px-2.5 py-0.5 text-[11px] font-medium text-[#B94122]">
        Set Alarm
      </span>
    );
  }
  return (
    <span className="rounded-full bg-[var(--it-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--it-accent-deep)]">
      To Book
    </span>
  );
}

interface BookingsPageViewProps {
  checkedIds?: string[];
  onToggleCheck?: (id: string) => void;
}

/**
 * Full-page Wada #077 Bookings, Hotels, Visa/TDAC, Pacing Alerts & Readiness hub.
 */
export default function BookingsPageView({
  checkedIds: externalCheckedIds,
  onToggleCheck: externalToggleCheck,
}: BookingsPageViewProps = {}) {
  const { bookByDeadlines, twovTracker, pacingAlerts, meta } = chinaItineraryData;
  const [subTab, setSubTab] = useState<BookingsSubTab>("deadlines");
  const [catFilter, setCatFilter] = useState<CategoryFilter>("all");
  const [edits, setEdits] = useState<Record<string, BookingEdit>>({});
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [localCheckedIds, setLocalCheckedIds] = useState<string[]>([]);
  const [rmbInput, setRmbInput] = useState("100");
  const [creditsOpen, setCreditsOpen] = useState(false);

  const checkedIds = externalCheckedIds ?? localCheckedIds;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(DEADLINES_KEY);
      if (raw) setEdits(JSON.parse(raw));
      if (!externalCheckedIds) {
        const rawChk = localStorage.getItem(CHECKLIST_STORAGE_KEY);
        if (rawChk) setLocalCheckedIds(JSON.parse(rawChk));
      }
    } catch {
      // Ignore storage read errors
    }
  }, [externalCheckedIds]);

  const updateDeadline = (item: BookingDeadline, patch: Partial<BookingEdit>) => {
    setEdits((prev) => {
      const cur = prev[item.id] || {
        status: item.status,
        bookingRef: item.bookingRef || "",
      };
      const next = { ...prev, [item.id]: { ...cur, ...patch } };
      try {
        localStorage.setItem(DEADLINES_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const toggleChecklist = (id: string) => {
    if (externalToggleCheck) {
      externalToggleCheck(id);
      return;
    }
    setLocalCheckedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id];
      try {
        localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Ignore clipboard fallback
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1500);
  };

  const filteredDeadlines = useMemo(() => {
    return bookByDeadlines.filter((d) => {
      const st = edits[d.id]?.status || d.status;
      if (catFilter === "all") return true;
      if (catFilter === "alarm-required") return st === "alarm-required";
      return d.category === catFilter;
    });
  }, [bookByDeadlines, catFilter, edits]);

  const bookedCount = bookByDeadlines.filter(
    (d) => (edits[d.id]?.status || d.status) === "booked"
  ).length;
  const hotelCount = bookByDeadlines.filter((d) => d.category === "hotel").length;

  const rmbVal = Math.max(0, Number.parseFloat(rmbInput) || 0);
  const nokTotal = Math.round(rmbVal * meta.fxRateCnyToNok);
  const nokSplit = Math.round(nokTotal / 2);

  return (
    <div className="space-y-5">
      {/* Header Showcase */}
      <section className="rounded-[20px] bg-[var(--it-ink)] p-3 text-white sm:p-5">
        <div className="relative overflow-hidden rounded-[20px] bg-black/25">
          <ItineraryImage
            src="/itinerary/images/chengdu-taikooli-2.jpg"
            alt="China Bookings and Hotels"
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
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-2 sm:left-6 sm:right-6">
            <div>
              <p className="inline-block rounded-full bg-[var(--it-accent)] px-2.5 py-0.5 text-xs font-medium text-[var(--it-accent-fg)]">
                {bookedCount}/{bookByDeadlines.length} Booked /{" "}
                {TRIP_CHECKLIST_ITEMS.filter((i) => checkedIds.includes(i.id)).length}/
                {TRIP_CHECKLIST_ITEMS.length} Prep Done
              </p>
              <h1 className="mt-1.5 text-2xl font-semibold text-white sm:text-4xl">
                Bookings, Hotels &amp; Entry Checks
              </h1>
            </div>
          </div>
        </div>

        <div className="mt-3 min-w-0">
          <FadeScrollTrack showIndicator={false}>
            <MorphTabs
              layoutId="bookings-subtabs"
              tone="lime"
              activeId={subTab}
              onChange={(id) => {
                setSubTab(id);
                setExpandedId(null);
              }}
              items={[
                { id: "deadlines", label: `Book-By (${bookByDeadlines.length})` },
                { id: "twov", label: `Visa & Alerts (${pacingAlerts.length})` },
                { id: "checklist", label: "Checklist & RMB" },
              ]}
            />
          </FadeScrollTrack>
        </div>
      </section>

      {/* TAB 1: BOOK-BY DEADLINES (FLIGHTS, 5 HOTELS, TRAINS, TICKETS) */}
      {subTab === "deadlines" ? (
        <section className="min-w-0 space-y-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "all", label: "All" },
                { id: "alarm-required", label: "Alarms" },
                { id: "hotel", label: `Hotels (${hotelCount})` },
                { id: "flight", label: "Flights" },
                { id: "train", label: "Trains" },
                { id: "ticket", label: "Tickets" },
              ] as const
            ).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCatFilter(c.id)}
                className={`min-h-[34px] rounded-full px-3 text-xs font-medium transition-colors ${
                  catFilter === c.id
                    ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                    : "border border-[var(--it-border)] bg-[var(--it-surface)] text-[var(--it-muted)] hover:text-[var(--it-ink)]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="min-w-0 space-y-2.5">
            {filteredDeadlines.map((item) => {
              const cur = edits[item.id] || {
                status: item.status,
                bookingRef: item.bookingRef || "",
              };
              const isOpen = expandedId === item.id;

              return (
                <MinimalExpandCard
                  key={item.id}
                  expanded={isOpen}
                  onToggle={() => setExpandedId(isOpen ? null : item.id)}
                  header={
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={item.coverImage}
                        alt={item.item}
                        className="h-14 w-14 shrink-0 rounded-[12px] bg-[var(--it-track)] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <StatusBadge status={cur.status} />
                          <span className="rounded-full bg-[var(--it-bg)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--it-muted)]">
                            {item.bookByDate}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-sm font-semibold text-[var(--it-ink)]">
                          {item.item}
                        </p>
                        <p className="truncate text-xs text-[var(--it-muted)]">
                          {item.tripDate} / {item.estNok}
                        </p>
                      </div>
                    </div>
                  }
                >
                  <div className="min-w-0 space-y-3">
                    <div className="grid min-w-0 gap-2 rounded-[14px] bg-[var(--it-bg)] p-3 text-xs sm:grid-cols-3">
                      <div className="min-w-0">
                        <p className="text-[11px] text-[var(--it-muted)]">Best Platform</p>
                        <p className="break-words font-medium text-[var(--it-ink)]">
                          {item.bestPlatform}
                        </p>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] text-[var(--it-muted)]">Est. Cost</p>
                        <p className="break-words font-medium text-[var(--it-ink)]">
                          {item.estNok} ({item.costBasis})
                        </p>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] text-[var(--it-muted)]">Booking Ref</p>
                        {cur.bookingRef ? (
                          <button
                            type="button"
                            onClick={() => copyText(item.id, cur.bookingRef)}
                            className="inline-flex max-w-full items-center gap-1 font-medium text-[var(--it-ink)]"
                          >
                            <span className="truncate">{cur.bookingRef}</span>
                            {copiedId === item.id ? (
                              <FiCheck className="h-3 w-3 shrink-0 text-[var(--it-accent-deep)]" />
                            ) : (
                              <FiCopy className="h-3 w-3 shrink-0 text-[var(--it-muted)]" />
                            )}
                          </button>
                        ) : (
                          <span className="text-[var(--it-muted)]">Not entered yet</span>
                        )}
                      </div>
                    </div>

                    <p className="break-words text-xs leading-relaxed text-[var(--it-muted)]">
                      {item.criticalNote}
                    </p>

                    <div className="grid min-w-0 gap-2 border-t border-[var(--it-border)] pt-3 sm:grid-cols-2">
                      <select
                        value={cur.status}
                        onChange={(e) =>
                          updateDeadline(item, {
                            status: e.target.value as BookingStatus,
                          })
                        }
                        className="min-h-[38px] w-full min-w-0 rounded-[10px] border border-[var(--it-border)] bg-[var(--it-bg)] px-2.5 text-xs font-medium text-[var(--it-ink)]"
                      >
                        <option value="to-book">To Book</option>
                        <option value="alarm-required">Set Alarm</option>
                        <option value="booked">Booked</option>
                      </select>
                      <input
                        type="text"
                        value={cur.bookingRef}
                        onChange={(e) =>
                          updateDeadline(item, { bookingRef: e.target.value })
                        }
                        placeholder="Add PNR / confirmation code"
                        className="min-h-[38px] w-full min-w-0 rounded-[10px] border border-[var(--it-border)] bg-[var(--it-bg)] px-2.5 text-xs text-[var(--it-ink)]"
                      />
                    </div>
                  </div>
                </MinimalExpandCard>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* TAB 2: 240H TWOV & PACING ALERTS */}
      {subTab === "twov" ? (
        <section className="space-y-4">
          <div className="rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-[var(--it-accent-deep)]">
                  CHINA 30-DAY VISA-FREE &amp; THAILAND TDAC
                </p>
                <h2 className="mt-0.5 text-xl font-semibold text-[var(--it-ink)]">
                  {twovTracker.entryPort} to {twovTracker.exitPort}
                </h2>
              </div>
              <span className="rounded-full bg-[var(--it-accent)] px-3 py-1 text-xs font-semibold text-[var(--it-accent-fg)]">
                30d Visa-Free (NO)
              </span>
            </div>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-4">
              <div className="rounded-[14px] bg-[var(--it-bg)] p-3.5">
                <p className="text-[11px] text-[var(--it-muted)]">1. Land (TFU)</p>
                <p className="mt-1 text-xs font-semibold text-[var(--it-ink)]">
                  {twovTracker.entryDateTime}
                </p>
              </div>
              <div className="rounded-[14px] bg-[var(--it-bg)] p-3.5">
                <p className="text-[11px] text-[var(--it-muted)]">2. Clock Starts</p>
                <p className="mt-1 text-xs font-semibold text-[var(--it-ink)]">
                  {twovTracker.clockStart}
                </p>
              </div>
              <div className="rounded-[14px] bg-[var(--it-soft)] p-3.5">
                <p className="text-[11px] text-[var(--it-accent-deep)]">3. Exit Flight (KMG)</p>
                <p className="mt-1 text-xs font-semibold text-[var(--it-ink)]">
                  {twovTracker.exitFlightTarget}
                </p>
              </div>
              <div className="rounded-[14px] bg-[#FCEEE8] p-3.5">
                <p className="text-[11px] text-[#B94122]">4. Hard Deadline</p>
                <p className="mt-1 text-xs font-semibold text-[var(--it-ink)]">
                  {twovTracker.hardExitDeadline}
                </p>
              </div>
            </div>

            <ul className="mt-4 space-y-1.5 text-xs text-[var(--it-muted)]">
              {twovTracker.checklist.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <FiCheckCircle
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--it-accent-deep)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            {pacingAlerts.map((alert) => (
              <div
                key={alert.id}
                className="rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] p-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      alert.severity === "critical"
                        ? "bg-[#FCEEE8] text-[#B94122]"
                        : "bg-[var(--it-soft)] text-[var(--it-accent-deep)]"
                    }`}
                  >
                    <FiAlertTriangle className="h-3 w-3" aria-hidden="true" />
                    {alert.dayRef}
                  </span>
                </div>
                <h3 className="mt-2 text-sm font-semibold text-[var(--it-ink)]">
                  {alert.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--it-muted)]">{alert.detail}</p>
                <p className="mt-2 rounded-[12px] bg-[var(--it-soft)] px-3 py-2 text-xs font-medium text-[var(--it-ink)]">
                  Fix applied: {alert.fixApplied}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* TAB 3: CHECKLIST & RMB CONVERTER */}
      {subTab === "checklist" ? (
        <section className="min-w-0 space-y-5">
          <div className="grid min-w-0 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {TRIP_CHECKLIST_ITEMS.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className={`flex w-full min-w-0 items-start gap-3 overflow-hidden rounded-[20px] border p-4 text-left transition-colors ${
                    checked
                      ? "border-[var(--it-accent)] bg-[var(--it-soft)]"
                      : "border-[var(--it-border)] bg-[var(--it-surface)] hover:border-[var(--it-ink)]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleChecklist(item.id)}
                    aria-pressed={checked}
                    aria-label={`Mark ${item.title} ${checked ? "incomplete" : "done"}`}
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] ${
                      checked
                        ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                        : "bg-[var(--it-bg)] text-[var(--it-ink)]"
                    }`}
                  >
                    {checked ? (
                      <FiCheck className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <PrepIcon icon={item.icon} />
                    )}
                  </button>
                  <div className="min-w-0 flex-1 break-words">
                    <button
                      type="button"
                      onClick={() => toggleChecklist(item.id)}
                      className="block w-full text-left"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <p
                          className={`text-sm font-semibold ${
                            checked ? "text-[var(--it-accent-deep)] line-through" : "text-[var(--it-ink)]"
                          }`}
                        >
                          {item.title}
                        </p>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                            checked
                              ? "bg-[var(--it-surface)] text-[var(--it-accent-deep)]"
                              : item.urgent
                                ? "bg-[#FCEEE8] text-[#B94122]"
                                : "bg-[var(--it-bg)] text-[var(--it-muted)]"
                          }`}
                        >
                          {checked ? "Done" : item.dueLabel}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--it-muted)]">
                        {item.note}
                      </p>
                    </button>
                    {item.linkUrl ? (
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[var(--it-accent-deep)] underline-offset-2 hover:underline"
                      >
                        <span>{item.linkLabel || "Official portal"}</span>
                        <FiExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="min-w-0 overflow-hidden rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FiClock className="h-4 w-4 text-[var(--it-accent-deep)]" aria-hidden="true" />
                <h3 className="text-base font-semibold text-[var(--it-ink)]">
                  RMB to NOK Converter
                </h3>
              </div>
              <span className="text-xs text-[var(--it-muted)]">
                1 CNY = {meta.fxRateCnyToNok} NOK
              </span>
            </div>

            <div className="mt-3 grid min-w-0 gap-3 sm:grid-cols-3">
              <div className="flex min-w-0 items-center gap-2 rounded-[14px] border border-[var(--it-border)] bg-[var(--it-bg)] px-4 py-3">
                <span className="shrink-0 text-lg font-semibold text-[var(--it-muted)]">¥</span>
                <input
                  type="number"
                  inputMode="decimal"
                  value={rmbInput}
                  onChange={(e) => setRmbInput(e.target.value)}
                  className="min-w-0 w-full bg-transparent text-xl font-semibold text-[var(--it-ink)] outline-none"
                />
              </div>

              <div className="min-w-0 rounded-[14px] bg-[var(--it-bg)] p-3.5">
                <p className="text-[11px] text-[var(--it-muted)]">Total (NOK)</p>
                <p className="mt-0.5 text-xl font-semibold text-[var(--it-ink)]">
                  ~{nokTotal} kr
                </p>
              </div>

              <div className="min-w-0 rounded-[14px] bg-[var(--it-soft)] p-3.5">
                <p className="text-[11px] text-[var(--it-accent-deep)]">Split / 2 (Per Person)</p>
                <p className="mt-0.5 text-xl font-semibold text-[var(--it-ink)]">
                  ~{nokSplit} kr
                </p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {["20", "50", "68", "150", "300", "450"].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setRmbInput(preset)}
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    rmbInput === preset
                      ? "bg-[var(--it-accent)] text-[var(--it-accent-fg)]"
                      : "bg-[var(--it-soft)] text-[var(--it-ink)]"
                  }`}
                >
                  ¥{preset}
                </button>
              ))}
            </div>
          </div>

          <div className="min-w-0 overflow-hidden rounded-[20px] border border-[var(--it-border)] bg-[var(--it-surface)]">
            <button
              type="button"
              onClick={() => setCreditsOpen((v) => !v)}
              className="flex min-h-[44px] w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-medium text-[var(--it-muted)]"
            >
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <FiShield className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">Wikimedia Commons Photo Licences</span>
              </span>
              {creditsOpen ? <FiChevronUp className="shrink-0" /> : <FiChevronDown className="shrink-0" />}
            </button>
            {creditsOpen ? (
              <ul className="space-y-1 break-words border-t border-[var(--it-border)] px-4 py-3 text-[11px] text-[var(--it-muted)]">
                {PHOTO_CREDITS.map((c) => (
                  <li key={c.label} className="break-words">
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-[var(--it-ink)] underline"
                    >
                      {c.label}
                    </a>{" "}
                    <span>- {c.author}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ) : null}
    </div>
  );
}
