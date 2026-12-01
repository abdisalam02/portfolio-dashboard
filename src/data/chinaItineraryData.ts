export type RegionId = "chengdu" | "chongqing" | "yunnan";

export type TabId =
  | "overview"
  | "chengdu"
  | "chongqing"
  | "yunnan"
  | "places"
  | "bookings"
  | "thailand";

export type StepType = "transit" | "sight" | "food" | "free-time" | "hotel";

export type TransitMode =
  | "Walk"
  | "Metro"
  | "Bullet Train"
  | "DiDi"
  | "Private Car"
  | "Park Shuttle"
  | "Flight"
  | "On-Site";

export type HalalStatus = "halal-bonus" | "no-pork-ok" | "n/a";

export type BookingCategory = "flight" | "hotel" | "train" | "ticket";

export type BookingStatus = "booked" | "to-book" | "alarm-required";

export interface TransitHop {
  mode: TransitMode;
  routeDetail: string;
  estMinutes: number;
  estRmb: string;
}

export interface TimelineStep {
  id: string;
  timeSlot: string;
  duration: string;
  title: string;
  chineseName: string;
  stepType: StepType;
  halalStatus: HalalStatus;
  transitToNext?: TransitHop;
  winterTip: string;
  notes?: string;
  image: string;
  images: string[];
  isOptional?: boolean;
}

export interface DayBackup {
  id: string;
  title: string;
  chineseName: string;
  transitFromPath: string;
  notes: string;
  image: string;
  images: string[];
}

export interface ItineraryDay {
  dayNumber: number;
  date: string;
  weekdayLabel: string;
  regionId: RegionId;
  headline: string;
  baseLocation: string;
  steps: TimelineStep[];
  dayBackups: DayBackup[];
}

export interface HotelPick {
  name: string;
  chineseName: string;
  area: string;
  vibeTags: string[];
  estNokPerRoomNight: string;
  estNokPerPersonNight: string;
  notes: string;
  status: BookingStatus;
  bookingRef?: string;
  image: string;
  images: string[];
}

export interface RegionInfo {
  id: RegionId;
  name: string;
  chineseName: string;
  dateRange: string;
  nights: number;
  baseNeighborhood: string;
  weather: {
    tempRangeC: string;
    conditions: string;
    sunrise: string;
    sunset: string;
    packingNote: string;
  };
  hotels: HotelPick[];
  heroImage: string;
  heroImages: string[];
}

export interface BookingDeadline {
  id: string;
  category: BookingCategory;
  item: string;
  tripDate: string;
  bookByDate: string;
  status: BookingStatus;
  bestPlatform: string;
  estNok: string;
  costBasis: "per-person" | "per-room-night" | "booked";
  criticalNote: string;
  bookingRef?: string;
  coverImage: string;
}

export interface PacingAlert {
  id: string;
  dayRef: string;
  severity: "critical" | "warning" | "tip";
  title: string;
  detail: string;
  fixApplied: string;
}

export interface ChinaItineraryConfig {
  meta: {
    tripTitle: string;
    dateRange: string;
    totalChinaNights: number;
    fxRateCnyToNok: number;
    zeroLicenseRule: string;
    dietaryRule: string;
  };
  twovTracker: {
    entryPort: string;
    entryDateTime: string;
    clockStart: string;
    hardExitDeadline: string;
    exitPort: string;
    exitFlightTarget: string;
    checklist: string[];
  };
  waiterCard: {
    primaryZh: string;
    primaryEn: string;
    allowedZh: string;
    allowedEn: string;
    halalBadgeZh: string;
  };
  regions: RegionInfo[];
  days: ItineraryDay[];
  bookByDeadlines: BookingDeadline[];
  pacingAlerts: PacingAlert[];
  part2ThailandPlaceholder: {
    status: "planning-in-progress";
    dateRange: string;
    nights: number;
    inboundTarget: string;
    heroImages: string[];
    bookedReturnFlight: {
      route: string;
      date: string;
      status: "booked";
      bookingRef: string;
    };
    note: string;
  };
}

export const chinaItineraryData: ChinaItineraryConfig = {
  meta: {
    tripTitle: "China Winter Run: Part 1",
    dateRange: "Jan 12 – Jan 22, 2027",
    totalChinaNights: 10,
    fxRateCnyToNok: 1.47,
    zeroLicenseRule:
      "Strictly Metro, CRH High-Speed Rail, DiDi, official scenic shuttles, and pre-booked private A/C cars. Zero self-drive or scooter rentals.",
    dietaryRule:
      "No pork and no lard. Flexible across beef, lamb, chicken, seafood, mushroom, and vegetarian dishes. Halal (清真) spots tagged as eat-everything bonuses.",
  },

  twovTracker: {
    entryPort: "Chengdu Tianfu International Airport (TFU)",
    entryDateTime: "2027-01-12 13:55",
    clockStart: "2027-01-13 00:00",
    hardExitDeadline: "2027-01-22 23:59",
    exitPort: "Kunming Changshui International Airport (KMG)",
    exitFlightTarget:
      "2027-01-22 13:30 (Thai AirAsia FD 583 KMG to DMK / FD 3215 to Krabi KBV)",
    checklist: [
      "Print confirmed Jan 22 Kunming to Krabi (Thai AirAsia FD 583 / FD 3215) onward ticket (mandatory at TFU 240h TWOV desk).",
      "Save offline PDFs of all 5 China hotel confirmations.",
      "All provinces on this route (Sichuan, Chongqing, Yunnan) are approved for cross-province 240h TWOV travel.",
    ],
  },

  waiterCard: {
    primaryZh: "我们不吃猪肉，也不要猪油。谢谢！",
    primaryEn: "We do not eat pork and no lard or pork oil please. Thank you.",
    allowedZh: "牛肉 / 羊肉 / 鸡肉 / 海鲜 / 蔬菜都可以",
    allowedEn: "Beef / Lamb / Chicken / Seafood / Vegetables are all fine.",
    halalBadgeZh: "清真",
  },

  regions: [
    {
      id: "chengdu",
      name: "Chengdu",
      chineseName: "成都",
      dateRange: "Tue Jan 12 – Fri Jan 15",
      nights: 3,
      baseNeighborhood: "Chunxi Road / Taikoo Li (春熙路 / 太古里)",
      heroImage: "/itinerary/images/chengdu-hero.jpg",
      heroImages: [
        "/itinerary/images/chengdu-hero.jpg",
        "/itinerary/images/chengdu-taikooli-2.jpg",
        "/itinerary/images/chengdu-skp-2.jpg",
        "/itinerary/images/chengdu-jinli.jpg",
      ],
      weather: {
        tempRangeC: "4–10°C",
        conditions: "Chilly, damp, mostly overcast/misty",
        sunrise: "08:01",
        sunset: "18:22",
        packingNote: "Warm insulated jacket, light thermal layer, and compact umbrella.",
      },
      hotels: [
        {
          name: "ISEYA Panoramic Hotel (Taikoo Li)",
          chineseName: "ISEYA浮云高空酒店(太古里店)",
          area: "Chunxi Road / Taikoo Li",
          vibeTags: ["High-Floor Views", "Metro Lines 2 & 3", "Walkable"],
          estNokPerRoomNight: "850–1,200 NOK",
          estNokPerPersonNight: "425–600 NOK",
          notes:
            "Great skyline views right next to Chunxi Rd metro for fast links to Chengdu East & Xipu.",
          status: "to-book",
          image: "/itinerary/images/chengdu-taikooli.jpg",
          images: [
            "/itinerary/images/chengdu-taikooli.jpg",
            "/itinerary/images/chengdu-taikooli-2.jpg",
            "/itinerary/images/chengdu-hotel-1.jpg",
          ],
        },
        {
          name: "Atour Hotel Chunxi Road",
          chineseName: "亚朵酒店(成都春熙路店)",
          area: "Chunxi Road",
          vibeTags: ["Reliable Mid-Range", "Quiet", "Best Transit"],
          estNokPerRoomNight: "600–850 NOK",
          estNokPerPersonNight: "300–425 NOK",
          notes: "Clean, modern, consistent comfort and easy morning metro access.",
          status: "to-book",
          image: "/itinerary/images/chengdu-hotel-1.jpg",
          images: [
            "/itinerary/images/chengdu-hotel-1.jpg",
            "/itinerary/images/chengdu-taikooli-3.jpg",
            "/itinerary/images/chengdu-hero.jpg",
          ],
        },
        {
          name: "Tianfu Square / People's Park Area (Alt Zone)",
          chineseName: "天府广场 / 人民公园",
          area: "Qingyang District",
          vibeTags: ["Near Halal Cluster", "Walk to Kuanzhai"],
          estNokPerRoomNight: "550–800 NOK",
          estNokPerPersonNight: "275–400 NOK",
          notes:
            "Slightly quieter alternative within 10m walk of Kuanzhai Alley and Qingyang Halal Cluster.",
          status: "to-book",
          image: "/itinerary/images/chengdu-kuanzhai.jpg",
          images: [
            "/itinerary/images/chengdu-kuanzhai.jpg",
            "/itinerary/images/chengdu-kuanzhai-2.jpg",
            "/itinerary/images/chengdu-heming-tea.jpg",
          ],
        },
      ],
    },
    {
      id: "chongqing",
      name: "Chongqing",
      chineseName: "重庆",
      dateRange: "Fri Jan 15 – Mon Jan 18",
      nights: 3,
      baseNeighborhood: "Jiefangbei / Chaotianmen (解放碑 / 朝天门)",
      heroImage: "/itinerary/images/chongqing-hero.jpg",
      heroImages: [
        "/itinerary/images/chongqing-hero.jpg",
        "/itinerary/images/chongqing-skyline-view.jpg",
        "/itinerary/images/chongqing-hongyadong-2.jpg",
        "/itinerary/images/chongqing-skyline-4.jpg",
      ],
      weather: {
        tempRangeC: "5–10°C",
        conditions: "Misty/foggy haze, occasional light drizzle (peak cyberpunk mood)",
        sunrise: "07:49",
        sunset: "18:17",
        packingNote:
          "Water-resistant outer layer and grippy shoes for wet Wulong canyon stairs.",
      },
      hotels: [
        {
          name: "ISEYA Panoramic Hotel (Jiefangbei Flagship / Raffles)",
          chineseName: "ISEYA浮云高空酒店(解放碑旗舰店)",
          area: "Jiefangbei / Chaotianmen",
          vibeTags: ["Crazy Cyberscape Views", "Sky Tub", "Metro Direct"],
          estNokPerRoomNight: "1,000–1,600 NOK",
          estNokPerPersonNight: "500–800 NOK",
          notes:
            "Viral floor-to-ceiling river & neon skyline views. Book early for Saturday night.",
          status: "to-book",
          image: "/itinerary/images/chongqing-skyline-view.jpg",
          images: [
            "/itinerary/images/chongqing-skyline-view.jpg",
            "/itinerary/images/chongqing-skyline-2.jpg",
            "/itinerary/images/chongqing-skyline-3.jpg",
          ],
        },
        {
          name: "ASPERA High-Altitude Garden Panoramic Hotel",
          chineseName: "ASPERA高空花园全景酒店",
          area: "Jiefangbei / Raffles Plaza",
          vibeTags: ["Futuristic Glass Views", "River Confluence"],
          estNokPerRoomNight: "950–1,450 NOK",
          estNokPerPersonNight: "475–725 NOK",
          notes:
            "High-floor futuristic views overlooking the Two Rivers confluence; often slightly cheaper than ISEYA.",
          status: "to-book",
          image: "/itinerary/images/chongqing-hero.jpg",
          images: [
            "/itinerary/images/chongqing-hero.jpg",
            "/itinerary/images/chongqing-jiefangbei-2.jpg",
            "/itinerary/images/chongqing-skyline-4.jpg",
          ],
        },
        {
          name: "SSAW Boutique Hotel (Jiefangbei Hongyadong)",
          chineseName: "君亭酒店(重庆解放碑洪崖洞店)",
          area: "Jiefangbei (Linjiangmen Metro)",
          vibeTags: ["Best Value", "21F Skyline Lobby", "Ultra-Central"],
          estNokPerRoomNight: "700–950 NOK",
          estNokPerPersonNight: "350–475 NOK",
          notes:
            "100m from Linjiangmen Metro and 4m walk to Jiefangbei; high value if saving budget for TLG cliff hotel.",
          status: "to-book",
          image: "/itinerary/images/chongqing-hongyadong.jpg",
          images: [
            "/itinerary/images/chongqing-hongyadong.jpg",
            "/itinerary/images/chongqing-hongyadong-2.jpg",
            "/itinerary/images/chongqing-jiefangbei.jpg",
          ],
        },
      ],
    },
    {
      id: "yunnan",
      name: "Yunnan",
      chineseName: "云南",
      dateRange: "Mon Jan 18 – Fri Jan 22",
      nights: 4,
      baseNeighborhood:
        "Shuhe Ancient Town (2n) to Tiger Leaping Gorge Cliff (1n) to Kunming (1n)",
      heroImage: "/itinerary/images/yunnan-hero.jpg",
      heroImages: [
        "/itinerary/images/yunnan-hero.jpg",
        "/itinerary/images/yunnan-jade-2.jpg",
        "/itinerary/images/yunnan-blue-moon.jpg",
        "/itinerary/images/yunnan-tlg.jpg",
      ],
      weather: {
        tempRangeC: "14–18°C day / 0–6°C AM",
        conditions: "Sunny, crisp, dry blue skies, almost zero rain",
        sunrise: "08:08 (Lijiang) / 07:55 (Kunming)",
        sunset: "18:46",
        packingNote:
          "Layering is key: freezing 07:00 sunrise (down jacket + gloves), sunny tee/fleece by noon, sunglasses + lip balm + SPF.",
      },
      hotels: [
        {
          name: "Shuhe Ancient Town Naxi Courtyard Boutique (2n: Jan 18–20)",
          chineseName: "束河古镇纳西庭院精品客栈",
          area: "Shuhe Ancient Town, Lijiang",
          vibeTags: ["Calm Cobble Lanes", "Snow Peak Views", "Heated Rooms"],
          estNokPerRoomNight: "400–850 NOK",
          estNokPerPersonNight: "200–425 NOK",
          notes:
            "Far quieter than central Lijiang Old Town. Confirm floor heating/A/C for 0°C nights.",
          status: "to-book",
          image: "/itinerary/images/yunnan-shuhe.jpg",
          images: [
            "/itinerary/images/yunnan-shuhe.jpg",
            "/itinerary/images/yunnan-shuhe-2.jpg",
            "/itinerary/images/yunnan-lijiang-3.jpg",
          ],
        },
        {
          name: "MoYe Snow Mountain Cliff Hotel / Halfway Guesthouse (1n: Jan 20–21)",
          chineseName: "虎跳峡牧野悬崖酒店 / 中途客栈(本地湾村)",
          area: "Bendiwan Village, Tiger Leaping Gorge",
          vibeTags: [
            "Zero-Hike Car Access",
            "Glacier Cliff View",
            "Stargazing",
          ],
          estNokPerRoomNight: "450–1,900 NOK",
          estNokPerPersonNight: "225–950 NOK",
          notes:
            "Tiny inventory: book by Dec 5–10. MoYe is luxury cliff glass; Halfway is iconic budget balcony. Ask host to arrange Lijiang private car.",
          status: "to-book",
          image: "/itinerary/images/yunnan-tlg.jpg",
          images: [
            "/itinerary/images/yunnan-tlg.jpg",
            "/itinerary/images/yunnan-tlg-2.jpg",
            "/itinerary/images/yunnan-tlg-3.jpg",
          ],
        },
        {
          name: "Kunming Central: Dongfeng Sq / Tangzixiang (1n: Jan 21–22)",
          chineseName: "昆明东风广场 / 塘子巷地铁口酒店",
          area: "Central Kunming (Metro Line 6)",
          vibeTags: ["Direct Airport Metro", "Walk to Shuncheng Halal St"],
          estNokPerRoomNight: "400–750 NOK",
          estNokPerPersonNight: "200–375 NOK",
          notes:
            "Stay near Tangzixiang (Lines 2/6) or Dongfeng Sq for traffic-free Metro Line 6 to KMG on Chunyun Day 1.",
          status: "to-book",
          image: "/itinerary/images/yunnan-lijiang-2.jpg",
          images: [
            "/itinerary/images/yunnan-lijiang-2.jpg",
            "/itinerary/images/yunnan-dali-erhai-3.jpg",
            "/itinerary/images/yunnan-hero.jpg",
          ],
        },
      ],
    },
  ],

  days: [
    // ===================== CHENGDU =====================
    {
      dayNumber: 1,
      date: "2027-01-12",
      weekdayLabel: "Tue Jan 12",
      regionId: "chengdu",
      headline: "Arrival & Futuristic Chengdu Lights",
      baseLocation: "Chunxi Road / Taikoo Li",
      steps: [
        {
          id: "d1-s1",
          timeSlot: "13:55–15:15",
          duration: "1h 20m",
          title: "Land TFU & 240h TWOV Immigration",
          chineseName: "成都天府国际机场",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail:
              "TFU to Chunxi Rd (or Metro Line 18 Express to Line 1 to Line 2, ~1h 10m, ¥11–18)",
            estMinutes: 60,
            estRmb: "¥160–200 (DiDi) / ¥11–18 (Metro)",
          },
          winterTip:
            "Queue at the 240h Visa-Free Transit counter with your printed Jan 22 Kunming to Thailand ticket and hotel bookings ready.",
          image: "/itinerary/images/chengdu-hero.jpg",
          images: [
            "/itinerary/images/chengdu-hero.jpg",
            "/itinerary/images/chengdu-hotel-1.jpg",
            "/itinerary/images/chengdu-taikooli-3.jpg",
          ],
        },
        {
          id: "d1-s2",
          timeSlot: "16:15–17:15",
          duration: "1h 00m",
          title: "Check-In & Shower Reset (Chunxi Rd / Taikoo Li)",
          chineseName: "春熙路 / 太古里",
          stepType: "hotel",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Metro",
            routeDetail:
              "Line 2 to Line 1 (or Line 18 via Chengdu South) to Jincheng Plaza East Exit B (or DiDi ~30m, ¥40)",
            estMinutes: 35,
            estRmb: "¥5",
          },
          winterTip:
            "Wait until 17:20 to leave the hotel so you land at SKP right as winter lights switch on.",
          image: "/itinerary/images/chengdu-hotel-1.jpg",
          images: [
            "/itinerary/images/chengdu-hotel-1.jpg",
            "/itinerary/images/chengdu-taikooli.jpg",
            "/itinerary/images/chengdu-taikooli-2.jpg",
          ],
        },
        {
          id: "d1-s3",
          timeSlot: "18:00–19:00",
          duration: "1h 00m",
          title: "SKP Bamboo Fountains (Tower of Vitality)",
          chineseName: "成都SKP生机之塔",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk inside SKP Sunken Garden",
            estMinutes: 5,
            estRmb: "¥0",
          },
          winterTip:
            "Nov–Mar winter light show begins at 18:00 (runs every 10–12m until 22:00). Shoot the 18:15 blue-hour cycle from ground plaza & 2F east terrace.",
          image: "/itinerary/images/chengdu-skp-2.jpg",
          images: [
            "/itinerary/images/chengdu-skp-2.jpg",
            "/itinerary/images/chengdu-global-2.jpg",
            "/itinerary/images/chengdu-global-centre.jpg",
          ],
        },
        {
          id: "d1-s4",
          timeSlot: "19:00–19:45",
          duration: "45m",
          title: "Coffee & Warm-Up Reset at SKP Sunken Garden",
          chineseName: "成都SKP下沉广场",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail:
              "SKP to Hong Ding Yan (or Metro 35m, ¥5 back to Taikoo Li)",
            estMinutes: 15,
            estRmb: "¥18–25",
          },
          winterTip:
            "Decompress from the long flight; skip the 18:30 Hong Ding Yan slot because it collides directly with SKP lights-on.",
          image: "/itinerary/images/chengdu-taikooli-3.jpg",
          images: [
            "/itinerary/images/chengdu-taikooli-3.jpg",
            "/itinerary/images/chengdu-skp-2.jpg",
            "/itinerary/images/chengdu-hotel-1.jpg",
          ],
        },
        {
          id: "d1-s5",
          timeSlot: "20:30–22:40",
          duration: "2h 10m",
          title: "Optional: Hong Ding Yan Night Banquet (or Taikoo Li Dinner)",
          chineseName: "红鼎宴 / 成都太古里晚餐",
          stepType: "food",
          halalStatus: "no-pork-ok",
          isOptional: true,
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Hong Ding Yan to Chunxi Rd hotel",
            estMinutes: 25,
            estRmb: "¥35",
          },
          winterTip:
            "Night Banquet admits at 20:50, show runs 21:00–22:40. Men welcome; pick beef/seafood/mushroom dishes (no pork/lard). If jet-lagged, eat relaxed Sichuan beef back at Taikoo Li.",
          image: "/itinerary/images/chengdu-jinli-2.jpg",
          images: [
            "/itinerary/images/chengdu-jinli-2.jpg",
            "/itinerary/images/chengdu-jinli-3.jpg",
            "/itinerary/images/chengdu-sichuan-food-2.jpg",
          ],
        },
      ],
      dayBackups: [
        {
          id: "d1-b1",
          title: "New Century Global Centre",
          chineseName: "新世纪环球中心",
          transitFromPath: "8m walk / 1 metro stop from SKP",
          notes:
            "Quick 25-min walkthrough of the massive indoor atrium if you arrive early before 18:00.",
          image: "/itinerary/images/chengdu-global-centre.jpg",
          images: [
            "/itinerary/images/chengdu-global-centre.jpg",
            "/itinerary/images/chengdu-global-2.jpg",
          ],
        },
        {
          id: "d1-b2",
          title: "Tianfu Twin Towers & Jiaozi Ring",
          chineseName: "天府双塔 / 交子之环",
          transitFromPath: "10m DiDi (¥15) from SKP",
          notes: "Free skyscraper LED light show (best 19:30–21:00).",
          image: "/itinerary/images/chengdu-skp-2.jpg",
          images: ["/itinerary/images/chengdu-skp-2.jpg"],
        },
        {
          id: "d1-b3",
          title: "Taikoo Li & Daci Temple Night Stroll",
          chineseName: "太古里 / 大慈寺",
          transitFromPath: "5m walk from hotel",
          notes: "Easy fallback evening walk if skipping Hong Ding Yan.",
          image: "/itinerary/images/chengdu-taikooli-2.jpg",
          images: ["/itinerary/images/chengdu-taikooli-2.jpg"],
        },
      ],
    },

    {
      dayNumber: 2,
      date: "2027-01-13",
      weekdayLabel: "Wed Jan 13",
      regionId: "chengdu",
      headline: "Dujiangyan Loop: Pandas, Mirrored Books & Blue Tears",
      baseLocation: "Chunxi Road / Taikoo Li",
      steps: [
        {
          id: "d2-s1",
          timeSlot: "07:30–08:40",
          duration: "1h 10m",
          title: "Chunxi Rd to Xipu Station to Dujiangyan Station",
          chineseName: "春熙路 → 犀浦站 → 都江堰站",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail:
              "Dujiangyan Station to Panda Valley (after Metro Line 2 ~35m ¥6 + CRH ~20m ¥10)",
            estMinutes: 15,
            estRmb: "¥20",
          },
          winterTip:
            "Metro Line 2 and CRH share the exact same platform hall at Xipu (same-level transfer). Use foreign passport at manual gate.",
          image: "/itinerary/images/chengdu-dujiangyan-2.jpg",
          images: [
            "/itinerary/images/chengdu-dujiangyan-2.jpg",
            "/itinerary/images/chengdu-dujiangyan-3.jpg",
          ],
        },
        {
          id: "d2-s2",
          timeSlot: "08:55–11:15",
          duration: "2h 20m",
          title: "Dujiangyan Panda Valley",
          chineseName: "都江堰熊猫谷",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Panda Valley to Dujiangyan Sunac Mall",
            estMinutes: 15,
            estRmb: "¥20–25",
          },
          winterTip:
            "Book the 08:00 morning entry slot. Cool 5°C mornings keep giant pandas and roaming red pandas active outdoors.",
          image: "/itinerary/images/chengdu-panda-valley.jpg",
          images: [
            "/itinerary/images/chengdu-panda-valley.jpg",
            "/itinerary/images/chengdu-panda-2.jpg",
            "/itinerary/images/chengdu-red-panda.jpg",
            "/itinerary/images/chengdu-panda-3.jpg",
          ],
        },
        {
          id: "d2-s3",
          timeSlot: "11:30–12:45",
          duration: "1h 15m",
          title: "Lunch at Dujiangyan Sunac Mall",
          chineseName: "都江堰融创茂",
          stepType: "food",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Inside Sunac Mall to 2F bookstore",
            estMinutes: 2,
            estRmb: "¥0",
          },
          winterTip:
            "Warm indoor lunch break with beef noodles, Sichuan chicken, and Lanzhou halal lamian options.",
          image: "/itinerary/images/chengdu-sichuan-food-3.jpg",
          images: [
            "/itinerary/images/chengdu-sichuan-food-3.jpg",
            "/itinerary/images/chengdu-sichuan-food-2.jpg",
          ],
        },
        {
          id: "d2-s4",
          timeSlot: "12:45–13:45",
          duration: "1h 00m",
          title: "Zhongshuge Bookstore",
          chineseName: "都江堰钟书阁",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Sunac Mall to Dujiangyan Qinyan Tower (Top Gate)",
            estMinutes: 15,
            estRmb: "¥20",
          },
          winterTip:
            "Midday Wednesday is quietest for the mirrored ceiling optical-illusion shots (2nd floor of Sunac Mall).",
          image: "/itinerary/images/chengdu-zhongshuge.jpg",
          images: [
            "/itinerary/images/chengdu-zhongshuge.jpg",
            "/itinerary/images/chengdu-zhongshuge-2.jpg",
          ],
        },
        {
          id: "d2-s5",
          timeSlot: "14:00–16:45",
          duration: "2h 45m",
          title: "Dujiangyan Irrigation System",
          chineseName: "都江堰景区",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Exit via Lidui Park South Gate into Guanxian Old Town",
            estMinutes: 10,
            estRmb: "¥0",
          },
          winterTip:
            "Enter from Qinyan Tower (Top Gate) and walk downhill past Anlan Suspension Bridge to Fish Mouth & Bottle-Neck Channel to save your knees.",
          image: "/itinerary/images/chengdu-dujiangyan-bridge.jpg",
          images: [
            "/itinerary/images/chengdu-dujiangyan-bridge.jpg",
            "/itinerary/images/chengdu-dujiangyan-2.jpg",
            "/itinerary/images/chengdu-dujiangyan-3.jpg",
          ],
        },
        {
          id: "d2-s6",
          timeSlot: "16:45–18:20",
          duration: "1h 35m",
          title: "Tea, Warm-Up & Early Dinner in Guanxian Old Town",
          chineseName: "灌县古城",
          stepType: "free-time",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Stroll straight out to South Bridge",
            estMinutes: 5,
            estRmb: "¥0",
          },
          winterTip:
            "Sunset is 18:22. Rest over tea and beef guokui flatbread (no pork) while waiting for dusk.",
          image: "/itinerary/images/chengdu-heming-tea.jpg",
          images: [
            "/itinerary/images/chengdu-heming-tea.jpg",
            "/itinerary/images/chengdu-dujiangyan-3.jpg",
          ],
        },
        {
          id: "d2-s7",
          timeSlot: "18:25–19:20",
          duration: "55m",
          title: "South Bridge & Tianfuyuan Bridge Blue Tears",
          chineseName: "都江堰南桥 / 天府源廊桥",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail:
              "South Bridge to Dujiangyan Station (not Lidui Park Station)",
            estMinutes: 15,
            estRmb: "¥18",
          },
          winterTip:
            "Winter lights switch on right after dusk (~18:30–19:00). River wind is cold: wear gloves and a beanie.",
          image: "/itinerary/images/chengdu-dujiangyan-3.jpg",
          images: [
            "/itinerary/images/chengdu-dujiangyan-3.jpg",
            "/itinerary/images/chengdu-dujiangyan-bridge.jpg",
            "/itinerary/images/chengdu-dujiangyan-2.jpg",
          ],
        },
        {
          id: "d2-s8",
          timeSlot: "19:50–21:00",
          duration: "1h 10m",
          title: "Return Train: Dujiangyan Station to Xipu to Chunxi Rd",
          chineseName: "都江堰站 → 犀浦站 → 春熙路",
          stepType: "transit",
          halalStatus: "n/a",
          winterTip:
            "Always depart from Dujiangyan Station (32 trains/day, last train 21:33–22:21); Lidui Park Station has very few evening trains.",
          image: "/itinerary/images/chengdu-dujiangyan-2.jpg",
          images: ["/itinerary/images/chengdu-dujiangyan-2.jpg"],
        },
      ],
      dayBackups: [
        {
          id: "d2-b1",
          title: "Yulei Pavilion (Escalator Viewpoint)",
          chineseName: "玉垒阁",
          transitFromPath: "Inside Dujiangyan Scenic Area (+40m)",
          notes:
            "Outdoor escalator up for panoramic views over the ancient river split.",
          image: "/itinerary/images/chengdu-dujiangyan-3.jpg",
          images: ["/itinerary/images/chengdu-dujiangyan-3.jpg"],
        },
        {
          id: "d2-b2",
          title: "Yangtianwo Giant Selfie Panda",
          chineseName: "仰天窝广场",
          transitFromPath: "5m walk from Lidui Park Station",
          notes: "Quick 10-minute photo stop if passing by.",
          image: "/itinerary/images/chengdu-panda-2.jpg",
          images: ["/itinerary/images/chengdu-panda-2.jpg"],
        },
        {
          id: "d2-b3",
          title: "Direct DiDi Back to Chengdu",
          chineseName: "滴滴直达春熙路",
          transitFromPath: "~1h 15m (~¥160–200 total)",
          notes: "Easy fallback if tired or if you miss your target train.",
          image: "/itinerary/images/chengdu-hotel-1.jpg",
          images: ["/itinerary/images/chengdu-hotel-1.jpg"],
        },
      ],
    },

    {
      dayNumber: 3,
      date: "2027-01-14",
      weekdayLabel: "Thu Jan 14",
      regionId: "chengdu",
      headline: "Old Alleys, Tea Houses, Halal Feast & Red Lanterns",
      baseLocation: "Chunxi Road / Taikoo Li",
      steps: [
        {
          id: "d3-s1",
          timeSlot: "09:30–10:45",
          duration: "1h 15m",
          title: "Kuanzhai Alley (Wide & Narrow Alleys)",
          chineseName: "宽窄巷子",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Kuanzhai Alley to People's Park",
            estMinutes: 10,
            estRmb: "¥0",
          },
          winterTip:
            "Arrive before 10:30 to beat tour groups; enjoy courtyard coffee and skip overpriced souvenir snacks.",
          image: "/itinerary/images/chengdu-kuanzhai.jpg",
          images: [
            "/itinerary/images/chengdu-kuanzhai.jpg",
            "/itinerary/images/chengdu-kuanzhai-2.jpg",
            "/itinerary/images/chengdu-kuanzhai-3.jpg",
          ],
        },
        {
          id: "d3-s2",
          timeSlot: "10:55–12:30",
          duration: "1h 35m",
          title: "People's Park & Heming Teahouse",
          chineseName: "人民公园 / 鹤鸣茶社",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail:
              "Walk to Qingyang Halal Cluster (10m) or Kuixinglou St (8m)",
            estMinutes: 10,
            estRmb: "¥0",
          },
          winterTip:
            "Slow morning reset: order ¥20–30 jasmine tea in bamboo chairs by the lake and watch locals play mahjong.",
          image: "/itinerary/images/chengdu-heming-tea.jpg",
          images: [
            "/itinerary/images/chengdu-heming-tea.jpg",
            "/itinerary/images/chengdu-heming-2.jpg",
            "/itinerary/images/chengdu-kuanzhai-3.jpg",
          ],
        },
        {
          id: "d3-s3",
          timeSlot: "12:40–14:15",
          duration: "1h 35m",
          title:
            "Lunch: Qingyang Halal (Tianfanglou / Huangchengba) or Kuixinglou",
          chineseName: "天方楼 / 皇城坝牛肉 / 奎星楼街",
          stepType: "food",
          halalStatus: "halal-bonus",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Qingyang to Chunxi Rd hotel (or Metro Line 2)",
            estMinutes: 15,
            estRmb: "¥18",
          },
          winterTip:
            "Tianfanglou (roasted lamb chops & cumin lamb) and Huangchengba Beef (halal Sichuan beef mapo tofu & dan dan noodles) are stress-free eat-everything picks.",
          image: "/itinerary/images/chengdu-halal-lamb.jpg",
          images: [
            "/itinerary/images/chengdu-halal-lamb.jpg",
            "/itinerary/images/chengdu-sichuan-food-3.jpg",
            "/itinerary/images/chengdu-mapo-tofu.jpg",
          ],
        },
        {
          id: "d3-s4",
          timeSlot: "14:30–16:30",
          duration: "2h 00m",
          title: "Mid-Afternoon Hotel Rest & Packing Buffer",
          chineseName: "酒店休息",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Chunxi Rd to Wuhou Shrine / Jinli",
            estMinutes: 15,
            estRmb: "¥18",
          },
          winterTip:
            "Rest up and pre-pack suitcases for tomorrow morning's bullet train to Chongqing.",
          image: "/itinerary/images/chengdu-hotel-1.jpg",
          images: ["/itinerary/images/chengdu-hotel-1.jpg"],
        },
        {
          id: "d3-s5",
          timeSlot: "16:45–17:45",
          duration: "1h 00m",
          title: "Wuhou Shrine (Pre-Dusk Pair)",
          chineseName: "武侯祠",
          stepType: "sight",
          halalStatus: "n/a",
          isOptional: true,
          transitToNext: {
            mode: "Walk",
            routeDetail: "Exits straight into Jinli Ancient Street",
            estMinutes: 2,
            estRmb: "¥0",
          },
          winterTip:
            "Iconic red bamboo-lined walls glow in late afternoon light; closes at 18:00.",
          image: "/itinerary/images/chengdu-jinli-3.jpg",
          images: [
            "/itinerary/images/chengdu-jinli-3.jpg",
            "/itinerary/images/chengdu-kuanzhai-3.jpg",
          ],
        },
        {
          id: "d3-s6",
          timeSlot: "17:45–19:00",
          duration: "1h 15m",
          title: "Jinli Ancient Street (Red Lantern Dusk)",
          chineseName: "锦里古街",
          stepType: "sight",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Jinli to Taikoo Li / IFS",
            estMinutes: 15,
            estRmb: "¥20",
          },
          winterTip:
            "Lanterns switch on at ~18:15–18:30. Treat as a photogenic walk + sweet snacks (tangyou guozi); save main dinner for downtown.",
          image: "/itinerary/images/chengdu-jinli.jpg",
          images: [
            "/itinerary/images/chengdu-jinli.jpg",
            "/itinerary/images/chengdu-jinli-2.jpg",
            "/itinerary/images/chengdu-jinli-3.jpg",
          ],
        },
        {
          id: "d3-s7",
          timeSlot: "19:20–21:30",
          duration: "2h 10m",
          title: "IFS Climbing Panda, Taikoo Li & Farewell Dinner",
          chineseName: "IFS爬墙熊猫 / 成都太古里",
          stepType: "food",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk back to hotel",
            estMinutes: 8,
            estRmb: "¥0",
          },
          winterTip:
            "Take the IFS lift to 7F Sculpture Garden for the panda head selfie, then grab Sichuan beef hotpot or Kung Pao chicken in Taikoo Li.",
          image: "/itinerary/images/chengdu-taikooli.jpg",
          images: [
            "/itinerary/images/chengdu-taikooli.jpg",
            "/itinerary/images/chengdu-taikooli-2.jpg",
            "/itinerary/images/chengdu-taikooli-3.jpg",
          ],
        },
      ],
      dayBackups: [
        {
          id: "d3-b1",
          title: "Wenshu Monastery & Tea Garden",
          chineseName: "文殊院",
          transitFromPath: "15m Metro Line 1 from Tianfu Sq",
          notes: "Free, peaceful Buddhist temple with great vegetarian dining.",
          image: "/itinerary/images/chengdu-kuanzhai-3.jpg",
          images: ["/itinerary/images/chengdu-kuanzhai-3.jpg"],
        },
        {
          id: "d3-b2",
          title: "Sichuan Opera Face-Changing Show (Shufeng Yayun)",
          chineseName: "蜀风雅韵川剧变脸",
          transitFromPath: "10m DiDi from Jinli",
          notes: "20:00 show (~¥180–260) if you want classic Sichuan opera.",
          image: "/itinerary/images/chengdu-jinli-2.jpg",
          images: ["/itinerary/images/chengdu-jinli-2.jpg"],
        },
        {
          id: "d3-b3",
          title: "Chengdu Museum",
          chineseName: "成都博物馆",
          transitFromPath: "Right on Tianfu Square",
          notes: "Free indoor backup (reserve ahead) if winter drizzle gets heavy.",
          image: "/itinerary/images/chengdu-global-centre.jpg",
          images: ["/itinerary/images/chengdu-global-centre.jpg"],
        },
      ],
    },

    // ===================== CHONGQING =====================
    {
      dayNumber: 4,
      date: "2027-01-15",
      weekdayLabel: "Fri Jan 15",
      regionId: "chongqing",
      headline: "Bullet Train Arrival, Temple Cafe & River Cyberpunk",
      baseLocation: "Jiefangbei / Chaotianmen",
      steps: [
        {
          id: "d4-s1",
          timeSlot: "08:30–11:30",
          duration: "3h 00m",
          title: "Bullet Train: Chengdu East to Chongqing North/West",
          chineseName: "成都东站 → 重庆北站 / 重庆西站",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail:
              "Chongqing North/West to Jiefangbei hotel (after 25m Metro ¥4 + 1h 15m CRH ¥154)",
            estMinutes: 25,
            estRmb: "¥35",
          },
          winterTip:
            "Target a 09:15–09:45 G-train so you reach Jiefangbei smoothly before midday rush.",
          image: "/itinerary/images/chongqing-skyline-view.jpg",
          images: [
            "/itinerary/images/chongqing-skyline-view.jpg",
            "/itinerary/images/chongqing-skyline-2.jpg",
          ],
        },
        {
          id: "d4-s2",
          timeSlot: "11:30–13:00",
          duration: "1h 30m",
          title: "Hotel Check-In & Xiaomian Lunch Near Jiefangbei",
          chineseName: "渝小穆重庆清真小面",
          stepType: "hotel",
          halalStatus: "halal-bonus",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk to Luohan Temple",
            estMinutes: 10,
            estRmb: "¥0",
          },
          winterTip:
            "Drop bags (even before 14:00 room ready) and grab halal spicy Chongqing xiaomian at Yu Xiao Mu (No. 78-1 Xinhua Rd).",
          image: "/itinerary/images/chongqing-hotpot-3.jpg",
          images: [
            "/itinerary/images/chongqing-hotpot-3.jpg",
            "/itinerary/images/chongqing-jiefangbei.jpg",
          ],
        },
        {
          id: "d4-s3",
          timeSlot: "13:15–14:15",
          duration: "1h 00m",
          title: "Luohan Temple",
          chineseName: "罗汉寺",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Right next door to S95 Chaociyuan Center",
            estMinutes: 2,
            estRmb: "¥0",
          },
          winterTip:
            "¥20 entry; 1,000-year-old Buddhist temple boxed in by skyscrapers. Quietest early afternoon.",
          image: "/itinerary/images/chongqing-luohan.jpg",
          images: [
            "/itinerary/images/chongqing-luohan.jpg",
            "/itinerary/images/chongqing-luohan-2.jpg",
            "/itinerary/images/chongqing-jiefangbei.jpg",
          ],
        },
        {
          id: "d4-s4",
          timeSlot: "14:20–15:40",
          duration: "1h 20m",
          title: "Cafe Wadingding (S95 Chaociyuan Center 5F)",
          chineseName: "S95超次元中心5楼 瓦丁丁咖啡",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk to Jiefangbei & Chongqing Art Museum",
            estMinutes: 8,
            estRmb: "¥0",
          },
          winterTip:
            "Dry-ice mist runs every 20–30m by the far-left window overlooking temple roofs (~¥40/drink). Backup 1 floor down: 4F DeDe Cafe.",
          image: "/itinerary/images/chongqing-luohan-2.jpg",
          images: [
            "/itinerary/images/chongqing-luohan-2.jpg",
            "/itinerary/images/chongqing-luohan.jpg",
          ],
        },
        {
          id: "d4-s5",
          timeSlot: "15:50–17:00",
          duration: "1h 10m",
          title: "Jiefangbei & Chopsticks Building Exterior",
          chineseName: "解放碑 / 重庆美术馆",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Metro",
            routeDetail:
              "Line 6 Xiaoshizi to Grand Theatre (1 stop, 10m) + 8m walk to riverside",
            estMinutes: 18,
            estRmb: "¥2",
          },
          winterTip:
            "Snap the red interlocking timber facade of the Art Museum outside; optional quick stop at your hotel before sunset.",
          image: "/itinerary/images/chongqing-chopsticks.jpg",
          images: [
            "/itinerary/images/chongqing-chopsticks.jpg",
            "/itinerary/images/chongqing-chopsticks-2.jpg",
            "/itinerary/images/chongqing-jiefangbei-2.jpg",
          ],
        },
        {
          id: "d4-s6",
          timeSlot: "17:30–19:45",
          duration: "2h 15m",
          title:
            "Hongyadong Night Lights from Grand Theatre Riverside / Qiansimen Bridge",
          chineseName: "大剧院江滩公园 / 千厮门大桥 / 洪崖洞",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail:
              "Grand Theatre to Zhang San De Kao Rou or Nanshan Cliff Hotpot",
            estMinutes: 25,
            estRmb: "¥30–40",
          },
          winterTip:
            "Winter Hongyadong lights turn on at 18:00–18:30 while Qiansimen Bridge lights up ~19:30. Stay until 19:35 to catch both lit together. Ignore fast-track scalpers.",
          image: "/itinerary/images/chongqing-hongyadong.jpg",
          images: [
            "/itinerary/images/chongqing-hongyadong.jpg",
            "/itinerary/images/chongqing-hongyadong-2.jpg",
            "/itinerary/images/chongqing-hongyadong-3.jpg",
          ],
        },
        {
          id: "d4-s7",
          timeSlot: "20:15–22:00",
          duration: "1h 45m",
          title:
            "Skyline BBQ / Hotpot: Zhang San De Kao Rou or Nanshan Cliff Hotpot",
          chineseName: "张三的烤肉 / 南山琵琶园 / 黄桷垭烤肉",
          stepType: "food",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Return to Jiefangbei hotel",
            estMinutes: 25,
            estRmb: "¥35",
          },
          winterTip:
            "Order beef, lamb, chicken, squid, and veggies (skip pork belly/sausage; Chongqing hotpot base is beef tallow niuyou).",
          image: "/itinerary/images/chongqing-hotpot.jpg",
          images: [
            "/itinerary/images/chongqing-hotpot.jpg",
            "/itinerary/images/chongqing-hotpot-2.jpg",
            "/itinerary/images/chongqing-skyline-4.jpg",
          ],
        },
      ],
      dayBackups: [
        {
          id: "d4-b1",
          title: "DeDe Cafe (S95 4F)",
          chineseName: "S95超次元中心4楼 DeDe咖啡",
          transitFromPath: "1 floor below Wadingding",
          notes:
            "Same temple-roof angle with shorter wait times if 5F is full.",
          image: "/itinerary/images/chongqing-luohan.jpg",
          images: ["/itinerary/images/chongqing-luohan.jpg"],
        },
        {
          id: "d4-b2",
          title: "Kaya Turkish Restaurant (Halal Backup)",
          chineseName: "卡亚土耳其餐厅(英利大融城6楼)",
          transitFromPath: "3m walk from Jiefangbei",
          notes: "Great low-effort non-spicy halal dinner if you skip Nanshan.",
          image: "/itinerary/images/chengdu-halal-lamb.jpg",
          images: ["/itinerary/images/chengdu-halal-lamb.jpg"],
        },
      ],
    },

    {
      dayNumber: 5,
      date: "2027-01-16",
      weekdayLabel: "Sat Jan 16",
      regionId: "chongqing",
      headline:
        "1949 Theatre, 8D Transit, Cloud Eye Dusk & Drone Show Night",
      baseLocation: "Jiefangbei / Chaotianmen",
      steps: [
        {
          id: "d5-s1",
          timeSlot: "10:00–11:30",
          duration: "1h 30m",
          title: "Slow Morning Coffee & Optional Shibati Walk",
          chineseName: "十八梯 / 咖啡休息",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Metro",
            routeDetail: "Line 1 Xiaoshizi to Ciqikou (~35m, ¥4) or DiDi (~30m, ¥35)",
            estMinutes: 35,
            estRmb: "¥4",
          },
          winterTip: "Keep Saturday morning light; tonight runs past 22:30.",
          image: "/itinerary/images/chongqing-shibati.jpg",
          images: [
            "/itinerary/images/chongqing-shibati.jpg",
            "/itinerary/images/chongqing-shibati-2.jpg",
          ],
        },
        {
          id: "d5-s2",
          timeSlot: "12:00–13:15",
          duration: "1h 15m",
          title: "Quick Ciqikou Stroll & Early Lunch",
          chineseName: "磁器口古镇",
          stepType: "food",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk to Chongqing 1949 Grand Theatre lobby",
            estMinutes: 10,
            estRmb: "¥0",
          },
          winterTip:
            "Grab beef noodles or skewers near Ciqikou and reach the 1949 lobby by 13:30 for the English audio headset.",
          image: "/itinerary/images/chongqing-shibati-2.jpg",
          images: [
            "/itinerary/images/chongqing-shibati-2.jpg",
            "/itinerary/images/chongqing-hotpot-3.jpg",
          ],
        },
        {
          id: "d5-s3",
          timeSlot: "14:00–15:15",
          duration: "1h 15m",
          title: "Chongqing 1949 Rotating Theatre",
          chineseName: "重庆1949大剧院",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail:
              "1949 Theatre to Liziba / Metro Line 2 boarding stop (~20m, ¥25)",
            estMinutes: 20,
            estRmb: "¥25",
          },
          winterTip:
            "Book the 14:00 matinee (not 16:00) to fit Cloud Eye sunset + Deyi World + 20:30 Drone Show. Latecomers barred from rotating seats.",
          image: "/itinerary/images/chongqing-chopsticks-2.jpg",
          images: [
            "/itinerary/images/chongqing-chopsticks-2.jpg",
            "/itinerary/images/chongqing-shibati-2.jpg",
          ],
        },
        {
          id: "d5-s4",
          timeSlot: "15:40–16:15",
          duration: "35m",
          title: "Ride Metro Line 2 Through Liziba Station",
          chineseName: "李子坝轻轨站",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Metro",
            routeDetail: "Stay on Line 2 to Linjiangmen (~12m, ¥2) + 6m walk",
            estMinutes: 18,
            estRmb: "¥2",
          },
          winterTip:
            "Stand at the front/rear glass window to film riding straight through the building; skip the crowded ground viewing deck.",
          image: "/itinerary/images/chongqing-liziba.jpg",
          images: [
            "/itinerary/images/chongqing-liziba.jpg",
            "/itinerary/images/chongqing-liziba-2.jpg",
            "/itinerary/images/chongqing-skyline-3.jpg",
          ],
        },
        {
          id: "d5-s5",
          timeSlot: "16:25–17:00",
          duration: "35m",
          title: "Kuixinglou Square (22F Optical Illusion)",
          chineseName: "魁星楼",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk to Cloud Eye (United International Building)",
            estMinutes: 12,
            estRmb: "¥0",
          },
          winterTip:
            "Walk off a flat street plaza straight onto what turns out to be a 22nd-floor rooftop. Free.",
          image: "/itinerary/images/chongqing-jiefangbei.jpg",
          images: [
            "/itinerary/images/chongqing-jiefangbei.jpg",
            "/itinerary/images/chongqing-jiefangbei-2.jpg",
          ],
        },
        {
          id: "d5-s6",
          timeSlot: "17:15–18:25",
          duration: "1h 10m",
          title: "Cloud Eye Observatory (67F Sunset & Blue Hour)",
          chineseName: "云端之眼",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk to Deyi World",
            estMinutes: 10,
            estRmb: "¥0",
          },
          winterTip:
            "Sunset is 18:17. Arrive at 17:15 for daylight-to-neon transition on the 360° open rooftop (~¥68, best value in Chongqing).",
          image: "/itinerary/images/chongqing-skyline-view.jpg",
          images: [
            "/itinerary/images/chongqing-skyline-view.jpg",
            "/itinerary/images/chongqing-skyline-2.jpg",
            "/itinerary/images/chongqing-skyline-3.jpg",
          ],
        },
        {
          id: "d5-s7",
          timeSlot: "18:35–19:20",
          duration: "45m",
          title: "Deyi World Neon Cyberpunk Alley",
          chineseName: "得意世界",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail:
              "Deyi World to Nanbin Rd Changjiahui (~15m, ¥20) or walk 15m to Chaotianmen",
            estMinutes: 15,
            estRmb: "¥20",
          },
          winterTip:
            "Shoot Deyi World BEFORE the drone show; winter neon facades switch off around 21:30.",
          image: "/itinerary/images/chongqing-hero.jpg",
          images: [
            "/itinerary/images/chongqing-hero.jpg",
            "/itinerary/images/chongqing-hongyadong-3.jpg",
          ],
        },
        {
          id: "d5-s8",
          timeSlot: "19:45–21:00",
          duration: "1h 15m",
          title: "20:30 Saturday Drone Show (Verify Jan 2027 Notice)",
          chineseName: "南滨路长嘉汇 / 朝天门",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail:
              "Nanbin Rd to Jiaochangkou Muslim Building (No. 5 Zhongxing Rd)",
            estMinutes: 15,
            estRmb: "¥20",
          },
          winterTip:
            "CHECK JAN 2027 OFFICIAL SCHEDULE on Jan 3–5 (Jan 2026 paused mid-month Saturday shows). If confirmed, claim railing by 19:45.",
          image: "/itinerary/images/chongqing-skyline-4.jpg",
          images: [
            "/itinerary/images/chongqing-skyline-4.jpg",
            "/itinerary/images/chongqing-skyline-2.jpg",
            "/itinerary/images/chongqing-hongyadong-2.jpg",
          ],
        },
        {
          id: "d5-s9",
          timeSlot: "21:15–22:45",
          duration: "1h 30m",
          title: "Jiaochangkou Halal Hotpot Dinner",
          chineseName: "真伊顺重庆火锅 (中兴路5号)",
          stepType: "food",
          halalStatus: "halal-bonus",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk back to Jiefangbei hotel",
            estMinutes: 8,
            estRmb: "¥0",
          },
          winterTip:
            "Eating after 21:00 avoids dinner rush and removes pre-show stress; Chongqing hotpot spots stay lively past midnight.",
          image: "/itinerary/images/chongqing-hotpot-2.jpg",
          images: [
            "/itinerary/images/chongqing-hotpot-2.jpg",
            "/itinerary/images/chongqing-hotpot.jpg",
            "/itinerary/images/chengdu-halal-lamb.jpg",
          ],
        },
      ],
      dayBackups: [
        {
          id: "d5-b1",
          title: "No-Drone-Show Plan: Early Hotpot + Daijia Alley Cliffside Walk",
          chineseName: "戴家巷崖壁步道 / 来福士",
          transitFromPath: "10–15m walk from Jiaochangkou",
          notes:
            "If Jan 16 has no drone show, eat Halal Hotpot at 19:30 then stroll Daijia Alley & Raffles City Chaotianmen.",
          image: "/itinerary/images/chongqing-hongyadong-2.jpg",
          images: ["/itinerary/images/chongqing-hongyadong-2.jpg"],
        },
        {
          id: "d5-b2",
          title: "Yangtze River Cableway",
          chineseName: "长江索道",
          transitFromPath: "Next door to Cloud Eye",
          notes:
            "¥30 one-way; only worth doing if live WeChat queue is under 30 minutes.",
          image: "/itinerary/images/chongqing-skyline-3.jpg",
          images: ["/itinerary/images/chongqing-skyline-3.jpg"],
        },
      ],
    },

    {
      dayNumber: 6,
      date: "2027-01-17",
      weekdayLabel: "Sun Jan 17",
      regionId: "chongqing",
      headline: "Wulong Karst Gorges Full Day & Bayi Haochi Snacks",
      baseLocation: "Jiefangbei / Chaotianmen",
      steps: [
        {
          id: "d6-s1",
          timeSlot: "07:15–08:00",
          duration: "45m",
          title: "Jiefangbei to Chongqing East Railway Station",
          chineseName: "解放碑 → 重庆东站",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Bullet Train",
            routeDetail: "Chongqing East to Wulong South (CRH)",
            estMinutes: 40,
            estRmb: "¥55–70",
          },
          winterTip:
            "Take a DiDi (~25m, ¥50) instead of Metro Line 6 (~40m) at 07:15 to save sleep and station walking.",
          image: "/itinerary/images/chongqing-wulong-2.jpg",
          images: ["/itinerary/images/chongqing-wulong-2.jpg"],
        },
        {
          id: "d6-s2",
          timeSlot: "08:15–09:55",
          duration: "1h 40m",
          title:
            "Bullet Train to Wulong South + Scenic Shuttle to Visitor Center",
          chineseName: "重庆东站 → 武隆南站 → 仙女山游客中心",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Park Shuttle",
            routeDetail: "Visitor Center to Three Natural Bridges entry",
            estMinutes: 15,
            estRmb: "Included in park pass",
          },
          winterTip:
            "CRITICAL: Book Wulong South (武隆南站), NOT old Wulong Station. Official shuttle to Fairy Mountain Visitor Center takes 45–60m (¥16).",
          image: "/itinerary/images/chongqing-wulong-3.jpg",
          images: ["/itinerary/images/chongqing-wulong-3.jpg"],
        },
        {
          id: "d6-s3",
          timeSlot: "10:00–13:00",
          duration: "3h 00m",
          title: "Wulong Three Natural Bridges",
          chineseName: "武隆天生三桥",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Park Shuttle",
            routeDetail: "Internal shuttle transfer to Longshuixia Gorge",
            estMinutes: 15,
            estRmb: "¥15",
          },
          winterTip:
            "Winter hours: 08:30–16:30. Canyon floor sits around 2–5°C and stays damp; wear warm gloves and grippy shoes.",
          image: "/itinerary/images/chongqing-wulong-bridges.jpg",
          images: [
            "/itinerary/images/chongqing-wulong-bridges.jpg",
            "/itinerary/images/chongqing-wulong-2.jpg",
            "/itinerary/images/chongqing-wulong-3.jpg",
          ],
        },
        {
          id: "d6-s4",
          timeSlot: "13:00–13:35",
          duration: "35m",
          title: "Trail Lunch / Hot Coffee Break",
          chineseName: "仙女山游客中心简餐",
          stepType: "free-time",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk to Longshuixia Gorge entrance",
            estMinutes: 5,
            estRmb: "¥0",
          },
          winterTip:
            "Bring bakery buns/snacks from Chongqing and keep lunch grab-and-go so you beat the 16:30 winter cutoff.",
          image: "/itinerary/images/chongqing-wulong-2.jpg",
          images: ["/itinerary/images/chongqing-wulong-2.jpg"],
        },
        {
          id: "d6-s5",
          timeSlot: "13:40–15:25",
          duration: "1h 45m",
          title: "Longshuixia Fissure Gorge",
          chineseName: "龙水峡地缝",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Park Shuttle",
            routeDetail:
              "Park shuttle (15m) to Visitor Center to Station Shuttle (55m, ¥16) to Wulong South",
            estMinutes: 75,
            estRmb: "¥16",
          },
          winterTip:
            "Steep, wet limestone staircases inside a narrow vertical crack with waterfalls.",
          image: "/itinerary/images/chongqing-gorge-1.jpg",
          images: [
            "/itinerary/images/chongqing-gorge-1.jpg",
            "/itinerary/images/chongqing-wulong-3.jpg",
            "/itinerary/images/chongqing-wulong-2.jpg",
          ],
        },
        {
          id: "d6-s6",
          timeSlot: "15:45–18:45",
          duration: "3h 00m",
          title:
            "Return Buffer: Visitor Center to Wulong South to Chongqing East",
          chineseName: "武隆南站 → 重庆东站 → 解放碑",
          stepType: "transit",
          halalStatus: "n/a",
          winterTip:
            "Be at the Visitor Center bus stop 1.5–2h before your ~17:30–18:00 CRH train. Sunday return trains sell out; book 15 days ahead.",
          image: "/itinerary/images/chongqing-skyline-3.jpg",
          images: ["/itinerary/images/chongqing-skyline-3.jpg"],
        },
        {
          id: "d6-s7",
          timeSlot: "19:15–21:00",
          duration: "1h 45m",
          title: "Bayi Haochi Street Snacks & Recovery Dinner",
          chineseName: "八一好吃街",
          stepType: "food",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk back to hotel",
            estMinutes: 5,
            estRmb: "¥0",
          },
          winterTip:
            "Reward tired legs right beside Jiefangbei with grilled squid, halal beef skewers, iced jelly (冰粉), and brown sugar rice cakes (红糖糍粑).",
          image: "/itinerary/images/chongqing-hotpot-3.jpg",
          images: [
            "/itinerary/images/chongqing-hotpot-3.jpg",
            "/itinerary/images/chongqing-hotpot.jpg",
            "/itinerary/images/chongqing-jiefangbei-2.jpg",
          ],
        },
      ],
      dayBackups: [
        {
          id: "d6-b1",
          title: "Skip Longshuixia: Early Train + Shibati / Daijia Sunset",
          chineseName: "十八梯 / 戴家巷",
          transitFromPath: "Catch ~15:30 CRH back to Chongqing",
          notes: "Smart pivot if tired or if gorge stairs are icy.",
          image: "/itinerary/images/chongqing-shibati.jpg",
          images: ["/itinerary/images/chongqing-shibati.jpg"],
        },
        {
          id: "d6-b2",
          title: "Trip.com Private Car / Small-Group Van from Jiefangbei",
          chineseName: "解放碑武隆直通车",
          transitFromPath: "~2.5h highway each way",
          notes:
            "Eliminates 2 rail/shuttle transfers if Sunday train times do not align cleanly.",
          image: "/itinerary/images/chongqing-wulong-bridges.jpg",
          images: ["/itinerary/images/chongqing-wulong-bridges.jpg"],
        },
      ],
    },

    // ===================== YUNNAN =====================
    {
      dayNumber: 7,
      date: "2027-01-18",
      weekdayLabel: "Mon Jan 18",
      regionId: "yunnan",
      headline: "Flight to Sunny Yunnan, Shuhe Base & Lijiang Lanterns",
      baseLocation: "Shuhe Ancient Town, Lijiang",
      steps: [
        {
          id: "d7-s1",
          timeSlot: "07:30–11:15",
          duration: "3h 45m",
          title: "Direct Flight: Chongqing (CKG) to Lijiang (LJG)",
          chineseName: "重庆江北机场 → 丽江三义机场",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail:
              "Lijiang Airport (LJG) to Shuhe Ancient Town (after DiDi to CKG ~35m ¥65 + 1h 40m flight)",
            estMinutes: 45,
            estRmb: "¥90–110",
          },
          winterTip:
            "Target daily Lucky Air 8L9816 (09:35–11:15) instead of 07:05 West Air. Expect sunny 15°C blue skies on arrival.",
          image: "/itinerary/images/yunnan-hero.jpg",
          images: [
            "/itinerary/images/yunnan-hero.jpg",
            "/itinerary/images/yunnan-lijiang-3.jpg",
          ],
        },
        {
          id: "d7-s2",
          timeSlot: "12:15–13:45",
          duration: "1h 30m",
          title: "Check-In & Altitude Acclimatization in Shuhe Ancient Town",
          chineseName: "束河古镇",
          stepType: "hotel",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk inside Shuhe cobble lanes",
            estMinutes: 8,
            estRmb: "¥0",
          },
          winterTip:
            "Lijiang sits at 2,400m. Hydrate heavily, move slowly on day 1, and swap heavy down coat for a fleece in afternoon sun.",
          image: "/itinerary/images/yunnan-shuhe.jpg",
          images: [
            "/itinerary/images/yunnan-shuhe.jpg",
            "/itinerary/images/yunnan-shuhe-2.jpg",
            "/itinerary/images/yunnan-shuhe-3.jpg",
          ],
        },
        {
          id: "d7-s3",
          timeSlot: "13:45–15:30",
          duration: "1h 45m",
          title:
            "Lunch: Wild Mushroom Hotpot or Shuhe Halal Yak-Beef Hotpot",
          chineseName: "束河新月阁清真饭店 / 杰佳清真牛肉馆 / 野生菌火锅",
          stepType: "food",
          halalStatus: "halal-bonus",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Wander Shuhe streams & cafes",
            estMinutes: 5,
            estRmb: "¥0",
          },
          winterTip:
            "Flavor reset after Sichuan spice: mild forest mushroom chicken broth or tender highland yak beef.",
          image: "/itinerary/images/yunnan-food-2.jpg",
          images: [
            "/itinerary/images/yunnan-food-2.jpg",
            "/itinerary/images/yunnan-mushroom-hotpot.jpg",
            "/itinerary/images/yunnan-food-3.jpg",
          ],
        },
        {
          id: "d7-s4",
          timeSlot: "15:30–17:15",
          duration: "1h 45m",
          title: "Slow Shuhe Stroll & Snow-Peak Rooftop Coffee",
          chineseName: "束河古镇雪山咖啡",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Shuhe to Lijiang Old Town (Dayan)",
            estMinutes: 20,
            estRmb: "¥25",
          },
          winterTip:
            "Enjoy golden afternoon light hitting Jade Dragon Snow Mountain right down the quiet cobble streets.",
          image: "/itinerary/images/yunnan-shuhe-2.jpg",
          images: ["/itinerary/images/yunnan-shuhe-2.jpg"],
        },
        {
          id: "d7-s5",
          timeSlot: "17:45–20:30",
          duration: "2h 45m",
          title: "Lijiang Old Town (Dayan) Lanterns & Lion Hill View",
          chineseName: "丽江古城 / 大研古镇 / 狮子山",
          stepType: "sight",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Lijiang Old Town to Shuhe courtyard hotel",
            estMinutes: 20,
            estRmb: "¥25",
          },
          winterTip:
            "Sunset is 18:46. Grab a Lion Hill cafe terrace seat by 18:15 for dusk-to-lantern views; try roasted milk fan (烤乳扇) & fresh rose cakes (鲜花饼).",
          image: "/itinerary/images/yunnan-lijiang-oldtown.jpg",
          images: [
            "/itinerary/images/yunnan-lijiang-oldtown.jpg",
            "/itinerary/images/yunnan-lijiang-2.jpg",
            "/itinerary/images/yunnan-lijiang-3.jpg",
          ],
        },
      ],
      dayBackups: [
        {
          id: "d7-b1",
          title: "Baisha Ancient Town (Ultra-Quiet Snow-View Cafes)",
          chineseName: "白沙古镇",
          transitFromPath: "15m DiDi north of Shuhe",
          notes:
            "Even calmer than Shuhe and closest to Jade Dragon; swap for half of Lijiang Old Town if you dislike crowds.",
          image: "/itinerary/images/yunnan-shuhe-3.jpg",
          images: ["/itinerary/images/yunnan-shuhe-3.jpg"],
        },
        {
          id: "d7-b2",
          title: "Black Dragon Pool Park",
          chineseName: "黑龙潭公园",
          transitFromPath: "10m DiDi from Lijiang Old Town",
          notes: "Classic clear-sky snow-peak reflection pond.",
          image: "/itinerary/images/yunnan-hero.jpg",
          images: ["/itinerary/images/yunnan-hero.jpg"],
        },
      ],
    },

    {
      dayNumber: 8,
      date: "2027-01-19",
      weekdayLabel: "Tue Jan 19",
      regionId: "yunnan",
      headline: "Golden Mountain Sunrise, Spruce Meadow & Blue Moon Valley",
      baseLocation: "Shuhe Ancient Town, Lijiang",
      steps: [
        {
          id: "d8-s1",
          timeSlot: "07:00–07:40",
          duration: "40m",
          title: "Shuhe to Gan Haizi / Dongba Valley",
          chineseName: "束河 → 甘海子 / 东巴谷",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Park Shuttle",
            routeDetail:
              "Park Eco-Bus (included in ¥20 shuttle) from Gan Haizi Visitor Center after sunrise",
            estMinutes: 15,
            estRmb: "¥20",
          },
          winterTip:
            "Pre-book DiDi/car (~¥80–100). Freezing 0–3°C morning: wear full down jacket, beanie, and gloves.",
          image: "/itinerary/images/yunnan-jade-2.jpg",
          images: ["/itinerary/images/yunnan-jade-2.jpg"],
        },
        {
          id: "d8-s2",
          timeSlot: "07:45–08:25",
          duration: "40m",
          title: "Golden Mountain Sunrise (Rizhao Jinshan)",
          chineseName: "日照金山",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Park Shuttle",
            routeDetail: "Eco-Bus to Spruce Meadow lower cable station",
            estMinutes: 15,
            estRmb: "Included",
          },
          winterTip:
            "Mid-Jan sunrise is 08:08; first golden alpenglow hits the 5,596m peak around 07:55–08:12. Dry January gives highest clear-sky odds.",
          image: "/itinerary/images/yunnan-jade-dragon.jpg",
          images: [
            "/itinerary/images/yunnan-jade-dragon.jpg",
            "/itinerary/images/yunnan-jade-2.jpg",
            "/itinerary/images/yunnan-jade-3.jpg",
          ],
        },
        {
          id: "d8-s3",
          timeSlot: "08:45–10:45",
          duration: "2h 00m",
          title: "Jade Dragon Spruce Meadow Cable Car (3,240m)",
          chineseName: "玉龙雪山云杉坪索道",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Park Shuttle",
            routeDetail: "Eco-Bus down to Blue Moon Valley",
            estMinutes: 15,
            estRmb: "Included",
          },
          winterTip:
            "Book the 08:30–09:30 slot (releases 7d prior at 21:00 CST). Much easier tickets and lower altitude risk than Glacier Park (4,506m).",
          image: "/itinerary/images/yunnan-jade-3.jpg",
          images: [
            "/itinerary/images/yunnan-jade-3.jpg",
            "/itinerary/images/yunnan-impression-lijiang.jpg",
            "/itinerary/images/yunnan-jade-2.jpg",
          ],
        },
        {
          id: "d8-s4",
          timeSlot: "11:00–12:35",
          duration: "1h 35m",
          title: "Blue Moon Valley",
          chineseName: "蓝月谷",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Park Shuttle",
            routeDetail: "Eco-Bus back to Gan Haizi Theatre",
            estMinutes: 15,
            estRmb: "Included",
          },
          winterTip:
            "Glacial turquoise pools glow sharpest under high midday sun. Walk between the 4 terraced lakes (skip the ¥50 battery car).",
          image: "/itinerary/images/yunnan-blue-moon.jpg",
          images: [
            "/itinerary/images/yunnan-blue-moon.jpg",
            "/itinerary/images/yunnan-bluemoon-2.jpg",
            "/itinerary/images/yunnan-hero.jpg",
          ],
        },
        {
          id: "d8-s5",
          timeSlot: "12:45–13:20",
          duration: "35m",
          title: "Lunch & Warm Rest at Gan Haizi",
          chineseName: "甘海子雪厨餐厅 / 简餐休息",
          stepType: "free-time",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk to Impression Lijiang theatre gates",
            estMinutes: 5,
            estRmb: "¥0",
          },
          winterTip:
            "Grab hot food/coffee and take seats early; UV glare is intense, bring sunglasses.",
          image: "/itinerary/images/yunnan-mushroom-hotpot.jpg",
          images: ["/itinerary/images/yunnan-mushroom-hotpot.jpg"],
        },
        {
          id: "d8-s6",
          timeSlot: "13:30–14:45",
          duration: "1h 15m",
          title: "Impression Lijiang Outdoor Show",
          chineseName: "印象丽江",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Gan Haizi to Shuhe Ancient Town (~40m, ¥80–100)",
            estMinutes: 40,
            estRmb: "¥80–100",
          },
          winterTip:
            "70-min outdoor cultural show framed directly by Jade Dragon Snow Mountain. Verify Jan showtime (typically 11:10 & 13:30).",
          image: "/itinerary/images/yunnan-impression-lijiang.jpg",
          images: [
            "/itinerary/images/yunnan-impression-lijiang.jpg",
            "/itinerary/images/yunnan-jade-2.jpg",
            "/itinerary/images/yunnan-jade-dragon.jpg",
          ],
        },
        {
          id: "d8-s7",
          timeSlot: "15:30–18:00",
          duration: "2h 30m",
          title: "Afternoon Recovery & Confirm TLG Private Driver",
          chineseName: "束河休息",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk to dinner in Shuhe",
            estMinutes: 8,
            estRmb: "¥0",
          },
          winterTip:
            "High-altitude sun drains energy fast: nap, hydrate, and reconfirm tomorrow's 09:30 private car pickup on WeChat.",
          image: "/itinerary/images/yunnan-shuhe.jpg",
          images: ["/itinerary/images/yunnan-shuhe.jpg"],
        },
        {
          id: "d8-s8",
          timeSlot: "18:30–20:15",
          duration: "1h 45m",
          title: "Dinner: Halal Tongpiao Beef or Crossing-the-Bridge Noodles",
          chineseName: "巍山清真铜瓢牛肉馆 / 过桥米线",
          stepType: "food",
          halalStatus: "halal-bonus",
          winterTip:
            "If eating Crossing-the-Bridge noodles at a non-halal shop, request chicken/beef only (不要火腿/猪肉).",
          image: "/itinerary/images/yunnan-food-3.jpg",
          images: [
            "/itinerary/images/yunnan-food-3.jpg",
            "/itinerary/images/chengdu-halal-lamb.jpg",
          ],
        },
      ],
      dayBackups: [
        {
          id: "d8-b1",
          title: "Wind Closure Backup: Blue Moon Valley + Baisha Ancient Town",
          chineseName: "白沙古镇",
          transitFromPath: "25m DiDi from Jade Dragon gate",
          notes:
            "If high winter wind suspends Spruce Meadow cable car, finish Blue Moon Valley + Impression Lijiang then spend the afternoon cafe-hopping in Baisha.",
          image: "/itinerary/images/yunnan-shuhe-3.jpg",
          images: ["/itinerary/images/yunnan-shuhe-3.jpg"],
        },
      ],
    },

    {
      dayNumber: 9,
      date: "2027-01-20",
      weekdayLabel: "Wed Jan 20",
      regionId: "yunnan",
      headline: "Upper Tiger Leaping Gorge & Zero-Hike Cliff Hotel",
      baseLocation: "Bendiwan Village, Tiger Leaping Gorge",
      steps: [
        {
          id: "d9-s1",
          timeSlot: "09:30–11:30",
          duration: "2h 00m",
          title: "Private Car: Shuhe to Upper Tiger Leaping Gorge",
          chineseName: "束河 → 上虎跳峡",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "On-Site",
            routeDetail: "Walk into Upper Gorge viewpoint stairs/escalator",
            estMinutes: 5,
            estRmb: "¥45–50 entry",
          },
          winterTip:
            "Depart at 09:30 so morning black ice melts off the mountain highway (~¥450–550 one-way or ~¥850–1,000 2-day round-trip via hotel/Trip.com).",
          image: "/itinerary/images/yunnan-tlg-2.jpg",
          images: ["/itinerary/images/yunnan-tlg-2.jpg"],
        },
        {
          id: "d9-s2",
          timeSlot: "11:30–13:00",
          duration: "1h 30m",
          title: "Upper Tiger Leaping Gorge (Stairs / Escalator)",
          chineseName: "上虎跳峡景区",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Private Car",
            routeDetail:
              "Upper Gorge to Bendiwan Village mountain road (zero hike)",
            estMinutes: 45,
            estRmb: "Included in car hire",
          },
          winterTip:
            "Optional cliffside escalator saves the steep climb back up from the roaring Tiger Leaping Stone rapids.",
          image: "/itinerary/images/yunnan-tlg.jpg",
          images: [
            "/itinerary/images/yunnan-tlg.jpg",
            "/itinerary/images/yunnan-tlg-2.jpg",
            "/itinerary/images/yunnan-tlg-3.jpg",
          ],
        },
        {
          id: "d9-s3",
          timeSlot: "13:50–15:00",
          duration: "1h 10m",
          title: "Check-In & Lunch at Bendiwan Cliff Hotel",
          chineseName: "本地湾村：牧野悬崖酒店 / 中途客栈",
          stepType: "hotel",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Short flat stroll to Qiya Cafe",
            estMinutes: 5,
            estRmb: "¥0",
          },
          winterTip:
            "Zero hiking required: private car drops you directly at the cliff village road staring across at the 5,000m snow wall.",
          image: "/itinerary/images/yunnan-tlg-3.jpg",
          images: [
            "/itinerary/images/yunnan-tlg-3.jpg",
            "/itinerary/images/yunnan-tlg.jpg",
          ],
        },
        {
          id: "d9-s4",
          timeSlot: "15:00–17:30",
          duration: "2h 30m",
          title: "Qiya Cafe & Cliff Terrace Slow Chill",
          chineseName: "奇岩咖啡 / 悬崖露台",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Return to hotel balcony for sunset",
            estMinutes: 5,
            estRmb: "¥0",
          },
          winterTip:
            "Peak slow-travel highlight of the trip. Direct afternoon sun feels warm (12–15°C), then drops sharply after 17:30.",
          image: "/itinerary/images/yunnan-tlg-3.jpg",
          images: [
            "/itinerary/images/yunnan-tlg-3.jpg",
            "/itinerary/images/yunnan-tlg-2.jpg",
          ],
        },
        {
          id: "d9-s5",
          timeSlot: "17:30–19:00",
          duration: "1h 30m",
          title: "Canyon Sunset & Winter Stargazing",
          chineseName: "峡谷日落 + 星空",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "On-Site",
            routeDetail: "On-site guesthouse dining room",
            estMinutes: 1,
            estRmb: "¥0",
          },
          winterTip:
            "Sunset ~18:47; pink alpenglow fades off the snow cliffs straight into pitch-black stargazing.",
          image: "/itinerary/images/yunnan-tlg-2.jpg",
          images: ["/itinerary/images/yunnan-tlg-2.jpg"],
        },
        {
          id: "d9-s6",
          timeSlot: "19:00–20:30",
          duration: "1h 30m",
          title: "Cliff Guesthouse Dinner",
          chineseName: "客栈晚餐",
          stepType: "food",
          halalStatus: "no-pork-ok",
          winterTip:
            "Limited dining on the cliff: eat on-site (chicken pot, stir-fried beef, highland potatoes, veggies; show no-pork/no-lard card).",
          image: "/itinerary/images/yunnan-food-3.jpg",
          images: ["/itinerary/images/yunnan-food-3.jpg"],
        },
      ],
      dayBackups: [
        {
          id: "d9-b1",
          title: "Flat 20-Min Stroll to Guanyin Waterfall",
          chineseName: "观音瀑布",
          transitFromPath: "15m flat walk outside Halfway Guesthouse",
          notes:
            "Canyon waterfall view along the High Trail with zero strenuous climbing.",
          image: "/itinerary/images/yunnan-tlg.jpg",
          images: ["/itinerary/images/yunnan-tlg.jpg"],
        },
        {
          id: "d9-b2",
          title: "Road-Ice Contingency: Pivot to Dali Erhai Lake",
          chineseName: "大理洱海 / 心邸咖啡",
          transitFromPath: "2h bullet train Lijiang to Dali",
          notes:
            "Only if a rare winter storm closes the narrow upper Bendiwan cliff road.",
          image: "/itinerary/images/yunnan-dali-erhai-3.jpg",
          images: ["/itinerary/images/yunnan-dali-erhai-3.jpg"],
        },
      ],
    },

    {
      dayNumber: 10,
      date: "2027-01-21",
      weekdayLabel: "Thu Jan 21",
      regionId: "yunnan",
      headline:
        "Cliff Sunrise, Lijiang to Kunming Train & Shuncheng Halal Night",
      baseLocation: "Central Kunming (Dongfeng Sq / Tangzixiang)",
      steps: [
        {
          id: "d10-s1",
          timeSlot: "07:45–08:45",
          duration: "1h 00m",
          title: "Cliff Balcony Sunrise & Breakfast",
          chineseName: "峡谷日出 + 早餐",
          stepType: "sight",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "Private Car",
            routeDetail:
              "Bendiwan Village to Lijiang Railway Station (pre-arranged pickup)",
            estMinutes: 150,
            estRmb: "Part of round-trip hire (~¥450 one-way)",
          },
          winterTip:
            "Sunrise illuminates the opposite snow cliff around 08:08–08:25; sip coffee straight from your balcony.",
          image: "/itinerary/images/yunnan-tlg-3.jpg",
          images: ["/itinerary/images/yunnan-tlg-3.jpg"],
        },
        {
          id: "d10-s2",
          timeSlot: "09:30–12:00",
          duration: "2h 30m",
          title: "Private Car: Bendiwan Village to Lijiang Railway Station",
          chineseName: "本地湾 → 丽江站",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "On-Site",
            routeDetail: "Passport security & boarding gate",
            estMinutes: 15,
            estRmb: "¥0",
          },
          winterTip:
            "Leaving at 09:30 locks in a safe 1-hour buffer for mountain traffic ahead of the 13:01 bullet train.",
          image: "/itinerary/images/yunnan-lijiang-2.jpg",
          images: ["/itinerary/images/yunnan-lijiang-2.jpg"],
        },
        {
          id: "d10-s3",
          timeSlot: "12:00–13:01",
          duration: "1h 01m",
          title: "Station Lunch & Boarding Buffer",
          chineseName: "丽江站候车",
          stepType: "free-time",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "Bullet Train",
            routeDetail:
              "CRH C456: Lijiang Station to Kunming Station (13:01 to 17:01)",
            estMinutes: 240,
            estRmb: "¥220",
          },
          winterTip:
            "HIGHEST CHUNYUN RISK: pre-order C456 before Jan 7 (15d release) and arrive at central Kunming Station (昆明站), NOT Kunming South.",
          image: "/itinerary/images/yunnan-lijiang-3.jpg",
          images: ["/itinerary/images/yunnan-lijiang-3.jpg"],
        },
        {
          id: "d10-s4",
          timeSlot: "13:01–17:01",
          duration: "4h 00m",
          title: "Bullet Train: Lijiang to Kunming Station",
          chineseName: "丽江站 → 昆明站",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail:
              "Kunming Station to Dongfeng Sq / Tangzixiang hotel (~15m, ¥15–20)",
            estMinutes: 15,
            estRmb: "¥15–20",
          },
          winterTip: "Scenic afternoon ride south; recharge phones and unwind.",
          image: "/itinerary/images/yunnan-hero.jpg",
          images: ["/itinerary/images/yunnan-hero.jpg"],
        },
        {
          id: "d10-s5",
          timeSlot: "17:30–18:45",
          duration: "1h 15m",
          title: "Check-In & Rest Near Dongfeng Sq / Tangzixiang",
          chineseName: "南屏街 / 东风广场入住",
          stepType: "hotel",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk to Shuncheng Mosque Halal Street",
            estMinutes: 10,
            estRmb: "¥0",
          },
          winterTip:
            "Stay near Tangzixiang (Lines 2/6) for zero-stress Metro Line 6 airport access tomorrow.",
          image: "/itinerary/images/yunnan-dali-oldtown-2.jpg",
          images: ["/itinerary/images/yunnan-dali-oldtown-2.jpg"],
        },
        {
          id: "d10-s6",
          timeSlot: "19:00–21:00",
          duration: "2h 00m",
          title: "Shuncheng Mosque Halal Street Farewell Feast",
          chineseName: "顺城街清真美食街",
          stepType: "food",
          halalStatus: "halal-bonus",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk back to hotel",
            estMinutes: 10,
            estRmb: "¥0",
          },
          winterTip:
            "Kunming's iconic Hui Muslim street: try halal small-pot beef rice noodles (小锅米线), crispy fried beef jerky (干巴), and Yunnan mushroom rice.",
          image: "/itinerary/images/chengdu-halal-lamb.jpg",
          images: [
            "/itinerary/images/chengdu-halal-lamb.jpg",
            "/itinerary/images/yunnan-mushroom-hotpot.jpg",
          ],
        },
      ],
      dayBackups: [
        {
          id: "d10-b1",
          title: "Later Train Option (C460 16:52 to 20:55 or C88 18:41 to 22:04)",
          chineseName: "晚班高铁 C460 / C88",
          transitFromPath: "Linger on cliff until 13:30",
          notes:
            "Gives an extra lazy morning at Tiger Leaping Gorge at the cost of a late Kunming arrival.",
          image: "/itinerary/images/yunnan-tlg-2.jpg",
          images: ["/itinerary/images/yunnan-tlg-2.jpg"],
        },
        {
          id: "d10-b2",
          title: "Nanqiang Street Night Market",
          chineseName: "南强街巷",
          transitFromPath: "8m walk from Shuncheng St",
          notes:
            "Lively pedestrian lane for Yunnan tea, snacks, and night atmosphere.",
          image: "/itinerary/images/yunnan-lijiang-oldtown.jpg",
          images: ["/itinerary/images/yunnan-lijiang-oldtown.jpg"],
        },
      ],
    },

    {
      dayNumber: 11,
      date: "2027-01-22",
      weekdayLabel: "Fri Jan 22",
      regionId: "yunnan",
      headline:
        "Green Lake Seagulls & Thai AirAsia Exit to Krabi (240h Deadline)",
      baseLocation: "Kunming to Krabi (KBV)",
      steps: [
        {
          id: "d11-s1",
          timeSlot: "08:00–09:05",
          duration: "1h 05m",
          title: "Green Lake Park (Winter Seagulls) & Morning Coffee",
          chineseName: "翠湖公园",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Green Lake to Hotel for luggage (~10m, ¥15)",
            estMinutes: 10,
            estRmb: "¥15",
          },
          winterTip:
            "Thousands of Siberian red-billed gulls winter on Green Lake every January: crisp morning walk right after 07:55 sunrise before heading south.",
          image: "/itinerary/images/yunnan-dali-erhai-3.jpg",
          images: [
            "/itinerary/images/yunnan-dali-erhai-3.jpg",
            "/itinerary/images/yunnan-hero.jpg",
          ],
        },
        {
          id: "d11-s2",
          timeSlot: "09:15–10:05",
          duration: "50m",
          title: "Check-Out & Breakfast Near Shuncheng St",
          chineseName: "顺城街早餐",
          stepType: "food",
          halalStatus: "halal-bonus",
          transitToNext: {
            mode: "Metro",
            routeDetail:
              "Metro Line 6 from Tangzixiang to Kunming Changshui Airport (KMG)",
            estMinutes: 45,
            estRmb: "¥6",
          },
          winterTip:
            "Pack your winter jacket into checked luggage before boarding Metro Line 6.",
          image: "/itinerary/images/yunnan-food-2.jpg",
          images: ["/itinerary/images/yunnan-food-2.jpg"],
        },
        {
          id: "d11-s3",
          timeSlot: "10:10–11:00",
          duration: "50m",
          title: "Airport Transfer: Metro Line 6 to KMG",
          chineseName: "昆明长水国际机场 (地铁6号线)",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Flight",
            routeDetail: "Check in and board Thai AirAsia FD 583 (13:30 KMG to DMK)",
            estMinutes: 145,
            estRmb: "Booked",
          },
          winterTip:
            "CHUNYUN DAY 1 WARNING: Fri Jan 22 is the estimated start of Chunyun 2027. Take Metro Line 6 by 10:10 to reach KMG around 11:00 (2h 30m before FD 583; international counters close 60m prior).",
          image: "/itinerary/images/yunnan-hero.jpg",
          images: ["/itinerary/images/yunnan-hero.jpg"],
        },
        {
          id: "d11-s4",
          timeSlot: "13:30–14:55",
          duration: "2h 25m",
          title: "Flight FD 583: Kunming (KMG) to Bangkok (DMK T1)",
          chineseName: "昆明长水 → 曼谷廊曼 T1 (FD 583)",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "1h 45m DMK layover: Terminal 1 arrival to Terminal 2 domestic gate",
            estMinutes: 105,
            estRmb: "T1 to T2 transfer",
          },
          winterTip:
            "Thai AirAsia FD 583 (Economy Promo), 13:30 GMT+08 to 14:55 GMT+07 at Don Mueang Terminal 1. Clears China exit immigration 10h 29m ahead of the Jan 22 23:59 240h TWOV hard deadline.",
          image: "/itinerary/images/thailand-2.jpg",
          images: [
            "/itinerary/images/thailand-2.jpg",
            "/itinerary/images/yunnan-hero.jpg",
          ],
        },
        {
          id: "d11-s5",
          timeSlot: "16:40–18:05",
          duration: "1h 25m",
          title: "Flight FD 3215: Bangkok (DMK T2) to Krabi (KBV)",
          chineseName: "曼谷廊曼 T2 → 甲米国际机场 (FD 3215)",
          stepType: "transit",
          halalStatus: "n/a",
          winterTip:
            "Thai AirAsia FD 3215 (Economy Promo), 16:40 to 18:05 GMT+07 from Don Mueang Terminal 2 to Krabi International Airport (KBV). Total KMG to KBV time: 5h 35m (1 stop).",
          image: "/itinerary/images/thailand-hero.jpg",
          images: [
            "/itinerary/images/thailand-hero.jpg",
            "/itinerary/images/thailand-2.jpg",
            "/itinerary/images/thailand-3.jpg",
          ],
        },
      ],
      dayBackups: [
        {
          id: "d11-b1",
          title: "Kunming Old Street (Zero-Transit Morning)",
          chineseName: "昆明老街",
          transitFromPath: "5m walk from Shuncheng St",
          notes:
            "Yellow heritage lanes and indie cafes right beside your hotel if you want zero DiDi rides before the airport.",
          image: "/itinerary/images/yunnan-dali-oldtown-2.jpg",
          images: ["/itinerary/images/yunnan-dali-oldtown-2.jpg"],
        },
      ],
    },
  ],

  bookByDeadlines: [
    // Flights
    {
      id: "bk-flt-1",
      category: "flight",
      item: "Oslo (OSL) to Chengdu Tianfu (TFU)",
      tripDate: "Jan 11–12, 2027",
      bookByDate: "Booked",
      status: "booked",
      bestPlatform: "Airline direct",
      estNok: "Booked",
      costBasis: "booked",
      criticalNote: "Print PDF itinerary for 240h TWOV immigration desk at TFU.",
      coverImage: "/itinerary/images/chengdu-hero.jpg",
    },
    {
      id: "bk-flt-2",
      category: "flight",
      item: "Kunming (KMG) to Krabi (KBV): Thai AirAsia FD 583 + FD 3215",
      tripDate: "Fri Jan 22, 2027 (13:30–18:05, 5h 35m, 1 stop DMK)",
      bookByDate: "Booked",
      status: "booked",
      bestPlatform: "Thai AirAsia (Economy Promo)",
      estNok: "Booked",
      costBasis: "booked",
      criticalNote:
        "FD 583 departs KMG 13:30 (GMT+08) and lands DMK T1 14:55 (GMT+07, 2h 25m). 1h 45m layover DMK T1 to T2. FD 3215 departs DMK T2 16:40 and lands Krabi KBV 18:05 (1h 25m). Print confirmation for the TFU 240h TWOV immigration desk.",
      coverImage: "/itinerary/images/thailand-hero.jpg",
    },
    {
      id: "bk-flt-3",
      category: "flight",
      item: "Chongqing (CKG) to Lijiang (LJG): Lucky Air 8L9816 (09:35)",
      tripDate: "Mon Jan 18, 2027",
      bookByDate: "Dec 15–20, 2026",
      status: "to-book",
      bestPlatform: "Trip.com",
      estNok: "650–1,050 NOK",
      costBasis: "per-person",
      criticalNote:
        "Check checked-baggage allowance closely (budget carrier).",
      coverImage: "/itinerary/images/yunnan-hero.jpg",
    },

    // Hotels
    {
      id: "bk-htl-1",
      category: "hotel",
      item: "Hotel 1: Chengdu (3n) / Chunxi Rd / Taikoo Li",
      tripDate: "Jan 12–15, 2027",
      bookByDate: "Dec 15, 2026",
      status: "to-book",
      bestPlatform: "Trip.com",
      estNok: "600–1,200 NOK",
      costBasis: "per-room-night",
      criticalNote:
        "Pick free-cancellation rate; all Trip.com listings verify foreign passport acceptance.",
      coverImage: "/itinerary/images/chengdu-taikooli.jpg",
    },
    {
      id: "bk-htl-2",
      category: "hotel",
      item: "Hotel 2: Chongqing (3n) / ISEYA / ASPERA / SSAW",
      tripDate: "Jan 15–18, 2027",
      bookByDate: "Dec 10, 2026",
      status: "alarm-required",
      bestPlatform: "Trip.com",
      estNok: "700–1,600 NOK",
      costBasis: "per-room-night",
      criticalNote:
        "High-floor skyline tub rooms sell out fast on Saturday nights.",
      coverImage: "/itinerary/images/chongqing-skyline-view.jpg",
    },
    {
      id: "bk-htl-3",
      category: "hotel",
      item: "Hotel 3: Shuhe Ancient Town (2n) / Naxi Courtyard",
      tripDate: "Jan 18–20, 2027",
      bookByDate: "Dec 20, 2026",
      status: "to-book",
      bestPlatform: "Trip.com / Booking.com",
      estNok: "400–850 NOK",
      costBasis: "per-room-night",
      criticalNote:
        "Verify heated floors / strong A/C heater (Jan nights hit ~0°C).",
      coverImage: "/itinerary/images/yunnan-shuhe.jpg",
    },
    {
      id: "bk-htl-4",
      category: "hotel",
      item: "Hotel 4: Tiger Leaping Gorge Cliff (1n) / MoYe / Halfway",
      tripDate: "Jan 20–21, 2027",
      bookByDate: "Dec 5–10, 2026",
      status: "alarm-required",
      bestPlatform: "Trip.com (or WeChat direct)",
      estNok: "450–1,900 NOK",
      costBasis: "per-room-night",
      criticalNote:
        "Tiny cliff-view inventory: lock in FIRST. Ask hotel to arrange Lijiang round-trip private car.",
      coverImage: "/itinerary/images/yunnan-tlg.jpg",
    },
    {
      id: "bk-htl-5",
      category: "hotel",
      item: "Hotel 5: Kunming (1n) / Dongfeng Sq / Tangzixiang",
      tripDate: "Jan 21–22, 2027",
      bookByDate: "Dec 25, 2026",
      status: "to-book",
      bestPlatform: "Trip.com",
      estNok: "400–750 NOK",
      costBasis: "per-room-night",
      criticalNote:
        "Stay within 5m walk of Metro Line 6 / Line 2 for Chunyun-proof airport transit.",
      coverImage: "/itinerary/images/yunnan-lijiang-2.jpg",
    },

    // High-Speed Trains
    {
      id: "bk-trn-1",
      category: "train",
      item: "Train 1: Xipu <-> Dujiangyan Station (RT)",
      tripDate: "Wed Jan 13, 2027",
      bookByDate: "Dec 30, 2026 (15d prior)",
      status: "to-book",
      bestPlatform: "Trip.com / Railway 12306",
      estNok: "~30 NOK RT",
      costBasis: "per-person",
      criticalNote:
        "Book return from Dujiangyan Station (NOT Lidui Park). Can pre-order earlier on Trip.com.",
      coverImage: "/itinerary/images/chengdu-dujiangyan-2.jpg",
    },
    {
      id: "bk-trn-2",
      category: "train",
      item: "Train 2: Chengdu East to Chongqing North/West",
      tripDate: "Fri Jan 15, 2027",
      bookByDate: "Jan 1, 2027 (15d prior)",
      status: "to-book",
      bestPlatform: "Trip.com / Railway 12306",
      estNok: "~225 NOK",
      costBasis: "per-person",
      criticalNote:
        "Friday morning G-trains fill quickly; passport scans directly as your ticket.",
      coverImage: "/itinerary/images/chongqing-liziba.jpg",
    },
    {
      id: "bk-trn-3",
      category: "train",
      item: "Train 3: Chongqing East <-> Wulong South (RT)",
      tripDate: "Sun Jan 17, 2027",
      bookByDate: "Jan 2, 2027 (15d prior)",
      status: "alarm-required",
      bestPlatform: "Trip.com / Railway 12306",
      estNok: "~160–200 NOK RT",
      costBasis: "per-person",
      criticalNote:
        "CRITICAL: Book Sunday evening return seat immediately at 15d; evening trains sell out completely.",
      coverImage: "/itinerary/images/chongqing-wulong-bridges.jpg",
    },
    {
      id: "bk-trn-4",
      category: "train",
      item: "Train 4: Lijiang Station to Kunming Station (C456, 13:01)",
      tripDate: "Thu Jan 21, 2027",
      bookByDate: "Jan 6–7, 2027 (15d prior)",
      status: "alarm-required",
      bestPlatform: "Trip.com (auto-reserve) / 12306",
      estNok: "~325 NOK",
      costBasis: "per-person",
      criticalNote:
        "HIGHEST CHUNYUN RISK: Set Trip.com pre-order before Jan 6; select central Kunming Station (昆明站).",
      coverImage: "/itinerary/images/yunnan-lijiang-3.jpg",
    },

    // Timed Tickets
    {
      id: "bk-tkt-1",
      category: "ticket",
      item: "Hong Ding Yan Night Banquet (21:00 slot, Optional)",
      tripDate: "Tue Jan 12, 2027",
      bookByDate: "Jan 2, 2027 (10–14d prior)",
      status: "to-book",
      bestPlatform: "Trip.com / GetYourGuide",
      estNok: "~450–700 NOK",
      costBasis: "per-person",
      criticalNote:
        "Requires secondary seat confirmation via chat/WeChat after booking; cancel usually free up to 24–48h.",
      coverImage: "/itinerary/images/chengdu-jinli-2.jpg",
    },
    {
      id: "bk-tkt-2",
      category: "ticket",
      item: "Dujiangyan Panda Valley (08:00 morning slot)",
      tripDate: "Wed Jan 13, 2027",
      bookByDate: "Jan 6, 2027 (7d prior)",
      status: "to-book",
      bestPlatform: "Trip.com / WeChat Mini-Program",
      estNok: "~85–125 NOK",
      costBasis: "per-person",
      criticalNote:
        "Real-name passport entry; use manual passport verification lane at entrance.",
      coverImage: "/itinerary/images/chengdu-panda-valley.jpg",
    },
    {
      id: "bk-tkt-3",
      category: "ticket",
      item: "Chongqing 1949 Rotating Theatre (Sat 14:00 matinee)",
      tripDate: "Sat Jan 16, 2027",
      bookByDate: "Jan 5, 2027 (10–14d prior)",
      status: "alarm-required",
      bestPlatform: "Trip.com / Klook",
      estNok: "~305–500 NOK",
      costBasis: "per-person",
      criticalNote:
        "Strictly non-refundable & non-changeable. Double-check Saturday 14:00 slot before paying.",
      coverImage: "/itinerary/images/chongqing-chopsticks-2.jpg",
    },
    {
      id: "bk-tkt-4",
      category: "ticket",
      item: "Wulong Three Natural Bridges + Longshuixia Combo",
      tripDate: "Sun Jan 17, 2027",
      bookByDate: "Jan 14, 2027 (2–3d prior)",
      status: "to-book",
      bestPlatform: "Trip.com",
      estNok: "~320–360 NOK",
      costBasis: "per-person",
      criticalNote:
        "Bring physical passports for park gates and internal shuttle.",
      coverImage: "/itinerary/images/chongqing-gorge-1.jpg",
    },
    {
      id: "bk-tkt-5",
      category: "ticket",
      item: "Jade Dragon Entry + Spruce Meadow Cable Car (08:30–09:30)",
      tripDate: "Tue Jan 19, 2027",
      bookByDate: "Tue Jan 12 at 21:00 CST (exact 7d release)",
      status: "alarm-required",
      bestPlatform:
        "丽江旅游集团 WeChat Mini-Program (or Trip.com proxy 8d prior)",
      estNok: "~240 NOK",
      costBasis: "per-person",
      criticalNote:
        "SET PHONE ALARM for your first night in Chengdu (Jan 12 21:00 CST). Park entry & cable car are separate tickets.",
      coverImage: "/itinerary/images/yunnan-jade-dragon.jpg",
    },
    {
      id: "bk-tkt-6",
      category: "ticket",
      item: "Impression Lijiang Outdoor Show (13:30)",
      tripDate: "Tue Jan 19, 2027",
      bookByDate: "Jan 14, 2027 (3–5d prior)",
      status: "to-book",
      bestPlatform: "Trip.com / Hotel concierge",
      estNok: "~300–380 NOK",
      costBasis: "per-person",
      criticalNote:
        "Wait until 3–5 days out to check clear-sky forecast.",
      coverImage: "/itinerary/images/yunnan-impression-lijiang.jpg",
    },
  ],

  pacingAlerts: [
    {
      id: "alert-1",
      dayRef: "Day 5 (Sat Jan 16)",
      severity: "critical",
      title: "Chongqing Saturday Drone Show Not Guaranteed in Mid-January",
      detail:
        "Chongqing publishes drone schedules monthly; Jan 2026 paused mid-month Saturday shows outside New Year & Spring Festival.",
      fixApplied:
        "Set a reminder for Jan 3–5, 2027 to check the Jan 2027 official notice. Sequence still flows cleanly into Halal Hotpot + Daijia Alley if unscheduled.",
    },
    {
      id: "alert-2",
      dayRef: "Day 5 (Sat Jan 16)",
      severity: "warning",
      title: "Deyi World Winter Lights Off ~21:30 vs. Drone Show",
      detail:
        "Doing Cloud Eye + sit-down hotpot + Deyi World before a 20:30 show is physically impossible.",
      fixApplied:
        "Scheduled 1949 at 14:00, moved Deyi World ahead of the show (18:35–19:20), and shifted Jiaochangkou Halal Hotpot to 21:15 (open past midnight).",
    },
    {
      id: "alert-3",
      dayRef: "Day 1 (Tue Jan 12)",
      severity: "warning",
      title: "Hong Ding Yan 18:30 Collides With SKP Lights-On",
      detail:
        "Landing 13:55 + TWOV + transit puts check-in ~16:30, and SKP winter lights begin at 18:00.",
      fixApplied:
        "Shoot SKP 18:00–19:00 first, then choose either the 21:00 Night Banquet (admit 20:50) or a relaxed Taikoo Li dinner.",
    },
    {
      id: "alert-4",
      dayRef: "Day 2 (Wed Jan 13)",
      severity: "warning",
      title: "Dujiangyan Evening Return Station Trap",
      detail:
        "Lidui Park Station right next to South Bridge has very few evening trains back to Xipu.",
      fixApplied:
        "Added a 15-min DiDi from South Bridge to Dujiangyan Station (都江堰站), which has 32 trains/day until 21:33–22:21.",
    },
    {
      id: "alert-5",
      dayRef: "Day 6 (Sun Jan 17)",
      severity: "critical",
      title: "Wulong 16:30 Winter Cutoff & 60m Station Shuttle",
      detail:
        "Station-to-Visitor-Center shuttle takes 45–60m each way and Sunday return trains sell out.",
      fixApplied:
        "Locked ~08:15 outbound CRH, grab-and-go trail lunch, and a mandatory 1.5–2h shuttle return buffer before a pre-booked Sunday return seat.",
    },
    {
      id: "alert-6",
      dayRef: "Days 8, 10 & 11 (Jan 19–22)",
      severity: "critical",
      title: "Lijiang 08:08 Sunrise & Chunyun 2027 Day 1 (Jan 22)",
      detail:
        "Chinese New Year 2027 is Feb 6, putting Chunyun kickoff right on Jan 21–22.",
      fixApplied:
        "Adjusted Gan Haizi departure to 07:00 for 07:55–08:12 alpenglow, flagged Jan 7 rail pre-order for Lijiang to Kunming C456, and mandated Metro Line 6 to KMG.",
    },
  ],

  part2ThailandPlaceholder: {
    status: "planning-in-progress",
    dateRange: "Fri Jan 22 – Mon Feb 1, 2027",
    nights: 10,
    inboundTarget:
      "Fri Jan 22, 18:05 (KBV): Thai AirAsia FD 583 (KMG 13:30 to DMK T1 14:55) + FD 3215 (DMK T2 16:40 to Krabi KBV 18:05, 5h 35m)",
    heroImages: [
      "/itinerary/images/thailand-hero.jpg",
      "/itinerary/images/thailand-2.jpg",
      "/itinerary/images/thailand-3.jpg",
    ],
    bookedReturnFlight: {
      route: "Phuket (HKT) to Oslo (OSL)",
      date: "Mon Feb 1, 2027",
      status: "booked",
      bookingRef: "",
    },
    note: "Krabi & Northern Phuket spot list and day-by-day split coming next — ready to drop straight into this module.",
  },
};
