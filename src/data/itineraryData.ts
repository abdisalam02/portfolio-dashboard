export type YunnanPlanId = "planA";

export type TabId =
  | "overview"
  | "chengdu"
  | "chongqing"
  | "yunnan"
  | "bookings"
  | "thailand";

export type SpotCategory = "sight" | "food" | "cafe" | "show" | "transit";

export type SpotTier = "must-do" | "worth-it" | "backup" | "skip-note";

export type DietaryTag = "halal-bonus" | "no-pork-easy" | "note-check" | "n/a";

export interface FlightLeg {
  id: string;
  phase: "part1" | "part2";
  mode: "flight" | "train" | "train-flight";
  status: "Booked" | "To Book";
  route: string;
  originCode: string;
  destCode: string;
  dateLabel: string;
  bookBy: string;
  bookingPlatform: string;
  coverImage: string;
  duration: string;
  estCostNok: string;
  defaultAirline: string;
  defaultRef: string;
  notes: string;
}

export interface HotelBookingLeg {
  id: string;
  city: string;
  nights: string;
  dates: string;
  area: string;
  chineseArea: string;
  status: "Booked" | "To Book";
  bookBy: string;
  bookingPlatform: string;
  estCostSplit: string;
  defaultHotel: string;
  defaultRef: string;
  shortlist: string[];
  notes: string;
  image: string;
}

export interface VisaWindow {
  scheme: string;
  entryPoint: string;
  entryTime: string;
  clockStart: string;
  hardDeadline: string;
  planAExitNote: string;
  planBExitNote: string;
  requiredDocs: string[];
  zeroLicenseRule: string;
}

export interface WeatherStrip {
  tempRange: string;
  sky: string;
  vibe: string;
  packing: string[];
}

export interface SpotItem {
  id: string;
  title: string;
  chineseName: string;
  pinyinOrArea?: string;
  category: SpotCategory;
  tier: SpotTier;
  bestTime: string;
  transitFromBase: string;
  estCost: string;
  dietaryTag: DietaryTag;
  dietaryNote?: string;
  pairedWith?: string;
  notes: string;
  image: string;
  images: string[];
}

export interface DayTransit {
  mode: "flight" | "train" | "car" | "metro" | "multi";
  summary: string;
  duration: string;
  estCost?: string;
  chineseStation?: string;
}

export interface DayPathStep {
  id: string;
  timeSlot: string;
  duration: string;
  title: string;
  chineseName?: string;
  stepType: "transit" | "sight" | "food" | "free-time" | "hotel";
  note: string;
  image: string;
  spotId?: string;
  transitToNext?: {
    mode: "Walk" | "Metro" | "Bullet Train" | "DiDi" | "Private Car" | "Shuttle" | "Flight";
    detail: string;
    duration: string;
    estCost?: string;
  };
}

export interface DayBackupItem {
  id: string;
  title: string;
  chineseName: string;
  transitFromPath: string;
  reason: string;
  image: string;
  spotId?: string;
}

export interface DayPlan {
  id: string;
  dayNumber: number;
  dateLabel: string;
  title: string;
  summary: string;
  transit?: DayTransit;
  pathSteps?: DayPathStep[];
  dayBackups?: DayBackupItem[];
  planScope?: "shared" | YunnanPlanId;
  spots: SpotItem[];
}

export interface HotelPick {
  name: string;
  chineseName: string;
  vibeTags: string[];
  priceNokPerNightSplit: string;
  transitNote: string;
  viewNote: string;
  planScope?: "shared" | YunnanPlanId;
  image: string;
  images: string[];
}

export interface HotelZone {
  id: string;
  label: string;
  chineseName: string;
  summary: string;
  picks: HotelPick[];
}

export interface BackupNote {
  id: string;
  title: string;
  chineseName: string;
  status: "backup" | "skip-note" | "future-trip";
  reason: string;
  image?: string;
}

export interface CityLeg {
  id: "chengdu" | "chongqing" | "yunnan";
  name: string;
  chineseName: string;
  subtitle: string;
  nightsLabel: string;
  datesLabel: string;
  planADatesLabel?: string;
  planBDatesLabel?: string;
  heroImage: string;
  heroImages: string[];
  weather: WeatherStrip;
  hotelZones: HotelZone[];
  days: DayPlan[];
  foodHighlights: SpotItem[];
  backupsAndCuts: BackupNote[];
  cutDrawerTitle: string;
}

export interface WaiterCardData {
  headlineChinese: string;
  headlineEnglish: string;
  allowedChinese: string;
  allowedEnglish: string;
  halalBadgeChinese: string;
  halalExplanation: string;
  extraNotes: { zh: string; en: string }[];
}

export interface ThailandPlaceholder {
  title: string;
  subtitle: string;
  heroImage: string;
  heroImages: string[];
  planATransition: string;
  planBTransition: string;
  returnDate: string;
  returnFlightSummary: string;
  upcomingModules: string[];
}

export const TRIP_META = {
  title: "CHINA + THAILAND 2027",
  subtitle: "Part 1: China Field Itinerary",
  dateSpan: "Jan 11 - Feb 1, 2027",
  totalNights: "20 Nights Total",
  part1Span: "Jan 12 - Jan 22 (China)",
  part2Span: "Jan 22 - Feb 1 (Thailand)",
};

export const VISA_WINDOW: VisaWindow = {
  scheme: "China 240-Hour Visa-Free Transit",
  entryPoint: "Chengdu Tianfu International (TFU)",
  entryTime: "Tue Jan 12, 13:55",
  clockStart: "Wed Jan 13, 00:00",
  hardDeadline: "Fri Jan 22, 23:59",
  planAExitNote: "Confirmed plan exits Fri Jan 22 at 15:20 from KMG (8h 39m safety margin).",
  planBExitNote: "Confirmed plan exits Fri Jan 22 at 15:20 from KMG (8h 39m safety margin).",
  requiredDocs: [
    "Confirmed onward flight ticket China (KMG) to Southern Thailand printed and saved offline",
    "First-night Chengdu hotel confirmation screenshot with Chinese address",
    "Passport valid at least 6 months past Feb 2027 with blank entry pages",
  ],
  zeroLicenseRule:
    "Zero-Driver's-License Rule: Metro, high-speed rail, DiDi, and pre-booked private A/C cars only. No rental cars or scooters.",
};

export const WAITER_CARD: WaiterCardData = {
  headlineChinese: "我们不吃猪肉，也不要猪油。谢谢！",
  headlineEnglish: "We do not eat pork, and no lard or pork oil please. Thank you.",
  allowedChinese: "牛肉 / 羊肉 / 鸡肉 / 海鲜可以",
  allowedEnglish: "Beef / Lamb / Chicken / Seafood is fine",
  halalBadgeChinese: "清真",
  halalExplanation:
    "Look for green or white Qingzhen signs in Chengdu, Chongqing, and Yunnan Hui neighborhoods for worry-free dining.",
  extraNotes: [
    {
      zh: "请用清汤或牛油/植物油，不要猪骨汤",
      en: "Please use clear, beef-tallow, or vegetable oil base, no pork bone broth",
    },
    {
      zh: "请帮我确认里面没有火腿或培根",
      en: "Please check there is no ham or bacon inside",
    },
  ],
};

export const FLIGHT_LEGS: FlightLeg[] = [
  {
    id: "leg-1-osl-tfu",
    phase: "part1",
    mode: "flight",
    status: "Booked",
    route: "Oslo (OSL) to Chengdu Tianfu (TFU)",
    originCode: "OSL",
    destCode: "TFU",
    dateLabel: "Depart Mon Jan 11 - Arrive Tue Jan 12, 13:55",
    bookBy: "Already Booked",
    bookingPlatform: "Airline Confirmed",
    coverImage: "/itinerary/images/chengdu-hero.jpg",
    duration: "Long-haul + connection",
    estCostNok: "Booked",
    defaultAirline: "Confirmed Inbound",
    defaultRef: "ADD-PNR",
    notes:
      "Triggers 240h visa-free transit inspection at TFU. Keep onward KMG to Thailand ticket and hotel booking offline.",
  },
  {
    id: "leg-2-ctu-cqg",
    phase: "part1",
    mode: "train",
    status: "To Book",
    route: "Chengdu East to Chongqing North/West",
    originCode: "CTU-E",
    destCode: "CKG-N",
    dateLabel: "Fri Jan 15 (morning)",
    bookBy: "Book Jan 1, 2027 (15d out)",
    bookingPlatform: "Trip.com / Railway 12306",
    coverImage: "/itinerary/images/chongqing-liziba.jpg",
    duration: "~1h 15m bullet train",
    estCostNok: "~180 NOK pp",
    defaultAirline: "CRH High-Speed Rail",
    defaultRef: "OPEN-JAN-01",
    notes:
      "Metro Line 2 runs straight from Chunxi Road to Chengdu East Station. Arrive 35 min before departure for passport gate.",
  },
  {
    id: "leg-3-ckg-ljg",
    phase: "part1",
    mode: "flight",
    status: "To Book",
    route: "Chongqing (CKG) to Lijiang (LJG)",
    originCode: "CKG",
    destCode: "LJG",
    dateLabel: "Mon Jan 18 (morning)",
    bookBy: "Book by Nov-Dec 2026",
    bookingPlatform: "Trip.com",
    coverImage: "/itinerary/images/yunnan-hero.jpg",
    duration: "~1h 45m direct flight",
    estCostNok: "~650-950 NOK pp",
    defaultAirline: "Direct Morning Flight",
    defaultRef: "TO-BOOK",
    notes:
      "Direct flight beats a 6h+ train detour and lands you in Shuhe Ancient Town by early afternoon.",
  },
  {
    id: "leg-4-yunnan-thai",
    phase: "part1",
    mode: "train-flight",
    status: "To Book",
    route: "Lijiang to Kunming (Rail) + Kunming (KMG) to Krabi (KBV)",
    originCode: "KMG",
    destCode: "KBV",
    dateLabel: "Thu Jan 21 train -> Fri Jan 22 flight (15:20-19:40)",
    bookBy: "Book Flight Nov 2026 / Train Jan 7",
    bookingPlatform: "THAI Airways + Trip.com",
    coverImage: "/itinerary/images/thailand-hero.jpg",
    duration: "3h 20m rail + 5h 20m fly",
    estCostNok: "~1,951 NOK flight + ~330 NOK rail",
    defaultAirline: "THAI Airways (or watch MU5093 KMG-HKT)",
    defaultRef: "CRITICAL-FOR-240H-VISA",
    notes:
      "KMG to Thailand flight must be booked before flying to China so TFU immigration sees confirmed exit before Jan 22 23:59.",
  },
  {
    id: "leg-5-hkt-osl",
    phase: "part2",
    mode: "flight",
    status: "Booked",
    route: "Phuket (HKT) to Oslo (OSL)",
    originCode: "HKT",
    destCode: "OSL",
    dateLabel: "Mon Feb 1, 2027",
    bookBy: "Already Booked",
    bookingPlatform: "Airline Confirmed",
    coverImage: "/itinerary/images/thailand-2.jpg",
    duration: "Return long-haul",
    estCostNok: "Booked",
    defaultAirline: "Confirmed Return",
    defaultRef: "ADD-PNR",
    notes: "Part 2 Thailand finale anchor. 10-min Bolt from Nai Yang Beach to HKT.",
  },
];

export const HOTEL_BOOKINGS: HotelBookingLeg[] = [
  {
    id: "stay-1-chengdu",
    city: "Chengdu",
    nights: "3 Nights",
    dates: "Tue Jan 12 - Fri Jan 15",
    area: "Chunxi Road / Taikoo Li",
    chineseArea: "春熙路 / 太古里",
    status: "To Book",
    bookBy: "Book by Dec 2026",
    bookingPlatform: "Trip.com (free-cancel)",
    estCostSplit: "~350-750 NOK pp/n",
    defaultHotel: "ISEYA Panoramic or Atour Chunxi Rd",
    defaultRef: "NEEDED-FOR-TFU-VISA",
    shortlist: [
      "ISEYA Panoramic Hotel (Taikoo Li)",
      "Atour Hotel Chunxi Road",
      "The Temple House (splurge)",
    ],
    notes:
      "Save Chinese address screenshot offline for TFU 240h visa-free entry counter. Best hub for Metro Lines 2, 3 & Xipu train.",
    image: "/itinerary/images/chengdu-taikooli.jpg",
  },
  {
    id: "stay-2-chongqing",
    city: "Chongqing",
    nights: "3 Nights",
    dates: "Fri Jan 15 - Mon Jan 18",
    area: "Jiefangbei / Chaotianmen",
    chineseArea: "解放碑 / 朝天门",
    status: "To Book",
    bookBy: "Book by Dec 2026",
    bookingPlatform: "Trip.com",
    estCostSplit: "~325-900 NOK pp/n",
    defaultHotel: "ISEYA Jiefangbei or SSAW Boutique",
    defaultRef: "TO-BOOK",
    shortlist: [
      "ISEYA Panoramic Hotel (Jiefangbei / Raffles Plaza)",
      "ASPERA High-Altitude Garden",
      "SSAW Boutique Hotel (Hongyadong)",
    ],
    notes:
      "Skyline high-floor rooms sell out early on weekends (Fri-Sun includes Saturday drone show night).",
    image: "/itinerary/images/chongqing-skyline-view.jpg",
  },
  {
    id: "stay-3-shuhe",
    city: "Lijiang (Shuhe)",
    nights: "2 Nights",
    dates: "Mon Jan 18 - Wed Jan 20",
    area: "Shuhe or Baisha Ancient Town",
    chineseArea: "束河古镇 / 白沙古镇",
    status: "To Book",
    bookBy: "Book by Dec 2026",
    bookingPlatform: "Trip.com",
    estCostSplit: "~175-400 NOK pp/n",
    defaultHotel: "Shuhe Naxi Boutique Courtyard",
    defaultRef: "TO-BOOK",
    shortlist: ["Shuhe Naxi Boutique Courtyard", "Baisha Village View Stay"],
    notes:
      "Quiet cobblestone courtyard with heated bedding/AC for crisp 2-6°C January mornings and Jade Dragon rooftop views.",
    image: "/itinerary/images/yunnan-shuhe.jpg",
  },
  {
    id: "stay-4-tlg",
    city: "Tiger Leaping Gorge",
    nights: "1 Night",
    dates: "Wed Jan 20 - Thu Jan 21",
    area: "Bendiwan Cliff Village",
    chineseArea: "虎跳峡本地湾村",
    status: "To Book",
    bookBy: "Book Early (Nov-Dec 2026)",
    bookingPlatform: "Trip.com / WeChat direct",
    estCostSplit: "~150-1,000 NOK pp/n",
    defaultHotel: "MoYe Cliff Hotel or Halfway Guesthouse",
    defaultRef: "SMALL-INVENTORY",
    shortlist: [
      "MoYe Snow Mountain Cliff Hotel (匠庐·牧野)",
      "Halfway Guesthouse (中途客栈)",
    ],
    notes:
      "Very small room count on the cliff road; lock early and confirm car drop-off access in Bendiwan Village.",
    image: "/itinerary/images/yunnan-tlg.jpg",
  },
  {
    id: "stay-5-kunming",
    city: "Kunming",
    nights: "1 Night",
    dates: "Thu Jan 21 - Fri Jan 22",
    area: "Shuncheng / Line 6 Airport Metro",
    chineseArea: "昆明南站 / 顺城清真美食街",
    status: "To Book",
    bookBy: "Book by Dec 2026",
    bookingPlatform: "Trip.com",
    estCostSplit: "~220-400 NOK pp/n",
    defaultHotel: "Central Kunming near Line 6 / Shuncheng",
    defaultRef: "TO-BOOK",
    shortlist: ["Near Dongfeng Square (Line 6 direct to KMG)", "Near Shuncheng Halal Street"],
    notes:
      "Buffer night after afternoon bullet train from Lijiang so Fri 15:20 KMG flight to Thailand stays unhurried.",
    image: "/itinerary/images/yunnan-hero.jpg",
  },
];

export const TRANSIT_MODES = [
  {
    id: "metro",
    label: "Metro",
    detail: "Alipay / WeChat transit QR",
  },
  {
    id: "rail",
    label: "Bullet Train",
    detail: "Passport e-ticket gate",
  },
  {
    id: "didi",
    label: "DiDi",
    detail: "Inside Alipay app",
  },
  {
    id: "private-car",
    label: "Private Car",
    detail: "TLG mountain driver",
  },
];

export const CITY_LEGS: CityLeg[] = [
  {
    id: "chengdu",
    name: "CHENGDU",
    chineseName: "成都",
    subtitle: "Neon Bamboo Towers, Panda Valley & Tea Courtyards",
    nightsLabel: "3 Nights",
    datesLabel: "Tue Jan 12 - Fri Jan 15",
    heroImage: "/itinerary/images/chengdu-hero.jpg",
    heroImages: [
      "/itinerary/images/chengdu-hero.jpg",
      "/itinerary/images/chengdu-taikooli-2.jpg",
      "/itinerary/images/chengdu-skp-2.jpg",
      "/itinerary/images/chengdu-jinli.jpg",
    ],
    weather: {
      tempRange: "4-10°C",
      sky: "Chilly, damp, overcast/misty",
      vibe: "Warm wool layers + cozy hotpot weather",
      packing: [
        "Warm jacket or insulated coat",
        "Compact folding umbrella",
        "Walkable water-resistant shoes",
      ],
    },
    hotelZones: [
      {
        id: "cd-chunxi",
        label: "Primary: Chunxi Road / Taikoo Li",
        chineseName: "春熙路 / 太古里",
        summary:
          "Best metro hub (Lines 2 & 3) for Chengdu East and Xipu trains, walkable to IFS 3D Panda and Daci Temple.",
        picks: [
          {
            name: "ISEYA Panoramic Hotel (Taikoo Li)",
            chineseName: "ISEYA浮云高空酒店(成都太古里春熙路店)",
            vibeTags: ["High-Floor Skyline", "Metro Hub"],
            priceNokPerNightSplit: "~450-750 NOK pp/n",
            transitNote: "Steps from Chunxi Rd Metro (Lines 2/3)",
            viewNote: "Floor-to-ceiling downtown and Taikoo Li rooftops",
            image: "/itinerary/images/chengdu-taikooli.jpg",
            images: ["/itinerary/images/chengdu-taikooli.jpg","/itinerary/images/chengdu-taikooli-2.jpg","/itinerary/images/chengdu-hotel-1.jpg"],
          },
          {
            name: "Atour Hotel Chunxi Road",
            chineseName: "亚朵酒店(成都春熙路太古里店)",
            vibeTags: ["Reliable Comfort", "Quiet Sleep"],
            priceNokPerNightSplit: "~300-450 NOK pp/n",
            transitNote: "5 min walk to Chunxi Rd station",
            viewNote: "Modern city rooms with late-night congee bar",
            image: "/itinerary/images/chengdu-hero.jpg",
            images: ["/itinerary/images/chengdu-hero.jpg","/itinerary/images/chengdu-taikooli-3.jpg","/itinerary/images/chengdu-hotel-1.jpg"],
          },
          {
            name: "The Temple House",
            chineseName: "成都博舍酒店",
            vibeTags: ["Heritage Luxury", "Courtyard"],
            priceNokPerNightSplit: "~1,400-2,100 NOK pp/n",
            transitNote: "Right inside Taikoo Li beside Daci Temple",
            viewNote: "Restored Qing courtyard meets minimalist stone suites",
            image: "/itinerary/images/chengdu-jinli.jpg",
            images: ["/itinerary/images/chengdu-jinli.jpg","/itinerary/images/chengdu-taikooli-2.jpg","/itinerary/images/chengdu-kuanzhai-3.jpg"],
          },
        ],
      },
      {
        id: "cd-tianfu",
        label: "Alt: Tianfu Square / People's Park",
        chineseName: "天府广场 / 人民公园",
        summary:
          "Calmer central pocket walkable to Kuanzhai Alley, People's Park, and the Qingyang Halal Food Cluster.",
        picks: [
          {
            name: "Kuanzhai Alley Boutique Courtyard",
            chineseName: "宽窄巷子 / 人民公园地铁站周边酒店",
            vibeTags: ["Walkable Alleys", "Near Halal Cluster"],
            priceNokPerNightSplit: "~280-460 NOK pp/n",
            transitNote: "Line 2 & Line 4 interchange at Tianfu / Kuanzhai",
            viewNote: "10 min walk to Tianfanglou and Huangchengba Beef",
            image: "/itinerary/images/chengdu-kuanzhai.jpg",
            images: ["/itinerary/images/chengdu-kuanzhai.jpg","/itinerary/images/chengdu-kuanzhai-2.jpg","/itinerary/images/chengdu-heming-tea.jpg"],
          },
        ],
      },
    ],
    days: [
      {
        id: "cd-day-1",
        dayNumber: 1,
        dateLabel: "Tue Jan 12",
        title: "Arrival & Futuristic Night",
        summary:
          "Land TFU 13:55, clear 240h transit check, check in near Chunxi Rd, then head south for illuminated bamboo towers.",
        transit: {
          mode: "flight",
          summary: "Flight OSL to Chengdu TFU (13:55) -> Metro Line 18 or DiDi",
          duration: "45m metro / 1h DiDi",
          estCost: "~35 NOK / ~160 NOK",
          chineseStation: "成都天府国际机场",
        },
        "pathSteps": [
            {
              "id": "cd1-land",
              "timeSlot": "13:55 - 15:10",
              "duration": "1h 15m",
              "title": "Land TFU & 240h Transit Counter",
              "chineseName": "成都天府国际机场",
              "stepType": "transit",
              "note": "Present passport + printed KMG-to-Thailand ticket and hotel booking.",
              "image": "/itinerary/images/chengdu-hero.jpg",
              "spotId": "cd-tfu-arrival",
              "transitToNext": {
                "mode": "Metro",
                "detail": "Metro Line 18 Express (or DiDi ~1h)",
                "duration": "45m",
                "estCost": "~35 NOK"
              }
            },
            {
              "id": "cd1-checkin",
              "timeSlot": "16:15 - 17:30",
              "duration": "1h 15m",
              "title": "Check-in & Free Rest Buffer",
              "chineseName": "春熙路 / 太古里",
              "stepType": "free-time",
              "note": "Drop bags near Chunxi Road, set up Alipay/eSIM, freshen up.",
              "image": "/itinerary/images/chengdu-hotel-1.jpg",
              "transitToNext": {
                "mode": "Metro",
                "detail": "Line 1 / Line 18 south to Jincheng Plaza East",
                "duration": "25m",
                "estCost": "~5 RMB"
              }
            },
            {
              "id": "cd1-skp",
              "timeSlot": "18:00 - 19:15",
              "duration": "1h 15m",
              "title": "SKP Bamboo Fountains (Lit)",
              "chineseName": "成都SKP生机之塔",
              "stepType": "sight",
              "note": "Six glowing bamboo towers after dark in sunken garden plaza.",
              "image": "/itinerary/images/chengdu-skp-2.jpg",
              "spotId": "cd-skp",
              "transitToNext": {
                "mode": "Walk",
                "detail": "Walk 5m across or short DiDi",
                "duration": "5-10m"
              }
            },
            {
              "id": "cd1-dinner",
              "timeSlot": "19:30 - 21:30",
              "duration": "2h",
              "title": "Hong Ding Yan or Taikoo Li Dinner",
              "chineseName": "蜀宴赋 / 红鼎宴",
              "stepType": "food",
              "note": "18:30/21:00 Ming-dynasty dinner show or relaxed beef/hotpot back near Chunxi.",
              "image": "/itinerary/images/chengdu-jinli-2.jpg",
              "spotId": "cd-hong-ding-yan"
            }
          ],
          "dayBackups": [
            {
              "id": "cd1-bk-global",
              "title": "New Century Global Centre",
              "chineseName": "新世纪环球中心",
              "transitFromPath": "5m walk across from SKP",
              "reason": "Quick 20-min indoor architectural walkthrough if raining.",
              "image": "/itinerary/images/chengdu-global-centre.jpg",
              "spotId": "cd-global-centre"
            },
            {
              "id": "cd1-bk-taikooli",
              "title": "Evening Taikoo Li Stroll",
              "chineseName": "成都远洋太古里",
              "transitFromPath": "Walkable from hotel",
              "reason": "Swap Hong Ding Yan for casual dinner & Daci Temple night lights.",
              "image": "/itinerary/images/chengdu-taikooli.jpg",
              "spotId": "cd-taikooli"
            }
          ],
        spots: [
          {
            id: "cd-tfu-arrival",
            title: "TFU Airport to City Check-in",
            chineseName: "成都天府国际机场",
            pinyinOrArea: "Tianfu Airport -> Chunxi Rd",
            category: "transit",
            tier: "must-do",
            bestTime: "13:55 - 16:30",
            transitFromBase: "Metro Line 18 (45m) or DiDi (1h)",
            estCost: "~35 NOK metro / ~160 NOK DiDi",
            dietaryTag: "n/a",
            notes:
              "Present passport + printed China-to-Thailand ticket at the 240h temporary entry counter. Check into Chunxi Rd around 16:30.",
            image: "/itinerary/images/chengdu-hero.jpg",
            images: ["/itinerary/images/chengdu-hero.jpg","/itinerary/images/chengdu-hotel-1.jpg","/itinerary/images/chengdu-taikooli-3.jpg"],
          },
          {
            id: "cd-skp",
            title: "SKP Bamboo Fountains (Tower of Vitality)",
            chineseName: "成都SKP生机之塔",
            pinyinOrArea: "Jinjiang / Hi-Tech South",
            category: "sight",
            tier: "must-do",
            bestTime: "After 18:00 (lit nightly)",
            transitFromBase: "Metro Line 18 / Line 1 to Jincheng Plaza East",
            estCost: "Free",
            dietaryTag: "n/a",
            pairedWith: "New Century Global Centre + Hong Ding Yan",
            notes:
              "Six towering illuminated bamboo-water columns rising from a sunken garden plaza. Dramatic reflections in the mist after dark.",
            image: "/itinerary/images/chengdu-skp-2.jpg",
            images: ["/itinerary/images/chengdu-skp-2.jpg","/itinerary/images/chengdu-global-2.jpg","/itinerary/images/chengdu-hotel-1.jpg"],
          },
          {
            id: "cd-global-centre",
            title: "New Century Global Centre",
            chineseName: "新世纪环球中心",
            pinyinOrArea: "Right across from SKP",
            category: "sight",
            tier: "backup",
            bestTime: "20-min walkthrough before/after SKP",
            transitFromBase: "5-min walk from SKP Bamboo Fountains",
            estCost: "Free walkthrough",
            dietaryTag: "n/a",
            pairedWith: "SKP Bamboo Fountains",
            notes:
              "One of the largest buildings on Earth by floor area with an indoor beach dome. Quick 20-minute indoor architectural look while next door.",
            image: "/itinerary/images/chengdu-global-centre.jpg",
            images: ["/itinerary/images/chengdu-global-centre.jpg","/itinerary/images/chengdu-global-2.jpg","/itinerary/images/chengdu-skp-2.jpg"],
          },
          {
            id: "cd-hong-ding-yan",
            title: "Hong Ding Yan Palace Banquet",
            chineseName: "蜀宴赋 / 红鼎宴",
            pinyinOrArea: "South Chengdu (near SKP)",
            category: "show",
            tier: "worth-it",
            bestTime: "18:30 or 21:00 seating (90 min)",
            transitFromBase: "Short DiDi from SKP",
            estCost: "~300-500 RMB (~450-750 NOK)",
            dietaryTag: "note-check",
            dietaryNote:
              "Not halal, but men welcome and easy to pick beef, seafood, and mushroom dishes with no pork.",
            pairedWith: "SKP Bamboo Fountains",
            notes:
              "360-degree Ming-dynasty theatrical banquet with optional imperial Hanfu styling and individual hotpot. Reserve seating ahead.",
            image: "/itinerary/images/chengdu-jinli.jpg",
            images: ["/itinerary/images/chengdu-jinli-2.jpg","/itinerary/images/chengdu-jinli-3.jpg","/itinerary/images/chengdu-sichuan-food-2.jpg"],
          },
        ],
      },
      {
        id: "cd-day-2",
        dayNumber: 2,
        dateLabel: "Wed Jan 13",
        title: "Dujiangyan Full-Day Loop",
        summary:
          "Morning bullet train from Xipu Station to see giant and red pandas, the mirrored bookstore, and glowing Blue Tears river bridge.",
        transit: {
          mode: "train",
          summary: "Bullet Train: Xipu Station -> Dujiangyan + 15m DiDi hops",
          duration: "25m rail",
          estCost: "~15 NOK",
          chineseStation: "犀浦站",
        },
        "pathSteps": [
            {
              "id": "cd2-train",
              "timeSlot": "08:00 - 09:05",
              "duration": "1h 05m",
              "title": "Metro to Xipu + Bullet Train",
              "chineseName": "犀浦站",
              "stepType": "transit",
              "note": "Metro Line 2 to Xipu, quick transfer onto 25m Dujiangyan rail.",
              "image": "/itinerary/images/chengdu-dujiangyan-2.jpg",
              "transitToNext": {
                "mode": "DiDi",
                "detail": "Short DiDi from Dujiangyan Station",
                "duration": "15m",
                "estCost": "~20 RMB"
              }
            },
            {
              "id": "cd2-pandas",
              "timeSlot": "09:20 - 11:45",
              "duration": "2h 25m",
              "title": "Panda Valley (Giant & Red Pandas)",
              "chineseName": "都江堰熊猫谷",
              "stepType": "sight",
              "note": "Quiet forested bamboo valley; active morning feeding window.",
              "image": "/itinerary/images/chengdu-panda-valley.jpg",
              "spotId": "cd-panda-valley",
              "transitToNext": {
                "mode": "DiDi",
                "detail": "DiDi to Sunac Mall",
                "duration": "15m",
                "estCost": "~20 RMB"
              }
            },
            {
              "id": "cd2-books",
              "timeSlot": "12:00 - 13:30",
              "duration": "1h 30m",
              "title": "Zhongshuge Bookstore & Lunch Break",
              "chineseName": "都江堰钟书阁",
              "stepType": "sight",
              "note": "Mirrored ceiling bookstore + free time for lunch/coffee at Sunac Mall.",
              "image": "/itinerary/images/chengdu-zhongshuge.jpg",
              "spotId": "cd-zhongshuge",
              "transitToNext": {
                "mode": "DiDi",
                "detail": "DiDi to Dujiangyan Scenic Gate",
                "duration": "15m",
                "estCost": "~18 RMB"
              }
            },
            {
              "id": "cd2-bridge",
              "timeSlot": "14:00 - 18:45",
              "duration": "4h 45m",
              "title": "Dujiangyan Weir & Blue South Bridge",
              "chineseName": "都江堰南桥",
              "stepType": "sight",
              "note": "Walk the ancient weir, pause for riverside tea, stay for 18:15 blue lights.",
              "image": "/itinerary/images/chengdu-dujiangyan-bridge.jpg",
              "spotId": "cd-dujiangyan-bridge",
              "transitToNext": {
                "mode": "Bullet Train",
                "detail": "Return rail from Lidui Park / Dujiangyan to Xipu + Metro",
                "duration": "50m",
                "estCost": "~15 NOK"
              }
            }
          ],
          "dayBackups": [
            {
              "id": "cd2-bk-yulei",
              "title": "Yulei Mountain Pavilion",
              "chineseName": "玉垒山",
              "transitFromPath": "Escalator inside Dujiangyan park",
              "reason": "Panoramic view over the ancient river split before dusk.",
              "image": "/itinerary/images/chengdu-dujiangyan-3.jpg",
              "spotId": "cd-yulei"
            },
            {
              "id": "cd2-bk-base",
              "title": "Chengdu Research Base",
              "chineseName": "成都大熊猫繁育研究基地",
              "transitFromPath": "Metro Line 3 (only if skipping Dujiangyan)",
              "reason": "Backup panda option inside Chengdu if weather cancels Dujiangyan.",
              "image": "/itinerary/images/chengdu-panda-2.jpg"
            }
          ],
        spots: [
          {
            id: "cd-panda-valley",
            title: "Panda Valley (Dujiangyan)",
            chineseName: "都江堰熊猫谷",
            pinyinOrArea: "Dujiangyan",
            category: "sight",
            tier: "must-do",
            bestTime: "08:30 - 11:30 (morning feeding)",
            transitFromBase: "Metro Line 2 to Xipu + 25m train + 15m DiDi",
            estCost: "55 RMB (~80 NOK)",
            dietaryTag: "n/a",
            pairedWith: "Zhongshuge Bookstore + South Bridge",
            notes:
              "Calmer, greener forested valley than the crowded main Panda Base, with free-roaming red pandas along the upper bamboo trail.",
            image: "/itinerary/images/chengdu-panda-valley.jpg",
            images: ["/itinerary/images/chengdu-panda-valley.jpg","/itinerary/images/chengdu-panda-2.jpg","/itinerary/images/chengdu-red-panda.jpg","/itinerary/images/chengdu-panda-3.jpg"],
          },
          {
            id: "cd-zhongshuge",
            title: "Zhongshuge Bookstore (Sunac Mall)",
            chineseName: "都江堰钟书阁",
            pinyinOrArea: "Sunac Mall 2F, Dujiangyan",
            category: "sight",
            tier: "worth-it",
            bestTime: "12:30 - 14:00",
            transitFromBase: "15m DiDi from Panda Valley",
            estCost: "Free entry",
            dietaryTag: "n/a",
            pairedWith: "Panda Valley + South Bridge",
            notes:
              "M.C. Escher style mirrored ceiling and curved walnut bookshelves reflecting across black tiled floors.",
            image: "/itinerary/images/chengdu-zhongshuge.jpg",
            images: ["/itinerary/images/chengdu-zhongshuge.jpg","/itinerary/images/chengdu-zhongshuge-2.jpg","/itinerary/images/chengdu-dujiangyan-2.jpg"],
          },
          {
            id: "cd-dujiangyan-bridge",
            title: "Dujiangyan Irrigation System & South Bridge",
            chineseName: "都江堰南桥",
            pinyinOrArea: "Dujiangyan Old Town",
            category: "sight",
            tier: "must-do",
            bestTime: "15:30 - 19:00 (stay for blue dusk)",
            transitFromBase: "15m DiDi from Zhongshuge",
            estCost: "80 RMB park / South Bridge free",
            dietaryTag: "n/a",
            pairedWith: "Zhongshuge + Yulei Mountain",
            notes:
              "2,200-year-old ancient river engineering. Walk across South Bridge after sunset when the rushing turquoise Min River glows electric blue.",
            image: "/itinerary/images/chengdu-dujiangyan-bridge.jpg",
            images: ["/itinerary/images/chengdu-dujiangyan-bridge.jpg","/itinerary/images/chengdu-dujiangyan-2.jpg","/itinerary/images/chengdu-dujiangyan-3.jpg"],
          },
          {
            id: "cd-yulei",
            title: "Yulei Mountain / Yulei Pavilion",
            chineseName: "玉垒山",
            pinyinOrArea: "Inside Dujiangyan Scenic Area",
            category: "sight",
            tier: "backup",
            bestTime: "16:30 before dusk",
            transitFromBase: "Walkable escalator/paths inside park",
            estCost: "Included in park ticket",
            dietaryTag: "n/a",
            notes:
              "Hilltop pavilion overlooking both the ancient weir split and Dujiangyan rooftops. Optional add-on if legs feel fresh.",
            image: "/itinerary/images/chengdu-dujiangyan-bridge.jpg",
            images: ["/itinerary/images/chengdu-dujiangyan-3.jpg","/itinerary/images/chengdu-dujiangyan-2.jpg","/itinerary/images/chengdu-dujiangyan-bridge.jpg"],
          },
        ],
      },
      {
        id: "cd-day-3",
        dayNumber: 3,
        dateLabel: "Thu Jan 14",
        title: "Old Alleys, Tea & Night Vibes",
        summary:
          "Slow Sichuan tea ritual in People's Park, Kuixinglou or Qingyang halal lunch, lantern walk at Jinli, and Taikoo Li night.",
        transit: {
          mode: "metro",
          summary: "Metro Lines 2, 3 & 4 around central Chengdu",
          duration: "10-15m hops",
          estCost: "~4-6 RMB",
          chineseStation: "春熙路地铁站",
        },
        "pathSteps": [
            {
              "id": "cd3-kuanzhai",
              "timeSlot": "09:30 - 11:00",
              "duration": "1h 30m",
              "title": "Kuanzhai Alley Morning Walk",
              "chineseName": "宽窄巷子",
              "stepType": "sight",
              "note": "Quiet Qing-era brickwork alleys and morning coffee before crowds.",
              "image": "/itinerary/images/chengdu-kuanzhai.jpg",
              "spotId": "cd-kuanzhai",
              "transitToNext": {
                "mode": "Walk",
                "detail": "Tree-lined walk south to People's Park",
                "duration": "10m"
              }
            },
            {
              "id": "cd3-tea",
              "timeSlot": "11:10 - 12:30",
              "duration": "1h 20m",
              "title": "Heming Teahouse (Free Chill Slot)",
              "chineseName": "人民公园鹤鸣茶社",
              "stepType": "free-time",
              "note": "Lakeside bamboo chairs, gaiwan jasmine tea, slow unhurried break.",
              "image": "/itinerary/images/chengdu-heming-tea.jpg",
              "spotId": "cd-heming-tea",
              "transitToNext": {
                "mode": "Walk",
                "detail": "10m walk to Qingyang Halal Cluster or Kuixinglou",
                "duration": "10m"
              }
            },
            {
              "id": "cd3-lunch",
              "timeSlot": "12:45 - 14:30",
              "duration": "1h 45m",
              "title": "Tianfanglou Halal or Kuixinglou Lunch",
              "chineseName": "天方楼 / 奎星楼街",
              "stepType": "food",
              "note": "Cumin lamb chops & beef classics (Qingyang) or beef skewers.",
              "image": "/itinerary/images/chengdu-halal-lamb.jpg",
              "spotId": "cd-food-tianfanglou",
              "transitToNext": {
                "mode": "Metro",
                "detail": "Metro Line 3 or short DiDi to Wuhou / Jinli",
                "duration": "20m",
                "estCost": "~15 RMB"
              }
            },
            {
              "id": "cd3-jinli",
              "timeSlot": "17:30 - 19:00",
              "duration": "1h 30m",
              "title": "Jinli Ancient Street Lanterns",
              "chineseName": "锦里古街",
              "stepType": "sight",
              "note": "Red lanterns lit by dusk along wooden eaves and koi ponds.",
              "image": "/itinerary/images/chengdu-jinli.jpg",
              "spotId": "cd-jinli",
              "transitToNext": {
                "mode": "Metro",
                "detail": "Line 3 back to Chunxi Road / Taikoo Li",
                "duration": "18m",
                "estCost": "~4 RMB"
              }
            },
            {
              "id": "cd3-taikooli",
              "timeSlot": "19:30 - 21:30",
              "duration": "2h",
              "title": "Taikoo Li & IFS Climbing Panda",
              "chineseName": "太古里 / IFS爬墙熊猫",
              "stepType": "sight",
              "note": "7F rooftop panda photo, 3D LED screen, and relaxed final Chengdu night.",
              "image": "/itinerary/images/chengdu-taikooli.jpg",
              "spotId": "cd-taikooli"
            }
          ],
          "dayBackups": [
            {
              "id": "cd3-bk-huangchengba",
              "title": "Huangchengba Halal Beef",
              "chineseName": "皇城坝牛肉",
              "transitFromPath": "5m walk from Tianfanglou",
              "reason": "Authentic halal spicy Sichuan beef if Tianfanglou has a queue.",
              "image": "/itinerary/images/chengdu-sichuan-food-3.jpg",
              "spotId": "cd-food-huangchengba"
            },
            {
              "id": "cd3-bk-mapo",
              "title": "Chen Mapo Tofu",
              "chineseName": "陈麻婆豆腐",
              "transitFromPath": "10m DiDi from People's Park",
              "reason": "Classic beef mapo tofu and kung pao chicken (show Waiter Card).",
              "image": "/itinerary/images/chengdu-mapo-tofu.jpg",
              "spotId": "cd-food-mapo"
            }
          ],
        spots: [
          {
            id: "cd-kuanzhai",
            title: "Kuanzhai Alley",
            chineseName: "宽窄巷子",
            pinyinOrArea: "Qingyang District",
            category: "sight",
            tier: "worth-it",
            bestTime: "09:30 - 11:00 (before tour buses)",
            transitFromBase: "Metro Line 4 to Kuanzhaixiangzi Alleys",
            estCost: "Free",
            dietaryTag: "n/a",
            pairedWith: "Heming Teahouse + Kuixinglou Street",
            notes:
              "Three parallel Qing-era alleys (Wide, Narrow, Well). Best early morning for quiet brickwork photos before grabbing coffee.",
            image: "/itinerary/images/chengdu-kuanzhai.jpg",
            images: ["/itinerary/images/chengdu-kuanzhai.jpg","/itinerary/images/chengdu-kuanzhai-2.jpg","/itinerary/images/chengdu-kuanzhai-3.jpg"],
          },
          {
            id: "cd-heming-tea",
            title: "People's Park & Heming Teahouse",
            chineseName: "人民公园鹤鸣茶社",
            pinyinOrArea: "10 min walk from Kuanzhai",
            category: "cafe",
            tier: "must-do",
            bestTime: "11:00 - 12:30",
            transitFromBase: "10-min walk from Kuanzhai or Line 2 People's Park",
            estCost: "~30-50 RMB per tea",
            dietaryTag: "halal-bonus",
            dietaryNote: "Pure tea & sunflower seeds.",
            pairedWith: "Kuanzhai Alley",
            notes:
              "Iconic lakeside bamboo chairs under winter trees. Order gaiwan jasmine tea and watch locals play mahjong.",
            image: "/itinerary/images/chengdu-heming-tea.jpg",
            images: ["/itinerary/images/chengdu-heming-tea.jpg","/itinerary/images/chengdu-heming-2.jpg","/itinerary/images/chengdu-kuanzhai-3.jpg"],
          },
          {
            id: "cd-jinli",
            title: "Jinli Ancient Street (Pair w/ Wuhou Shrine)",
            chineseName: "锦里古街",
            pinyinOrArea: "Wuhou District",
            category: "sight",
            tier: "worth-it",
            bestTime: "17:30 - 19:00 (lanterns lit)",
            transitFromBase: "Metro Line 3 to Gaoshengqiao + 10m walk",
            estCost: "Free street entry",
            dietaryTag: "n/a",
            pairedWith: "Taikoo Li & IFS Climbing Panda",
            notes:
              "Atmospheric wooden teahouses and red lanterns reflecting in koi ponds. Treat as a scenic walk and snacks rather than main dinner.",
            image: "/itinerary/images/chengdu-jinli.jpg",
            images: ["/itinerary/images/chengdu-jinli.jpg","/itinerary/images/chengdu-jinli-2.jpg","/itinerary/images/chengdu-jinli-3.jpg"],
          },
          {
            id: "cd-taikooli",
            title: "Taikoo Li & IFS Climbing Panda",
            chineseName: "太古里 / IFS爬墙熊猫",
            pinyinOrArea: "Chunxi Road",
            category: "sight",
            tier: "must-do",
            bestTime: "19:30 - 21:30",
            transitFromBase: "Walkable from Chunxi Rd base",
            estCost: "Free",
            dietaryTag: "n/a",
            notes:
              "Open-air luxury courtyard wrapped around 1,600-year-old Daci Temple, plus the 7F rooftop panda terrace and naked-eye 3D LED screen.",
            image: "/itinerary/images/chengdu-taikooli.jpg",
            images: ["/itinerary/images/chengdu-taikooli.jpg","/itinerary/images/chengdu-taikooli-2.jpg","/itinerary/images/chengdu-taikooli-3.jpg"],
          },
        ],
      },
    ],
    foodHighlights: [
      {
        id: "cd-food-kuixinglou",
        title: "Kuixinglou Food Street",
        chineseName: "奎星楼街",
        pinyinOrArea: "5 min behind Kuanzhai Alley",
        category: "food",
        tier: "must-do",
        bestTime: "Lunch or 18:00 dinner",
        transitFromBase: "5-min walk from Kuanzhai Alley",
        estCost: "~40-90 RMB pp",
        dietaryTag: "no-pork-easy",
        dietaryNote:
          "Pick beef skewers (chuanchuan), cold noodles, and egg pancakes (蛋烘糕); skip pork skewers.",
        notes:
          "Chengdu's favorite local food lane without tourist markups. Great variety of sizzling beef skewers and sweet street snacks.",
        image: "/itinerary/images/chengdu-mapo-tofu.jpg",
            images: ["/itinerary/images/chengdu-sichuan-food-2.jpg","/itinerary/images/chengdu-sichuan-food-3.jpg","/itinerary/images/chengdu-mapo-tofu.jpg"],
      },
      {
        id: "cd-food-mapo",
        title: "Chen Mapo Tofu / Classic Sichuan",
        chineseName: "陈麻婆豆腐",
        pinyinOrArea: "Qingyang / Central Branches",
        category: "food",
        tier: "worth-it",
        bestTime: "Lunch or Dinner",
        transitFromBase: "10m DiDi or Metro Line 4",
        estCost: "~60-100 RMB pp",
        dietaryTag: "note-check",
        dietaryNote:
          "Order beef Mapo Tofu, Kung Pao Chicken (宫保鸡丁), Boiled Beef (水煮牛肉); show Waiter Card for no pork/lard.",
        notes:
          "1862 Sichuan institution famous for numbing peppercorn beef mapo tofu over steamed rice.",
        image: "/itinerary/images/chengdu-mapo-tofu.jpg",
            images: ["/itinerary/images/chengdu-mapo-tofu.jpg","/itinerary/images/chengdu-sichuan-food-2.jpg","/itinerary/images/chengdu-sichuan-food-3.jpg"],
      },
      {
        id: "cd-food-tianfanglou",
        title: "Tianfanglou Halal Restaurant",
        chineseName: "天方楼",
        pinyinOrArea: "Qingyang Halal Cluster (10m from Kuanzhai)",
        category: "food",
        tier: "must-do",
        bestTime: "Lunch or Dinner",
        transitFromBase: "10m walk from Kuanzhai / Tianfu Sq",
        estCost: "~70-120 RMB pp",
        dietaryTag: "halal-bonus",
        dietaryNote: "Halal (清真): eat-everything worry-free menu.",
        notes:
          "Celebrated local halal dining hall known for crispy roasted lamb chops, cumin lamb, and halal Sichuan classics.",
        image: "/itinerary/images/chengdu-halal-lamb.jpg",
            images: ["/itinerary/images/chengdu-halal-lamb.jpg","/itinerary/images/chengdu-sichuan-food-3.jpg","/itinerary/images/chengdu-mapo-tofu.jpg"],
      },
      {
        id: "cd-food-huangchengba",
        title: "Huangchengba Beef Restaurant",
        chineseName: "皇城坝牛肉",
        pinyinOrArea: "Qingyang Halal Cluster",
        category: "food",
        tier: "must-do",
        bestTime: "Lunch",
        transitFromBase: "10m walk from Kuanzhai / People's Park",
        estCost: "~50-90 RMB pp",
        dietaryTag: "halal-bonus",
        dietaryNote: "Halal (清真): zero-worry Sichuan beef kitchen.",
        notes:
          "Deeply local halal beef specialist serving spicy boiled beef, lung/beef slices in chili oil, and beef dan dan noodles.",
        image: "/itinerary/images/chengdu-halal-lamb.jpg",
            images: ["/itinerary/images/chengdu-sichuan-food-3.jpg","/itinerary/images/chengdu-halal-lamb.jpg","/itinerary/images/chengdu-sichuan-food-2.jpg"],
      },
    ],
    cutDrawerTitle: "Backups & Cut Notes",
    backupsAndCuts: [
      {
        id: "cd-cut-main-pandas",
        title: "Chengdu Research Base of Giant Pandas",
        chineseName: "成都大熊猫繁育研究基地",
        status: "backup",
        reason:
          "Backup only if skipping Dujiangyan Panda Valley. Much larger crowds; do not visit both panda parks in 3 days.",
        image: "/itinerary/images/chengdu-panda-valley.jpg",
      },
      {
        id: "cd-cut-qingcheng",
        title: "Qingcheng Mountain",
        chineseName: "青城山",
        status: "skip-note",
        reason:
          "Cut to keep Dujiangyan relaxed in short winter daylight. Needs a separate half-day hike.",
      },
    ],
  },
  {
    id: "chongqing",
    name: "CHONGQING",
    chineseName: "重庆",
    subtitle: "8D Cyberpunk Skyline, Temple Views & Wulong Karst",
    nightsLabel: "3 Nights",
    datesLabel: "Fri Jan 15 - Mon Jan 18",
    heroImage: "/itinerary/images/chongqing-hero.jpg",
    heroImages: [
      "/itinerary/images/chongqing-hero.jpg",
      "/itinerary/images/chongqing-skyline-view.jpg",
      "/itinerary/images/chongqing-hongyadong-2.jpg",
      "/itinerary/images/chongqing-skyline-4.jpg",
    ],
    weather: {
      tempRange: "5-10°C",
      sky: "Misty, moody haze, occasional drizzle",
      vibe: "Foggy neon atmosphere fits the vertical city",
      packing: [
        "Windproof shell over warm mid-layer",
        "Grippy sneakers for steep wet stone steps",
        "Power bank for night drone & neon filming",
      ],
    },
    hotelZones: [
      {
        id: "cq-jiefangbei",
        label: "Primary: Jiefangbei / Chaotianmen (Yuzhong)",
        chineseName: "解放碑 / 朝天门",
        summary:
          "Walkable to Luohan Temple, Jiefangbei, Cloud Eye, Deyi World, and Bayi Food Street with direct Line 1 & Line 2 metro access.",
        picks: [
          {
            name: "ISEYA Panoramic Hotel (Jiefangbei or Raffles Plaza)",
            chineseName: "ISEYA浮云高空酒店(重庆解放碑旗舰店)",
            vibeTags: ["Viral Sky-Tub Views", "Cyberscape"],
            priceNokPerNightSplit: "~500-900 NOK pp/n",
            transitNote: "Walkable to Xiaoshizi & Jiefangbei Metro",
            viewNote: "High-floor panoramic glass framing Two Rivers & bridges",
            image: "/itinerary/images/chongqing-skyline-view.jpg",
            images: ["/itinerary/images/chongqing-skyline-view.jpg","/itinerary/images/chongqing-skyline-2.jpg","/itinerary/images/chongqing-skyline-3.jpg"],
          },
          {
            name: "ASPERA High-Altitude Garden Panoramic Hotel",
            chineseName: "ASPERA高空花园全景酒店",
            vibeTags: ["High-Altitude", "Garden Terrace"],
            priceNokPerNightSplit: "~450-800 NOK pp/n",
            transitNote: "Central Yuzhong Peninsula",
            viewNote: "Dramatic night tower views above Yuzhong ridges",
            image: "/itinerary/images/chongqing-hero.jpg",
            images: ["/itinerary/images/chongqing-hero.jpg","/itinerary/images/chongqing-jiefangbei-2.jpg","/itinerary/images/chongqing-skyline-4.jpg"],
          },
          {
            name: "SSAW Boutique Hotel (Jiefangbei Hongyadong)",
            chineseName: "重庆解放碑洪崖洞君亭酒店",
            vibeTags: ["Best Value Mid-Range", "21F Sky Lobby"],
            priceNokPerNightSplit: "~325-475 NOK pp/n",
            transitNote: "Steps from Hongyadong & Linjiangmen Metro",
            viewNote: "21st-floor river & bridge lobby with calm modern rooms",
            image: "/itinerary/images/chongqing-hongyadong.jpg",
            images: ["/itinerary/images/chongqing-hongyadong.jpg","/itinerary/images/chongqing-hongyadong-2.jpg","/itinerary/images/chongqing-jiefangbei.jpg"],
          },
        ],
      },
      {
        id: "cq-jiangbeizui",
        label: "Alt: Jiangbeizui Riverfront",
        chineseName: "江北嘴",
        summary:
          "Across the Jialing River from Yuzhong. 50F+ high-rise apartments and hotels looking straight back at Raffles City.",
        picks: [
          {
            name: "Jiangbeizui 50F+ Riverfront Suites",
            chineseName: "江北嘴金融城高空江景酒店",
            vibeTags: ["50F+ Skyline", "Quiet Evenings"],
            priceNokPerNightSplit: "~420-750 NOK pp/n",
            transitNote: "Metro Line 6 Grand Theatre Station",
            viewNote: "Direct postcard angle facing Raffles City & Qiansimen Bridge",
            image: "/itinerary/images/chongqing-skyline-view.jpg",
            images: ["/itinerary/images/chongqing-skyline-view.jpg","/itinerary/images/chongqing-hongyadong-3.jpg","/itinerary/images/chongqing-skyline-2.jpg"],
          },
        ],
      },
    ],
    days: [
      {
        id: "cq-day-1",
        dayNumber: 4,
        dateLabel: "Fri Jan 15",
        title: "Cyberpunk Core, Temple Cafe & River Skyline",
        summary:
          "Morning bullet train from Chengdu, ancient temple wedged inside glass skyscrapers, dry-ice rooftop cafe, and Hongyadong across the river.",
        transit: {
          mode: "train",
          summary: "Bullet Train: Chengdu East -> Chongqing North/West",
          duration: "1h 15m rail",
          estCost: "~180 NOK pp",
          chineseStation: "成都东站",
        },
        "pathSteps": [
            {
              "id": "cq1-train",
              "timeSlot": "09:00 - 11:30",
              "duration": "2h 30m",
              "title": "Bullet Train Chengdu -> Chongqing",
              "chineseName": "成都东站 -> 重庆北站",
              "stepType": "transit",
              "note": "Metro Line 2 to Chengdu East, 1h 15m high-speed rail, check into Yuzhong.",
              "image": "/itinerary/images/chongqing-skyline-view.jpg",
              "transitToNext": {
                "mode": "Walk",
                "detail": "Walk through Jiefangbei to Luohan Temple",
                "duration": "10m"
              }
            },
            {
              "id": "cq1-luohan",
              "timeSlot": "13:30 - 14:45",
              "duration": "1h 15m",
              "title": "Luohan Temple",
              "chineseName": "罗汉寺",
              "stepType": "sight",
              "note": "1,000-year-old courtyard temple boxed inside glass skyscrapers.",
              "image": "/itinerary/images/chongqing-luohan.jpg",
              "spotId": "cq-luohan",
              "transitToNext": {
                "mode": "Walk",
                "detail": "2m walk out gate to S95 building elevator",
                "duration": "2m"
              }
            },
            {
              "id": "cq1-cafe",
              "timeSlot": "14:50 - 16:30",
              "duration": "1h 40m",
              "title": "S95 5F Cafe Wadingding (Free Break)",
              "chineseName": "S95超次元中心5楼 瓦丁丁咖啡",
              "stepType": "free-time",
              "note": "Dry-ice smoke terrace overlooking temple tiles; recharge with coffee.",
              "image": "/itinerary/images/chongqing-luohan-2.jpg",
              "spotId": "cq-wadingding",
              "transitToNext": {
                "mode": "Walk",
                "detail": "Walk down to Jiefangbei & Chopsticks Building",
                "duration": "6m"
              }
            },
            {
              "id": "cq1-hongyadong",
              "timeSlot": "18:30 - 20:15",
              "duration": "1h 45m",
              "title": "Hongyadong from Grand Theatre Park",
              "chineseName": "大剧院江滩公园",
              "stepType": "sight",
              "note": "Walk Qiansimen Bridge or Line 6 across the river for full lit skyline.",
              "image": "/itinerary/images/chongqing-hongyadong.jpg",
              "spotId": "cq-hongyadong",
              "transitToNext": {
                "mode": "DiDi",
                "detail": "DiDi up Nanshan or back to Jiefangbei",
                "duration": "15-20m",
                "estCost": "~25 RMB"
              }
            },
            {
              "id": "cq1-dinner",
              "timeSlot": "20:30 - 22:00",
              "duration": "1h 30m",
              "title": "Nanshan Cliff Hotpot / Zhang San De BBQ",
              "chineseName": "南山琵琶园 / 张三的烤肉",
              "stepType": "food",
              "note": "Skyline terrace beef, lamb, chicken, and veggies.",
              "image": "/itinerary/images/chongqing-hotpot.jpg",
              "spotId": "cq-food-cliff-bbq"
            }
          ],
          "dayBackups": [
            {
              "id": "cq1-bk-dede",
              "title": "S95 4F DeDe Cafe",
              "chineseName": "S95超次元中心4楼 DeDe咖啡",
              "transitFromPath": "1 floor below Wadingding",
              "reason": "Zero-wait temple-view terrace backup if 5F has a long line.",
              "image": "/itinerary/images/chongqing-luohan.jpg",
              "spotId": "cq-food-wadingding-backup"
            },
            {
              "id": "cq1-bk-shibati",
              "title": "Shibati Lantern Steps",
              "chineseName": "十八梯",
              "transitFromPath": "8m walk from Jiefangbei",
              "reason": "Easy hillside lantern alley stroll if skipping Nanshan hill drive.",
              "image": "/itinerary/images/chongqing-shibati.jpg"
            }
          ],
        spots: [
          {
            id: "cq-luohan",
            title: "Luohan Temple",
            chineseName: "罗汉寺",
            pinyinOrArea: "Xiaoshizi / Jiefangbei",
            category: "sight",
            tier: "must-do",
            bestTime: "13:00 - 15:00",
            transitFromBase: "Walkable or Line 1/6 to Xiaoshizi",
            estCost: "~20 RMB (~30 NOK)",
            dietaryTag: "n/a",
            pairedWith: "Cafe Wadingding (S95 5F)",
            notes:
              "1,000-year-old courtyard temple boxed in on all four sides by glass office towers. Crazy contrast of incense smoke and skyscrapers.",
            image: "/itinerary/images/chongqing-luohan.jpg",
            images: ["/itinerary/images/chongqing-luohan.jpg","/itinerary/images/chongqing-luohan-2.jpg","/itinerary/images/chongqing-jiefangbei.jpg"],
          },
          {
            id: "cq-wadingding",
            title: "S95 Chaociyuan 5F: Cafe Wadingding",
            chineseName: "S95超次元中心5楼 瓦丁丁咖啡",
            pinyinOrArea: "Right next door to Luohan Temple",
            category: "cafe",
            tier: "must-do",
            bestTime: "15:00 - 16:30",
            transitFromBase: "2-min walk out of Luohan Temple gate",
            estCost: "~45-68 RMB coffee",
            dietaryTag: "n/a",
            pairedWith: "Luohan Temple (Backup: 4F DeDe Cafe)",
            notes:
              "Viral open terrace window with dry-ice mist drifting across ancient temple roofs. If 5F queue is packed, use DeDe Cafe on 4F.",
            image: "/itinerary/images/chongqing-luohan.jpg",
            images: ["/itinerary/images/chongqing-luohan-2.jpg","/itinerary/images/chongqing-luohan.jpg","/itinerary/images/chongqing-jiefangbei-2.jpg"],
          },
          {
            id: "cq-jiefangbei-art",
            title: "Jiefangbei & Chopsticks Building Exterior",
            chineseName: "解放碑 / 重庆美术馆",
            pinyinOrArea: "Yuzhong Center",
            category: "sight",
            tier: "worth-it",
            bestTime: "17:00 - 18:00",
            transitFromBase: "5-min walk from S95",
            estCost: "Free",
            dietaryTag: "n/a",
            pairedWith: "Hongyadong Riverside View",
            notes:
              "Pedestrian monument plaza plus the striking red interlocking-beam facade of Chongqing Art Museum (Guotai Arts Center) glowing at dusk.",
            image: "/itinerary/images/chongqing-chopsticks.jpg",
            images: ["/itinerary/images/chongqing-chopsticks.jpg","/itinerary/images/chongqing-chopsticks-2.jpg","/itinerary/images/chongqing-jiefangbei.jpg"],
          },
          {
            id: "cq-hongyadong",
            title: "Hongyadong from Grand Theatre Riverside Park",
            chineseName: "洪崖洞 / 大剧院江滩公园",
            pinyinOrArea: "Jiangbeizui Bank & Qiansimen Bridge",
            category: "sight",
            tier: "must-do",
            bestTime: "19:00 - 20:30 (lights on)",
            transitFromBase: "Walk Qiansimen Bridge or Line 6 to Grand Theatre",
            estCost: "Free",
            dietaryTag: "n/a",
            notes:
              "View the 11-story stilted cliffside complex from across the river or Qiansimen Bridge. Never pay fast-track elevator scalpers.",
            image: "/itinerary/images/chongqing-hongyadong.jpg",
            images: ["/itinerary/images/chongqing-hongyadong.jpg","/itinerary/images/chongqing-hongyadong-2.jpg","/itinerary/images/chongqing-hongyadong-3.jpg"],
          },
        ],
      },
      {
        id: "cq-day-2",
        dayNumber: 5,
        dateLabel: "Sat Jan 16",
        title: "1949 Theatre, Cloud Eye, Deyi World & Drone Show",
        summary:
          "Rotating stage theatre, front-car Liziba train ride, 67F open rooftop dusk, neon Deyi World before lights-off, and Saturday 20:30 drone fleet.",
        transit: {
          mode: "metro",
          summary: "Metro Line 1 (Ciqikou) + Line 2 (Liziba) + DiDi to Nanbin Rd",
          duration: "15-30m rides",
          estCost: "~4-25 RMB",
          chineseStation: "重庆1949大剧院",
        },
        "pathSteps": [
            {
              "id": "cq2-1949",
              "timeSlot": "13:30 - 15:30",
              "duration": "2h",
              "title": "Chongqing 1949 Rotating Theatre",
              "chineseName": "重庆1949大剧院",
              "stepType": "sight",
              "note": "30m Metro Line 1 or DiDi; 360-degree rotating auditorium stage.",
              "image": "/itinerary/images/chongqing-shibati-2.jpg",
              "spotId": "cq-1949",
              "transitToNext": {
                "mode": "Metro",
                "detail": "Metro Line 2 front-car ride through Liziba",
                "duration": "25m",
                "estCost": "~4 RMB"
              }
            },
            {
              "id": "cq2-liziba",
              "timeSlot": "16:00 - 17:15",
              "duration": "1h 15m",
              "title": "Liziba Front Car + Kuixinglou 22F",
              "chineseName": "李子坝轻轨站 / 魁星楼",
              "stepType": "sight",
              "note": "Ride Line 2 through the apartment tower, hop off at Linjiangmen 22F plaza.",
              "image": "/itinerary/images/chongqing-liziba.jpg",
              "spotId": "cq-liziba",
              "transitToNext": {
                "mode": "Walk",
                "detail": "Walk to Cloud Eye tower",
                "duration": "8m"
              }
            },
            {
              "id": "cq2-cloudeye",
              "timeSlot": "17:25 - 18:15",
              "duration": "50m",
              "title": "Cloud Eye 67F Dusk Rooftop",
              "chineseName": "云端之眼",
              "stepType": "sight",
              "note": "¥68 open-air helipad deck for twilight over the Two Rivers.",
              "image": "/itinerary/images/chongqing-skyline-view.jpg",
              "spotId": "cq-cloud-eye",
              "transitToNext": {
                "mode": "Walk",
                "detail": "Walk to Jiaochangkou Muslim Building",
                "duration": "7m"
              }
            },
            {
              "id": "cq2-halal",
              "timeSlot": "18:20 - 19:25",
              "duration": "1h 05m",
              "title": "Zhen Yishun Halal Hotpot",
              "chineseName": "真伊顺重庆火锅 (中兴路5号)",
              "stepType": "food",
              "note": "Eat-everything halal Chongqing mala hotpot 3 min from Deyi World.",
              "image": "/itinerary/images/chongqing-hotpot-2.jpg",
              "spotId": "cq-food-halal-hotpot",
              "transitToNext": {
                "mode": "Walk",
                "detail": "Walk across to Deyi World",
                "duration": "3m"
              }
            },
            {
              "id": "cq2-deyi-drone",
              "timeSlot": "19:30 - 21:00",
              "duration": "1h 30m",
              "title": "Deyi World Neon + 20:30 Drone Show",
              "chineseName": "得意世界 / 长嘉汇",
              "stepType": "sight",
              "note": "Shoot Deyi neon 19:30-20:00, then 10m DiDi to Nanbin Rd / Chaotianmen for 20:30 drones.",
              "image": "/itinerary/images/chongqing-skyline-4.jpg",
              "spotId": "cq-drone-show"
            }
          ],
          "dayBackups": [
            {
              "id": "cq2-bk-daijia",
              "title": "Daijia Alley Cliffside Walk",
              "chineseName": "戴家巷",
              "transitFromPath": "5m walk from Kuixinglou",
              "reason": "Free cliffside cafes & cat murals if skipping Cloud Eye.",
              "image": "/itinerary/images/chongqing-hongyadong-2.jpg"
            },
            {
              "id": "cq2-bk-noodles",
              "title": "Yu Xiao Mu Halal Xiaomian",
              "chineseName": "渝小穆重庆清真小面",
              "transitFromPath": "Walkable near Jiefangbei",
              "reason": "Fast 20-min spicy halal noodle bowl if tight before the 20:30 drone show.",
              "image": "/itinerary/images/chongqing-hotpot-3.jpg",
              "spotId": "cq-food-halal-noodles"
            }
          ],
        spots: [
          {
            id: "cq-1949",
            title: "Chongqing 1949 Rotating Theatre",
            chineseName: "重庆1949大剧院",
            pinyinOrArea: "Ciqikou / Shapingba",
            category: "show",
            tier: "must-do",
            bestTime: "Afternoon matinee (book ahead)",
            transitFromBase: "30m Metro Line 1 or DiDi",
            estCost: "~238-388 RMB",
            dietaryTag: "n/a",
            pairedWith: "Metro Line 2 Liziba ride back",
            notes:
              "360-degree rotating auditorium stage with multi-story moving sets. Book central Zone A/B seats early.",
            image: "/itinerary/images/chongqing-shibati.jpg",
            images: ["/itinerary/images/chongqing-shibati-2.jpg","/itinerary/images/chongqing-shibati.jpg","/itinerary/images/chongqing-chopsticks-2.jpg"],
          },
          {
            id: "cq-liziba",
            title: "Metro Line 2 Through Liziba Station",
            chineseName: "李子坝轻轨站",
            pinyinOrArea: "Metro Line 2 (Yuzhong)",
            category: "transit",
            tier: "worth-it",
            bestTime: "Late afternoon en route back",
            transitFromBase: "Board Metro Line 2, stand at front car window",
            estCost: "~4 RMB metro fare",
            dietaryTag: "n/a",
            pairedWith: "Kuixinglou Square",
            notes:
              "Skip the crowded ground selfie platform and ride straight into the 6th-floor residential tower from the front carriage glass.",
            image: "/itinerary/images/chongqing-liziba.jpg",
            images: ["/itinerary/images/chongqing-liziba.jpg","/itinerary/images/chongqing-liziba-2.jpg","/itinerary/images/chongqing-skyline-3.jpg"],
          },
          {
            id: "cq-kuixinglou",
            title: "Kuixinglou 22F Optical-Illusion Plaza",
            chineseName: "魁星楼",
            pinyinOrArea: "Linjiangmen, Yuzhong",
            category: "sight",
            tier: "worth-it",
            bestTime: "16:45 - 17:15",
            transitFromBase: "Metro Line 2 Linjiangmen + 5m walk",
            estCost: "Free",
            dietaryTag: "n/a",
            pairedWith: "Cloud Eye 67F",
            notes:
              "Walk across what feels like street level, look over the railing, and realize you are suspended 22 stories above the road.",
            image: "/itinerary/images/chongqing-jiefangbei.jpg",
            images: ["/itinerary/images/chongqing-jiefangbei.jpg","/itinerary/images/chongqing-jiefangbei-2.jpg","/itinerary/images/chongqing-shibati.jpg"],
          },
          {
            id: "cq-cloud-eye",
            title: "Cloud Eye Observatory (Yunduan Zhiyan 67F)",
            chineseName: "云端之眼",
            pinyinOrArea: "United International Mansion 67F",
            category: "sight",
            tier: "worth-it",
            bestTime: "~17:30 dusk sunset",
            transitFromBase: "Walkable from Jiefangbei / Xiaoshizi",
            estCost: "68 RMB (~100 NOK)",
            dietaryTag: "n/a",
            pairedWith: "Jiaochangkou Dinner + Deyi World",
            notes:
              "Best-value open-air 360-degree helicopter pad rooftop in Yuzhong for blue-hour photography.",
            image: "/itinerary/images/chongqing-skyline-view.jpg",
            images: ["/itinerary/images/chongqing-skyline-view.jpg","/itinerary/images/chongqing-skyline-2.jpg","/itinerary/images/chongqing-skyline-3.jpg"],
          },
          {
            id: "cq-deyi-world",
            title: "Deyi World Neon Alley",
            chineseName: "得意世界",
            pinyinOrArea: "Jiaochangkou, Yuzhong",
            category: "sight",
            tier: "must-do",
            bestTime: "19:30 - 20:10 (winter lights off ~21:30)",
            transitFromBase: "3-min walk from Jiaochangkou Halal Building",
            estCost: "Free",
            dietaryTag: "n/a",
            pairedWith: "Jiaochangkou Halal Hotpot + Drone Show",
            notes:
              "Stacked vertical neon signs and multi-level walkways. Shoot early between 19:30 and 20:10 because winter neon shuts down around 21:30.",
            image: "/itinerary/images/chongqing-hero.jpg",
            images: ["/itinerary/images/chongqing-hero.jpg","/itinerary/images/chongqing-hongyadong-3.jpg","/itinerary/images/chongqing-jiefangbei-2.jpg"],
          },
          {
            id: "cq-drone-show",
            title: "20:30 Saturday Drone Show",
            chineseName: "长嘉汇 / 钟楼广场",
            pinyinOrArea: "Nanbin Road or Chaotianmen",
            category: "show",
            tier: "must-do",
            bestTime: "Sat 20:30 (arrive 19:45-20:00 for front row)",
            transitFromBase: "10m DiDi to Changjiahui / Bell Tower Sq, or walk to Chaotianmen",
            estCost: "Free",
            dietaryTag: "n/a",
            notes:
              "Thousands of synchronized drones forming animations over the Two Rivers confluence. If prioritizing front-row Nanbin Rd, arrive by 19:45 and shoot Deyi World right after or before.",
            image: "/itinerary/images/chongqing-skyline-view.jpg",
            images: ["/itinerary/images/chongqing-skyline-4.jpg","/itinerary/images/chongqing-skyline-2.jpg","/itinerary/images/chongqing-hongyadong-2.jpg"],
          },
        ],
      },
      {
        id: "cq-day-3",
        dayNumber: 6,
        dateLabel: "Sun Jan 17",
        title: "Wulong Karst Full Day",
        summary:
          "40-minute high-speed train out to colossal limestone natural bridges and deep karst slot canyons, returning for late-night street snacks.",
        transit: {
          mode: "train",
          summary: "Bullet Train: Chongqing East -> Wulong + scenic park shuttle",
          duration: "40m rail",
          estCost: "~75 NOK",
          chineseStation: "重庆东站 / 武隆站",
        },
        "pathSteps": [
            {
              "id": "cq3-train",
              "timeSlot": "08:00 - 09:20",
              "duration": "1h 20m",
              "title": "Bullet Train Chongqing East -> Wulong",
              "chineseName": "重庆东站 -> 武隆站",
              "stepType": "transit",
              "note": "40m high-speed rail + tourist center scenic shuttle to Three Bridges.",
              "image": "/itinerary/images/chongqing-wulong-2.jpg",
              "transitToNext": {
                "mode": "Shuttle",
                "detail": "Park scenic shuttle to Three Bridges elevator",
                "duration": "25m"
              }
            },
            {
              "id": "cq3-bridges",
              "timeSlot": "09:45 - 12:45",
              "duration": "3h",
              "title": "Wulong Three Natural Bridges",
              "chineseName": "武隆天生三桥",
              "stepType": "sight",
              "note": "Monumental limestone karst arches and valley-floor stone outpost.",
              "image": "/itinerary/images/chongqing-wulong-bridges.jpg",
              "spotId": "cq-wulong-bridges",
              "transitToNext": {
                "mode": "Shuttle",
                "detail": "Scenic loop shuttle to Longshuixia Gorge",
                "duration": "15m"
              }
            },
            {
              "id": "cq3-gorge",
              "timeSlot": "13:15 - 15:30",
              "duration": "2h 15m",
              "title": "Longshuixia Gorge + Tea Break",
              "chineseName": "龙水峡地缝",
              "stepType": "sight",
              "note": "Cliffside boardwalks and canyon waterfalls; coffee/snack rest at exit.",
              "image": "/itinerary/images/chongqing-gorge-1.jpg",
              "spotId": "cq-longshuixia",
              "transitToNext": {
                "mode": "Bullet Train",
                "detail": "Shuttle to Wulong Station + 40m train back",
                "duration": "1h 20m",
                "estCost": "~75 NOK"
              }
            },
            {
              "id": "cq3-bayi",
              "timeSlot": "19:00 - 21:00",
              "duration": "2h",
              "title": "Bayi Haochi Street & Free Evening",
              "chineseName": "八一好吃街",
              "stepType": "food",
              "note": "Grilled squid, beef skewers, iced jelly; pack for Monday morning flight.",
              "image": "/itinerary/images/chongqing-hotpot-3.jpg",
              "spotId": "cq-bayi-street"
            }
          ],
          "dayBackups": [
            {
              "id": "cq3-bk-ciqikou",
              "title": "Ciqikou Ancient Town",
              "chineseName": "磁器口古镇",
              "transitFromPath": "Metro Line 1 (if skipping Wulong)",
              "reason": "Zero-train backup day with riverfront teahouses and old lanes.",
              "image": "/itinerary/images/chongqing-shibati-2.jpg"
            }
          ],
        spots: [
          {
            id: "cq-wulong-bridges",
            title: "Wulong Three Natural Bridges",
            chineseName: "武隆天生三桥",
            pinyinOrArea: "Wulong Karst Scenic Area",
            category: "sight",
            tier: "must-do",
            bestTime: "09:30 - 13:00",
            transitFromBase: "40m bullet train Chongqing East to Wulong + scenic shuttle",
            estCost: "~155 RMB entry + elevator/shuttle",
            dietaryTag: "n/a",
            pairedWith: "Longshuixia Gorge",
            notes:
              "Three monumental limestone arches spanning a misty valley floor with an ancient stone courtyard outpost tucked beneath the cliffs.",
            image: "/itinerary/images/chongqing-wulong-bridges.jpg",
            images: ["/itinerary/images/chongqing-wulong-bridges.jpg","/itinerary/images/chongqing-wulong-2.jpg","/itinerary/images/chongqing-wulong-3.jpg"],
          },
          {
            id: "cq-longshuixia",
            title: "Longshuixia Gorge",
            chineseName: "龙水峡地缝",
            pinyinOrArea: "Wulong (same scenic shuttle loop)",
            category: "sight",
            tier: "worth-it",
            bestTime: "13:30 - 15:30",
            transitFromBase: "Scenic shuttle directly from Three Bridges exit",
            estCost: "~105 RMB",
            dietaryTag: "n/a",
            pairedWith: "Three Natural Bridges",
            notes:
              "Narrow fissure gorge with cliffside boardwalks, cascading waterfalls, and emerald plunge pools.",
            image: "/itinerary/images/chongqing-gorge-1.jpg",
            images: ["/itinerary/images/chongqing-gorge-1.jpg","/itinerary/images/chongqing-wulong-3.jpg","/itinerary/images/chongqing-wulong-2.jpg"],
          },
          {
            id: "cq-bayi-street",
            title: "Bayi Haochi Street (Night Snacks)",
            chineseName: "八一好吃街",
            pinyinOrArea: "Right beside Jiefangbei",
            category: "food",
            tier: "worth-it",
            bestTime: "19:30 - 22:00",
            transitFromBase: "Walkable in Jiefangbei",
            estCost: "~30-60 RMB pp",
            dietaryTag: "no-pork-easy",
            dietaryNote:
              "Grilled squid, beef skewers, iced jelly (冰粉), and brown sugar rice cakes (红糖糍粑) are easy pork-free picks.",
            notes:
              "Energetic pedestrian snack hall steps from Jiefangbei Monument. Easy finale after returning from Wulong.",
            image: "/itinerary/images/chongqing-hotpot.jpg",
            images: ["/itinerary/images/chongqing-hotpot-3.jpg","/itinerary/images/chongqing-hotpot.jpg","/itinerary/images/chongqing-jiefangbei-2.jpg"],
          },
        ],
      },
    ],
    foodHighlights: [
      {
        id: "cq-food-cliff-bbq",
        title: "Nanshan Cliff Hotpot / Huangjueya & Zhang San De BBQ",
        chineseName: "南山琵琶园 / 黄桷垭 / 张三的烤肉",
        pinyinOrArea: "Nanshan Hill / Jiefangbei",
        category: "food",
        tier: "worth-it",
        bestTime: "Fri evening skyline dinner",
        transitFromBase: "15-20m DiDi up Nanshan (or walkable for Zhang San De)",
        estCost: "~110-170 RMB pp",
        dietaryTag: "note-check",
        dietaryNote:
          "Chongqing hotpot broth uses beef tallow (牛油). Order beef, lamb, chicken, squid, and veggies; avoid pork belly/sausage.",
        notes:
          "Lantern-lit hillside terraces overlooking the entire illuminated peninsula.",
        image: "/itinerary/images/chongqing-hotpot.jpg",
            images: ["/itinerary/images/chongqing-hotpot.jpg","/itinerary/images/chongqing-hotpot-2.jpg","/itinerary/images/chongqing-skyline-4.jpg"],
      },
      {
        id: "cq-food-wadingding-backup",
        title: "Cafe Wadingding (S95 5F) & DeDe Cafe (4F)",
        chineseName: "S95超次元中心5楼 瓦丁丁咖啡",
        pinyinOrArea: "Beside Luohan Temple",
        category: "cafe",
        tier: "must-do",
        bestTime: "15:00 afternoon coffee",
        transitFromBase: "Next door to Luohan Temple",
        estCost: "~45-68 RMB",
        dietaryTag: "n/a",
        notes:
          "Signature temple-view coffee window. Keep DeDe Cafe one floor down on 4F as zero-wait backup.",
        image: "/itinerary/images/chongqing-luohan.jpg",
            images: ["/itinerary/images/chongqing-luohan.jpg","/itinerary/images/chongqing-luohan-2.jpg","/itinerary/images/chongqing-jiefangbei.jpg"],
      },
      {
        id: "cq-food-halal-hotpot",
        title: "Zhen Yishun / Magic 8D Halal Hotpot",
        chineseName: "真伊顺重庆火锅 (中兴路5号)",
        pinyinOrArea: "Jiaochangkou Muslim Building (3 min from Deyi World)",
        category: "food",
        tier: "must-do",
        bestTime: "Sat 18:15 before Deyi World",
        transitFromBase: "3-min walk to Deyi World",
        estCost: "~90-140 RMB pp",
        dietaryTag: "halal-bonus",
        dietaryNote: "Halal (清真): authentic Chongqing mala beef-tallow hotpot, order freely.",
        notes:
          "Inside the Jiaochangkou Muslim Building at No. 5 Zhongxing Rd. Ideal pre-Deyi World dinner.",
        image: "/itinerary/images/chongqing-hotpot.jpg",
            images: ["/itinerary/images/chongqing-hotpot-2.jpg","/itinerary/images/chongqing-hotpot.jpg","/itinerary/images/chengdu-halal-lamb.jpg"],
      },
      {
        id: "cq-food-halal-noodles",
        title: "Yu Xiao Mu Halal Noodles",
        chineseName: "渝小穆重庆清真小面",
        pinyinOrArea: "No. 78-1 Xinhua Rd, Yuzhong",
        category: "food",
        tier: "worth-it",
        bestTime: "Quick lunch or late-night bowl",
        transitFromBase: "Walkable from Jiefangbei / Xiaoshizi",
        estCost: "~18-30 RMB pp",
        dietaryTag: "halal-bonus",
        dietaryNote: "Halal (清真): spicy beef xiaomian noodles.",
        notes:
          "Fast, aromatic local Chongqing chili noodles with braised beef.",
        image: "/itinerary/images/chongqing-hotpot.jpg",
            images: ["/itinerary/images/chongqing-hotpot-3.jpg","/itinerary/images/chengdu-sichuan-food-3.jpg","/itinerary/images/chongqing-hotpot-2.jpg"],
      },
    ],
    cutDrawerTitle: "Backups & Cut Notes",
    backupsAndCuts: [
      {
        id: "cq-cut-shibati",
        title: "Shibati (Eighteen Steps) & Daijia Alley Cliff Walk",
        chineseName: "十八梯 / 戴家巷",
        status: "backup",
        reason:
          "Great free cliffside lantern staircases and cafe ledges near Jiefangbei if you have spare afternoon time.",
        image: "/itinerary/images/chongqing-shibati.jpg",
      },
      {
        id: "cq-cut-ba-banquet",
        title: "Royal Banquet of Ba Kingdom",
        chineseName: "巴国布衣 / 巴渝宴",
        status: "skip-note",
        reason:
          "Skip if doing Hong Ding Yan in Chengdu so you do not repeat the same theatrical dinner concept.",
      },
      {
        id: "cq-cut-yujing",
        title: "Yujing Observation Platform",
        chineseName: "渝景高空观景台",
        status: "backup",
        reason:
          "Backup deck. Cloud Eye 67F plus free Nanbin Road and Qiansimen views already cover better angles.",
      },
    ],
  },
  {
    id: "yunnan",
    name: "YUNNAN",
    chineseName: "云南",
    subtitle: "Jade Dragon Sunrise, Naxi Courtyards & Cliff or Lake Finale",
    nightsLabel: "4 Nights",
    datesLabel: "Mon Jan 18 - Fri Jan 22",
    heroImage: "/itinerary/images/yunnan-hero.jpg",
    heroImages: [
      "/itinerary/images/yunnan-hero.jpg",
      "/itinerary/images/yunnan-jade-2.jpg",
      "/itinerary/images/yunnan-blue-moon.jpg",
      "/itinerary/images/yunnan-shuhe.jpg",
    ],
    weather: {
      tempRange: "14-18°C day / 2-6°C AM",
      sky: "Bright blue skies, crisp dry sun, almost zero rain",
      vibe: "Major sunlight upgrade after Sichuan winter mist",
      packing: [
        "Sunglasses & high-SPF lip balm/sunscreen (high altitude UV)",
        "Warm morning fleece for 07:45 sunrise, light tee underneath",
        "Portable oxygen canister bought locally in Lijiang for 3,240m",
      ],
    },
    hotelZones: [
      {
        id: "yn-shuhe",
        label: "Nights 1-2: Shuhe or Baisha Ancient Town",
        chineseName: "束河古镇 / 白沙古镇",
        summary:
          "Calmer, cobblestone Naxi courtyards with direct Jade Dragon Snow Mountain views and zero central-bar noise.",
        picks: [
          {
            name: "Shuhe Naxi Boutique Courtyard",
            chineseName: "束河古镇精品庭院客栈",
            vibeTags: ["Quiet Cobblestones", "Snow Peak View"],
            priceNokPerNightSplit: "~175-350 NOK pp/n",
            transitNote: "35m DiDi from Lijiang Airport (LJG)",
            viewNote: "Timber Naxi courtyard with rooftop sunrise view",
            planScope: "shared",
            image: "/itinerary/images/yunnan-shuhe.jpg",
            images: ["/itinerary/images/yunnan-shuhe.jpg","/itinerary/images/yunnan-shuhe-2.jpg","/itinerary/images/yunnan-lijiang-3.jpg"],
          },
          {
            name: "Baisha Village View Stay",
            chineseName: "白沙古镇雪山景观民宿",
            vibeTags: ["Closest to Peaks", "Slow Morning"],
            priceNokPerNightSplit: "~200-400 NOK pp/n",
            transitNote: "15m DiDi north of Shuhe toward Jade Dragon",
            viewNote: "Unobstructed snow-mountain backdrop right down the street",
            planScope: "shared",
            image: "/itinerary/images/yunnan-jade-dragon.jpg",
            images: ["/itinerary/images/yunnan-jade-dragon.jpg","/itinerary/images/yunnan-shuhe-3.jpg","/itinerary/images/yunnan-jade-2.jpg"],
          },
        ],
      },
      {
        id: "yn-planA-stay",
        label: "Night 3: Tiger Leaping Gorge Cliff (No Hike)",
        chineseName: "虎跳峡本地湾村",
        summary:
          "Private car drives all the way up the mountain road to Bendiwan Village. Zero hiking required for cliff-edge canyon drama.",
        picks: [
          {
            name: "MoYe Snow Mountain Cliff Hotel",
            chineseName: "匠庐·牧野雪山悬崖酒店",
            vibeTags: ["Luxury Cliff Glass", "Zero Hike"],
            priceNokPerNightSplit: "~600-1,000 NOK pp/n",
            transitNote: "2h 15m private car from Lijiang straight to door",
            viewNote: "Glass-walled cliff balconies suspended opposite Haba Snow Mountain",
            planScope: "planA",
            image: "/itinerary/images/yunnan-tlg.jpg",
            images: ["/itinerary/images/yunnan-tlg.jpg","/itinerary/images/yunnan-tlg-2.jpg","/itinerary/images/yunnan-tlg-3.jpg"],
          },
          {
            name: "Halfway Guesthouse",
            chineseName: "中途客栈",
            vibeTags: ["Iconic Balcony", "Budget Friendly"],
            priceNokPerNightSplit: "~150-300 NOK pp/n",
            transitNote: "Car drop-off in Bendiwan Village",
            viewNote: "Famous canyon deck overlooking the gorge and Haba Snow Mountain",
            planScope: "planA",
            image: "/itinerary/images/yunnan-tlg.jpg",
            images: ["/itinerary/images/yunnan-tlg-2.jpg","/itinerary/images/yunnan-tlg.jpg","/itinerary/images/yunnan-tlg-3.jpg"],
          },
        ],
      },
    ],
    days: [
      {
        id: "yn-day-1",
        dayNumber: 7,
        dateLabel: "Mon Jan 18",
        title: "Fly CKG to Lijiang & Ancient Canals",
        summary:
          "Quick 1h 45m morning flight into clear mountain air, check into Shuhe courtyard, then yak-beef hotpot and Dayan lanterns.",
        transit: {
          mode: "flight",
          summary: "Flight: Chongqing (CKG) -> Lijiang (LJG) + 35m DiDi to Shuhe",
          duration: "1h 45m flight",
          estCost: "~650-950 NOK",
          chineseStation: "丽江三义国际机场",
        },
        planScope: "shared",
        "pathSteps": [
            {
              "id": "yn1-fly",
              "timeSlot": "09:30 - 12:30",
              "duration": "3h",
              "title": "Direct Flight CKG -> Lijiang (LJG)",
              "chineseName": "丽江三义国际机场",
              "stepType": "transit",
              "note": "1h 45m flight into sunny mountain skies, 35m DiDi straight to Shuhe.",
              "image": "/itinerary/images/yunnan-hero.jpg",
              "transitToNext": {
                "mode": "DiDi",
                "detail": "DiDi from LJG Airport to Shuhe North Gate",
                "duration": "35m",
                "estCost": "~85 RMB"
              }
            },
            {
              "id": "yn1-shuhe",
              "timeSlot": "13:15 - 16:30",
              "duration": "3h 15m",
              "title": "Shuhe Courtyard Check-in & Slow Walk",
              "chineseName": "束河古镇",
              "stepType": "free-time",
              "note": "Adjust gently to 2,400m elevation over canal-side Yunnan pour-over coffee.",
              "image": "/itinerary/images/yunnan-shuhe.jpg",
              "spotId": "yn-shuhe-checkin",
              "transitToNext": {
                "mode": "Walk",
                "detail": "Cobblestone walk inside Shuhe",
                "duration": "8m"
              }
            },
            {
              "id": "yn1-dinner",
              "timeSlot": "17:30 - 19:00",
              "duration": "1h 30m",
              "title": "Wild Mushroom or Yak Beef Hotpot",
              "chineseName": "野生菌火锅 / 束河新月阁清真饭店",
              "stepType": "food",
              "note": "Mild savory broth reset after Sichuan spice; Shuhe Halal spots nearby.",
              "image": "/itinerary/images/yunnan-food-2.jpg",
              "spotId": "yn-food-mushroom",
              "transitToNext": {
                "mode": "DiDi",
                "detail": "Short DiDi south to Dayan Old Town",
                "duration": "15m",
                "estCost": "~20 RMB"
              }
            },
            {
              "id": "yn1-dayan",
              "timeSlot": "19:15 - 21:00",
              "duration": "1h 45m",
              "title": "Lijiang Old Town (Dayan) Lanterns",
              "chineseName": "丽江古城 / 大研古镇",
              "stepType": "sight",
              "note": "Evening canal lantern walk before returning to quiet Shuhe.",
              "image": "/itinerary/images/yunnan-lijiang-oldtown.jpg",
              "spotId": "yn-lijiang-oldtown"
            }
          ],
          "dayBackups": [
            {
              "id": "yn1-bk-baisha",
              "title": "Baisha Ancient Town Sunset",
              "chineseName": "白沙古镇",
              "transitFromPath": "15m DiDi north of Shuhe",
              "reason": "Even quieter Naxi village with unobstructed Jade Dragon views.",
              "image": "/itinerary/images/yunnan-shuhe-3.jpg"
            }
          ],
        spots: [
          {
            id: "yn-shuhe-checkin",
            title: "Shuhe Ancient Town Base",
            chineseName: "束河古镇",
            pinyinOrArea: "Lijiang (North-West)",
            category: "sight",
            tier: "must-do",
            bestTime: "Afternoon arrival",
            transitFromBase: "35m DiDi from Lijiang Airport (LJG)",
            estCost: "Free entry",
            dietaryTag: "n/a",
            pairedWith: "Shuhe Halal Beef or Yak Hotpot",
            notes:
              "Spring-fed cobblestone streams, stone bridges, and quiet cafes. Much calmer base than central Lijiang Old Town.",
            image: "/itinerary/images/yunnan-shuhe.jpg",
            images: ["/itinerary/images/yunnan-shuhe.jpg","/itinerary/images/yunnan-shuhe-2.jpg","/itinerary/images/yunnan-shuhe-3.jpg"],
          },
          {
            id: "yn-lijiang-oldtown",
            title: "Lijiang Old Town (Dayan) Lantern Evening",
            chineseName: "丽江古城 / 大研古镇",
            pinyinOrArea: "15m DiDi south of Shuhe",
            category: "sight",
            tier: "worth-it",
            bestTime: "18:30 - 21:00",
            transitFromBase: "15m DiDi from Shuhe",
            estCost: "Free",
            dietaryTag: "n/a",
            notes:
              "UNESCO wooden street grid, waterwheel plaza, and lantern reflections along the canals at dusk.",
            image: "/itinerary/images/yunnan-lijiang-oldtown.jpg",
            images: ["/itinerary/images/yunnan-lijiang-oldtown.jpg","/itinerary/images/yunnan-lijiang-2.jpg","/itinerary/images/yunnan-lijiang-3.jpg"],
          },
        ],
      },
      {
        id: "yn-day-2",
        dayNumber: 8,
        dateLabel: "Tue Jan 19",
        title: "Jade Dragon Snow Mountain Full Day",
        summary:
          "07:45 Golden Mountain sunrise, gentle 3,240m Spruce Meadow cable car, turquoise Blue Moon Valley, and 13:30 outdoor snow-peak show.",
        transit: {
          mode: "car",
          summary: "Pre-booked early DiDi from Shuhe + Park Eco-Bus & Cable Car",
          duration: "45m drive",
          estCost: "~80 RMB DiDi",
          chineseStation: "玉龙雪山游客中心",
        },
        planScope: "shared",
        "pathSteps": [
            {
              "id": "yn2-sunrise",
              "timeSlot": "07:20 - 08:25",
              "duration": "1h 05m",
              "title": "07:45 Golden Mountain Sunrise",
              "chineseName": "日照金山 (甘海子 / 东巴谷)",
              "stepType": "sight",
              "note": "Pre-booked early DiDi to Gan Haizi for crisp molten-gold peak light.",
              "image": "/itinerary/images/yunnan-jade-dragon.jpg",
              "spotId": "yn-golden-sunrise",
              "transitToNext": {
                "mode": "Shuttle",
                "detail": "Park eco-bus to Spruce Meadow lower station",
                "duration": "20m"
              }
            },
            {
              "id": "yn2-spruce",
              "timeSlot": "09:00 - 11:15",
              "duration": "2h 15m",
              "title": "Spruce Meadow Cable Car (3,240m)",
              "chineseName": "云杉坪",
              "stepType": "sight",
              "note": "Forest cable car & boardwalk meadow directly beneath glacier faces.",
              "image": "/itinerary/images/yunnan-impression-lijiang.jpg",
              "spotId": "yn-spruce-meadow",
              "transitToNext": {
                "mode": "Shuttle",
                "detail": "Park eco-bus down to Blue Moon Valley",
                "duration": "10m"
              }
            },
            {
              "id": "yn2-bluemoon",
              "timeSlot": "11:30 - 13:05",
              "duration": "1h 35m",
              "title": "Blue Moon Valley Turquoise Pools",
              "chineseName": "蓝月谷",
              "stepType": "sight",
              "note": "Peak overhead sun turns glacial travertine terraces bright turquoise.",
              "image": "/itinerary/images/yunnan-blue-moon.jpg",
              "spotId": "yn-blue-moon",
              "transitToNext": {
                "mode": "Shuttle",
                "detail": "Shuttle back to Gan Haizi Amphitheater",
                "duration": "15m"
              }
            },
            {
              "id": "yn2-show",
              "timeSlot": "13:30 - 15:00",
              "duration": "1h 30m",
              "title": "Impression Lijiang + Afternoon Rest",
              "chineseName": "印象丽江",
              "stepType": "sight",
              "note": "13:30 outdoor snow-mountain show, then return to Shuhe for a quiet evening.",
              "image": "/itinerary/images/yunnan-jade-2.jpg",
              "spotId": "yn-impression"
            }
          ],
          "dayBackups": [
            {
              "id": "yn2-bk-blackdragon",
              "title": "Black Dragon Pool Park",
              "chineseName": "黑龙潭公园",
              "transitFromPath": "15m DiDi back in Lijiang",
              "reason": "Classic marble-bridge reflection of the snow peaks if cable car closes for wind.",
              "image": "/itinerary/images/yunnan-hero.jpg"
            }
          ],
        spots: [
          {
            id: "yn-golden-sunrise",
            title: "Golden Mountain Sunrise (Rizhao Jinshan)",
            chineseName: "日照金山 (甘海子 / 东巴谷)",
            pinyinOrArea: "Gan Haizi / Dongba Valley / Shuhe rooftop",
            category: "sight",
            tier: "must-do",
            bestTime: "07:45 - 08:10 AM",
            transitFromBase: "Pre-booked early DiDi or Shuhe rooftop",
            estCost: "100 RMB park entry",
            dietaryTag: "n/a",
            pairedWith: "Spruce Meadow + Blue Moon Valley",
            notes:
              "January brings the clearest winter skies of the year when first sun hits the 5,596m peak in molten gold.",
            image: "/itinerary/images/yunnan-jade-dragon.jpg",
            images: ["/itinerary/images/yunnan-jade-dragon.jpg","/itinerary/images/yunnan-jade-2.jpg","/itinerary/images/yunnan-jade-3.jpg"],
          },
          {
            id: "yn-spruce-meadow",
            title: "Spruce Meadow Cable Car (3,240m)",
            chineseName: "云杉坪",
            pinyinOrArea: "Jade Dragon Scenic Area",
            category: "sight",
            tier: "must-do",
            bestTime: "09:30 - 11:15",
            transitFromBase: "Park eco-bus from Gan Haizi center",
            estCost: "~60 RMB cable car + shuttle",
            dietaryTag: "n/a",
            pairedWith: "Blue Moon Valley",
            notes:
              "Easier to book and far gentler on altitude sickness than Glacier Park (4,506m), opening into a pine-ringed alpine meadow below the glaciers.",
            image: "/itinerary/images/yunnan-impression-lijiang.jpg",
            images: ["/itinerary/images/yunnan-impression-lijiang.jpg","/itinerary/images/yunnan-jade-3.jpg","/itinerary/images/yunnan-jade-2.jpg"],
          },
          {
            id: "yn-blue-moon",
            title: "Blue Moon Valley",
            chineseName: "蓝月谷",
            pinyinOrArea: "Jade Dragon Scenic Area",
            category: "sight",
            tier: "must-do",
            bestTime: "11:30 - 13:00 (overhead sun)",
            transitFromBase: "10m eco-bus down from Spruce Meadow",
            estCost: "Included in park entry (optional 50 RMB buggy)",
            dietaryTag: "n/a",
            pairedWith: "Impression Lijiang 13:30",
            notes:
              "Mineral-rich glacial travertine pools glowing bright turquoise under crisp winter midday sun.",
            image: "/itinerary/images/yunnan-blue-moon.jpg",
            images: ["/itinerary/images/yunnan-blue-moon.jpg","/itinerary/images/yunnan-bluemoon-2.jpg","/itinerary/images/yunnan-hero.jpg"],
          },
          {
            id: "yn-impression",
            title: "Impression Lijiang Outdoor Show",
            chineseName: "印象丽江",
            pinyinOrArea: "Gan Haizi Open Amphitheater",
            category: "show",
            tier: "worth-it",
            bestTime: "13:30 performance",
            transitFromBase: "Park shuttle back to Gan Haizi",
            estCost: "~280 RMB",
            dietaryTag: "n/a",
            notes:
              "Open-air daylight performance with Naxi riders and drums set directly in front of the real snow peaks.",
            image: "/itinerary/images/yunnan-impression-lijiang.jpg",
            images: ["/itinerary/images/yunnan-impression-lijiang.jpg","/itinerary/images/yunnan-jade-2.jpg","/itinerary/images/yunnan-jade-dragon.jpg"],
          },
        ],
      },
      // PLAN A DAYS
      {
        id: "yn-planA-day-3",
        dayNumber: 9,
        dateLabel: "Wed Jan 20",
        title: "Plan A: Tiger Leaping Gorge Cliff Stay",
        summary:
          "Private car to Upper Gorge rapids, then drive straight up to Bendiwan cliff village with zero hiking required.",
        transit: {
          mode: "car",
          summary: "Private Car: Lijiang -> Upper Gorge -> Bendiwan Cliff Hotel (no hike)",
          duration: "2h 15m drive",
          estCost: "~400-500 RMB total",
          chineseStation: "虎跳峡本地湾村",
        },
        planScope: "planA",
        "pathSteps": [
            {
              "id": "yn3-car",
              "timeSlot": "09:00 - 10:45",
              "duration": "1h 45m",
              "title": "Private Car Lijiang -> Upper Gorge",
              "chineseName": "上虎跳",
              "stepType": "transit",
              "note": "Scenic private A/C car (~400-500 RMB total) along Jinsha River valley.",
              "image": "/itinerary/images/yunnan-tlg-2.jpg",
              "transitToNext": {
                "mode": "Walk",
                "detail": "Paved steps or optional escalator to river ledge",
                "duration": "15m"
              }
            },
            {
              "id": "yn3-gorge",
              "timeSlot": "11:00 - 13:00",
              "duration": "2h",
              "title": "Upper Tiger Leaping Gorge Rapids",
              "chineseName": "上虎跳",
              "stepType": "sight",
              "note": "Roaring canyon rapids squeezed beneath snow peaks.",
              "image": "/itinerary/images/yunnan-tlg.jpg",
              "spotId": "yn-upper-tlg",
              "transitToNext": {
                "mode": "Private Car",
                "detail": "Driver continues straight up cliff road (no hike)",
                "duration": "40m"
              }
            },
            {
              "id": "yn3-cliff",
              "timeSlot": "14:00 - 18:30",
              "duration": "4h 30m",
              "title": "Qiya Cafe & Cliff Hotel Unwind",
              "chineseName": "虎跳峡本地湾村 / 匠庐·牧野",
              "stepType": "free-time",
              "note": "Zero-hike mountain check-in, cliff coffee facing Haba Peak, quiet sunset.",
              "image": "/itinerary/images/yunnan-tlg-3.jpg",
              "spotId": "yn-bendiwan-cliff"
            }
          ],
          "dayBackups": [
            {
              "id": "yn3-bk-halfway",
              "title": "Halfway Guesthouse Balcony",
              "chineseName": "中途客栈",
              "transitFromPath": "3m walk inside Bendiwan Village",
              "reason": "Iconic budget-friendly canyon terrace option if MoYe is sold out.",
              "image": "/itinerary/images/yunnan-tlg-2.jpg"
            }
          ],
        spots: [
          {
            id: "yn-upper-tlg",
            title: "Upper Tiger Leaping Gorge",
            chineseName: "上虎跳",
            pinyinOrArea: "1h 45m from Lijiang",
            category: "sight",
            tier: "must-do",
            bestTime: "11:00 - 13:00",
            transitFromBase: "Private car from Lijiang (~400-500 RMB total)",
            estCost: "~45 RMB entry + optional escalator",
            dietaryTag: "n/a",
            pairedWith: "MoYe Cliff Hotel / Halfway Guesthouse + Qiya Cafe",
            notes:
              "Paved stairs and optional escalator take you right down to the roaring Jinsha River rapids.",
            image: "/itinerary/images/yunnan-tlg.jpg",
            images: ["/itinerary/images/yunnan-tlg.jpg","/itinerary/images/yunnan-tlg-2.jpg","/itinerary/images/yunnan-tlg-3.jpg"],
          },
          {
            id: "yn-bendiwan-cliff",
            title: "Bendiwan Cliff Village & Qiya Cafe",
            chineseName: "虎跳峡本地湾村 / 匠庐·牧野",
            pinyinOrArea: "High Road, Bendiwan",
            category: "cafe",
            tier: "must-do",
            bestTime: "15:00 sunset & overnight",
            transitFromBase: "Driver continues up mountain road straight to hotel",
            estCost: "~50 RMB cafe",
            dietaryTag: "no-pork-easy",
            dietaryNote: "Simple chicken, eggs, fried rice, and coffee at guesthouses.",
            notes:
              "Zero hike needed. Sip coffee on cliff ledges at Qiya Cafe or Halfway Balcony staring straight across at Haba Snow Mountain.",
            image: "/itinerary/images/yunnan-tlg.jpg",
            images: ["/itinerary/images/yunnan-tlg-3.jpg","/itinerary/images/yunnan-tlg-2.jpg","/itinerary/images/yunnan-tlg.jpg"],
          },
        ],
      },
      {
        id: "yn-planA-day-4",
        dayNumber: 10,
        dateLabel: "Thu Jan 21 - Fri Jan 22",
        title: "Plan A: Cliff Sunrise, Kunming Rail & Exit",
        summary:
          "Slow cliffside sunrise, drive back to Lijiang for 3h 20m bullet train to Kunming, overnight, and Fri Jan 22 15:20 flight to Thailand.",
        transit: {
          mode: "multi",
          summary: "Car to Lijiang -> Train to Kunming (3h 20m) -> Fri 15:20 KMG to Krabi",
          duration: "3h 20m rail + 5h 20m fly",
          estCost: "~220 RMB + ~1,951 NOK",
          chineseStation: "丽江站 / 昆明长水机场",
        },
        planScope: "planA",
        "pathSteps": [
            {
              "id": "yn4-sunrise",
              "timeSlot": "08:00 - 10:00",
              "duration": "2h",
              "title": "Slow Cliff Sunrise & Breakfast",
              "chineseName": "虎跳峡本地湾村",
              "stepType": "free-time",
              "note": "Watch morning mist clear off Haba Snow Mountain from the terrace.",
              "image": "/itinerary/images/yunnan-tlg-3.jpg",
              "transitToNext": {
                "mode": "Private Car",
                "detail": "Driver takes you straight to Lijiang Station",
                "duration": "2h 15m"
              }
            },
            {
              "id": "yn4-train",
              "timeSlot": "13:30 - 16:50",
              "duration": "3h 20m",
              "title": "Bullet Train Lijiang -> Kunming",
              "chineseName": "丽江站 -> 昆明站",
              "stepType": "transit",
              "note": "Relaxed afternoon rail down into Kunming; check in near Shuncheng / Line 6.",
              "image": "/itinerary/images/yunnan-lijiang-2.jpg",
              "spotId": "yn-planA-kunming",
              "transitToNext": {
                "mode": "Metro",
                "detail": "Metro or DiDi to Shuncheng Halal Street",
                "duration": "15m"
              }
            },
            {
              "id": "yn4-dinner",
              "timeSlot": "18:30 - 20:30",
              "duration": "2h",
              "title": "Kunming Shuncheng Halal Dinner",
              "chineseName": "昆明顺城清真美食街",
              "stepType": "food",
              "note": "Historic Hui Muslim quarter for roasted lamb & Yunnan rice noodles.",
              "image": "/itinerary/images/chengdu-halal-lamb.jpg",
              "transitToNext": {
                "mode": "Metro",
                "detail": "Fri Jan 22: Line 6 / DiDi to KMG for 15:20 flight",
                "duration": "40m"
              }
            },
            {
              "id": "yn4-exit",
              "timeSlot": "Fri Jan 22 / 15:20",
              "duration": "5h 20m",
              "title": "Exit China: KMG -> Thailand",
              "chineseName": "昆明长水国际机场",
              "stepType": "transit",
              "note": "Calm Friday morning packing, arrive KMG by 12:45, fly south inside 240h limit.",
              "image": "/itinerary/images/thailand-hero.jpg"
            }
          ],
          "dayBackups": [
            {
              "id": "yn4-bk-greenlake",
              "title": "Kunming Green Lake (Fri AM)",
              "chineseName": "昆明翠湖公园",
              "transitFromPath": "10m DiDi from Shuncheng",
              "reason": "Easy flat morning walk with winter seagulls before heading to KMG Airport.",
              "image": "/itinerary/images/yunnan-dali-erhai-3.jpg"
            }
          ],
        spots: [
          {
            id: "yn-planA-kunming",
            title: "Lijiang to Kunming Train & Fri Jan 22 Exit",
            chineseName: "昆明南站 / 昆明长水机场",
            pinyinOrArea: "Kunming",
            category: "transit",
            tier: "must-do",
            bestTime: "Thu afternoon rail / Fri 15:20 KMG flight",
            transitFromBase: "Car to Lijiang Station + 3h 20m train to Kunming",
            estCost: "~220 RMB train",
            dietaryTag: "halal-bonus",
            dietaryNote: "Kunming Shuncheng Street has major Hui Muslim restaurants.",
            notes:
              "Overnight in Kunming on Thu Jan 21 so Fri Jan 22 KMG to KBV (15:20-19:40) stays relaxed and safely inside the 23:59 visa deadline.",
            image: "/itinerary/images/yunnan-hero.jpg",
            images: ["/itinerary/images/yunnan-hero.jpg","/itinerary/images/yunnan-lijiang-2.jpg","/itinerary/images/yunnan-tlg-2.jpg"],
          },
        ],
      },
    ],
    foodHighlights: [
      {
        id: "yn-food-mushroom",
        title: "Yunnan Wild Mushroom Hotpot",
        chineseName: "野生菌火锅",
        pinyinOrArea: "Lijiang / Shuhe / Kunming",
        category: "food",
        tier: "must-do",
        bestTime: "Mon Jan 18 Dinner",
        transitFromBase: "Walkable in Shuhe",
        estCost: "~90-140 RMB pp",
        dietaryTag: "no-pork-easy",
        dietaryNote:
          "Rich chicken broth simmered with mountain mushrooms, beef, and greens. Naturally pork-free.",
        notes:
          "Huge flavor reset after fiery Sichuan chili oil. Staff set a timer before you drink the first golden bowl of broth.",
        image: "/itinerary/images/yunnan-mushroom-hotpot.jpg",
            images: ["/itinerary/images/yunnan-food-2.jpg","/itinerary/images/yunnan-mushroom-hotpot.jpg","/itinerary/images/yunnan-food-3.jpg"],
      },
      {
        id: "yn-food-yak",
        title: "Highland Yak Beef Hotpot",
        chineseName: "牦牛肉火锅",
        pinyinOrArea: "Shuhe / Lijiang",
        category: "food",
        tier: "must-do",
        bestTime: "Dinner after snow mountain",
        transitFromBase: "Walkable in Shuhe",
        estCost: "~80-120 RMB pp",
        dietaryTag: "no-pork-easy",
        dietaryNote: "100% highland yak beef and mild savory or tomato broth.",
        notes:
          "Tender, lean local yak beef sliced fresh and paired with crispy potato cakes.",
        image: "/itinerary/images/chengdu-halal-lamb.jpg",
            images: ["/itinerary/images/yunnan-food-3.jpg","/itinerary/images/chengdu-halal-lamb.jpg","/itinerary/images/yunnan-food-2.jpg"],
      },
      {
        id: "yn-food-noodles",
        title: "Crossing-the-Bridge Rice Noodles & Snacks",
        chineseName: "过桥米线 / 烤乳扇 / 鲜花饼",
        pinyinOrArea: "Every Ancient Town",
        category: "food",
        tier: "worth-it",
        bestTime: "Lunch or afternoon snack",
        transitFromBase: "Walkable everywhere",
        estCost: "~25-50 RMB pp",
        dietaryTag: "note-check",
        dietaryNote:
          "Ask for chicken broth with beef/chicken/veggies and no ham slices (不要火腿). Roasted milk fan and rose cakes are vegetarian.",
        notes:
          "Steaming oil-sealed chicken broth bowl where raw meats and rice noodles cook right at your table.",
        image: "/itinerary/images/yunnan-mushroom-hotpot.jpg",
            images: ["/itinerary/images/yunnan-mushroom-hotpot.jpg","/itinerary/images/yunnan-food-2.jpg","/itinerary/images/yunnan-dali-oldtown-3.jpg"],
      },
      {
        id: "yn-food-halal-shuhe",
        title: "Shuhe Crescent Pavilion & Jie Jia Halal Beef",
        chineseName: "束河新月阁清真饭店 / 杰佳清真牛肉馆",
        pinyinOrArea: "Shuhe Ancient Town",
        category: "food",
        tier: "must-do",
        bestTime: "Dinner",
        transitFromBase: "Walkable in Shuhe",
        estCost: "~70-110 RMB pp",
        dietaryTag: "halal-bonus",
        dietaryNote: "Halal (清真): Hui Muslim kitchens, eat everything.",
        notes:
          "Yunnan has a large Hui Muslim community. Both spots serve rich halal yak-beef hotpot and stir-fries right inside Shuhe.",
        image: "/itinerary/images/chengdu-halal-lamb.jpg",
            images: ["/itinerary/images/chengdu-halal-lamb.jpg","/itinerary/images/yunnan-food-3.jpg","/itinerary/images/yunnan-shuhe-2.jpg"],
      },
      {
        id: "yn-food-halal-lijiang-dali",
        title: "Weishan Tongpiao Beef & Shuncheng Halal",
        chineseName: "巍山清真铜瓢牛肉馆 / 昆明顺城清真美食街",
        pinyinOrArea: "Lijiang & Kunming",
        category: "food",
        tier: "worth-it",
        bestTime: "Lunch or Dinner",
        transitFromBase: "10-15m DiDi",
        estCost: "~70-110 RMB pp",
        dietaryTag: "halal-bonus",
        dietaryNote: "Halal (清真): copper-pot braised beef in Lijiang and Hui Muslim street in Kunming.",
        notes:
          "Copper-kettle braised beef in Lijiang, plus Shuncheng Halal Food Street for Thursday evening in Kunming.",
        image: "/itinerary/images/chengdu-halal-lamb.jpg",
            images: ["/itinerary/images/yunnan-food-3.jpg","/itinerary/images/chengdu-halal-lamb.jpg","/itinerary/images/yunnan-lijiang-2.jpg"],
      },
    ],
    cutDrawerTitle: "Saved for a Future Trip (Cut for Realism)",
    backupsAndCuts: [
      {
        id: "yn-cut-lugu",
        title: "Lugu Lake",
        chineseName: "泸沽湖",
        status: "future-trip",
        reason:
          "4.5-hour winding mountain drive each way from Lijiang. Needs at least 2 extra days.",
      },
      {
        id: "yn-cut-shangrila",
        title: "Shangri-La & Balagezong Canyon Zipline",
        chineseName: "香格里拉 / 巴拉格宗",
        status: "future-trip",
        reason:
          "4-5 hours north at 3,300m altitude. Worth its own dedicated 6+ day Yunnan trip.",
      },
      {
        id: "yn-cut-shilin",
        title: "Stone Forest (Shilin)",
        chineseName: "石林",
        status: "future-trip",
        reason:
          "Near Kunming, but overlaps heavily with Wulong Karst and upcoming Thailand limestone islands.",
      },
    ],
  },
];

export const PART_2_THAILAND: ThailandPlaceholder = {
  title: "THAILAND: PART 2",
  subtitle: "Planning in Progress",
  heroImage: "/itinerary/images/thailand-hero.jpg",
  heroImages: [
    "/itinerary/images/thailand-hero.jpg",
    "/itinerary/images/thailand-2.jpg",
    "/itinerary/images/thailand-3.jpg",
  ],
  planATransition: "Fri Jan 22 (arrive evening from KMG) to Mon Feb 1, 2027 (10 Nights)",
  planBTransition: "Thu Jan 21 (arrive evening from KMG) to Mon Feb 1, 2027 (11 Nights)",
  returnDate: "Mon Feb 1, 2027",
  returnFlightSummary: "Phuket (HKT) to Oslo (OSL): Booked Return Anchor",
  upcomingModules: [
    "Krabi Island Base & Longtail Loops (Klong Muang / Nopparat Thara)",
    "White-Sand Chill Retreat (Tubkaek / Ko Muk + Ko Kradan / Ko Ngai)",
    "Northern Phuket Finale (Nai Yang / Nai Thon, 10 min from HKT)",
  ],
};
