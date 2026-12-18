export type ChecklistGroup = "legal" | "booking" | "prep";

export interface TripChecklistItem {
  id: string;
  group: ChecklistGroup;
  icon: "card" | "file" | "home" | "phone" | "train" | "pin" | "shield" | "battery";
  title: string;
  dueLabel: string;
  note: string;
  linkUrl?: string;
  linkLabel?: string;
  urgent?: boolean;
}

export const CHECKLIST_STORAGE_KEY = "ag_china_checklist_v1";

/**
 * Shared pre-trip readiness checklist synced across Explore and Bookings.
 * Dates are tied to TFU arrival (Jan 12, 2027) and KBV arrival (Jan 23, 2027).
 */
export const TRIP_CHECKLIST_ITEMS: TripChecklistItem[] = [
  {
    id: "bk-shuhe-stay",
    group: "booking",
    icon: "home",
    title: "Replace duplicate CQ hotel with Shuhe stay (3n)",
    dueLabel: "ASAP",
    note: "Thailand is 4/4 booked, China is 4/5 booked. Shuhe Ancient Town (Mon Jan 18 – Thu Jan 21) is the only open hotel.",
    urgent: true,
  },
  {
    id: "bk-trains",
    group: "booking",
    icon: "train",
    title: "Book China CRH trains (incl. Chunyun Jan 22)",
    dueLabel: "Jan 1–8",
    note: "CD to CQ opens Jan 1, Wulong RT opens Jan 2 (return sells out). Set Trip.com auto-book for Lijiang to Kunming BEFORE Jan 8.",
    urgent: true,
  },
  {
    id: "bk-shows-parks",
    group: "booking",
    icon: "pin",
    title: "Book timed shows & park tickets",
    dueLabel: "Jan 2–14",
    note: "Hong Ding Yan (Jan 2), 1949 Theatre Sat 14:00 (Jan 5), Sichuan Opera (Jan 9–11), Wulong combo (Jan 14), Jade Dragon alarm Wed Jan 13 21:00 CST.",
  },
  {
    id: "bk-thailand-transfers",
    group: "booking",
    icon: "train",
    title: "Confirm Koh Ngai boat & Krabi to Phuket transfer",
    dueLabel: "Before Jan 23",
    note: "Speedboat/van+boat to Koh Ngai (Sun Jan 24), return to Ao Nang (Wed Jan 27), then Ao Nang to Bella Nara Naiyang (Sun Jan 31).",
  },
  {
    id: "passport-6m",
    group: "legal",
    icon: "shield",
    title: "Verify ordinary Norwegian passport (6m+ validity)",
    dueLabel: "Before Jan 12",
    note: "Both China 30d visa-free and Thailand 30d exemption require an ordinary passport (not utlendingspass or reisebevis).",
  },
  {
    id: "china-arrival-card",
    group: "legal",
    icon: "file",
    title: "Submit China Digital Arrival Card (free)",
    dueLabel: "Jan 10–12",
    note: "30-day visa-free for Norway is extended through Dec 31, 2028. File online via official NIA portal or 移民局12367 before TFU landing.",
    linkUrl: "https://s.nia.gov.cn/ArrivalCardFillingPC/",
    linkLabel: "NIA portal",
  },
  {
    id: "thailand-tdac",
    group: "legal",
    icon: "file",
    title: "Submit Thailand TDAC (free, mandatory)",
    dueLabel: "Jan 20–22",
    note: "Replaces paper TM.6 for all arrivals. Opens 72h before Sat Jan 23 KBV arrival; save the QR email. Skip paid third-party sites.",
    linkUrl: "https://tdac.immigration.go.th",
    linkLabel: "TDAC portal",
    urgent: true,
  },
  {
    id: "thailand-entry-rules",
    group: "legal",
    icon: "shield",
    title: "Thailand proof of onward flight, funds & vape ban",
    dueLabel: "Before Jan 23",
    note: "30-day tourist exemption (reverted from 60d in Sep 2026). Keep HKT to OSL ticket PDF, proof of 20,000 THB equivalent, and pack zero vapes/e-cigs.",
  },
  {
    id: "powerbank-3c",
    group: "legal",
    icon: "battery",
    title: "Check power bank has 3C/CCC mark (<100Wh)",
    dueLabel: "Before packing",
    note: "Required on China domestic flights (CKG to LJG Jan 18). Carry-on only; non-3C banks (even CE/FCC) get confiscated at security.",
  },
  {
    id: "travel-insurance",
    group: "legal",
    icon: "shield",
    title: "Confirm travel & medical insurance (CN + TH)",
    dueLabel: "Before Jan 12",
    note: "Check active coverage for mainland China, Thailand, Tiger Leaping Gorge hiking, and flight delays/cancellation.",
  },
  {
    id: "pay-apps",
    group: "prep",
    icon: "card",
    title: "Alipay + WeChat Pay linked & passport verified",
    dueLabel: "Before Jan 12",
    note: "Verify ID before departure so Metro QR and DiDi work straight off the plane. Add THB ATM card plan for Krabi Town.",
  },
  {
    id: "maps-esim",
    group: "prep",
    icon: "phone",
    title: "Amap (高德地图), eSIM & offline hotel PDFs",
    dueLabel: "Before Jan 12",
    note: "China roaming/Trip.com eSIM skips the firewall. Save offline PDFs for all 9 hotels (5 China + 4 Thailand) and onward tickets.",
  },
  {
    id: "watches-optical",
    group: "prep",
    icon: "pin",
    title: "Optional: Watch pre-orders & Day 1 glasses slot",
    dueLabel: "Jan 6–12",
    note: "In-stock Taobao/JD orders Jan 6–7 (Kaiman) or Jan 9–10 (S·island). Book Ciniao optical fitting on Day 1 afternoon if getting lenses.",
  },
];

export const CHINA_HOTELS_STATUS = {
  booked: 4,
  total: 5,
  missingLabel: "Shuhe Ancient Town (Jan 18–21)",
};

export const THAILAND_HOTELS_STATUS = {
  booked: 4,
  total: 4,
};

export const FLIGHTS_STATUS = {
  booked: 4,
  total: 4,
};
