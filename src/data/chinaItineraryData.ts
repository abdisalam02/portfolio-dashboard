export type RegionId = "chengdu" | "chongqing" | "yunnan";

export type TabId =
  | "overview"
  | "map"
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
  shortInstruction?: string;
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
  visualMode?: "photo" | "icon";
  swaps?: DayBackup[];
  nearbySpots?: DayBackup[];
}

export interface DayBackup {
  id: string;
  title: string;
  chineseName: string;
  transitFromPath: string;
  notes: string;
  image: string;
  images: string[];
  category?: "food" | "cafe" | "shopping" | "sight" | "activity";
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
    stays?: {
      id: string;
      dateRange: string;
      nights: string;
      location: string;
      hotelName: string;
      address: string;
      status: BookingStatus;
      transitNote: string;
      tip: string;
    }[];
    note: string;
  };
}

export const chinaItineraryData: ChinaItineraryConfig = {
  meta: {
    tripTitle: "China Winter Run: Part 1",
    dateRange: "Jan 12 – Jan 23, 2027",
    totalChinaNights: 11,
    fxRateCnyToNok: 1.47,
    zeroLicenseRule:
      "Strictly Metro, CRH High-Speed Rail, DiDi, official scenic shuttles, and pre-booked private A/C cars. Zero self-drive or scooter rentals.",
    dietaryRule:
      "No pork and no lard. Named no-pork sit-down anchors (Kaojiang, Ma Wang Zi) and Halal (清真) clusters (Tianfanglou, Huangchengba Beef) are built into each day alongside beef, lamb, chicken, seafood, and vegetarian options.",
  },

  twovTracker: {
    entryPort: "Chengdu Tianfu International Airport (TFU)",
    entryDateTime: "2027-01-12 13:55",
    clockStart: "2027-01-13 00:00",
    hardExitDeadline: "2027-01-22 23:59 (30-day visa-free eligible through Dec 31, 2028)",
    exitPort: "Kunming Changshui International Airport (KMG)",
    exitFlightTarget:
      "2027-01-23 ~13:00 (KMG to Krabi KBV, ~18:00–19:00 landing)",
    checklist: [
      "China 30-day visa-free (Norway, ordinary passport) is extended through Dec 31, 2028. File the free China Digital Arrival Card (s.nia.gov.cn or 移民局12367) before TFU arrival and use regular foreign passport lanes.",
      "Keep confirmed Jan 23 Kunming to Krabi onward ticket and Feb 1 HKT to OSL return ticket accessible for immigration checks.",
      "Thailand TDAC (tdac.immigration.go.th, free) is mandatory for Sat Jan 23 KBV arrival. Submit within 72h (from Wed Jan 20) and save the QR email.",
      "Thailand allows 30-day tourist visa-free entry (reverted from 60d in Sep 2026). Carry proof of 20,000 THB equivalent and pack zero vapes/e-cigs (strictly banned).",
      "Check power bank carries a clear 3C/CCC mark (<100Wh, carry-on only) before the Jan 18 CKG to LJG domestic flight.",
      "Save offline PDFs of all 9 booked hotels (China 5/5 + Thailand 4/4).",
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
        "/itinerary/images/spot-chengdu-skp-1.jpg",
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
          name: "Kaiman Top Floor High Altitude Hotel (Taikoo Li Branch)",
          chineseName: "凯缦·顶层高空酒店公寓(成都太古里春熙路店)",
          area: "51F, Unit 1, Langyu Building, No. 3 Dacisi Rd, Jinjiang (270m to Taikoo Li, 650m to IFS)",
          vibeTags: ["Confirmed Stay", "51F Skyline View", "Steps to Taikoo Li"],
          estNokPerRoomNight: "Booked",
          estNokPerPersonNight: "Confirmed",
          notes:
            "Confirmed stay right beside Taikoo Li, Chunxi Rd, and Dongmen Bridge. Reception sits on 51F of Langyu Building Unit 1; confirm exact elevator bank and parcel-holding phone number via Trip.com before Jan 6–7 watch orders.",
          status: "booked",
          image: "/itinerary/images/gen-kaiman-51f.jpg",
          images: [
            "/itinerary/images/gen-kaiman-51f.jpg",
            "/itinerary/images/chengdu-taikooli.jpg",
            "/itinerary/images/chengdu-taikooli-2.jpg",
          ],
        },
        {
          name: "Tianfu Square / People's Park Area (Backup Zone)",
          chineseName: "天府广场 / 人民公园",
          area: "Qingyang District",
          vibeTags: ["Near Halal Cluster", "Walk to Kuanzhai"],
          estNokPerRoomNight: "550–800 NOK",
          estNokPerPersonNight: "275–400 NOK",
          notes:
            "Backup zone reference near Kuanzhai Alley and the Qingyang Halal Cluster.",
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
      baseNeighborhood: "Jiefangbei / Xinhua International (解放碑 / 新华国际)",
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
          name: "S·island High Altitude River View Hotel",
          chineseName: "S·island高空江景酒店(重庆解放碑洪崖洞店)",
          area: "43F, Xinhua International, No. 27 Minquan Rd, Jiefangbei, Yuzhong (170m to Jiefangbei, 560m to Shibati)",
          vibeTags: ["Confirmed Stay", "43F River View", "Dead-Center Jiefangbei"],
          estNokPerRoomNight: "Booked",
          estNokPerPersonNight: "Confirmed",
          notes:
            "Confirmed stay in the dead center of Jiefangbei, walkable to Shibati and Hongya Cave, ~35–45m to Chongqing Jiangbei Airport (CKG) for the Mon Jan 18 flight. Lobby is on the 43rd floor of Xinhua International.",
          status: "booked",
          image: "/itinerary/images/gen-sisland-43f.jpg",
          images: [
            "/itinerary/images/gen-sisland-43f.jpg",
            "/itinerary/images/chongqing-skyline-view.jpg",
            "/itinerary/images/chongqing-skyline-2.jpg",
          ],
        },
      ],
    },
    {
      id: "yunnan",
      name: "Yunnan",
      chineseName: "云南",
      dateRange: "Mon Jan 18 – Sat Jan 23",
      nights: 5,
      baseNeighborhood:
        "Shuhe Ancient Town (3n) to Tiger Leaping Gorge (1n) to Kunming (1n)",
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
          name: "Yunmiao | Yijing Nebula Retreat Snow Mountain View Homestay",
          chineseName: "云渺·逸境雪山观景民宿（束河古镇店）",
          area: "50m SE of Hongfa Temple, Wenming Village, Longquan, Shuhe Subdistrict, Gucheng District, Lijiang (3n: Jan 18–21)",
          vibeTags: ["Confirmed Stay", "Snow Mountain View", "Late Check-In ~22:45"],
          estNokPerRoomNight: "Booked",
          estNokPerPersonNight: "Booked",
          notes:
            "Booked 3-night Shuhe base (云南省丽江市古城区束河街道办事处龙泉居委会文明村宏法寺东南侧50米). Message the host on Trip.com/WeChat about ~22:45 late arrival after 3U8011 lands at LJG (22:00) on Mon Jan 18.",
          status: "booked",
          image: "/itinerary/images/yunnan-shuhe.jpg",
          images: [
            "/itinerary/images/yunnan-shuhe.jpg",
            "/itinerary/images/yunnan-shuhe-2.jpg",
            "/itinerary/images/yunnan-lijiang-3.jpg",
          ],
        },
        {
          name: "Jijing Xilu Bieyuan (Starry Canyon Homestay)",
          chineseName: "极景西麓别院(虎跳峡店)",
          area: "No. 22, Hetaoyuan Village Group 1, Yongsheng Village, Hutiaoxia (170m to Middle Gorge, ~350m to MoYe/Qiya Cafe)",
          vibeTags: [
            "Confirmed Stay",
            "Middle Gorge Endpoint",
            "Canyon & Star Views",
          ],
          estNokPerRoomNight: "Booked",
          estNokPerPersonNight: "Confirmed",
          notes:
            "Confirmed right at Middle Gorge (1n: Jan 21–22): ideal endpoint for hiking from Tea Horse or Halfway while your private driver sends suitcases ahead. Message host on Trip.com/WeChat for the short steep-lane luggage pickup.",
          status: "booked",
          image: "/itinerary/images/yunnan-tlg.jpg",
          images: [
            "/itinerary/images/yunnan-tlg.jpg",
            "/itinerary/images/yunnan-tlg-2.jpg",
            "/itinerary/images/yunnan-tlg-3.jpg",
          ],
        },
        {
          name: "Atour X Hotel Kunming Old Street Wuyi Road",
          chineseName: "亚朵X酒店(昆明老街五一路店)",
          area: "No. 96 Dongfeng West Rd, Wuhua (200m to Wuyi Rd Metro Exit C, steps from Old Street & Shuncheng St)",
          vibeTags: ["Confirmed Stay", "24h Desk + Free Laundry", "Halal Street Steps"],
          estNokPerRoomNight: "Booked",
          estNokPerPersonNight: "Confirmed",
          notes:
            "Confirmed 24-hour check-in with free guest laundry (great reset before Thailand), 15m from Kunming Railway Station, and steps from Shuncheng Halal Street. Entrance sits on the side of a commercial building.",
          status: "booked",
          image: "/itinerary/images/fix-kunming-oldstreet.jpg",
          images: [
            "/itinerary/images/fix-kunming-oldstreet.jpg",
            "/itinerary/images/yunnan-lijiang-2.jpg",
            "/itinerary/images/fix-kunming-greenlake.jpg",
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
      headline: "Arrival, Optical Priority & Walkable Core Lights",
      baseLocation: "Chunxi Road / Taikoo Li (100% walkable after check-in)",
      steps: [
        {
          id: "d1-s1",
          timeSlot: "13:55–15:00",
          duration: "1h 05m",
          title: "Land TFU & 30-Day Visa-Free Immigration",
          chineseName: "成都天府国际机场",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail:
              "TFU to Chunxi Rd (or Metro Line 18 Express to Line 1 to Line 2, ~70m, ¥11–18)",
            estMinutes: 60,
            estRmb: "¥160–200 (DiDi) / ¥11–18 (Metro)",
            shortInstruction: "Take DiDi (~1h) or Metro Line 18 Express to Kaiman 51F",
          },
          winterTip:
            "Use standard foreign passport lanes under China's extended 30-day visa-free policy (digital arrival card required; no TWOV queue needed for eligible passports).",
          image: "/itinerary/images/chengdu-hero.jpg",
          images: [
            "/itinerary/images/chengdu-hero.jpg",
            "/itinerary/images/chengdu-hotel-1.jpg",
            "/itinerary/images/chengdu-taikooli-3.jpg",
          ],
        },
        {
          id: "d1-s2",
          timeSlot: "16:00–16:45",
          duration: "45m",
          title: "Check-In & Shower Reset (Kaiman Top Floor 51F)",
          chineseName: "凯缦·顶层高空酒店公寓 (大慈寺路3号)",
          stepType: "hotel",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk 8m into Chunxi Rd core",
            estMinutes: 8,
            estRmb: "¥0",
            shortInstruction: "Walk 8 min into Chunxi Rd core",
          },
          winterTip:
            "Drop luggage at 51F, check if any pre-shipped Chinese watch parcels arrived at the front desk, and head out by 16:45 for unhurried Day 1 optical fittings.",
          image: "/itinerary/images/gen-kaiman-51f.jpg",
          images: [
            "/itinerary/images/gen-kaiman-51f.jpg",
            "/itinerary/images/chengdu-taikooli.jpg",
            "/itinerary/images/chengdu-taikooli-2.jpg",
          ],
        },
        {
          id: "d1-s3",
          timeSlot: "16:50–18:30",
          duration: "1h 40m",
          title: "Day 1 Priority: Photochromic Glasses (Ciniao / JINS) & Chunxi Outdoor Warm-Up",
          chineseName: "刺鸟眼镜 / 睛姿 / 春熙路户外",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk 6m to IFS 7F / Taikoo Li",
            estMinutes: 6,
            estRmb: "¥0",
            shortInstruction: "Walk 6 min to IFS 7F / Taikoo Li",
          },
          winterTip:
            "Full 60–90m window for eye exam, browsing 500+ frames, and ordering photochromic lenses (变色镜片, grey tint) well before Ciniao's 20:00 close (First City Bldg B 2505). Confirm SF Express (顺丰速运) shipping to S·island Chongqing if custom Zeiss/Transitions lenses won't finish by Jan 15 morning. Browse Chunxi outdoor & streetwear spots 5m away.",
          image: "/itinerary/images/chengdu-taikooli-3.jpg",
          images: [
            "/itinerary/images/chengdu-taikooli-3.jpg",
            "/itinerary/images/chengdu-taikooli.jpg",
          ],
          swaps: [
            {
              id: "d1-s3-swap-jins",
              title: "JINS (Taikoo Li M015 Photochromic)",
              chineseName: "睛姿 JINS (太古里M015)",
              transitFromPath: "4m walk",
              notes:
                "Minimalist Japanese frames + light-sensitive photochromic lenses (~¥800–¥1,500).",
              image: "/itinerary/images/chengdu-taikooli.jpg",
              images: ["/itinerary/images/chengdu-taikooli.jpg"],
              category: "shopping",
            },
            {
              id: "d1-s3-swap-shopping",
              title: "Skip Glasses Today: Chunxi Outdoor & Kowloon 4F–5F Deep Dive",
              chineseName: "春熙路户外 / 九龙广场4-5楼",
              transitFromPath: "5m walk",
              notes:
                "Try on Anta Champion shells, Pelliot (¥450–¥800), Li-Ning trail shoes & Kowloon 4F–5F washed baggy denim (move optical fitting to Day 2 morning if swapped).",
              image: "/itinerary/images/spot-regular-2.jpg",
              images: ["/itinerary/images/spot-regular-2.jpg"],
              category: "shopping",
            },
          ],
          nearbySpots: [
            {
              id: "d1-s3-n1",
              title: "Anta ARENA & Pelliot Outdoor",
              chineseName: "安踏冠军 / 伯希和 (金开百货)",
              transitFromPath: "5m walk / Gorpcore",
              notes: "Shells, nylon pants and Li-Ning trail sneakers on Chunxi Rd.",
              image: "/itinerary/images/chengdu-taikooli-2.jpg",
              images: ["/itinerary/images/chengdu-taikooli-2.jpg"],
              category: "shopping",
            },
            {
              id: "d1-s3-n2",
              title: "Kowloon Plaza 4F–5F & Carhartt WIP",
              chineseName: "九龙广场4-5楼 / Carhartt WIP",
              transitFromPath: "5m walk / Streetwear",
              notes: "Washed wide-leg denim, hoodies, Urban Revivo, niko and..., and Carhartt slings.",
              image: "/itinerary/images/spot-regular-2.jpg",
              images: ["/itinerary/images/spot-regular-2.jpg"],
              category: "shopping",
            },
            {
              id: "d1-s3-n3",
              title: "The Atrium (BADMARKET / BASEMENT FG)",
              chineseName: "晶融汇",
              transitFromPath: "8m walk / Streetwear",
              notes: "Slings, carabiners and unisex baggy nylon pants (open until 21:30–22:00).",
              image: "/itinerary/images/chengdu-taikooli.jpg",
              images: ["/itinerary/images/chengdu-taikooli.jpg"],
              category: "shopping",
            },
            {
              id: "d1-s3-n4",
              title: "Mi Xun Teahouse & Taikoo Li Cafes",
              chineseName: "谧寻茶室 / % Arabica / BUTTERFUL",
              transitFromPath: "4m walk / Tea & Bakery",
              notes: "100% plant-based courtyard tea, French pastries and CHAGEE concept store.",
              image: "/itinerary/images/saved-bakery-1.jpg",
              images: ["/itinerary/images/saved-bakery-1.jpg"],
              category: "cafe",
            },
            {
              id: "d1-s3-n5",
              title: "Chunxi Halal Beef Noodles",
              chineseName: "春熙路清真兰州拉面",
              transitFromPath: "5m walk / Quick Food",
              notes: "Fast ~¥20 snack if starving right off the flight.",
              image: "/itinerary/images/chengdu-halal-lamb.jpg",
              images: ["/itinerary/images/chengdu-halal-lamb.jpg"],
              category: "food",
            },
          ],
        },
        {
          id: "d1-s4",
          timeSlot: "18:40–20:00",
          duration: "1h 20m",
          title: "Dinner: Kaojiang Spicy Grilled Fish (IFS 7F / The Atrium 3F)",
          chineseName: "烤匠麻辣烤鱼 (IFS店 / 晶融汇店)",
          stepType: "food",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk 12m south along Dongmen Bridge to Anshun Bridge",
            estMinutes: 12,
            estRmb: "¥0",
            shortInstruction: "Walk 12 min south along Dongmen Bridge to Anshun Bridge",
          },
          winterTip:
            "Iconic Chengdu grilled fish (~¥96/person, IFS 7F L707, open 11:00–21:30; pull queue ticket early or try The Atrium 3F branch). Order sea bass or catfish in mala or green-pepper broth with black tofu pudding and cheese-baked sweet potato (不要猪肉，不要猪油). Step outside on IFS 7F to shoot the Climbing Panda.",
          image: "/itinerary/images/chengdu-sichuan-food-2.jpg",
          images: [
            "/itinerary/images/chengdu-sichuan-food-2.jpg",
            "/itinerary/images/chengdu-taikooli.jpg",
          ],
          swaps: [
            {
              id: "d1-s4-swap-mwz",
              title: "Ma Wang Zi Michelin Sichuan (马旺子)",
              chineseName: "马旺子 (东糠市街1号)",
              transitFromPath: "No. 1 East Kangshi St (4m walk)",
              notes:
                "Dinner 17:00–20:30 (arrive ~17:00 to beat queues): Kung Pao Shrimp w/ Eggplant, Boiled Fish/Beef, Sweet-Skin Duck (不要猪肉，不要猪油).",
              image: "/itinerary/images/chengdu-sichuan-food-3.jpg",
              images: ["/itinerary/images/chengdu-sichuan-food-3.jpg"],
              category: "food",
            },
            {
              id: "d1-s4-swap-sultan",
              title: "The Sultan Halal Turkish (苏坦土耳其餐吧)",
              chineseName: "苏坦土耳其餐吧 (太古里)",
              transitFromPath: "Taikoo Li (4m walk)",
              notes: "Easy zero-spice halal kebab & flatbread fallback on arrival night.",
              image: "/itinerary/images/chengdu-halal-lamb.jpg",
              images: ["/itinerary/images/chengdu-halal-lamb.jpg"],
              category: "food",
            },
            {
              id: "d1-s4-swap-fast",
              title: "Lanzhou Halal Beef Lamian + Taikoo Li Street Stroll",
              chineseName: "兰州清真拉面 / 太古里",
              transitFromPath: "4m walk",
              notes: "Fast 30m meal if jet-lagged from the flight.",
              image: "/itinerary/images/chengdu-halal-lamb.jpg",
              images: ["/itinerary/images/chengdu-halal-lamb.jpg"],
              category: "food",
            },
          ],
          nearbySpots: [
            {
              id: "d1-s4-n1",
              title: "IFS 7F Climbing Panda & Taikoo Li 3D Screen",
              chineseName: "IFS爬墙熊猫 / 裸眼3D屏",
              transitFromPath: "1m walk / Sight",
              notes: "Direct terrace exit right beside Kaojiang IFS 7F plus the huge 3D billboard.",
              image: "/itinerary/images/chengdu-taikooli.jpg",
              images: ["/itinerary/images/chengdu-taikooli.jpg"],
              category: "sight",
            },
            {
              id: "d1-s4-n2",
              title: "Fang Suo Commune (方所)",
              chineseName: "方所 (太古里B1 M68-70)",
              transitFromPath: "Taikoo Li B1 (open until 22:00) / Design Bookstore",
              notes: "Atmospheric subterranean concrete bookstore, stationery and design objects.",
              image: "/itinerary/images/chengdu-zhongshuge.jpg",
              images: ["/itinerary/images/chengdu-zhongshuge.jpg"],
              category: "shopping",
            },
            {
              id: "d1-s4-n3",
              title: "Dachuan Lane & Shuijingtang",
              chineseName: "大川巷 / 水锦塘",
              transitFromPath: "6m walk / Indie Clothes",
              notes: "Cropped boxy jackets, selvedge denim and silver rings (many boutiques open until ~21:00).",
              image: "/itinerary/images/spot-regular-2.jpg",
              images: ["/itinerary/images/spot-regular-2.jpg"],
              category: "shopping",
            },
            {
              id: "d1-s4-n4",
              title: "Uniqlo / MUJI (IFS 5F & Taikoo Li)",
              chineseName: "优衣库 / 无印良品",
              transitFromPath: "2m walk / Basics & Travel Slings",
              notes: "Ultralight slings, heattech thermals and travel organizers.",
              image: "/itinerary/images/chengdu-taikooli-3.jpg",
              images: ["/itinerary/images/chengdu-taikooli-3.jpg"],
              category: "shopping",
            },
          ],
        },
        {
          id: "d1-s5",
          timeSlot: "20:15–21:30",
          duration: "1h 15m",
          title: "Anshun Covered Bridge Night Walk & Jin River Stroll",
          chineseName: "安顺廊桥 / 东门码头",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk 12m back to Kaiman Top Floor 51F",
            estMinutes: 12,
            estRmb: "¥0",
            shortInstruction: "Walk 12 min back to Kaiman Top Floor 51F",
          },
          winterTip:
            "Prime lighting window (19:30–22:00, starts dimming around 22:00). Easy, scenic post-dinner walk past Hejiang Pavilion and Dongmen Wharf with zero metro hassle.",
          image: "/itinerary/images/chengdu-taikooli-2.jpg",
          images: [
            "/itinerary/images/chengdu-taikooli-2.jpg",
            "/itinerary/images/chengdu-taikooli.jpg",
          ],
          swaps: [
            {
              id: "d1-s5-swap-wangping",
              title: "Wangping Riverside Night Stroll",
              chineseName: "望平街滨河夜游",
              transitFromPath: "10m walk east along Jin River",
              notes: "Mellow riverside bars, cafes & bakeries along the east bank.",
              image: "/itinerary/images/spot-iirice-1.jpg",
              images: ["/itinerary/images/spot-iirice-1.jpg"],
              category: "sight",
            },
            {
              id: "d1-s5-swap-atrium",
              title: "Final-Hour Mall Run (The Atrium / Taikoo Li)",
              chineseName: "晶融汇 / 太古里",
              transitFromPath: "8m walk before 22:00 close",
              notes: "Hit BADMARKET, BASEMENT FG or Anta ARENA before 22:00 closing.",
              image: "/itinerary/images/chengdu-taikooli.jpg",
              images: ["/itinerary/images/chengdu-taikooli.jpg"],
              category: "shopping",
            },
          ],
          nearbySpots: [
            {
              id: "d1-s5-n1",
              title: "Dachuan Lane & Shuijingtang",
              chineseName: "大川巷 / 水锦塘",
              transitFromPath: "5m walk / Indie",
              notes: "Evening browse of indie outerwear lanes next to Dongmen Bridge.",
              image: "/itinerary/images/spot-regular-2.jpg",
              images: ["/itinerary/images/spot-regular-2.jpg"],
              category: "shopping",
            },
            {
              id: "d1-s5-n2",
              title: "Tangba Street Late Cafes & Bars",
              chineseName: "镗钯街",
              transitFromPath: "5m walk / Chill",
              notes: "Specialty coffee bars and late bites tucked behind Daci Temple.",
              image: "/itinerary/images/spot-chuan-na-1.jpg",
              images: ["/itinerary/images/spot-chuan-na-1.jpg"],
              category: "cafe",
            },
            {
              id: "d1-s5-n3",
              title: "Chunxi Late Halal Skewers / Noodles",
              chineseName: "春熙路清真宵夜",
              transitFromPath: "10m walk / Open past 22:30",
              notes: "Late-night cumin lamb skewers and Lanzhou noodles if still hungry.",
              image: "/itinerary/images/chengdu-halal-lamb.jpg",
              images: ["/itinerary/images/chengdu-halal-lamb.jpg"],
              category: "food",
            },
          ],
        },
      ],
      dayBackups: [
        {
          id: "d1-b1",
          title: "The Atrium & Dachuan Lane Evening Run",
          chineseName: "晶融汇 / 大川巷",
          transitFromPath: "5–10m walk if skipping river walk",
          notes:
            "BADMARKET slings, BASEMENT FG baggy nylon pants, HARMAY & Dachuan indie jackets.",
          image: "/itinerary/images/chengdu-taikooli.jpg",
          images: ["/itinerary/images/chengdu-taikooli.jpg"],
        },
        {
          id: "d1-b2",
          title: "Fang Suo Commune B1 & Taikoo Li Late Walk",
          chineseName: "方所 / 太古里",
          transitFromPath: "3m walk from Kaiman",
          notes: "Indoor architectural bookstore & covered arcade backup if raining.",
          image: "/itinerary/images/chengdu-zhongshuge.jpg",
          images: ["/itinerary/images/chengdu-zhongshuge.jpg"],
        },
        {
          id: "d1-b3",
          title: "Ma Wang Zi Early Dinner (17:00)",
          chineseName: "马旺子",
          transitFromPath: "4m walk from Kaiman (No. 1 East Kangshi St)",
          notes:
            "Swap ahead of glasses if preferring Michelin Sichuan first and JINS (open until 22:00) afterward.",
          image: "/itinerary/images/chengdu-sichuan-food-3.jpg",
          images: ["/itinerary/images/chengdu-sichuan-food-3.jpg"],
        },
      ],
    },

    {
      dayNumber: 2,
      date: "2027-01-13",
      weekdayLabel: "Wed Jan 13",
      regionId: "chengdu",
      headline: "Core & East Streetwear Loop to South Show & Lights (Optional Dujiangyan Swap)",
      baseLocation: "Chunxi Road / Taikoo Li",
      steps: [
        {
          id: "d2-s1",
          timeSlot: "09:45–12:00",
          duration: "2h 15m",
          title: "Core Slow Morning: Tangba/Wangping Coffee, The Atrium & Dachuan Lane",
          chineseName: "镗钯街 / 望平街 / 晶融汇 / 大川巷",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Drop bags at Kaiman 51F & walk 5m to lunch",
            estMinutes: 5,
            estRmb: "¥0",
            shortInstruction: "Drop bags at Kaiman 51F & walk to lunch",
          },
          winterTip:
            "Start with coffee & pastries on Tangba St or Wangping St (Chunfeng Bakery, ANEEE BREAD, IIRice), then shop The Atrium (BADMARKET, BASEMENT FG unisex nylon pants, HARMAY, Common Scents) and Dachuan Lane / Shuijingtang (indie cropped boxy jackets, selvedge, silver rings). Drop bags upstairs at Kaiman 51F before lunch.",
          image: "/itinerary/images/spot-chuan-na-1.jpg",
          images: [
            "/itinerary/images/spot-chuan-na-1.jpg",
            "/itinerary/images/chengdu-taikooli.jpg",
          ],
          swaps: [
            {
              id: "d2-s1-swap-chunxi",
              title: "Chunxi Outdoor & Kowloon 4F–5F Deep Dive",
              chineseName: "安踏冠军 / 伯希和 / 九龙广场4-5楼",
              transitFromPath: "5m walk",
              notes:
                "Full try-on session for Anta Champion, Pelliot shells, Li-Ning trail shoes, niko and..., and Urban Revivo.",
              image: "/itinerary/images/chengdu-taikooli-3.jpg",
              images: ["/itinerary/images/chengdu-taikooli-3.jpg"],
              category: "shopping",
            },
            {
              id: "d2-s1-swap-mixun",
              title: "Mi Xun Teahouse & Taikoo Li Slow Morning",
              chineseName: "谧寻茶室 / 太古里",
              transitFromPath: "3m walk",
              notes: "Plant-based courtyard tea plus Carhartt WIP & % Arabica.",
              image: "/itinerary/images/saved-bakery-1.jpg",
              images: ["/itinerary/images/saved-bakery-1.jpg"],
              category: "cafe",
            },
          ],
          nearbySpots: [
            {
              id: "d2-s1-n1",
              title: "Wangping Street Bakeries & IIRice",
              chineseName: "望平街 / 春风面包 / IIRice",
              transitFromPath: "12m walk / Cafe",
              notes: "Roasted rice dirty lattes and riverside artisan bakeries across Dongmen Bridge.",
              image: "/itinerary/images/spot-iirice-1.jpg",
              images: ["/itinerary/images/spot-iirice-1.jpg"],
              category: "cafe",
            },
            {
              id: "d2-s1-n2",
              title: "Chuan Na Fang Hai & Tangba Cafes",
              chineseName: "川纳方海 / 镗钯街",
              transitFromPath: "6m walk / Cafe",
              notes: "Signature dirty lattes and specialty roasters south of Daci Temple.",
              image: "/itinerary/images/spot-chuan-na-1.jpg",
              images: ["/itinerary/images/spot-chuan-na-1.jpg"],
              category: "cafe",
            },
            {
              id: "d2-s1-n3",
              title: "Ciniao Optical / JINS Follow-Up",
              chineseName: "刺鸟眼镜 / 睛姿",
              transitFromPath: "8m walk / Optical",
              notes: "Order glasses first thing if you swapped optical fitting out of Day 1.",
              image: "/itinerary/images/chengdu-hotel-1.jpg",
              images: ["/itinerary/images/chengdu-hotel-1.jpg"],
              category: "shopping",
            },
          ],
        },
        {
          id: "d2-s2",
          timeSlot: "12:05–13:15",
          duration: "1h 10m",
          title: "Lunch: Ma Wang Zi (马旺子) or Taikoo Li No-Pork Lunch",
          chineseName: "马旺子 / 太古里牛肉川菜",
          stepType: "food",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "DiDi (~18m) or Metro Line 8 east to Dongjiao Memory",
            estMinutes: 18,
            estRmb: "¥20–25",
            shortInstruction: "Take DiDi (~18 min) or Metro Line 8 east to Dongjiao Memory",
          },
          winterTip:
            "Michelin 1-star Sichuan lunch right beside Taikoo Li (No. 1 East Kangshi St, lunch 11:00/11:30–14:00; arrive around 11:30 if skipping queues). Order Kung Pao Shrimp with Eggplant, Water-Boiled Fish/Beef, and Leshan Sweet-Skin Duck (不要猪肉，不要猪油).",
          image: "/itinerary/images/chengdu-sichuan-food-3.jpg",
          images: [
            "/itinerary/images/chengdu-sichuan-food-3.jpg",
            "/itinerary/images/chengdu-sichuan-food-2.jpg",
          ],
          swaps: [
            {
              id: "d2-s2-swap-kaojiang",
              title: "Kaojiang Spicy Grilled Fish (The Atrium 3F / IFS 7F)",
              chineseName: "烤匠麻辣烤鱼",
              transitFromPath: "4m walk",
              notes: "Iconic Chengdu charcoal grilled fish if skipped on Day 1.",
              image: "/itinerary/images/chengdu-sichuan-food-2.jpg",
              images: ["/itinerary/images/chengdu-sichuan-food-2.jpg"],
              category: "food",
            },
            {
              id: "d2-s2-swap-fast",
              title: "Lanzhou Halal Beef Lamian / Bakery Grab-and-Go",
              chineseName: "兰州清真牛肉拉面",
              transitFromPath: "4m walk",
              notes: "Best quick lunch option if taking the 12:45 Afternoon Dujiangyan Swap.",
              image: "/itinerary/images/chengdu-halal-lamb.jpg",
              images: ["/itinerary/images/chengdu-halal-lamb.jpg"],
              category: "food",
            },
          ],
          nearbySpots: [
            {
              id: "d2-s2-n1",
              title: "BUTTERFUL & CREAMOROUS / CHAGEE",
              chineseName: "黄油与面包 / 霸王茶姬",
              transitFromPath: "3m walk / Dessert & Tea",
              notes: "Grab milk tea or pastries right inside Taikoo Li before going east.",
              image: "/itinerary/images/saved-bakery-1.jpg",
              images: ["/itinerary/images/saved-bakery-1.jpg"],
              category: "cafe",
            },
            {
              id: "d2-s2-n2",
              title: "Carhartt WIP & Urban Revivo (Taikoo Li)",
              chineseName: "Carhartt WIP / Urban Revivo",
              transitFromPath: "3m walk / Clothing",
              notes: "Essentials ripstop slings & seasonal jackets beside Taikoo Li.",
              image: "/itinerary/images/chengdu-taikooli-2.jpg",
              images: ["/itinerary/images/chengdu-taikooli-2.jpg"],
              category: "shopping",
            },
          ],
        },
        {
          id: "d2-s3",
          timeSlot: "13:35–17:05",
          duration: "3h 30m",
          title: "East Creative & Outdoor Loop: Dongjiao Memory + The MixC",
          chineseName: "东郊记忆 / 成都万象城",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "15m to Kaiman bag drop + 25m south, or 30m direct south",
            estMinutes: 30,
            estRmb: "¥25–35",
            shortInstruction: "Quick 15m bag drop at Kaiman 51F, then Metro L1/L18 or DiDi south",
          },
          winterTip:
            "Unhurried 3.5h window. Start at Dongjiao Memory (No. 4 Jianshe S. Branch Rd: Crying Center, 1807 Bldg 32, STAHOOD for boxy hoodies, denim & sling bags), then 10m DiDi south to The MixC for Decathlon B1 (Quechua MH500 ~¥500–600, nylon pants), Kailas Rock Space & FUGA (Phase 2 B-101), Carhartt WIP, and tea'stone modern pure-tea bar. Head 15m back to Kaiman 51F at 17:05 to drop bags before going south.",
          image: "/itinerary/images/chengdu-global-centre.jpg",
          images: [
            "/itinerary/images/chengdu-global-centre.jpg",
            "/itinerary/images/chengdu-taikooli-3.jpg",
          ],
          swaps: [
            {
              id: "d2-s3-swap-dujiangyan",
              title: "OPTIONAL Afternoon/Evening Dujiangyan Escape (12:45–21:00, No Pandas)",
              chineseName: "都江堰半日游: 钟书阁 → 景区 → 南桥蓝眼泪",
              transitFromPath: "Metro L2 to Xipu to ~13:00 CRH train to Dujiangyan",
              notes:
                "Weather-dependent swap: Zhongshuge Bookstore (14:15–15:00) -> Dujiangyan Irrigation downhill from Qinyan Tower Top Gate (15:15–17:25; winter close 17:30, last entry 17:00, off-season ¥60) -> Guanxian beef guokui (17:35–18:35) -> South Bridge Blue Tears (18:40–19:30) -> 15m DiDi to Dujiangyan Station (NOT Lidui Park) -> Kaiman ~21:00. Shift Dongjiao/MixC to Day 3 afternoon & Hong Ding Yan to Day 3 evening.",
              image: "/itinerary/images/chengdu-dujiangyan-3.jpg",
              images: [
                "/itinerary/images/chengdu-dujiangyan-3.jpg",
                "/itinerary/images/chengdu-zhongshuge.jpg",
              ],
              category: "sight",
            },
            {
              id: "d2-s3-swap-yulin",
              title: "Yulin North/4th Lane & Fanghua St Vintage Loop",
              chineseName: "玉林北巷 / 芳华街",
              transitFromPath: "Metro L8 to Fangcaojie",
              notes: "Chill indie cafes & vintage workwear before heading straight south to REGULAR/Hong Ding Yan.",
              image: "/itinerary/images/spot-yulin-market-1.jpg",
              images: ["/itinerary/images/spot-yulin-market-1.jpg"],
              category: "shopping",
            },
          ],
          nearbySpots: [
            {
              id: "d2-s3-n1",
              title: "Crying Center, 1807 & STAHOOD",
              chineseName: "哭喊中心 / 1807 / STAHOOD",
              transitFromPath: "Inside Dongjiao Memory",
              notes: "1807CORP Bldg 32, RANDOMEVENT, ROARINGWILD & waxed-leather/rope slings.",
              image: "/itinerary/images/spot-regular-1.jpg",
              images: ["/itinerary/images/spot-regular-1.jpg"],
              category: "shopping",
            },
            {
              id: "d2-s3-n2",
              title: "The MixC: Decathlon B1, Kailas, Carhartt WIP & JINS",
              chineseName: "万象城 迪卡侬 / 凯乐石 / Carhartt",
              transitFromPath: "10m DiDi south",
              notes: "Quechua MH500 shell, Kailas alpine jackets/FUGA runners & Carhartt ripstop slings.",
              image: "/itinerary/images/chengdu-taikooli-3.jpg",
              images: ["/itinerary/images/chengdu-taikooli-3.jpg"],
              category: "shopping",
            },
            {
              id: "d2-s3-n3",
              title: "tea'stone Modern Tea Bar (The MixC)",
              chineseName: "tea'stone",
              transitFromPath: "Inside The MixC / Cafe",
              notes: "Architectural single-origin tea bar inside The MixC.",
              image: "/itinerary/images/saved-cafe-1.jpg",
              images: ["/itinerary/images/saved-cafe-1.jpg"],
              category: "cafe",
            },
            {
              id: "d2-s3-n4",
              title: "The MixC No-Pork / Halal Food Court & Cafes",
              chineseName: "万象城轻食餐饮",
              transitFromPath: "Inside The MixC / Food",
              notes: "Quick bite before heading south.",
              image: "/itinerary/images/chengdu-halal-lamb.jpg",
              images: ["/itinerary/images/chengdu-halal-lamb.jpg"],
              category: "food",
            },
          ],
        },
        {
          id: "d2-s4",
          timeSlot: "17:30–18:20",
          duration: "50m",
          title: "REGULAR (源野) & Plain Store Pre-Show Stop",
          chineseName: "源野 REGULAR / 大源中央公园",
          stepType: "free-time",
          halalStatus: "n/a",
          isOptional: true,
          transitToNext: {
            mode: "DiDi",
            routeDetail: "DiDi 12m to Meijing Center 3F for 18:30 seating",
            estMinutes: 12,
            estRmb: "¥15",
            shortInstruction: "Take DiDi (12 min) to Meijing Center 3F for 18:30 seating",
          },
          winterTip:
            "Sunken-garden minimalist hub beneath Dayuan Central Park: browse Plain Store (ceramics/design objects), An ko rau, MEDISN, Artistsan, and Baker & Spice before dinner. Skip if doing a longer hotel reset between MixC and Hong Ding Yan.",
          image: "/itinerary/images/gen-regular-courtyard.jpg",
          images: [
            "/itinerary/images/gen-regular-courtyard.jpg",
            "/itinerary/images/spot-regular-1.jpg",
            "/itinerary/images/spot-regular-2.jpg",
          ],
          swaps: [
            {
              id: "d2-s4-swap-rest",
              title: "Relaxed Hotel Reset at Kaiman 51F (17:15–18:00)",
              chineseName: "酒店休息后直达红鼎艳",
              transitFromPath: "Direct DiDi to Hong Ding Yan (18:30)",
              notes: "Skip REGULAR for a slow shower/rest at Kaiman before heading south.",
              image: "/itinerary/images/gen-kaiman-51f.jpg",
              images: ["/itinerary/images/gen-kaiman-51f.jpg"],
              category: "activity",
            },
            {
              id: "d2-s4-swap-global",
              title: "New Century Global Centre & Camel Outdoor",
              chineseName: "环球中心 / 骆驼户外",
              transitFromPath: "South corridor / Shopping",
              notes: "Cheap gorpcore backup inside the huge south-corridor atrium.",
              image: "/itinerary/images/fix-chengdu-global.jpg",
              images: ["/itinerary/images/fix-chengdu-global.jpg"],
              category: "shopping",
            },
          ],
          nearbySpots: [
            {
              id: "d2-s4-n1",
              title: "Plain Store & An ko rau",
              chineseName: "Plain Store / An ko rau",
              transitFromPath: "Inside REGULAR / Shopping",
              notes: "Selected ceramics, design pieces & outdoor minimalist wear.",
              image: "/itinerary/images/spot-regular-2.jpg",
              images: ["/itinerary/images/spot-regular-2.jpg"],
              category: "shopping",
            },
            {
              id: "d2-s4-n2",
              title: "MEDISN / Artistsan / Baker & Spice",
              chineseName: "MEDISN / Baker & Spice",
              transitFromPath: "Inside REGULAR / Cafe",
              notes: "Specialty coffee & Western pastries inside REGULAR.",
              image: "/itinerary/images/spot-regular-1.jpg",
              images: ["/itinerary/images/spot-regular-1.jpg"],
              category: "cafe",
            },
          ],
        },
        {
          id: "d2-s5",
          timeSlot: "18:30–20:20",
          duration: "1h 50m",
          title: "Hong Ding Yan Hot Pot Dinner Show (红鼎艳, 18:30 Seating)",
          chineseName: "红鼎艳 (18:30晚宴)",
          stepType: "food",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Walk 3m to Twin Towers / Jiaozi Ring, then 10m DiDi south to SKP",
            estMinutes: 10,
            estRmb: "¥15",
            shortInstruction: "Walk 3 min to Twin Towers / Jiaozi Ring, then 10 min DiDi south to SKP",
          },
          winterTip:
            "3F Bldg 4, Meijing Center (No. 1777 Tianfu Ave North, Metro L9 Xindao Exit C). 7-act Ancient Shu banquet & hot pot (~$44–$55 regular / ~$80–$95 VIP; book 1–2 weeks ahead & notify 24h prior: no pork, no lard). Doing this before Twin Towers & SKP avoids the old 18:00 collision.",
          image: "/itinerary/images/gen-hongdingyan.jpg",
          images: [
            "/itinerary/images/gen-hongdingyan.jpg",
            "/itinerary/images/chengdu-jinli-2.jpg",
          ],
          swaps: [
            {
              id: "d2-s5-swap-casual",
              title: "Skip Show: South Chengdu Casual Dinner",
              chineseName: "SKP下沉广场 / Baker & Spice",
              transitFromPath: "10m DiDi south",
              notes: "SKP sunken beef bowls or Baker & Spice plus longer REGULAR/SKP browsing.",
              image: "/itinerary/images/spot-chengdu-skp-2.jpg",
              images: ["/itinerary/images/spot-chengdu-skp-2.jpg"],
              category: "food",
            },
            {
              id: "d2-s5-swap-opera",
              title: "Swap Nights: Shufengya Yun Opera (20:00) Tonight",
              chineseName: "蜀风雅韵 (调换夜场)",
              transitFromPath: "West / Culture Park",
              notes: "Go to Sichuan Opera tonight if saving Hong Ding Yan for Day 3 evening.",
              image: "/itinerary/images/chengdu-jinli-2.jpg",
              images: ["/itinerary/images/chengdu-jinli-2.jpg"],
              category: "activity",
            },
          ],
          nearbySpots: [
            {
              id: "d2-s5-n1",
              title: "Jiaozi Ring & Tianfu Twin Towers",
              chineseName: "交子之环 / 天府双塔",
              transitFromPath: "3m walk / Night",
              notes: "Open-air circular footbridge right next to Meijing Center.",
              image: "/itinerary/images/spot-chengdu-skp-1.jpg",
              images: ["/itinerary/images/spot-chengdu-skp-1.jpg"],
              category: "sight",
            },
            {
              id: "d2-s5-n2",
              title: "SKP Sunken Garden Food & Coffee",
              chineseName: "SKP下沉广场",
              transitFromPath: "10m DiDi south",
              notes: "Late cafes & snacks beside the illuminated Bamboo Fountains.",
              image: "/itinerary/images/spot-chengdu-skp-2.jpg",
              images: ["/itinerary/images/spot-chengdu-skp-2.jpg"],
              category: "food",
            },
          ],
        },
        {
          id: "d2-s6",
          timeSlot: "20:30–21:45",
          duration: "1h 15m",
          title: "Tianfu Twin Towers Lights to SKP Tower of Vitality (生机之塔)",
          chineseName: "天府双塔 → 成都SKP生机之塔",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "DiDi 25m north back to Kaiman Top Floor 51F",
            estMinutes: 25,
            estRmb: "¥30–35",
            shortInstruction: "Take DiDi (25 min) north back to Kaiman Top Floor 51F",
          },
          winterTip:
            "Shoot Tianfu Twin Towers from Jiaozi Ring (20:30–20:45; Tue–Thu runs standard ambient LED lighting 19:00–22:00, while special shows run Fri/Sat), then hop 10m south to Chengdu SKP for final light-and-water cycles (20:55–21:45, switches off sharply at 22:00). CRITICAL ALARM: Set phone alarm for Wed Jan 13 at 21:00 CST here to book Yunnan Day 9 Jade Dragon + Spruce Meadow tickets.",
          image: "/itinerary/images/spot-chengdu-skp-1.jpg",
          images: [
            "/itinerary/images/spot-chengdu-skp-1.jpg",
            "/itinerary/images/spot-chengdu-skp-2.jpg",
            "/itinerary/images/fix-chengdu-global.jpg",
          ],
          swaps: [
            {
              id: "d2-s6-swap-early",
              title: "Skip SKP & Head Back to Kaiman / Taikoo Li",
              chineseName: "提前返回春熙路 / 太古里",
              transitFromPath: "20m DiDi north",
              notes: "Easy early return if full and tired after Hong Ding Yan.",
              image: "/itinerary/images/gen-kaiman-51f.jpg",
              images: ["/itinerary/images/gen-kaiman-51f.jpg"],
              category: "activity",
            },
          ],
          nearbySpots: [
            {
              id: "d2-s6-n1",
              title: "SKP Sunken Garden Late Coffee",
              chineseName: "SKP下沉广场咖啡",
              transitFromPath: "2m walk / Cafe",
              notes: "Quick espresso under the illuminated fountains before riding north.",
              image: "/itinerary/images/spot-chengdu-skp-2.jpg",
              images: ["/itinerary/images/spot-chengdu-skp-2.jpg"],
              category: "cafe",
            },
            {
              id: "d2-s6-n2",
              title: "New Century Global Centre Exterior",
              chineseName: "新世纪环球中心",
              transitFromPath: "8m walk / Sight",
              notes: "World's largest single building by floor area illuminated across the street.",
              image: "/itinerary/images/fix-chengdu-global.jpg",
              images: ["/itinerary/images/fix-chengdu-global.jpg"],
              category: "sight",
            },
          ],
        },
      ],
      dayBackups: [
        {
          id: "d2-b1",
          title: "Afternoon/Evening Dujiangyan Swap (12:45–21:00, No Pandas)",
          chineseName: "都江堰钟书阁 / 景区 / 南桥蓝眼泪",
          transitFromPath: "Metro L2 to Xipu to ~13:00 CRH train",
          notes:
            "Flexible weather-dependent swap; return via Dujiangyan Station (都江堰站), NOT Lidui Park.",
          image: "/itinerary/images/chengdu-dujiangyan-3.jpg",
          images: ["/itinerary/images/chengdu-dujiangyan-3.jpg"],
        },
        {
          id: "d2-b2",
          title: "New Century Global Centre & Camel Outdoor",
          chineseName: "环球中心 / 骆驼户外",
          transitFromPath: "South corridor (8m walk from SKP)",
          notes: "South-side indoor shopping & budget gorpcore backup.",
          image: "/itinerary/images/fix-chengdu-global.jpg",
          images: ["/itinerary/images/fix-chengdu-global.jpg"],
        },
        {
          id: "d2-b3",
          title: "Extended Dongjiao Memory + The MixC Gear Session",
          chineseName: "东郊记忆 / 万象城",
          transitFromPath: "Stay east until 18:30 if skipping REGULAR",
          notes: "Extra 90m at Dongjiao indie labels & The MixC Decathlon/Kailas.",
          image: "/itinerary/images/chengdu-taikooli-3.jpg",
          images: ["/itinerary/images/chengdu-taikooli-3.jpg"],
        },
      ],
    },

    {
      dayNumber: 3,
      date: "2027-01-14",
      weekdayLabel: "Thu Jan 14",
      regionId: "chengdu",
      headline: "West Heritage/Denim, Halal Feast, Yulin Vintage, Pickup & Opera (With Panda Option)",
      baseLocation: "Chunxi Road / Taikoo Li",
      steps: [
        {
          id: "d3-s1",
          timeSlot: "09:30–11:50",
          duration: "2h 20m",
          title: "West Heritage & Denim: Kuanzhai Alley Tea (Charger Tea / Daqi) + Optional Maden Workwear",
          chineseName: "宽窄巷子 (Charger茶电 / 大旗茶馆) / 马登工装",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk 10m from Kuanzhai / People's Park to Huangcheng Mosque area",
            estMinutes: 10,
            estRmb: "¥0",
            shortInstruction: "Walk 10 min from Kuanzhai / People's Park to Huangcheng Mosque area",
          },
          winterTip:
            "Hit Kuanzhai Alley early (09:30) before tour groups pack the lanes; pick one sit-down tea spot (Charger Tea 2F rooftop at No. 13 Zhai Alley or Daqi Teahouse at No. 72 Shuhua St) and do a quick 15–20m walk-through of People's Park instead of doubling up on teahouses. Or ride 20m west to Maden Workwear (Qingyang Wanda) for 14–16oz raw selvedge denim & boxy chore jackets (~¥150–¥400).",
          image: "/itinerary/images/chengdu-kuanzhai.jpg",
          images: [
            "/itinerary/images/chengdu-kuanzhai.jpg",
            "/itinerary/images/chengdu-kuanzhai-2.jpg",
            "/itinerary/images/chengdu-kuanzhai-3.jpg",
          ],
          swaps: [
            {
              id: "d3-s1-swap-panda-valley",
              title: "OPTIONAL Early Morning Dujiangyan Panda Valley Dash (07:30–13:00)",
              chineseName: "都江堰熊猫谷早场",
              transitFromPath: "Metro L2 to Xipu to CRH (都江堰站) + 15m DiDi",
              notes:
                "Depart Kaiman ~07:30 to hit the 08:30–10:30 active window (bamboo feeding ~09:30; winter hours 08:00–17:30, last entry 16:30, ¥55 advance online passport booking, no feeding/touching; book free-roaming red panda trail slot at gate). Return ~12:30–13:00 directly into Qingyang Halal lunch. Note: Dujiangyan Panda Base (熊猫乐园) is closed for renovation since Apr 2026: go strictly to Panda Valley.",
              image: "/itinerary/images/chengdu-panda-valley.jpg",
              images: [
                "/itinerary/images/chengdu-panda-valley.jpg",
                "/itinerary/images/chengdu-red-panda.jpg",
              ],
              category: "sight",
            },
            {
              id: "d3-s1-swap-maden",
              title: "Maden Workwear + Fulicheng Optical Morning",
              chineseName: "马登工装 / 富丽城国际眼镜城",
              transitFromPath: "20m west / north",
              notes:
                "Skip Kuanzhai tea to hunt ¥150–¥400 raw selvedge denim/chore jackets at Qingyang Wanda (11:00 open) or ¥200–¥450 wholesale backup frames at Fulicheng (09:30–17:30).",
              image: "/itinerary/images/chengdu-kuanzhai-3.jpg",
              images: ["/itinerary/images/chengdu-kuanzhai-3.jpg"],
              category: "shopping",
            },
            {
              id: "d3-s1-swap-wenshu",
              title: "Wenshu Monastery & Tai Mei Yuan Zi Li",
              chineseName: "文殊院 / 太美院子里",
              transitFromPath: "15m Metro L1 north",
              notes: "Quiet Buddhist temple courtyard plus viral retro Panda Gaiwan coffee.",
              image: "/itinerary/images/chengdu-heming-tea.jpg",
              images: ["/itinerary/images/chengdu-heming-tea.jpg"],
              category: "sight",
            },
          ],
          nearbySpots: [
            {
              id: "d3-s1-n1",
              title: "Charger Tea (2F Rooftop, No. 13 Zhai Alley)",
              chineseName: "Charger茶电",
              transitFromPath: "Inside Zhai Alley / Cafe",
              notes: "Rooftop tea & tiered cakes overlooking tiled courtyard roofs.",
              image: "/itinerary/images/chengdu-kuanzhai-2.jpg",
              images: ["/itinerary/images/chengdu-kuanzhai-2.jpg"],
              category: "cafe",
            },
            {
              id: "d3-s1-n2",
              title: "Daqi Teahouse (No. 72 Shuhua St)",
              chineseName: "大旗茶馆",
              transitFromPath: "5m walk / Cafe",
              notes: "Architectural 3-story local teahouse 5m walk from Kuanzhai.",
              image: "/itinerary/images/chengdu-heming-2.jpg",
              images: ["/itinerary/images/chengdu-heming-2.jpg"],
              category: "cafe",
            },
            {
              id: "d3-s1-n3",
              title: "Maden Workwear (Qingyang Wanda)",
              chineseName: "马登工装",
              transitFromPath: "20m Metro L4/DiDi west / Shopping",
              notes: "14–16oz raw selvedge denim & boxy canvas/denim chore jackets (~¥150–¥400).",
              image: "/itinerary/images/chengdu-kuanzhai-3.jpg",
              images: ["/itinerary/images/chengdu-kuanzhai-3.jpg"],
              category: "shopping",
            },
            {
              id: "d3-s1-n4",
              title: "People's Park Quick Walk",
              chineseName: "人民公园",
              transitFromPath: "10m walk south / Sight",
              notes: "Matchmaking corner, lakeside mahjong & Heming teahouse stroll.",
              image: "/itinerary/images/chengdu-heming-tea.jpg",
              images: ["/itinerary/images/chengdu-heming-tea.jpg"],
              category: "sight",
            },
            {
              id: "d3-s1-n5",
              title: "Laochengdu Sanyang Beef Noodles",
              chineseName: "老成都三样面",
              transitFromPath: "6m walk / Food",
              notes: "Michelin Bib Gourmand noodle spot (ask for beef/veg bowl using Waiter Card).",
              image: "/itinerary/images/spot-sanyang-noodles-1.jpg",
              images: ["/itinerary/images/spot-sanyang-noodles-1.jpg"],
              category: "food",
            },
          ],
        },
        {
          id: "d3-s2",
          timeSlot: "12:00–13:20",
          duration: "1h 20m",
          title: "Lunch: Qingyang Halal Cluster (Tianfanglou / Huangchengba Beef)",
          chineseName: "天方楼 / 皇城坝牛肉馆",
          stepType: "food",
          halalStatus: "halal-bonus",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "DiDi (~15m) or Metro Line 1/8 south to Yulin / Fanghua St",
            estMinutes: 15,
            estRmb: "¥15–20",
            shortInstruction: "Take DiDi (~15 min) or Metro Line 1/8 south to Yulin / Fanghua St",
          },
          winterTip:
            "100% pork-free, lard-free Hui Sichuan feast right by Huangcheng Mosque. Pick Tianfanglou (天方楼, No. 6–8 Xiyu St) for roasted lamb chops, cumin lamb & halal Sichuan plates, or Huangchengba Beef (皇城坝牛肉馆, No. 51 Sangui Qianjie) for century-old steamed beef, braised beef & crisp beef pancakes. Still works cleanly at 13:00 if returning from the Early Panda Valley swap.",
          image: "/itinerary/images/chengdu-halal-lamb.jpg",
          images: [
            "/itinerary/images/chengdu-halal-lamb.jpg",
            "/itinerary/images/chengdu-mapo-tofu.jpg",
            "/itinerary/images/chengdu-sichuan-food-3.jpg",
          ],
          swaps: [
            {
              id: "d3-s2-swap-htc",
              title: "Huitangchun Beef (回堂春牛肉)",
              chineseName: "回堂春牛肉 (金河路5-3号)",
              transitFromPath: "No. 5-3 Jinhe Rd",
              notes: "Traditional halal beef/lamb stews & savory pastries.",
              image: "/itinerary/images/chengdu-halal-lamb.jpg",
              images: ["/itinerary/images/chengdu-halal-lamb.jpg"],
              category: "food",
            },
            {
              id: "d3-s2-swap-hotpot",
              title: "Huangcheng Muslim Split-Pot Hot Pot",
              chineseName: "清真火锅",
              transitFromPath: "Huangcheng Mosque block",
              notes: "Beef-tallow & clear yuan-yang halal pot if skipping Hong Ding Yan.",
              image: "/itinerary/images/chengdu-sichuan-food-3.jpg",
              images: ["/itinerary/images/chengdu-sichuan-food-3.jpg"],
              category: "food",
            },
          ],
          nearbySpots: [
            {
              id: "d3-s2-n1",
              title: "Qingyang Halal Bakery & Mosque Snacks",
              chineseName: "青羊清真糕点",
              transitFromPath: "3m walk / Snacks",
              notes: "Halal beef pies, lamb skewers & walnut sesame pastries along the lane.",
              image: "/itinerary/images/saved-bakery-1.jpg",
              images: ["/itinerary/images/saved-bakery-1.jpg"],
              category: "food",
            },
            {
              id: "d3-s2-n2",
              title: "Tianfu Square Underground Mall & Uniqlo",
              chineseName: "天府广场地下商城",
              transitFromPath: "6m walk / Budget Streetwear & Watches",
              notes: "Uniqlo basics & casual streetwear promenade under Tianfu Square.",
              image: "/itinerary/images/chengdu-taikooli-3.jpg",
              images: ["/itinerary/images/chengdu-taikooli-3.jpg"],
              category: "shopping",
            },
            {
              id: "d3-s2-n3",
              title: "Kuanzhai Silver & Leather Lanes",
              chineseName: "宽窄文创小店",
              transitFromPath: "6m walk / Accessories",
              notes: "Independent leather studios and silver accessory booths beside Kuanzhai.",
              image: "/itinerary/images/spot-regular-2.jpg",
              images: ["/itinerary/images/spot-regular-2.jpg"],
              category: "shopping",
            },
          ],
        },
        {
          id: "d3-s3",
          timeSlot: "13:45–16:45",
          duration: "3h 00m",
          title: "Southwest Indie & Vintage Loop: Yulin North/4th Lane & Fanghua Street",
          chineseName: "玉林北巷 / 玉林四巷 / 芳华街",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "DiDi 15m back to Kaiman / Chunxi Core for optical & watch pickup",
            estMinutes: 15,
            estRmb: "¥15–20",
            shortInstruction: "Take DiDi (15 min) back to Kaiman / Chunxi Core for optical & watch pickup",
          },
          winterTip:
            "Metro L8 Fangcaojie. Explore Chengdu's lived-in indie neighborhood for selected vintage workwear & denim (Play Vintage, Special By Side / 墟, ROCKHOUSE), Fanghua Street indie design/print booths, and chill coffee stops (Nautilus Co.).",
          image: "/itinerary/images/spot-nautilus-1.jpg",
          images: [
            "/itinerary/images/spot-nautilus-1.jpg",
            "/itinerary/images/spot-yulin-market-1.jpg",
          ],
          swaps: [
            {
              id: "d3-s3-swap-east-makeup",
              title: "Makeup East Loop: Dongjiao Memory + The MixC",
              chineseName: "东郊记忆 / 万象城",
              transitFromPath: "20m DiDi east",
              notes:
                "Use this swap if you took Afternoon Dujiangyan on Day 2, so you don't miss Crying Center, 1807, STAHOOD, Decathlon MH500 & Kailas.",
              image: "/itinerary/images/chengdu-global-centre.jpg",
              images: ["/itinerary/images/chengdu-global-centre.jpg"],
              category: "shopping",
            },
            {
              id: "d3-s3-swap-regular",
              title: "REGULAR (源野) & Plain Store Afternoon",
              chineseName: "源野 REGULAR",
              transitFromPath: "15m DiDi south",
              notes: "Easy swap if you missed REGULAR before Hong Ding Yan on Day 2.",
              image: "/itinerary/images/gen-regular-courtyard.jpg",
              images: ["/itinerary/images/gen-regular-courtyard.jpg"],
              category: "shopping",
            },
            {
              id: "d3-s3-swap-jinli",
              title: "Jinli Ancient Street & Gaoshengqiao Little Lhasa",
              chineseName: "锦里 / 高升桥",
              transitFromPath: "10m walk north of Yulin",
              notes: "Traditional lantern lanes plus Chengdu's Tibetan enclave.",
              image: "/itinerary/images/chengdu-jinli.jpg",
              images: ["/itinerary/images/chengdu-jinli.jpg"],
              category: "sight",
            },
          ],
          nearbySpots: [
            {
              id: "d3-s3-n1",
              title: "Play Vintage, Special By Side (墟) & ROCKHOUSE",
              chineseName: "玉林北巷 / 芳华街复古店",
              transitFromPath: "Walkable core / Shopping",
              notes: "Vintage boxy canvas jackets, Japanese denim & silver hardware.",
              image: "/itinerary/images/spot-nautilus-1.jpg",
              images: ["/itinerary/images/spot-nautilus-1.jpg"],
              category: "shopping",
            },
            {
              id: "d3-s3-n2",
              title: "Nautilus Co. Coffee",
              chineseName: "Nautilus Co. (玉林)",
              transitFromPath: "5m walk / Cafe",
              notes: "Calm single-origin espresso bar tucked inside Yulin's lanes.",
              image: "/itinerary/images/saved-cafe-1.jpg",
              images: ["/itinerary/images/saved-cafe-1.jpg"],
              category: "cafe",
            },
            {
              id: "d3-s3-n3",
              title: "Yulin Market & Scissors Potatoes",
              chineseName: "玉林菜市场 / 玉林剪刀土豆",
              transitFromPath: "5m walk / Street Snack",
              notes: "Indoor citrus/spice market plus cumin chili potatoes (confirm vegetable oil).",
              image: "/itinerary/images/spot-yulin-potatoes-1.jpg",
              images: ["/itinerary/images/spot-yulin-potatoes-1.jpg"],
              category: "food",
            },
            {
              id: "d3-s3-n4",
              title: "Maden Workwear (马登工装)",
              chineseName: "马登工装 (青羊万达)",
              transitFromPath: "25m DiDi northwest / Shopping",
              notes: "If missed in the morning for raw denim & work jackets.",
              image: "/itinerary/images/chengdu-kuanzhai-3.jpg",
              images: ["/itinerary/images/chengdu-kuanzhai-3.jpg"],
              category: "shopping",
            },
          ],
        },
        {
          id: "d3-s4",
          timeSlot: "17:00–19:15",
          duration: "2h 15m",
          title: "Core Wrap-Up: Optical & Watch Pickup (Before 20:00) + Final Shopping & Dinner",
          chineseName: "刺鸟眼镜取镜 / 凯缦前台取表 / 春熙路晚餐",
          stepType: "food",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "DiDi 15m west to Chengdu Culture Park by 19:30",
            estMinutes: 15,
            estRmb: "¥15–20",
            shortInstruction: "Take DiDi (15 min) west to Chengdu Culture Park by 19:30",
          },
          winterTip:
            "Hard cutoff: pick up photochromic glasses from Ciniao Optical (closes 20:00) or JINS (verify SF Express tracking to S·island Chongqing if still in lab), collect pre-shipped Chinese watch boxes (Sanda / Pagani / San Martin) from Kaiman 51F desk, hit any missed core shops, and eat early pre-opera dinner (Ma Wang Zi at 17:00, Kaojiang at IFS 7F / The Atrium 3F, or Taikoo Li beef bowls).",
          image: "/itinerary/images/chengdu-taikooli.jpg",
          images: [
            "/itinerary/images/chengdu-taikooli.jpg",
            "/itinerary/images/chengdu-taikooli-2.jpg",
            "/itinerary/images/gen-kaiman-51f.jpg",
          ],
          swaps: [
            {
              id: "d3-s4-swap-extended",
              title: "Skip Opera: Full Final Shopping & Leisurely Taikoo Li Dinner (17:00–21:30)",
              chineseName: "春熙路 / 太古里完整夜逛及晚餐",
              transitFromPath: "4–8m walk",
              notes:
                "Hit Kowloon 4F–5F, The Atrium, Anta ARENA, Dachuan Lane & Mi Xun Teahouse without watching the clock.",
              image: "/itinerary/images/chengdu-taikooli-2.jpg",
              images: ["/itinerary/images/chengdu-taikooli-2.jpg"],
              category: "shopping",
            },
          ],
          nearbySpots: [
            {
              id: "d3-s4-n1",
              title: "Ciniao Optical (Before 20:00) & Kaiman 51F Watch Check",
              chineseName: "刺鸟眼镜 / 凯缦前台",
              transitFromPath: "5m walk / Logistics",
              notes: "Verify glasses pickup / SF Express waybill and all Taobao parcels at 51F.",
              image: "/itinerary/images/gen-kaiman-51f.jpg",
              images: ["/itinerary/images/gen-kaiman-51f.jpg"],
              category: "activity",
            },
            {
              id: "d3-s4-n2",
              title: "Final Clothing Sweep (The Atrium / Dachuan / Kowloon / Anta)",
              chineseName: "晶融汇 / 大川巷 / 九龙广场 / 安踏",
              transitFromPath: "4–8m walk / Shopping",
              notes: "All walkable core streetwear & gorpcore stores before 22:00 closing.",
              image: "/itinerary/images/chengdu-taikooli-3.jpg",
              images: ["/itinerary/images/chengdu-taikooli-3.jpg"],
              category: "shopping",
            },
            {
              id: "d3-s4-n3",
              title: "Ma Wang Zi (17:00), Kaojiang, or The Sultan",
              chineseName: "马旺子 / 烤匠 / 苏坦土耳其餐吧",
              transitFromPath: "4–6m walk / Food",
              notes: "Named pork-free sit-down dinner anchors in Taikoo Li & IFS.",
              image: "/itinerary/images/chengdu-sichuan-food-2.jpg",
              images: ["/itinerary/images/chengdu-sichuan-food-2.jpg"],
              category: "food",
            },
            {
              id: "d3-s4-n4",
              title: "Mi Xun Teahouse / BUTTERFUL / % Arabica",
              chineseName: "谧寻茶室 / BUTTERFUL / % Arabica",
              transitFromPath: "3m walk / Cafe",
              notes: "Final tea & bakery box for Friday morning's bullet train.",
              image: "/itinerary/images/saved-bakery-1.jpg",
              images: ["/itinerary/images/saved-bakery-1.jpg"],
              category: "cafe",
            },
          ],
        },
        {
          id: "d3-s5",
          timeSlot: "19:30–21:30",
          duration: "2h 00m",
          title: "Shufengya Yun Sichuan Opera (蜀风雅韵, 20:00 Show)",
          chineseName: "蜀风雅韵 (文化公园)",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Return to Kaiman 51F & pack for Fri 09:15 Chongqing bullet train",
            estMinutes: 15,
            estRmb: "¥15–20",
            shortInstruction: "Return to Kaiman 51F & pack for Fri 09:15 Chongqing bullet train",
          },
          winterTip:
            "Qintai Rd, Qingyang District (Metro L2 Tonghuimen Exit A). Arrive 19:30 for the 20:00 show (~¥120–¥260: face-changing 变脸, fire-spitting, shadow puppets, courtyard tea). Return to Kaiman 51F by ~21:45 to pack for Friday morning's train.",
          image: "/itinerary/images/chengdu-jinli-2.jpg",
          images: [
            "/itinerary/images/chengdu-jinli-2.jpg",
            "/itinerary/images/chengdu-kuanzhai-3.jpg",
          ],
          swaps: [
            {
              id: "d3-s5-swap-hdy",
              title: "Hong Ding Yan 18:30 Dinner Show + SKP Lights (20:45–21:45)",
              chineseName: "红鼎艳 / SKP",
              transitFromPath: "20m DiDi south",
              notes:
                "Use this swap if you took Afternoon Dujiangyan on Day 2 and still want Hong Ding Yan.",
              image: "/itinerary/images/gen-hongdingyan.jpg",
              images: ["/itinerary/images/gen-hongdingyan.jpg"],
              category: "food",
            },
            {
              id: "d3-s5-swap-chill",
              title: "Taikoo Li / Tangba St / Wangping St Chill Final Night",
              chineseName: "太古里 / 镗钯街 / 望平街夜游",
              transitFromPath: "Zero transit (walkable)",
              notes: "Relaxed final night walk and early pack at Kaiman.",
              image: "/itinerary/images/spot-chuan-na-1.jpg",
              images: ["/itinerary/images/spot-chuan-na-1.jpg"],
              category: "cafe",
            },
          ],
          nearbySpots: [
            {
              id: "d3-s5-n1",
              title: "Qintai Road Night Lanterns",
              chineseName: "琴台路",
              transitFromPath: "Right outside theater exit / Sight",
              notes: "Lantern-lit traditional arcade outside Chengdu Culture Park.",
              image: "/itinerary/images/chengdu-kuanzhai-2.jpg",
              images: ["/itinerary/images/chengdu-kuanzhai-2.jpg"],
              category: "sight",
            },
            {
              id: "d3-s5-n2",
              title: "Late Halal Beef Skewers / Noodles Near Chunxi",
              chineseName: "春熙路清真宵夜",
              transitFromPath: "Upon returning to hotel (21:45+) / Food",
              notes: "Easy post-opera beef noodle or skewer supper steps from Kaiman.",
              image: "/itinerary/images/chengdu-halal-lamb.jpg",
              images: ["/itinerary/images/chengdu-halal-lamb.jpg"],
              category: "food",
            },
          ],
        },
      ],
      dayBackups: [
        {
          id: "d3-b1",
          title: "Early Morning Dujiangyan Panda Valley Option (07:30–13:00)",
          chineseName: "都江堰熊猫谷",
          transitFromPath: "Metro L2 to Xipu to CRH (~1h 15m each way)",
          notes:
            "Winter 08:00–17:30, ¥55 advance online booking, best 08:30–10:30, red panda trail booked at gate; return in time for 13:00 Qingyang Halal lunch.",
          image: "/itinerary/images/chengdu-panda-valley.jpg",
          images: ["/itinerary/images/chengdu-panda-valley.jpg"],
        },
        {
          id: "d3-b2",
          title: "Maden Workwear (Qingyang Wanda Plaza)",
          chineseName: "马登工装",
          transitFromPath: "20m Metro/DiDi west from Kuanzhai",
          notes: "~¥150–¥400 raw selvedge denim & boxy canvas chore jackets.",
          image: "/itinerary/images/chengdu-kuanzhai-3.jpg",
          images: ["/itinerary/images/chengdu-kuanzhai-3.jpg"],
        },
        {
          id: "d3-b3",
          title: "Dongjiao Memory + The MixC Makeup Run",
          chineseName: "东郊记忆 / 万象城",
          transitFromPath: "20m DiDi east",
          notes: "Full east shopping & Decathlon/Kailas loop if Day 2 afternoon went to Dujiangyan.",
          image: "/itinerary/images/chengdu-global-centre.jpg",
          images: ["/itinerary/images/chengdu-global-centre.jpg"],
        },
        {
          id: "d3-b4",
          title: "Wenshu Monastery & Tai Mei Yuan Zi Li",
          chineseName: "文殊院 / 太美院子里",
          transitFromPath: "15m Metro Line 1 from Tianfu Sq",
          notes: "Retro temple gaiwan cafe alternative near calm red monastery walls.",
          image: "/itinerary/images/chengdu-heming-tea.jpg",
          images: ["/itinerary/images/chengdu-heming-tea.jpg"],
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
          title: "Check-In at S·island (43F) & Xiaomian Lunch Near Jiefangbei",
          chineseName: "S·island高空江景酒店 / 渝小穆重庆清真小面",
          stepType: "hotel",
          halalStatus: "halal-bonus",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk to Luohan Temple",
            estMinutes: 10,
            estRmb: "¥0",
          },
          winterTip:
            "Lobby is on 43F of Xinhua International (No. 27 Minquan Rd). Drop bags and grab halal spicy Chongqing xiaomian at Yu Xiao Mu (No. 78-1 Xinhua Rd).",
          image: "/itinerary/images/gen-sisland-43f.jpg",
          images: [
            "/itinerary/images/gen-sisland-43f.jpg",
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
          image: "/itinerary/images/gen-wadingding-cafe.jpg",
          images: [
            "/itinerary/images/gen-wadingding-cafe.jpg",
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
            "/itinerary/images/chongqing-jiefangbei-2.jpg",
            "/itinerary/images/chongqing-jiefangbei.jpg",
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
          image: "/itinerary/images/fix-ciqikou-oldtown.jpg",
          images: [
            "/itinerary/images/fix-ciqikou-oldtown.jpg",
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
          image: "/itinerary/images/gen-1949-theatre.jpg",
          images: [
            "/itinerary/images/gen-1949-theatre.jpg",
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
          visualMode: "photo",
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
          image: "/itinerary/images/fix-kuixinglou.jpg",
          images: [
            "/itinerary/images/fix-kuixinglou.jpg",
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
          image: "/itinerary/images/gen-deyi-world.jpg",
          images: [
            "/itinerary/images/gen-deyi-world.jpg",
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
          image: "/itinerary/images/fix-bayi-street.jpg",
          images: [
            "/itinerary/images/fix-bayi-street.jpg",
            "/itinerary/images/chongqing-hotpot-3.jpg",
            "/itinerary/images/chongqing-hotpot.jpg",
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
      headline: "Final Chongqing Stroll, Evening CKG to LJG Flight & Shuhe Late Check-In",
      baseLocation: "Shuhe Ancient Town, Lijiang",
      steps: [
        {
          id: "d7-s1",
          timeSlot: "10:30–18:00",
          duration: "7h 30m",
          title: "Slow Chongqing Checkout, Shibati / Raffles Stroll & Early Dinner",
          chineseName: "解放碑 / 十八梯 / 来福士广场",
          stepType: "free-time",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "DiDi",
            routeDetail:
              "Jiefangbei (S·island 43F) to Chongqing Jiangbei Airport T3 (CKG)",
            estMinutes: 40,
            estRmb: "¥65",
          },
          winterTip:
            "Keep luggage stored at S·island (43F Xinhua International) for an unhurried Jiefangbei coffee and early dinner before leaving for CKG Terminal 3 around 18:00 (20:30 departure).",
          image: "/itinerary/images/chongqing-shibati.jpg",
          images: [
            "/itinerary/images/chongqing-shibati.jpg",
            "/itinerary/images/chongqing-jiefangbei.jpg",
          ],
        },
        {
          id: "d7-s2",
          timeSlot: "20:30–22:00",
          duration: "1h 30m",
          title: "Flight: Sichuan Airlines 3U8011 (CKG T3 to LJG)",
          chineseName: "四川航空 3U8011 / 重庆江北T3 → 丽江三义",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Lijiang Airport (LJG) to Shuhe Ancient Town (~45m, ¥90–110)",
            estMinutes: 45,
            estRmb: "¥90–110",
          },
          winterTip:
            "Airbus A320 (Economy), Terminal 3 at CKG. Keep a 3C/CCC-marked power bank (<100Wh) in carry-on only for domestic security. Landing 22:00 at LJG in chilly 2°C air: pack your down jacket in carry-on and keep your hotel's Chinese name ready for DiDi.",
          image: "/itinerary/images/yunnan-hero.jpg",
          images: [
            "/itinerary/images/yunnan-hero.jpg",
            "/itinerary/images/yunnan-lijiang-3.jpg",
          ],
        },
        {
          id: "d7-s3",
          timeSlot: "22:45–23:30",
          duration: "45m",
          title: "Late Check-In: Yunmiao Yijing Nebula Retreat (Shuhe)",
          chineseName: "云渺·逸境雪山观景民宿（束河古镇店）",
          stepType: "hotel",
          halalStatus: "n/a",
          winterTip:
            "50m SE of Hongfa Temple, Wenming Village, Shuhe. Message host ahead about ~22:45 late arrival after Sichuan Airlines 3U8011 lands at LJG (22:00).",
          image: "/itinerary/images/yunnan-shuhe.jpg",
          images: [
            "/itinerary/images/yunnan-shuhe.jpg",
            "/itinerary/images/yunnan-shuhe-2.jpg",
          ],
        },
      ],
      dayBackups: [
        {
          id: "d7-b1",
          title: "Private Airport Pickup via Shuhe Host",
          chineseName: "束河客栈接机",
          transitFromPath: "Direct LJG to Shuhe gate (~45m, ~¥100)",
          notes:
            "Recommended for a ~22:00 arrival so the host meets you with a luggage cart at the Shuhe outer gate.",
          image: "/itinerary/images/yunnan-shuhe-3.jpg",
          images: ["/itinerary/images/yunnan-shuhe-3.jpg"],
        },
      ],
    },

    {
      dayNumber: 8,
      date: "2027-01-19",
      weekdayLabel: "Tue Jan 19",
      regionId: "yunnan",
      headline: "Shuhe Lanes, Snow-Peak Coffee, Halal Yak Hotpot & Lijiang Lanterns",
      baseLocation: "Shuhe Ancient Town, Lijiang",
      steps: [
        {
          id: "d8-s1",
          timeSlot: "09:30–12:00",
          duration: "2h 30m",
          title: "Slow Morning & Altitude Acclimatization in Shuhe Ancient Town",
          chineseName: "束河古镇漫步",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk inside Shuhe cobble lanes",
            estMinutes: 8,
            estRmb: "¥0",
          },
          winterTip:
            "Lijiang sits at 2,400m. Hydrate heavily after last night's flight and swap heavy down coat for a fleece in the sunny afternoon.",
          image: "/itinerary/images/yunnan-shuhe.jpg",
          images: [
            "/itinerary/images/yunnan-shuhe.jpg",
            "/itinerary/images/yunnan-shuhe-2.jpg",
            "/itinerary/images/yunnan-shuhe-3.jpg",
          ],
        },
        {
          id: "d8-s2",
          timeSlot: "12:15–14:00",
          duration: "1h 45m",
          title: "Lunch: Wild Mushroom Hotpot or Shuhe Halal Yak-Beef Hotpot",
          chineseName: "束河新月阁清真饭店 / 杰佳清真牛肉馆 / 野生菌火锅",
          stepType: "food",
          halalStatus: "halal-bonus",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Wander Shuhe streams & rooftop cafes",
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
          id: "d8-s3",
          timeSlot: "14:15–17:15",
          duration: "3h 00m",
          title: "Shuhe Streams & Snow-Peak Rooftop Coffee (or Baisha Village)",
          chineseName: "束河古镇雪山咖啡 / 白沙古镇",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Shuhe to Lijiang Old Town (Dayan)",
            estMinutes: 20,
            estRmb: "¥25",
          },
          winterTip:
            "Golden afternoon light hits Jade Dragon Snow Mountain right down the quiet cobble lanes (15m DiDi to Baisha if you want even quieter cafes).",
          image: "/itinerary/images/yunnan-shuhe-2.jpg",
          images: [
            "/itinerary/images/yunnan-shuhe-2.jpg",
            "/itinerary/images/yunnan-shuhe-3.jpg",
          ],
        },
        {
          id: "d8-s4",
          timeSlot: "17:45–20:45",
          duration: "3h 00m",
          title: "Lijiang Old Town (Dayan) Lanterns & Lion Hill Dusk View",
          chineseName: "丽江古城 / 大研古镇 / 狮子山",
          stepType: "sight",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Lijiang Old Town back to Shuhe hotel",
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
          id: "d8-b1",
          title: "Black Dragon Pool Park (Snow Reflection)",
          chineseName: "黑龙潭公园",
          transitFromPath: "10m DiDi from Lijiang Old Town",
          notes: "Classic clear-sky snow-peak reflection pond before Lion Hill dusk.",
          image: "/itinerary/images/yunnan-hero.jpg",
          images: ["/itinerary/images/yunnan-hero.jpg"],
        },
      ],
    },

    {
      dayNumber: 9,
      date: "2027-01-20",
      weekdayLabel: "Wed Jan 20",
      regionId: "yunnan",
      headline: "Golden Mountain Sunrise, Spruce Meadow & Blue Moon Valley",
      baseLocation: "Shuhe Ancient Town, Lijiang",
      steps: [
        {
          id: "d9-s1",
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
          id: "d9-s2",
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
          id: "d9-s3",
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
            "Book the 08:30–09:30 slot (releases Wed Jan 13 at 21:00 CST, 7d prior). Much easier tickets and lower altitude risk than Glacier Park (4,506m).",
          image: "/itinerary/images/yunnan-jade-3.jpg",
          images: [
            "/itinerary/images/yunnan-jade-3.jpg",
            "/itinerary/images/yunnan-impression-lijiang.jpg",
            "/itinerary/images/yunnan-jade-2.jpg",
          ],
        },
        {
          id: "d9-s4",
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
          id: "d9-s5",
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
          id: "d9-s6",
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
          id: "d9-s7",
          timeSlot: "15:30–18:00",
          duration: "2h 30m",
          title: "Afternoon Recovery & Confirm TLG Private Driver",
          chineseName: "束河休息",
          stepType: "free-time",
          halalStatus: "n/a",
          visualMode: "icon",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk to dinner in Shuhe",
            estMinutes: 8,
            estRmb: "¥0",
          },
          winterTip:
            "Reconfirm tomorrow's private car to Tea Horse / Halfway drop-off and suitcase forward directly to Jijing Xilu Bieyuan at Middle Gorge.",
          image: "/itinerary/images/yunnan-shuhe.jpg",
          images: ["/itinerary/images/yunnan-shuhe.jpg"],
        },
        {
          id: "d9-s8",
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
          id: "d9-b1",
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
      dayNumber: 10,
      date: "2027-01-21",
      weekdayLabel: "Thu Jan 21",
      regionId: "yunnan",
      headline: "Tiger Leaping Gorge (Tea Horse / Halfway) to Jijing Xilu Bieyuan",
      baseLocation: "Middle Gorge (Hetaoyuan Village), Tiger Leaping Gorge",
      steps: [
        {
          id: "d10-s1",
          timeSlot: "09:00–11:15",
          duration: "2h 15m",
          title: "Private Car: Shuhe to Tea Horse / Halfway Drop-Off",
          chineseName: "束河 → 茶马客栈 / 中途客栈",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Light scenic trail / cliff road walk toward Middle Gorge",
            estMinutes: 90,
            estRmb: "Driver forwards bags",
          },
          winterTip:
            "Leave at 09:00 so black ice melts off mountain curves. Hand heavy suitcases to your driver to deliver straight to Jijing Xilu Bieyuan.",
          image: "/itinerary/images/yunnan-tlg-2.jpg",
          images: ["/itinerary/images/yunnan-tlg-2.jpg"],
        },
        {
          id: "d10-s2",
          timeSlot: "11:30–14:00",
          duration: "2h 30m",
          title: "Tiger Leaping Gorge High Trail & Middle Gorge",
          chineseName: "虎跳峡高路徒步 / 中虎跳峡",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Arrive at Jijing Xilu Bieyuan (170m from Middle Gorge)",
            estMinutes: 10,
            estRmb: "¥0",
          },
          winterTip:
            "Hike hands-free from Tea Horse or Halfway straight toward Middle Gorge while enjoying unobstructed views across the Jinsha canyon.",
          image: "/itinerary/images/yunnan-tlg.jpg",
          images: [
            "/itinerary/images/yunnan-tlg.jpg",
            "/itinerary/images/yunnan-tlg-2.jpg",
            "/itinerary/images/yunnan-tlg-3.jpg",
          ],
        },
        {
          id: "d10-s3",
          timeSlot: "14:00–15:15",
          duration: "1h 15m",
          title: "Check-In & Lunch at Jijing Xilu Bieyuan",
          chineseName: "极景西麓别院 (合桃园村)",
          stepType: "hotel",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Short ~350m stroll to Qiya Cafe / MoYe terrace",
            estMinutes: 6,
            estRmb: "¥0",
          },
          winterTip:
            "No. 22 Hetaoyuan Village Group 1 (170m to Middle Gorge). Message host on Trip.com/WeChat ahead for the short steep-lane luggage pickup.",
          image: "/itinerary/images/yunnan-tlg-3.jpg",
          images: [
            "/itinerary/images/yunnan-tlg-3.jpg",
            "/itinerary/images/yunnan-tlg.jpg",
          ],
        },
        {
          id: "d10-s4",
          timeSlot: "15:15–17:30",
          duration: "2h 15m",
          title: "Qiya Cafe & MoYe Cliff Terrace Slow Chill",
          chineseName: "奇岩咖啡 / 牧野悬崖露台",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Return ~350m to Jijing Xilu Bieyuan balcony",
            estMinutes: 6,
            estRmb: "¥0",
          },
          winterTip:
            "Only ~350m walk from Jijing Xilu Bieyuan. Direct afternoon sun feels warm (12–15°C), then drops sharply after 17:30.",
          image: "/itinerary/images/yunnan-tlg-3.jpg",
          images: [
            "/itinerary/images/yunnan-tlg-3.jpg",
            "/itinerary/images/yunnan-tlg-2.jpg",
          ],
        },
        {
          id: "d10-s5",
          timeSlot: "17:30–19:00",
          duration: "1h 30m",
          title: "Canyon Sunset & Starry Gorge Night",
          chineseName: "峡谷日落 + 星空",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "On-Site",
            routeDetail: "On-site homestay dining room",
            estMinutes: 1,
            estRmb: "¥0",
          },
          winterTip:
            "Sunset ~18:47; pink alpenglow fades off the snow cliffs straight into pitch-black canyon stargazing.",
          image: "/itinerary/images/yunnan-tlg-2.jpg",
          images: ["/itinerary/images/yunnan-tlg-2.jpg"],
        },
        {
          id: "d10-s6",
          timeSlot: "19:00–20:30",
          duration: "1h 30m",
          title: "Homestay Canyon Dinner",
          chineseName: "客栈晚餐",
          stepType: "food",
          halalStatus: "no-pork-ok",
          winterTip:
            "Limited dining in Hetaoyuan Village: eat on-site (chicken pot, stir-fried beef, highland potatoes, veggies; show no-pork/no-lard card).",
          image: "/itinerary/images/yunnan-food-3.jpg",
          images: ["/itinerary/images/yunnan-food-3.jpg"],
        },
      ],
      dayBackups: [
        {
          id: "d10-b1",
          title: "Zero-Hike Car Option Straight to Middle Gorge",
          chineseName: "包车直达中虎跳峡",
          transitFromPath: "Direct highway drive from Shuhe (~2h)",
          notes:
            "If knees feel tired after Jade Dragon Day 9, skip the Tea Horse trail segment and drive straight to Jijing Xilu Bieyuan + Qiya Cafe.",
          image: "/itinerary/images/yunnan-tlg.jpg",
          images: ["/itinerary/images/yunnan-tlg.jpg"],
        },
      ],
    },

    {
      dayNumber: 11,
      date: "2027-01-22",
      weekdayLabel: "Fri Jan 22",
      regionId: "yunnan",
      headline: "Canyon Sunrise, Lijiang to Kunming Train & Atour X Laundry Reset",
      baseLocation: "Kunming Old Street / Wuyi Rd (Wuhua)",
      steps: [
        {
          id: "d11-s1",
          timeSlot: "07:45–08:45",
          duration: "1h 00m",
          title: "Starry Canyon Balcony Sunrise & Breakfast",
          chineseName: "极景西麓日出 + 早餐",
          stepType: "sight",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "Private Car",
            routeDetail:
              "Jijing Xilu Bieyuan (Middle Gorge) to Lijiang Railway Station (~2h)",
            estMinutes: 120,
            estRmb: "~¥450–550",
          },
          winterTip:
            "Sunrise illuminates the opposite snow cliff around 08:08–08:25; confirm your driver for the ~09:15 departure.",
          image: "/itinerary/images/yunnan-tlg-3.jpg",
          images: ["/itinerary/images/yunnan-tlg-3.jpg"],
        },
        {
          id: "d11-s2",
          timeSlot: "09:15–11:30",
          duration: "2h 15m",
          title: "Private Car: Middle Gorge to Lijiang Railway Station",
          chineseName: "虎跳峡 → 丽江站",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Bullet Train",
            routeDetail:
              "CRH C456 (or afternoon C-train): Lijiang Station to Kunming Station (~4h)",
            estMinutes: 240,
            estRmb: "¥220",
          },
          winterTip:
            "CHUNYUN 2027 DAY 1: Fri Jan 22 opens Spring Festival travel rush. Set Trip.com auto-booking BEFORE Jan 8 and select Kunming Station (昆明站), NOT Kunming South.",
          image: "/itinerary/images/yunnan-lijiang-3.jpg",
          images: ["/itinerary/images/yunnan-lijiang-3.jpg"],
        },
        {
          id: "d11-s3",
          timeSlot: "13:01–17:01",
          duration: "4h 00m",
          title: "Bullet Train: Lijiang Station to Kunming Station",
          chineseName: "丽江站 → 昆明站",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail:
              "Kunming Station to Atour X Hotel Wuyi Rd (~15m, ¥15–20)",
            estMinutes: 15,
            estRmb: "¥15–20",
          },
          winterTip:
            "Real-name passport scan works directly at station gates; keep snacks on hand for the 4h ride.",
          image: "/itinerary/images/yunnan-hero.jpg",
          images: ["/itinerary/images/yunnan-hero.jpg"],
        },
        {
          id: "d11-s4",
          timeSlot: "17:20–18:45",
          duration: "1h 25m",
          title: "Check-In & Free Laundry Reset (Atour X Wuyi Road)",
          chineseName: "亚朵X酒店(昆明老街五一路店)",
          stepType: "hotel",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Steps to Shuncheng Halal Street & Kunming Old Street",
            estMinutes: 5,
            estRmb: "¥0",
          },
          winterTip:
            "No. 96 Dongfeng West Rd (200m to Wuyi Rd Metro Exit C; entrance sits on the side of a commercial building). Use the 24h desk and free guest laundry before Thailand.",
          image: "/itinerary/images/fix-kunming-oldstreet.jpg",
          images: [
            "/itinerary/images/fix-kunming-oldstreet.jpg",
            "/itinerary/images/yunnan-lijiang-2.jpg",
          ],
        },
        {
          id: "d11-s5",
          timeSlot: "19:00–21:15",
          duration: "2h 15m",
          title: "Shuncheng Mosque Halal Street & Kunming Old Street Feast",
          chineseName: "顺城街清真美食街 / 昆明老街",
          stepType: "food",
          halalStatus: "halal-bonus",
          winterTip:
            "Right outside your hotel: try halal small-pot beef rice noodles (小锅米线), crispy fried beef jerky (干巴), and stroll yellow-walled Kunming Old Street.",
          image: "/itinerary/images/chengdu-halal-lamb.jpg",
          images: [
            "/itinerary/images/chengdu-halal-lamb.jpg",
            "/itinerary/images/yunnan-mushroom-hotpot.jpg",
            "/itinerary/images/yunnan-dali-oldtown-2.jpg",
          ],
        },
      ],
      dayBackups: [
        {
          id: "d11-b1",
          title: "Nanqiang Street Night Market",
          chineseName: "南强街巷",
          transitFromPath: "8m walk from Shuncheng St",
          notes: "Lively pedestrian lane for Yunnan snacks and coffee if exploring later (Atour X desk is 24h).",
          image: "/itinerary/images/yunnan-lijiang-oldtown.jpg",
          images: ["/itinerary/images/yunnan-lijiang-oldtown.jpg"],
        },
      ],
    },

    {
      dayNumber: 12,
      date: "2027-01-23",
      weekdayLabel: "Sat Jan 23",
      regionId: "yunnan",
      headline: "Green Lake Seagulls, Flight KMG to Krabi & Saturday Walking Street",
      baseLocation: "Kunming to Krabi Town, Thailand",
      steps: [
        {
          id: "d12-s1",
          timeSlot: "08:00–09:15",
          duration: "1h 15m",
          title: "Green Lake Park (Winter Seagulls) & Old Street Coffee",
          chineseName: "翠湖公园 / 昆明老街",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "12m walk or 5m DiDi back to Atour X Wuyi Rd for bags",
            estMinutes: 10,
            estRmb: "¥12",
          },
          winterTip:
            "Siberian red-billed gulls winter on Green Lake right near Wuhua; finish packing summer clothes in carry-on before checkout.",
          image: "/itinerary/images/fix-kunming-greenlake.jpg",
          images: [
            "/itinerary/images/fix-kunming-greenlake.jpg",
            "/itinerary/images/fix-kunming-oldstreet.jpg",
          ],
        },
        {
          id: "d12-s2",
          timeSlot: "09:45–11:00",
          duration: "1h 15m",
          title: "DiDi Transfer to Kunming Changshui Airport (KMG)",
          chineseName: "昆明长水国际机场 (KMG)",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Flight",
            routeDetail: "Check in for ~13:00 KMG to Krabi (KBV) departure",
            estMinutes: 120,
            estRmb: "Ticketed",
          },
          winterTip:
            "~40 min DiDi (or Metro Line 3 Wuyi Rd to Dongfeng Sq + Line 6). International counters close 60m prior.",
          image: "/itinerary/images/yunnan-hero.jpg",
          images: ["/itinerary/images/yunnan-hero.jpg"],
        },
        {
          id: "d12-s3",
          timeSlot: "13:00–19:00",
          duration: "5h 30m",
          title: "Flight: Kunming (KMG) to Krabi (KBV)",
          chineseName: "昆明长水 → 泰国甲米机场 (KBV)",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Krabi Airport (KBV) to The Brown Hotel Krabi (~20–25m)",
            estMinutes: 25,
            estRmb: "Taxi / Grab",
          },
          winterTip:
            "Ordinary Norwegian passports exit cleanly under China's 30-day visa-free rule. Have your free Thailand TDAC QR code (submit from Wed Jan 20 at tdac.immigration.go.th), HKT to OSL return ticket PDF, and 20,000 THB equivalent ready for KBV immigration. Zero vapes/e-cigs in luggage.",
          image: "/itinerary/images/thailand-2.jpg",
          images: [
            "/itinerary/images/thailand-2.jpg",
            "/itinerary/images/thailand-hero.jpg",
          ],
        },
        {
          id: "d12-s4",
          timeSlot: "19:30–22:00",
          duration: "2h 30m",
          title: "The Brown Hotel Krabi & Saturday Walking Street",
          chineseName: "The Brown Hotel Krabi (Krabi Town)",
          stepType: "hotel",
          halalStatus: "halal-bonus",
          winterTip:
            "24-hour front desk (check-in runs past 23:00). Steps from Saturday Walking Street Night Market (open until 22:00). Grab cash at an ATM and snacks at 7-Eleven here before Koh Ngai.",
          image: "/itinerary/images/fix-krabi-market.jpg",
          images: [
            "/itinerary/images/fix-krabi-market.jpg",
            "/itinerary/images/thailand-hero.jpg",
            "/itinerary/images/thailand-3.jpg",
          ],
        },
      ],
      dayBackups: [
        {
          id: "d12-b1",
          title: "Metro Line 3 + Line 6 Backup to KMG",
          chineseName: "昆明地铁3号线转6号线",
          transitFromPath: "Wuyi Rd Exit C (200m from Atour X)",
          notes: "Bypass Chunyun highway traffic straight into KMG terminal if roads jam.",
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
      criticalNote: "Save offline PDF, ensure 6m+ ordinary passport validity, and file the free China Digital Arrival Card (s.nia.gov.cn or 移民局12367) before TFU arrival.",
      coverImage: "/itinerary/images/chengdu-hero.jpg",
    },
    {
      id: "bk-flt-2",
      category: "flight",
      item: "Kunming (KMG) to Krabi (KBV): ~13:00 dep / ~18:00–19:00 land",
      tripDate: "Sat Jan 23, 2027",
      bookByDate: "TDAC Jan 20–22",
      status: "booked",
      bestPlatform: "Airline / Trip.com",
      estNok: "Booked",
      costBasis: "booked",
      criticalNote:
        "China 30-day visa-free exit is resolved (extended to Dec 31, 2028 for Norway). Confirm exact PNR/times and submit the free Thailand TDAC (tdac.immigration.go.th) within 72h before arrival.",
      coverImage: "/itinerary/images/thailand-hero.jpg",
    },
    {
      id: "bk-flt-3",
      category: "flight",
      item: "Chongqing (CKG T3) to Lijiang (LJG): Sichuan Airlines 3U8011 (20:30–22:00)",
      tripDate: "Mon Jan 18, 2027",
      bookByDate: "Booked",
      status: "booked",
      bestPlatform: "Sichuan Airlines / Trip.com",
      estNok: "Booked",
      costBasis: "booked",
      criticalNote:
        "Airbus A320, Economy, 1h 30m nonstop from CKG Terminal 3. Check baggage allowance, pack only a 3C/CCC-marked power bank (<100Wh, carry-on), and message Shuhe stay about ~22:45 late arrival.",
      coverImage: "/itinerary/images/yunnan-hero.jpg",
    },

    // China + Thailand Hotels
    {
      id: "bk-htl-1",
      category: "hotel",
      item: "China 1: Kaiman Top Floor High Altitude Hotel (Chengdu, 3n)",
      tripDate: "Tue Jan 12 – Fri Jan 15, 2027",
      bookByDate: "Booked",
      status: "booked",
      bestPlatform: "Trip.com",
      estNok: "Booked",
      costBasis: "booked",
      criticalNote:
        "51F, Unit 1, Langyu Building, No. 3 Dacisi Rd (270m to Taikoo Li). Check Trip.com messages for elevator bank before arriving.",
      coverImage: "/itinerary/images/gen-kaiman-51f.jpg",
    },
    {
      id: "bk-htl-2",
      category: "hotel",
      item: "China 2: S·island High Altitude River View Hotel (Chongqing, 3n)",
      tripDate: "Fri Jan 15 – Mon Jan 18, 2027",
      bookByDate: "Booked",
      status: "booked",
      bestPlatform: "Trip.com",
      estNok: "Booked",
      costBasis: "booked",
      criticalNote:
        "43F, Xinhua International, No. 27 Minquan Rd, Jiefangbei (170m to Jiefangbei, 560m to Shibati). Lobby sits on 43F.",
      coverImage: "/itinerary/images/gen-sisland-43f.jpg",
    },
    {
      id: "bk-htl-3",
      category: "hotel",
      item: "China 3: Yunmiao | Yijing Nebula Retreat (Shuhe Ancient Town, 3n)",
      tripDate: "Mon Jan 18 – Thu Jan 21, 2027 (3n)",
      bookByDate: "Booked",
      status: "booked",
      bestPlatform: "Trip.com",
      estNok: "Booked",
      costBasis: "booked",
      criticalNote:
        "云渺·逸境雪山观景民宿（束河古镇店） — 50m SE of Hongfa Temple, Wenming Village, Longquan, Shuhe. Message host about ~22:45 late arrival after 3U8011 lands at 22:00.",
      coverImage: "/itinerary/images/yunnan-shuhe.jpg",
    },
    {
      id: "bk-htl-4",
      category: "hotel",
      item: "China 4: Jijing Xilu Bieyuan Starry Canyon Homestay (TLG, 1n)",
      tripDate: "Thu Jan 21 – Fri Jan 22, 2027",
      bookByDate: "Booked",
      status: "booked",
      bestPlatform: "Trip.com",
      estNok: "Booked",
      costBasis: "booked",
      criticalNote:
        "No. 22 Hetaoyuan Village Group 1, Hutiaoxia (170m to Middle Gorge, ~350m to MoYe/Qiya Cafe). Message host on Trip.com/WeChat for steep-lane luggage pickup.",
      coverImage: "/itinerary/images/yunnan-tlg.jpg",
    },
    {
      id: "bk-htl-5",
      category: "hotel",
      item: "China 5: Atour X Hotel Kunming Old Street Wuyi Road (1n)",
      tripDate: "Fri Jan 22 – Sat Jan 23, 2027",
      bookByDate: "Booked",
      status: "booked",
      bestPlatform: "Trip.com",
      estNok: "Booked",
      costBasis: "booked",
      criticalNote:
        "No. 96 Dongfeng West Rd (200m to Wuyi Rd Metro Exit C, steps to Old St & Shuncheng Halal St). 24h desk + free laundry; entrance on building side.",
      coverImage: "/itinerary/images/fix-kunming-oldstreet.jpg",
    },
    {
      id: "bk-htl-6",
      category: "hotel",
      item: "Thailand 1: The Brown Hotel Krabi (Krabi Town, 1n)",
      tripDate: "Sat Jan 23 – Sun Jan 24, 2027",
      bookByDate: "Booked",
      status: "booked",
      bestPlatform: "Trip.com / Agoda",
      estNok: "Booked",
      costBasis: "booked",
      criticalNote:
        "50–52 Maharaj 10 Rd (next to Saturday Walking Street, ~10m to Klong Jilad Pier). Grab ATM cash + 7-Eleven snacks here before Koh Ngai.",
      coverImage: "/itinerary/images/fix-krabi-market.jpg",
    },
    {
      id: "bk-htl-7",
      category: "hotel",
      item: "Thailand 2: Koh Hai Fantasy Resort & Spa (Koh Ngai, 3n)",
      tripDate: "Sun Jan 24 – Wed Jan 27, 2027",
      bookByDate: "Booked",
      status: "booked",
      bestPlatform: "Trip.com / Agoda",
      estNok: "Booked",
      costBasis: "booked",
      criticalNote:
        "5 Moo 4, Main East Beach, Koh Ngai. Wear shorts and sandals Sunday morning for the shallow-water beach landing.",
      coverImage: "/itinerary/images/fix-koh-ngai.jpg",
    },
    {
      id: "bk-htl-8",
      category: "hotel",
      item: "Thailand 3: Krabi Chada Resort (Ao Nang, 4n)",
      tripDate: "Wed Jan 27 – Sun Jan 31, 2027",
      bookByDate: "Booked",
      status: "booked",
      bestPlatform: "Trip.com / Agoda",
      estNok: "Booked",
      costBasis: "booked",
      criticalNote:
        "500 Moo 2, Tambol Ao Nang, Amphur Muang, Krabi 81000. 4 nights after Koh Ngai boat back to Ao Nang.",
      coverImage: "/itinerary/images/thailand-2.jpg",
    },
    {
      id: "bk-htl-9",
      category: "hotel",
      item: "Thailand 4: Bella Nara Phuket Naiyang Beach (1n)",
      tripDate: "Sun Jan 31 – Mon Feb 1, 2027",
      bookByDate: "Booked",
      status: "booked",
      bestPlatform: "Trip.com / Agoda",
      estNok: "Booked",
      costBasis: "booked",
      criticalNote:
        "55 Moo 5, Sakhu Subdistrict, Thalang District, Phuket 83110. ~2.7 km (5–10m) to Phuket Airport (HKT) for Mon Feb 1 return flight.",
      coverImage: "/itinerary/images/thailand-3.jpg",
    },

    // High-Speed Trains
    {
      id: "bk-trn-1",
      category: "train",
      item: "Optional Train 1: Xipu <-> Dujiangyan Station (RT)",
      tripDate: "Wed Jan 13 or Thu Jan 14, 2027",
      bookByDate: "15d prior (if taking Dujiangyan / Panda Valley swap)",
      status: "to-book",
      bestPlatform: "Trip.com / Railway 12306",
      estNok: "~30 NOK RT",
      costBasis: "per-person",
      criticalNote:
        "Only needed if triggering the Day 2 Afternoon Dujiangyan or Day 3 Early Panda Valley swap. Always return from Dujiangyan Station (NOT Lidui Park).",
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
      tripDate: "Fri Jan 22, 2027",
      bookByDate: "Before Jan 8, 2027 (Trip.com auto-book)",
      status: "alarm-required",
      bestPlatform: "Trip.com (auto-reserve) / 12306",
      estNok: "~325 NOK",
      costBasis: "per-person",
      criticalNote:
        "HIGHEST CHUNYUN RISK: Set Trip.com auto-booking BEFORE Jan 8 for Jan 22 Chunyun Day 1; select central Kunming Station (昆明站).",
      coverImage: "/itinerary/images/yunnan-lijiang-3.jpg",
    },

    // Timed Tickets & Pre-Trip Gear
    {
      id: "bk-prep-watches",
      category: "ticket",
      item: "Chinese Watch Orders (Sanda / Pagani / Addiesdive / San Martin)",
      tripDate: "Deliver to Kaiman (Jan 12–15) or S·island (Jan 15–18)",
      bookByDate: "Jan 6–7, 2027 (Kaiman) / Jan 9–10 (Chongqing)",
      status: "to-book",
      bestPlatform: "Taobao / Tmall / JD",
      estNok: "~120–2,000 NOK",
      costBasis: "per-person",
      criticalNote:
        "Order in-stock listings only (avoid 预售 pre-sale). Use hotel front desk phone plus anti-locker delivery note.",
      coverImage: "/itinerary/images/gen-kaiman-51f.jpg",
    },
    {
      id: "bk-tkt-1",
      category: "ticket",
      item: "Hong Ding Yan Hot Pot Show (Wed Jan 13, 18:30)",
      tripDate: "Wed Jan 13, 2027",
      bookByDate: "Jan 2, 2027 (1–2w prior)",
      status: "to-book",
      bestPlatform: "Trip.com / Klook",
      estNok: "~450–950 NOK",
      costBasis: "per-person",
      criticalNote:
        "Meijing Center 3F (Metro Line 9 Xindao Exit C): ~$44–$55 regular / ~$80–$95 VIP. Notify 24h ahead for strictly no pork, no lard.",
      coverImage: "/itinerary/images/gen-hongdingyan.jpg",
    },
    {
      id: "bk-tkt-opera",
      category: "ticket",
      item: "Shufengya Yun Sichuan Opera (Thu Jan 14, 20:00)",
      tripDate: "Thu Jan 14, 2027",
      bookByDate: "Jan 9–11, 2027 (3–5d prior)",
      status: "to-book",
      bestPlatform: "Trip.com / WeChat",
      estNok: "~175–380 NOK",
      costBasis: "per-person",
      criticalNote:
        "Qintai Rd (Metro L2 Tonghuimen Exit A): ~¥120–¥260. Arrive 19:30 for the 20:00 face-changing & fire-spitting show.",
      coverImage: "/itinerary/images/chengdu-jinli-2.jpg",
    },
    {
      id: "bk-opt-panda",
      category: "ticket",
      item: "Optional (Decide Later): Dujiangyan Panda Valley (Thu Jan 14, 08:30–10:30)",
      tripDate: "Thu Jan 14, 2027",
      bookByDate: "Jan 7, 2027 (if keeping Day 3 morning slot)",
      status: "to-book",
      bestPlatform: "Trip.com / Official WeChat Mini-Program",
      estNok: "~80 NOK",
      costBasis: "per-person",
      criticalNote:
        "¥55 online with passport (no on-site ticket window). Book free-roaming red panda woodland slot at gate. Strictly Panda Valley (熊猫谷), NOT closed Panda Base (熊猫乐园).",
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
      coverImage: "/itinerary/images/gen-1949-theatre.jpg",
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
      tripDate: "Wed Jan 20, 2027",
      bookByDate: "Wed Jan 13 at 21:00 CST (exact 7d release)",
      status: "alarm-required",
      bestPlatform:
        "丽江旅游集团 WeChat Mini-Program (or Trip.com proxy 8d prior)",
      estNok: "~240 NOK",
      costBasis: "per-person",
      criticalNote:
        "SET PHONE ALARM for Day 2 night in Chengdu (Wed Jan 13 21:00 CST). Park entry & cable car are separate tickets.",
      coverImage: "/itinerary/images/yunnan-jade-dragon.jpg",
    },
    {
      id: "bk-tkt-6",
      category: "ticket",
      item: "Impression Lijiang Outdoor Show (13:30)",
      tripDate: "Wed Jan 20, 2027",
      bookByDate: "Jan 15, 2027 (3–5d prior)",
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
      id: "alert-visa",
      dayRef: "Entry / Exit (Jan 12–23)",
      severity: "warning",
      title: "Visa-Free Policy Extended: 30-Day Entry Resolved",
      detail:
        "China extended its 30-day unilateral visa-free policy for 49 countries (including Norway) through Dec 31, 2028.",
      fixApplied:
        "On eligible ordinary passports, skip the 240h TWOV counter entirely, complete the digital arrival card, and enter via standard foreign passport lanes (resolves the 11-night Jan 22 vs. Jan 23 question).",
    },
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
      id: "alert-optical",
      dayRef: "Day 1 & Day 3 (Jan 12 & 14)",
      severity: "warning",
      title: "Ciniao Optical Closes Strictly at 20:00",
      detail:
        "Custom Zeiss PhotoFusion X / Transitions photochromic lenses take 1–5 days and Ciniao Optical (First City Bldg B 2505) closes at 20:00.",
      fixApplied:
        "Fit glasses in an unhurried 16:50–18:30 window right after Kaiman check-in on Day 1, and pick up before 20:00 on Day 3 (or confirm SF Express 顺丰速运 to S·island Chongqing).",
    },
    {
      id: "alert-south",
      dayRef: "Day 2 (Wed Jan 13)",
      severity: "warning",
      title: "SKP Tower of Vitality Shuts Off Sharply at 22:00",
      detail:
        "18:30 Hong Ding Yan previously collided with SKP's 18:00 lights, while arriving past 21:45 misses the fountain light cycles.",
      fixApplied:
        "Scheduled Day 2 south evening in sequence: 18:30 Hong Ding Yan -> 20:30 Twin Towers (Tue–Thu ambient LEDs) -> 20:55–21:45 SKP.",
    },
    {
      id: "alert-dujiangyan",
      dayRef: "Day 2 Dujiangyan Swap (Wed Jan 13)",
      severity: "warning",
      title: "Dujiangyan Winter Close (17:30) & Station Return Trap",
      detail:
        "Dujiangyan Irrigation closes at 17:30 in winter (last entry 17:00, off-season ¥60), and Lidui Park Station has very few evening trains back to Xipu.",
      fixApplied:
        "If triggering the Day 2 Afternoon Dujiangyan Swap, enter Irrigation by 15:15 and always take a 15m DiDi to Dujiangyan Station (都江堰站) after Blue Tears.",
    },
    {
      id: "alert-panda",
      dayRef: "Day 3 Panda Swap (Thu Jan 14)",
      severity: "warning",
      title: "Dujiangyan Panda Base Closed: Go Strictly to Panda Valley",
      detail:
        "Dujiangyan Panda Base (熊猫乐园) is closed for renovation since Apr 2026, and Panda Valley has no on-site ticket window.",
      fixApplied:
        "If taking the Day 3 07:30 Panda Valley swap, book online with passport (¥55, no feeding/touching) and grab the red panda woodland trail slot immediately at the gate.",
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
      dayRef: "Days 9, 11 & 12 (Jan 20–23)",
      severity: "critical",
      title: "Jade Dragon 08:08 Sunrise & Chunyun 2027 Day 1 (Jan 22)",
      detail:
        "Lijiang to Kunming train falls right on Fri Jan 22 (Chunyun kickoff), and Atour X check-out to KMG is on Sat Jan 23.",
      fixApplied:
        "Shifted Gan Haizi sunrise to Wed Jan 20, set Trip.com auto-book BEFORE Jan 8 for the Jan 22 Lijiang to Kunming train, and reserved ~40m DiDi buffer to KMG on Jan 23.",
    },
  ],

  part2ThailandPlaceholder: {
    status: "planning-in-progress",
    dateRange: "Sat Jan 23 – Mon Feb 1, 2027",
    nights: 9,
    inboundTarget:
      "Sat Jan 23 (~13:00 KMG to ~18:00–19:00 Krabi KBV), ~20–25m to The Brown Hotel Krabi.",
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
    stays: [
      {
        id: "th-1",
        dateRange: "Sat Jan 23 – Sun Jan 24",
        nights: "1n",
        location: "Krabi Town",
        hotelName: "The Brown Hotel Krabi",
        address:
          "50–52 Maharaj 10 Rd, Paknam, Mueang Krabi (Central Krabi Town, next to Saturday Walking Street)",
        status: "booked",
        transitNote:
          "~10 min to Klong Jilad Pier to speedboat Koh Ngai (~08:50–11:10) or van+boat via Pak Meng",
        tip: "Confirmed 24-hour front desk (check-in runs past 23:00), ~20–25m from KBV, and steps from Saturday Walking Street (until 22:00). Grab ATM cash and 7-Eleven snacks here before Koh Ngai (Koh Ngai has neither).",
      },
      {
        id: "th-2",
        dateRange: "Sun Jan 24 – Wed Jan 27",
        nights: "3n",
        location: "Koh Ngai",
        hotelName: "Koh Hai Fantasy Resort & Spa",
        address: "5 Moo 4, Main East Beach, Koh Ngai",
        status: "booked",
        transitNote: "Boat transfer back to Ao Nang (Krabi Chada Resort) on Wed Jan 27",
        tip: "Directly on Main East Beach; wear shorts and sandals Sunday morning for the shallow-water beach landing.",
      },
      {
        id: "th-3",
        dateRange: "Wed Jan 27 – Sun Jan 31",
        nights: "4n",
        location: "Ao Nang, Krabi",
        hotelName: "Krabi Chada Resort",
        address: "500 Moo 2, Tambol Ao Nang, Amphur Muang, Krabi 81000, Thailand",
        status: "booked",
        transitNote: "Transfer from Ao Nang to Naiyang Beach, Phuket on Sun Jan 31 (~2.5–3h car/van or ferry+car)",
        tip: "4-night Ao Nang mainland base for Railay, islands, and dining before moving up to Phuket airport beach for the final night.",
      },
      {
        id: "th-4",
        dateRange: "Sun Jan 31 – Mon Feb 1",
        nights: "1n",
        location: "Naiyang Beach, Phuket",
        hotelName: "Bella Nara Phuket Naiyang Beach",
        address: "55 Moo 5, Sakhu Subdistrict, Thalang District, Phuket 83110, Thailand",
        status: "booked",
        transitNote: "~2.7 km / 5–10 min taxi or shuttle to Phuket Airport (HKT) for Mon Feb 1 flight to Oslo",
        tip: "Right beside HKT Airport and Naiyang Beach for a calm final sunset and an easy early airport transfer.",
      },
    ],
    note: "All 4 Thailand stays (9/9 nights) are booked. Remember the free TDAC arrival card (from Jan 20 at tdac.immigration.go.th), THB cash in Krabi Town before Koh Ngai, and zero vapes/e-cigs.",
  },
};
