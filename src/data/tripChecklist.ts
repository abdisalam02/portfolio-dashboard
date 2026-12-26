export type ChecklistGroup = "booking" | "legal" | "prep";

export interface TripChecklistItem {
  id: string;
  group: ChecklistGroup;
  icon: "card" | "file" | "home" | "phone" | "train" | "pin" | "shield" | "battery";
  title: string;
  dueLabel: string;
  summary: string;
  steps: string[];
  tip?: string;
  chineseRef?: string;
  linkUrl?: string;
  linkLabel?: string;
  urgent?: boolean;
}

export const CHECKLIST_STORAGE_KEY = "ag_china_checklist_v1";

/**
 * Shared pre-trip readiness checklist synced across Explore and Bookings.
 * Dates are tied to TFU arrival (Jan 12, 2027) and KBV arrival (Jan 23, 2027).
 * All 9/9 hotels (5 China + 4 Thailand) and 4/4 flights are booked.
 */
export const TRIP_CHECKLIST_ITEMS: TripChecklistItem[] = [
  {
    id: "bk-train-cd-cq",
    group: "booking",
    icon: "train",
    title: "Train: Chengdu East to Chongqing",
    dueLabel: "Jan 1",
    summary: "Book Fri Jan 15 morning G-train exactly when the 15-day Railway 12306 window opens.",
    steps: [
      "Open Trip.com or Railway 12306 on Fri Jan 1, 2027 (00:00–08:00 CST / evening Dec 31 CET).",
      "Search Chengdu East (成都东) to Chongqing North (重庆北) or Chongqing West (重庆西).",
      "Target a 09:15–09:45 G-train (~1h 15m, ~¥154 / ~225 NOK, 2nd class is fine).",
      "Enter passport details exactly as printed; your physical passport scans directly at the station gate (no paper ticket).",
    ],
    tip: "Friday morning trains sell fast. Book a backup seat right away if your first choice fills up.",
    chineseRef: "成都东站 → 重庆北站 / 重庆西站",
    urgent: true,
  },
  {
    id: "bk-train-wulong",
    group: "booking",
    icon: "train",
    title: "Train: Chongqing to Wulong RT",
    dueLabel: "Jan 2",
    summary: "Book Sun Jan 17 round-trip bullet train to Wulong South Station and lock the evening return seat immediately.",
    steps: [
      "Set a reminder for Sat Jan 2, 2027 (15 days before Sun Jan 17).",
      "Book outbound ~08:15 from Chongqing East (重庆东) to Wulong South (武隆南) (~40m).",
      "Book return ~17:30–18:00 from Wulong South back to Chongqing East (~¥160–200 NOK round-trip).",
      "Leave a mandatory 1.5–2h buffer at Fairy Mountain Visitor Center before the return train because the station shuttle takes 45–60m (¥16).",
    ],
    tip: "Do NOT book old Wulong Station (武隆站). Always select Wulong South (武隆南站). Sunday evening return trains sell out completely.",
    chineseRef: "重庆东站 ↔ 武隆南站",
    urgent: true,
  },
  {
    id: "bk-train-lj-km",
    group: "booking",
    icon: "train",
    title: "Train: Lijiang to Kunming (Chunyun)",
    dueLabel: "Jan 6–7 (before Jan 8)",
    summary: "Highest sell-out risk on the trip: Fri Jan 22 is Chunyun Day 1 (Spring Festival travel rush).",
    steps: [
      "On Jan 6–7, 2027 (BEFORE the Jan 8 12306 drop), arm Trip.com Auto-Booking for Fri Jan 22, 2027.",
      "Route: Lijiang Station (丽江站) to central Kunming Station (昆明站) — do NOT pick Kunming South.",
      "Target train C456 departing 13:01 (arrives 17:01, 4h 00m, ¥220 / ~325 NOK); set C644 / C396 as backup auto-book trains.",
      "Keep passport ready and confirm seat once issued on Jan 8 (15-day release).",
    ],
    tip: "Private car from Jijing Xilu (Hetaoyuan Village) to Lijiang Station takes ~2h, so depart by 09:15 sharp for a 13:01 train.",
    chineseRef: "丽江站 -> 昆明站 (C456 / C644 / C396)",
    urgent: true,
  },
  {
    id: "bk-shows-cd-cq",
    group: "booking",
    icon: "pin",
    title: "Shows: Hong Ding Yan, 1949 & Opera",
    dueLabel: "Jan 2–11",
    summary: "Reserve three timed indoor shows across Chengdu and Chongqing before prime slots sell out.",
    steps: [
      "Jan 2 (1–2w prior): Book Hong Ding Yan (红鼎艳) for Wed Jan 13 at 18:30 on Trip.com/Klook (~$44–$55 regular / ~$80–$95 VIP). Message 24h ahead: strictly no pork, no lard.",
      "Jan 5 (10–14d prior): Book Chongqing 1949 Rotating Theatre for Sat Jan 16 at 14:00 matinee ONLY (not 16:00, or Cloud Eye + Deyi World + Drone Show collide). Arrive 13:30 for English headset.",
      "Jan 9–11 (3–5d prior): Book Shufengya Yun Sichuan Opera (蜀风雅韵) for Thu Jan 14 at 20:00 (~¥120–¥260). Arrive 19:30.",
    ],
    tip: "Chongqing 1949 tickets are strictly non-refundable and non-changeable. Double-check Sat Jan 16 14:00 before paying.",
    chineseRef: "红鼎艳 / 重庆1949大剧院 / 蜀风雅韵",
  },
  {
    id: "bk-parks-wulong-yulong",
    group: "booking",
    icon: "pin",
    title: "Parks: Jade Dragon, Wulong & Pandas",
    dueLabel: "Jan 7–15",
    summary: "Lock timed mountain/park tickets with exact passport details; some parks have no on-site ticket window.",
    steps: [
      "SET PHONE ALARM for Wed Jan 13 at 21:00 CST (Day 2 night in Chengdu) for Wed Jan 20 Jade Dragon Spruce Meadow Cable Car (08:30–09:30, ¥40 return). Park entry (¥100) and mandatory eco-bus (¥20) are sold separately.",
      "Because WeChat 丽江旅游集团 uses Chinese UI and face verification, keep Trip.com foreign-passport packages or Shuhe host booking ready as your primary fallback. Leave Shuhe at 06:30 for Baisha gate queues before sunrise. (Yak Meadow cable car is closed until ~2028.)",
      "Jan 14 (2–3d prior): Book Wulong Three Natural Bridges + Longshuixia Gorge combo on Trip.com (~320–360 NOK). Bring physical passport to park gates.",
      "Jan 15 (3–5d prior): Book Impression Lijiang (Wed Jan 20, ¥280 separate from park entry; resumes Jan 1, 2027 — verify 13:20/13:30 or 14:50 Jan showtime) only after checking clear-sky forecast.",
      "Optional (Jan 7): If taking the Day 3 07:30 Panda Valley swap, book ¥55 online with passport (no on-site tickets).",
    ],
    tip: "Dujiangyan Panda Base (熊猫乐园) is closed for renovation since Apr 2026. Only book Panda Valley (熊猫谷).",
    chineseRef: "丽江旅游集团 / 武隆天生三桥 / 熊猫谷",
    urgent: true,
  },
  {
    id: "bk-thailand-transfers",
    group: "booking",
    icon: "train",
    title: "Thailand boats & Phuket transfer",
    dueLabel: "Before Jan 23",
    summary: "Confirm the three ground/sea hops linking your 4 booked Thailand stays.",
    steps: [
      "Sun Jan 24: Krabi Town (The Brown Hotel) to Klong Jilad Pier (~10m taxi), then speedboat to Koh Ngai (~08:50–11:10) OR van+boat via Pak Meng Pier. Wear shorts and sandals for the shallow-water beach landing.",
      "Wed Jan 27: Morning/midday boat transfer from Koh Ngai back to Ao Nang (Krabi Chada Resort).",
      "Sun Jan 31: Transfer from Ao Nang to Bella Nara Phuket Naiyang Beach (~2.5–3h private car/van or ferry+car).",
      "Mon Feb 1: Short ~2.7 km (5–10m) hotel shuttle or taxi straight to Phuket Airport (HKT) for Oslo flight.",
    ],
    tip: "Withdraw THB cash at an ATM and buy snacks at 7-Eleven in Krabi Town on Sat Jan 23. Koh Ngai has neither an ATM nor 7-Eleven.",
  },
  {
    id: "passport-6m",
    group: "legal",
    icon: "shield",
    title: "Check Norwegian passport (6m+)",
    dueLabel: "Before Jan 12",
    summary: "Verify ordinary passport validity and pack backup copies for both countries.",
    steps: [
      "Confirm passport expiry date is at least Aug 2027 (6+ months past your Feb 1 return).",
      "Confirm it is an ordinary Norwegian passport (dark red). Refugee/alien passports (utlendingspass / reisebevis) are NOT eligible for China or Thailand visa-free entry.",
      "Check you have at least 2 blank visa pages for entry/exit stamps.",
      "Save a clear photo of the bio page on your phone and pack 2 printed photocopies in separate bags.",
    ],
    tip: "Carry the physical passport everywhere in China (required for CRH train gates, hotels, scenic parks, and police checks).",
  },
  {
    id: "china-arrival-card",
    group: "legal",
    icon: "file",
    title: "China Digital Arrival Card (free)",
    dueLabel: "Jan 10–12",
    summary: "Mandatory entry form for foreign visitors, free on the official NIA portal.",
    steps: [
      "China extended 30-day unilateral visa-free entry for ordinary Norwegian passports through Dec 31, 2028 (your 11-night Jan 12–23 trip qualifies cleanly).",
      "Open the official NIA portal (link below) or search 移民局12367 in WeChat/Alipay 1–2 days before departure.",
      "Fill in TFU arrival (Jan 12, 13:55), onward exit (Jan 23 KMG to KBV), and first stay (Kaiman Top Floor, No. 3 Dacisi Rd, Jinjiang, Chengdu).",
      "Screenshot the confirmation QR. At Chengdu TFU, skip the 240h TWOV counter and use regular foreign passport lanes.",
    ],
    tip: "100% free. Do not pay third-party lookalike websites. Paper cards and airport QR kiosks are still available on arrival as backup.",
    chineseRef: "移民局12367",
    linkUrl: "https://s.nia.gov.cn/ArrivalCardFillingPC/",
    linkLabel: "Open official NIA portal",
  },
  {
    id: "thailand-tdac",
    group: "legal",
    icon: "file",
    title: "Thailand TDAC arrival card (free)",
    dueLabel: "Jan 20–22",
    summary: "Mandatory digital arrival registration that replaced Thailand's paper TM.6 form.",
    steps: [
      "Wait until the 72-hour window opens on Wed Jan 20, 2027 (for Sat Jan 23 KBV arrival).",
      "Submit at tdac.immigration.go.th (official government portal, link below) — 100% free.",
      "Enter passport details, KMG to KBV flight info, and first stay: The Brown Hotel Krabi, 50–52 Maharaj 10 Rd, Paknam, Mueang Krabi 81000.",
      "Save the emailed QR code PDF offline on your phone to show at Krabi immigration.",
    ],
    tip: "Many paid agency sites rank high on Google and charge fees for TDAC. Only use tdac.immigration.go.th.",
    linkUrl: "https://tdac.immigration.go.th",
    linkLabel: "Open official TDAC portal",
    urgent: true,
  },
  {
    id: "thailand-entry-rules",
    group: "legal",
    icon: "shield",
    title: "Thailand funds, ticket & vape ban",
    dueLabel: "Before Jan 23",
    summary: "Quick compliance check for Thailand's Sep 2026 30-day rule and strict customs bans.",
    steps: [
      "Thailand reverted from 60 days back to a 30-day tourist visa exemption on Sep 15, 2026 (9 nights Jan 23–Feb 1 fits cleanly).",
      "Keep an offline PDF of your booked Mon Feb 1 Phuket (HKT) to Oslo (OSL) return flight.",
      "Be prepared to show proof of funds (20,000 THB per person or equivalent in NOK/USD/cards) if requested at KBV.",
      "Double-check ALL bags before leaving Kunming: pack zero vapes, e-cigarettes, pods, e-liquids, or IQOS devices.",
    ],
    tip: "Vapes and heated tobacco are strictly banned even for personal use or nicotine-free pods. Airport confiscation and 5,000–30,000 THB fines apply. Gum, patches, and pouches are legal.",
  },
  {
    id: "powerbank-3c",
    group: "legal",
    icon: "battery",
    title: "Power bank 3C/CCC mark check",
    dueLabel: "Before packing",
    summary: "Mandatory domestic flight rule affecting Sichuan Airlines 3U8011 (CKG T3 to LJG, Jan 18).",
    steps: [
      "Flip over every power bank you plan to bring and read the printed fine print.",
      "Confirm the official China 3C / CCC logo is clearly printed and legible (not rubbed off).",
      "Confirm rated capacity is printed clearly and under 100Wh (~27,000mAh); max 2 units per passenger.",
      "Pack power banks in carry-on only (never checked luggage) and keep them unplugged/switched off during flight.",
    ],
    tip: "European CE or US FCC logos do NOT pass China domestic airport security. Non-3C units are confiscated on the spot at Chongqing T3.",
  },
  {
    id: "travel-insurance",
    group: "legal",
    icon: "shield",
    title: "Travel & medical insurance check",
    dueLabel: "Before Jan 12",
    summary: "Verify active medical, evacuation, and cancellation coverage for both countries.",
    steps: [
      "Confirm policy covers mainland China AND Thailand continuously from Jan 11 to Feb 1, 2027.",
      "Check altitude/hiking limits cover Jade Dragon Spruce Meadow (3,240m) and Upper Tiger Leaping Gorge developed boardwalk (2,100–2,600m cliff road).",
      "Check trip delay/baggage coverage for domestic China flights (3U8011) and Chunyun trains.",
      "Save policy number, insurer name, and 24/7 emergency phone number in offline notes.",
    ],
  },
  {
    id: "hotel-host-messages",
    group: "prep",
    icon: "home",
    title: "Message China hosts & save 9 PDFs",
    dueLabel: "Jan 10–17",
    summary: "All 9/9 hotels are booked; confirm building entrances and late check-in instructions.",
    steps: [
      "Kaiman Top Floor (Chengdu, Jan 12–15): check Trip.com messages for the exact elevator bank to 51F.",
      "S·island (Chongqing, Jan 15–18): note lobby is 43F Xinhua International.",
      "Yunmiao Shuhe (Lijiang, Jan 18–21): message host about ~22:45 late arrival after 3U8011 lands at LJG (22:00).",
      "Jijing Xilu (TLG Hetaoyuan, Jan 21–22): message host on Trip.com/WeChat for steep-lane luggage pickup. Day 10 uses the road-accessed Upper Gorge boardwalk and cliff drive (High Trail and Middle Gorge riverbed stairs are closed).",
      "Atour X (Kunming, Jan 22–23): entrance sits on the side of the commercial building.",
      "Save offline PDFs of all 9 booked confirmations (5 China + 4 Thailand) to Apple/Google Files.",
    ],
    chineseRef: "云渺·逸境雪山观景民宿（束河古镇店）",
  },
  {
    id: "pay-apps-esim",
    group: "prep",
    icon: "card",
    title: "Alipay, WeChat Pay, Amap & eSIM",
    dueLabel: "Before Jan 12",
    summary: "Set up China payment, navigation, and firewall-free data before landing at TFU.",
    steps: [
      "Install Alipay and WeChat, link your Visa/Mastercard, and complete passport ID verification in Norway (SMS OTPs are easier at home).",
      "Activate a China eSIM (e.g. Trip.com eSIM) or roaming plan before boarding so Google, Instagram, WhatsApp, and banking apps bypass the firewall.",
      "Download Amap (高德地图) plus offline Chinese/English packs in Google Translate.",
      "Save the Waiter Card screenshot (no pork, no lard) in your phone Favorites for fast offline use.",
    ],
    tip: "Most places in China take Alipay/WeChat Pay rather than cash or physical foreign cards. Transactions over ¥200 incur a small 3% card fee on foreign cards.",
  },
  {
    id: "watches-optical",
    group: "prep",
    icon: "pin",
    title: "Optional: Watches & Day 1 glasses",
    dueLabel: "Jan 6–12",
    summary: "Timing guide if you decide to pre-order Chinese watches or fit photochromic lenses.",
    steps: [
      "Watches (Sanda, Pagani Design, Addiesdive, San Martin): order in-stock listings ONLY (avoid 预售 pre-sale) via Taobao/Tmall/JD.",
      "Ship Jan 6–7 to Kaiman Top Floor (Chengdu) OR Jan 9–10 to S·island (Chongqing). Use the hotel front desk phone + anti-locker delivery note.",
      "Photochromic glasses take 1–5 days: visit Ciniao Optical (刺鸟眼镜, First City Bldg B 2505) on Day 1 afternoon (Jan 12). Bring Oslo prescription + PD; ask for grey in-stock blanks (现片, Essilor Transitions Gen S or Zeiss PhotoFusion X) and scan sealed packets (片袋) in person.",
      "Counter script: 你好，我的度数比较常规，想配一副灰色变色镜片（比如依视路全视线 Gen S 或蔡司焕色视界 X）。我1月15日离开成都，请问你们店里有我度数的现片吗？最晚1月14日前能不能拿到？可以当面扫码验真吗？",
      "Pick up strictly before 20:00 on Jan 14, or arrange SF Express (顺丰速运) shipping to S·island Chongqing.",
    ],
    chineseRef: "刺鸟眼镜 (第一城B座2505) / 顺丰速运",
  },
];

export const CHINA_HOTELS_STATUS = {
  booked: 5,
  total: 5,
};

export const THAILAND_HOTELS_STATUS = {
  booked: 4,
  total: 4,
};

export const FLIGHTS_STATUS = {
  booked: 4,
  total: 4,
};
