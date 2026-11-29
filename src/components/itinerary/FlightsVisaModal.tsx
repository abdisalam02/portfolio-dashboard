"use client";

import { useState, useEffect } from "react";
import {
  FiX,
  FiCheckCircle,
  FiAlertCircle,
  FiShield,
  FiChevronDown,
  FiChevronUp,
  FiCopy,
  FiCheck,
} from "react-icons/fi";
import { MdTrain, MdFlight } from "react-icons/md";
import {
  FLIGHT_LEGS,
  VISA_WINDOW,
  FlightLeg,
  YunnanPlanId,
} from "@/data/itineraryData";

interface FlightOverride {
  status: "Booked" | "To Book";
  airline: string;
  bookingRef: string;
}

interface FlightsVisaModalProps {
  open: boolean;
  onClose: () => void;
  yunnanPlan: YunnanPlanId;
  onChangeYunnanPlan: (plan: YunnanPlanId) => void;
}

type ModalTab = "flights" | "converter" | "checklist";

const STORAGE_KEY = "ag_itinerary_flights_v1";
const CHECKLIST_KEY = "ag_itinerary_checklist_v1";

const RMB_TO_NOK = 1.52;

const READINESS_ITEMS = [
  {
    id: "pay-apps",
    title: "Alipay + WeChat Pay linked to foreign Visa/Mastercard",
    note: "Verify both accounts with passport before flying so Metro QR and DiDi work on arrival.",
  },
  {
    id: "onward-ticket",
    title: "Printed + offline PDF of Kunming (KMG) to Thailand ticket",
    note: "Required at Chengdu TFU 240h visa-free counter alongside first-night hotel confirmation.",
  },
  {
    id: "maps-esim",
    title: "Install Amap (高德地图) + travel eSIM / roaming data",
    note: "Amap works accurately inside China; Trip.com eSIMs bypass the firewall.",
  },
  {
    id: "rail-15d",
    title: "Book bullet trains 15 days before departure",
    note: "Chengdu East -> Chongqing, Chongqing East -> Wulong, and Yunnan -> Kunming.",
  },
  {
    id: "shows-cables",
    title: "Reserve Chongqing 1949 Theatre & Spruce Meadow Cable Car",
    note: "Book 1949 Zone A/B seats early; Jade Dragon tickets open the evening prior.",
  },
  {
    id: "waiter-offline",
    title: "Screenshot Waiter Card & hotel Chinese addresses",
    note: "Handy in underground metro corridors or remote mountain stretches near Tiger Leaping Gorge.",
  },
];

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
    label: "Yunnan Lijiang, Jade Dragon, TLG & Dali",
    author: "CEphoto Uwe Aranas / Gisling / ShuQizhe (CC BY / CC BY-SA)",
    href: "https://commons.wikimedia.org/wiki/File:Lijiang_Yunnan_Black-Dragon-Pool-01.jpg",
  },
  {
    label: "Krabi Coast",
    author: "kallerna (CC BY-SA 3.0)",
    href: "https://commons.wikimedia.org/wiki/File:Railay_Beach_5.jpg",
  },
];

/**
 * Boarding-pass Flights & 240h Visa Tracker, Offline RMB/NOK Converter,
 * and China Readiness Checklist modal.
 */
export default function FlightsVisaModal({
  open,
  onClose,
  yunnanPlan,
  onChangeYunnanPlan,
}: FlightsVisaModalProps) {
  const [tab, setTab] = useState<ModalTab>("flights");
  const [overrides, setOverrides] = useState<Record<string, FlightOverride>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [creditsOpen, setCreditsOpen] = useState(false);
  const [rmbInput, setRmbInput] = useState("100");
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setOverrides(JSON.parse(raw));
      const rawChk = localStorage.getItem(CHECKLIST_KEY);
      if (rawChk) setCheckedIds(JSON.parse(rawChk));
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const updateOverride = (leg: FlightLeg, patch: Partial<FlightOverride>) => {
    setOverrides((prev) => {
      const current: FlightOverride = prev[leg.id] || {
        status: leg.status,
        airline: leg.defaultAirline,
        bookingRef: leg.defaultRef,
      };
      const next = {
        ...prev,
        [leg.id]: { ...current, ...patch },
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore write error
      }
      return next;
    });
  };

  const copyPnr = async (id: string, ref: string) => {
    try {
      await navigator.clipboard.writeText(ref);
    } catch {
      // Ignore clipboard fallback
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1500);
  };

  const toggleChecklist = (id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem(CHECKLIST_KEY, JSON.stringify(next));
      } catch {
        // Ignore write error
      }
      return next;
    });
  };

  const rmbVal = Math.max(0, Number.parseFloat(rmbInput) || 0);
  const nokTotal = Math.round(rmbVal * RMB_TO_NOK);
  const nokSplit = Math.round(nokTotal / 2);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Flights, Visa, RMB Converter and Checklist"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#111113]/70 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-[20px] bg-[#FAFAFA] p-4 text-[#111113] sm:rounded-[20px] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#111113]/10 pb-3.5">
          <div>
            <p
              className="text-[11px] font-semibold text-[#71717A]"
              style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
            >
              TRAVEL TOOLKIT
            </p>
            <h2 className="text-xl font-bold text-[#111113]">
              Flights, 240h Visa &amp; RMB
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close toolkit"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F0F0F2] text-[#111113] hover:bg-[#E4E4E7]"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        {/* 3-Tab Switcher */}
        <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#EFEFEF] p-1">
          {(
            [
              { id: "flights", label: "Flights & Visa" },
              { id: "converter", label: "RMB / NOK" },
              {
                id: "checklist",
                label: `Checklist (${checkedIds.length}/${READINESS_ITEMS.length})`,
              },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`min-h-[34px] rounded-full px-3.5 text-xs font-semibold transition-colors ${
                tab === item.id
                  ? "bg-white text-[#111113]"
                  : "text-[#71717A] hover:text-[#111113]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* TAB 1: FLIGHTS & 240H VISA */}
        {tab === "flights" ? (
          <div className="mt-4 space-y-4">
            <div className="rounded-[20px] bg-[#111113] p-4 text-white sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold">{VISA_WINDOW.scheme}</p>
                <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#111113]">
                  Exit Fri Jan 22
                </span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                <div className="rounded-[12px] bg-white/10 p-2.5 text-xs">
                  <p className="text-[10px] text-white/60">Entry TFU</p>
                  <p
                    className="mt-0.5 font-semibold"
                    style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
                  >
                    {VISA_WINDOW.entryTime}
                  </p>
                </div>
                <div className="rounded-[12px] bg-white/10 p-2.5 text-xs">
                  <p className="text-[10px] text-white/60">Clock Starts</p>
                  <p
                    className="mt-0.5 font-semibold"
                    style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
                  >
                    {VISA_WINDOW.clockStart}
                  </p>
                </div>
                <div className="rounded-[12px] bg-[#7F1D1D]/55 p-2.5 text-xs">
                  <p className="text-[10px] text-white/80">Hard Exit</p>
                  <p
                    className="mt-0.5 font-semibold"
                    style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
                  >
                    {VISA_WINDOW.hardDeadline}
                  </p>
                </div>
              </div>

              <p className="mt-2.5 text-xs text-[#86EFAC]">
                {VISA_WINDOW.planAExitNote}
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-white/75">
                {VISA_WINDOW.zeroLicenseRule}
              </p>
            </div>

            {/* Boarding-Pass Flight & Rail Cards */}
            <div className="space-y-2.5">
              {FLIGHT_LEGS.map((leg) => {
                const state = overrides[leg.id] || {
                  status: leg.status,
                  airline: leg.defaultAirline,
                  bookingRef: leg.defaultRef,
                };
                const isEditing = editingId === leg.id;
                const dateText = leg.dateLabel;

                return (
                  <div
                    key={leg.id}
                    className="rounded-[16px] border border-[#111113]/10 bg-white p-4"
                  >
                    {/* Boarding-Pass Code Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="text-lg font-extrabold text-[#111113]"
                          style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
                        >
                          {leg.originCode}
                        </span>
                        <span className="flex items-center gap-1 text-[#71717A]">
                          <span className="h-px w-4 bg-[#111113]/20" />
                          {leg.mode === "train" ? (
                            <MdTrain className="h-4 w-4 text-[#111113]" aria-hidden="true" />
                          ) : (
                            <MdFlight className="h-4 w-4 text-[#111113]" aria-hidden="true" />
                          )}
                          <span className="h-px w-4 bg-[#111113]/20" />
                        </span>
                        <span
                          className="text-lg font-extrabold text-[#111113]"
                          style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
                        >
                          {leg.destCode}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            state.status === "Booked"
                              ? "bg-[#DCFCE7] text-[#15803D]"
                              : "bg-[#FEE2E2] text-[#B91C1C]"
                          }`}
                        >
                          {state.status === "Booked" ? (
                            <FiCheckCircle className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <FiAlertCircle className="h-3 w-3" aria-hidden="true" />
                          )}
                          {state.status}
                        </span>
                        <button
                          type="button"
                          onClick={() => setEditingId(isEditing ? null : leg.id)}
                          className="rounded-full bg-[#F0F0F2] px-3 py-1 text-xs font-semibold text-[#111113] hover:bg-[#E4E4E7]"
                        >
                          {isEditing ? "Done" : "Edit"}
                        </button>
                      </div>
                    </div>

                    <p className="mt-1.5 text-xs font-semibold text-[#111113]">
                      {dateText}
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-[12px] bg-[#FAFAFA] px-3 py-2 text-xs">
                      <span className="text-[#71717A]">
                        {leg.duration} /{" "}
                        <strong className="text-[#111113]">{leg.estCostNok}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => copyPnr(leg.id, state.bookingRef)}
                        className="inline-flex items-center gap-1 font-semibold text-[#111113]"
                        style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
                      >
                        <span>PNR: {state.bookingRef}</span>
                        {copiedId === leg.id ? (
                          <FiCheck className="h-3 w-3 text-[#15803D]" aria-hidden="true" />
                        ) : (
                          <FiCopy className="h-3 w-3 text-[#71717A]" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-[#71717A]">
                      <span className="font-semibold text-[#111113]">
                        {state.airline}:{" "}
                      </span>
                      {leg.notes}
                    </p>

                    {isEditing ? (
                      <div className="mt-3 grid gap-2 border-t border-[#111113]/10 pt-3 sm:grid-cols-3">
                        <select
                          value={state.status}
                          onChange={(e) =>
                            updateOverride(leg, {
                              status: e.target.value as "Booked" | "To Book",
                            })
                          }
                          className="min-h-[38px] rounded-[10px] border border-[#111113]/15 bg-[#FAFAFA] px-2.5 text-xs font-medium"
                        >
                          <option value="To Book">To Book</option>
                          <option value="Booked">Booked</option>
                        </select>
                        <input
                          type="text"
                          value={state.airline}
                          onChange={(e) =>
                            updateOverride(leg, { airline: e.target.value })
                          }
                          placeholder="Airline / Train #"
                          className="min-h-[38px] rounded-[10px] border border-[#111113]/15 bg-[#FAFAFA] px-2.5 text-xs"
                        />
                        <input
                          type="text"
                          value={state.bookingRef}
                          onChange={(e) =>
                            updateOverride(leg, { bookingRef: e.target.value })
                          }
                          placeholder="PNR / Booking Ref"
                          className="min-h-[38px] rounded-[10px] border border-[#111113]/15 bg-[#FAFAFA] px-2.5 text-xs"
                        />
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div className="rounded-[16px] border border-[#111113]/10 bg-white">
              <button
                type="button"
                onClick={() => setCreditsOpen((v) => !v)}
                className="flex min-h-[44px] w-full items-center justify-between px-4 py-2.5 text-left text-xs font-semibold text-[#71717A]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <FiShield className="h-3.5 w-3.5" aria-hidden="true" />
                  Wikimedia Commons Photo Licences
                </span>
                {creditsOpen ? <FiChevronUp /> : <FiChevronDown />}
              </button>
              {creditsOpen ? (
                <ul className="space-y-1 border-t border-[#111113]/10 px-4 py-3 text-[11px] text-[#71717A]">
                  {PHOTO_CREDITS.map((c) => (
                    <li key={c.label}>
                      <a
                        href={c.href}
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium text-[#111113] underline"
                      >
                        {c.label}
                      </a>{" "}
                      <span>- {c.author}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        ) : null}

        {/* TAB 2: RMB / NOK QUICK CONVERTER */}
        {tab === "converter" ? (
          <div className="mt-4 space-y-4">
            <div className="rounded-[20px] border border-[#111113]/10 bg-white p-5">
              <label className="block text-xs font-semibold text-[#71717A]">
                Amount in Chinese Yuan (RMB / CNY)
              </label>
              <div className="mt-2 flex items-center gap-2 rounded-[14px] border border-[#111113]/15 bg-[#FAFAFA] px-4 py-3">
                <span
                  className="text-xl font-bold text-[#71717A]"
                  style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
                >
                  ¥
                </span>
                <input
                  type="number"
                  inputMode="decimal"
                  value={rmbInput}
                  onChange={(e) => setRmbInput(e.target.value)}
                  className="w-full bg-transparent text-2xl font-extrabold text-[#111113] outline-none"
                  style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
                />
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {["20", "50", "68", "120", "300", "450"].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setRmbInput(preset)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      rmbInput === preset
                        ? "bg-[#111113] text-white"
                        : "bg-[#F0F0F2] text-[#111113]"
                    }`}
                  >
                    ¥{preset}
                  </button>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-[14px] bg-[#111113] p-4 text-white">
                  <p className="text-[11px] text-white/65">Total (NOK)</p>
                  <p
                    className="mt-1 text-2xl font-extrabold"
                    style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
                  >
                    ~{nokTotal} kr
                  </p>
                </div>
                <div className="rounded-[14px] bg-[#DCFCE7] p-4 text-[#15803D]">
                  <p className="text-[11px] font-medium">Split / 2 (Per Person)</p>
                  <p
                    className="mt-1 text-2xl font-extrabold"
                    style={{ fontFamily: "var(--font-ibm-mono), monospace" }}
                  >
                    ~{nokSplit} kr
                  </p>
                </div>
              </div>

              <p className="mt-3 text-[11px] text-[#71717A]">
                Reference rate: 1 RMB approx. {RMB_TO_NOK} NOK (offline quick estimate).
              </p>
            </div>
          </div>
        ) : null}

        {/* TAB 3: CHINA READINESS CHECKLIST */}
        {tab === "checklist" ? (
          <div className="mt-4 space-y-2.5">
            {READINESS_ITEMS.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleChecklist(item.id)}
                  className={`flex w-full items-start gap-3 rounded-[16px] border p-3.5 text-left transition-colors ${
                    checked
                      ? "border-[#15803D]/30 bg-[#DCFCE7]/50"
                      : "border-[#111113]/10 bg-white"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      checked
                        ? "border-[#15803D] bg-[#15803D] text-white"
                        : "border-[#111113]/30 bg-white"
                    }`}
                  >
                    {checked ? <FiCheck className="h-3 w-3" aria-hidden="true" /> : null}
                  </span>
                  <div>
                    <p
                      className={`text-sm font-bold ${
                        checked ? "text-[#15803D] line-through" : "text-[#111113]"
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#71717A]">
                      {item.note}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
}
