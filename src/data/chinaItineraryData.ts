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
      "No pork and no lard. Flexible across beef, lamb, chicken, seafood, mushroom, and vegetarian dishes. Halal (清真) spots tagged as eat-everything bonuses.",
  },

  twovTracker: {
    entryPort: "Chengdu Tianfu International Airport (TFU)",
    entryDateTime: "2027-01-12 13:55",
    clockStart: "2027-01-13 00:00",
    hardExitDeadline: "2027-01-22 23:59 (240h TWOV cap / verify 30d visa-free)",
    exitPort: "Kunming Changshui International Airport (KMG)",
    exitFlightTarget:
      "2027-01-23 ~13:00 (KMG to Krabi KBV, ~18:00–19:00 landing)",
    checklist: [
      "VISA WARNING: Jan 12 to Jan 23 is 11 nights (past the Jan 22 23:59 240h TWOV limit). Confirm 30-day visa-free eligibility (e.g. Norwegian passport) or L-visa before departure.",
      "Print confirmed Jan 23 Kunming to Krabi onward ticket for TFU immigration inspection.",
      "Save offline PDFs of all 5 China hotel confirmations (replace TBD Shuhe booking).",
      "Confirm Kunming to Krabi flight times & PNR in Bookings.",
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
            "Confirmed stay right beside Taikoo Li, Chunxi Rd, and Dongmen Bridge. Reception is on the 51st floor of a high-rise apartment building; check Trip.com messages for the exact elevator bank before arriving.",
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
          name: "Shuhe Ancient Town Hotel (TBD / Replace Duplicate Chongqing)",
          chineseName: "束河古镇酒店 (待定)",
          area: "Shuhe Ancient Town, Lijiang (3n: Jan 18–21)",
          vibeTags: ["Action Needed", "Snow Peak Access", "Late Check-In ~22:00"],
          estNokPerRoomNight: "400–850 NOK",
          estNokPerPersonNight: "200–425 NOK",
          notes:
            "Replace duplicate Chongqing reservation with a confirmed Shuhe courtyard stay (heated rooms/floor heating). Message the host on Trip.com about ~22:00 late arrival on Mon Jan 18.",
          status: "alarm-required",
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
            shortInstruction: "Take DiDi (~1h) or Metro Line 18 to Kaiman 51F",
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
          timeSlot: "16:15–17:00",
          duration: "45m",
          title: "Check-In & Shower Reset (Kaiman Top Floor 51F, Taikoo Li)",
          chineseName: "凯缦·顶层高空酒店公寓 (大慈寺路3号)",
          stepType: "hotel",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk 4–10m into Chunxi Rd core for Day 1 optical fitting",
            estMinutes: 6,
            estRmb: "¥0",
            shortInstruction: "Walk 6 min to Chunxi Core & opticians",
          },
          winterTip:
            "Reception sits on 51F of Langyu Building Unit 1 (check Trip.com messages for the exact elevator bank). Head straight out by 17:00 so you get Day 1 optical measurements done.",
          image: "/itinerary/images/gen-kaiman-51f.jpg",
          images: [
            "/itinerary/images/gen-kaiman-51f.jpg",
            "/itinerary/images/chengdu-taikooli.jpg",
            "/itinerary/images/chengdu-taikooli-2.jpg",
          ],
        },
        {
          id: "d1-s3",
          timeSlot: "17:00–18:10",
          duration: "1h 10m",
          title: "Day 1 Priority: Photochromic Glasses (Ciniao / JINS) & Chunxi Core",
          chineseName: "刺鸟眼镜 / 睛姿 / 春熙路",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Metro",
            routeDetail:
              "Line 2 to Line 1 (or Line 18 via Chengdu South) to Jincheng Plaza East Exit B (or DiDi ~25m)",
            estMinutes: 35,
            estRmb: "¥5",
            shortInstruction: "Take Metro (~35 min) south to Chengdu SKP",
          },
          winterTip:
            "Order photochromic lenses on Day 1 (1–5d turnaround; confirm SF Express 顺丰速运 to S·island Chongqing if pickup misses Jan 15). Ciniao is First City Bldg B 2505 (~10m walk, Zeiss PhotoFusion X); JINS is Taikoo Li M015. Also nearby: Anta ARENA, Pelliot, Li-Ning, Carhartt WIP & Kowloon Plaza 4F–5F.",
          image: "/itinerary/images/chengdu-taikooli-3.jpg",
          images: [
            "/itinerary/images/chengdu-taikooli-3.jpg",
            "/itinerary/images/chengdu-taikooli.jpg",
          ],
          swaps: [
            {
              id: "d1-s3-swap-jins",
              title: "JINS (Taikoo Li M015 Photochromic)",
              chineseName: "睛姿 JINS (成都太古里M015)",
              transitFromPath: "4m walk / Same-day core option",
              notes:
                "Japanese minimal frames with photochromic lenses (~¥800–¥1,500; 1–5d turnaround, arrange SF Express to Chongqing if needed).",
              image: "/itinerary/images/chengdu-taikooli.jpg",
              images: ["/itinerary/images/chengdu-taikooli.jpg"],
              category: "shopping",
            },
            {
              id: "d1-s3-swap-fulicheng",
              title: "Fulicheng Optical Wholesale Market",
              chineseName: "富丽城国际眼镜城",
              transitFromPath: "20m DiDi north to Hehuachi",
              notes:
                "Wholesale frames & lenses (~¥200–¥450) if prioritizing budget over Ciniao upstairs opticians.",
              image: "/itinerary/images/spot-yulin-market-1.jpg",
              images: ["/itinerary/images/spot-yulin-market-1.jpg"],
              category: "shopping",
            },
          ],
          nearbySpots: [
            {
              id: "d1-s3-n1",
              title: "Anta ARENA & Pelliot Outdoor",
              chineseName: "安踏冠军 / 伯希和 (金开百货)",
              transitFromPath: "5m walk / Gear",
              notes:
                "Anta Champion waterproof shells/nylon pants, Li-Ning trail sneakers, plus Pelliot ¥450–¥800 Arc-style shells.",
              image: "/itinerary/images/chengdu-taikooli-2.jpg",
              images: ["/itinerary/images/chengdu-taikooli-2.jpg"],
              category: "shopping",
            },
            {
              id: "d1-s3-n2",
              title: "Kowloon Plaza 4F–5F Denim",
              chineseName: "九龙广场 4-5楼男装",
              transitFromPath: "5m walk / Streetwear",
              notes:
                "Skip lower floors and ride straight to 4F–5F for affordable washed wide-leg denim and hoodies alongside Carhartt WIP & Urban Revivo.",
              image: "/itinerary/images/spot-regular-2.jpg",
              images: ["/itinerary/images/spot-regular-2.jpg"],
              category: "shopping",
            },
            {
              id: "d1-s3-n3",
              title: "The Atrium (BADMARKET / BASEMENT FG)",
              chineseName: "晶融汇",
              transitFromPath: "8m walk / Shopping",
              notes:
                "BADMARKET nylon/canvas slings & carabiners, BASEMENT FG unisex baggy nylon pants, HARMAY & Common Scents.",
              image: "/itinerary/images/chengdu-taikooli.jpg",
              images: ["/itinerary/images/chengdu-taikooli.jpg"],
              category: "shopping",
            },
            {
              id: "d1-s3-n4",
              title: "Mi Xun Teahouse & % Arabica",
              chineseName: "谧寻茶室 / 太古里咖啡",
              transitFromPath: "3m walk / Cafe",
              notes:
                "100% plant-based courtyard tea at Temple House, plus % Arabica, BUTTERFUL & CHAGEE concept store.",
              image: "/itinerary/images/saved-bakery-1.jpg",
              images: ["/itinerary/images/saved-bakery-1.jpg"],
              category: "cafe",
            },
            {
              id: "d1-s3-n5",
              title: "Halal Beef Noodles & No-Pork Bites",
              chineseName: "春熙路清真牛肉面",
              transitFromPath: "5m walk / Food",
              notes:
                "Quick Lanzhou halal hand-pulled beef noodles or Taikoo Li stir-fried Sichuan beef before riding south.",
              image: "/itinerary/images/chengdu-halal-lamb.jpg",
              images: ["/itinerary/images/chengdu-halal-lamb.jpg"],
              category: "food",
            },
          ],
        },
        {
          id: "d1-s4",
          timeSlot: "18:45–19:45",
          duration: "1h 00m",
          title: "SKP Bamboo Fountains (Tower of Vitality) & Sunken Garden",
          chineseName: "成都SKP生机之塔",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "SKP north to Tianfu Twin Towers / Meijing Center",
            estMinutes: 10,
            estRmb: "¥15",
            shortInstruction: "Take DiDi (10 min) north to Tianfu Twin Towers",
          },
          winterTip:
            "Nov–Mar winter light show begins at 18:00 (runs every 10–12m until 22:00). Shoot the glowing fountains from ground plaza & 2F east terrace, then grab coffee at the sunken garden.",
          image: "/itinerary/images/spot-chengdu-skp-1.jpg",
          images: [
            "/itinerary/images/spot-chengdu-skp-1.jpg",
            "/itinerary/images/spot-chengdu-skp-2.jpg",
            "/itinerary/images/fix-chengdu-global.jpg",
          ],
          swaps: [
            {
              id: "d1-s4-swap-hdy",
              title: "Hong Ding Yan 18:30 Dinner Show",
              chineseName: "红鼎艳 (18:30晚宴)",
              transitFromPath: "5m DiDi north to Meijing Center 3F",
              notes:
                "If booking the 18:30 Ancient Shu hot pot dinner show, eat there first (~$44–$55 / notify 24h no pork or lard), then walk Twin Towers & SKP after.",
              image: "/itinerary/images/gen-hongdingyan.jpg",
              images: ["/itinerary/images/gen-hongdingyan.jpg"],
              category: "food",
            },
            {
              id: "d1-s4-swap-regular",
              title: "REGULAR Sunken Garden & Dayuan Park",
              chineseName: "源野 REGULAR / 大源中央公园",
              transitFromPath: "12m DiDi / 2 Metro stops",
              notes:
                "Concrete sunken mall with Plain Store ceramics, MEDISN, Artistsan & Baker & Spice coffee if browsing indie shops instead.",
              image: "/itinerary/images/gen-regular-courtyard.jpg",
              images: ["/itinerary/images/gen-regular-courtyard.jpg"],
              category: "shopping",
            },
          ],
          nearbySpots: [
            {
              id: "d1-s4-n1",
              title: "New Century Global Centre",
              chineseName: "新世纪环球中心",
              transitFromPath: "8m walk / 1 Metro / Sight",
              notes:
                "Massive indoor atrium right across Jincheng Plaza before or after shooting the SKP fountains.",
              image: "/itinerary/images/fix-chengdu-global.jpg",
              images: ["/itinerary/images/fix-chengdu-global.jpg"],
              category: "sight",
            },
            {
              id: "d1-s4-n2",
              title: "REGULAR (Plain Store & Baker & Spice)",
              chineseName: "源野 REGULAR",
              transitFromPath: "12m DiDi / Indie/Cafe",
              notes:
                "Minimalist underground courtyard at Dayuan Central Park for design objects, vinyl, coffee & pastries.",
              image: "/itinerary/images/gen-regular-courtyard.jpg",
              images: ["/itinerary/images/gen-regular-courtyard.jpg"],
              category: "shopping",
            },
            {
              id: "d1-s4-n3",
              title: "SKP Sunken Coffee & Beef Bowls",
              chineseName: "SKP下沉广场美食",
              transitFromPath: "2m walk / Food & Cafe",
              notes:
                "Warm-up coffee reset plus casual no-pork beef rice or noodle bowls inside the sunken dining arcade.",
              image: "/itinerary/images/spot-chengdu-skp-2.jpg",
              images: ["/itinerary/images/spot-chengdu-skp-2.jpg"],
              category: "food",
            },
            {
              id: "d1-s4-n4",
              title: "Tianfu Twin Towers & Jiaozi Ring",
              chineseName: "天府双塔 / 交子之环",
              transitFromPath: "10m DiDi north / Night",
              notes:
                "Red circular pedestrian skybridge framing the animated Twin Towers LED facade until 21:00.",
              image: "/itinerary/images/spot-chengdu-skp-1.jpg",
              images: ["/itinerary/images/spot-chengdu-skp-1.jpg"],
              category: "sight",
            },
          ],
        },
        {
          id: "d1-s5",
          timeSlot: "20:00–20:50",
          duration: "50m",
          title: "Tianfu Twin Towers LED Show (or 18:30 Hong Ding Yan Swap)",
          chineseName: "天府双塔 / 红鼎艳",
          stepType: "sight",
          halalStatus: "no-pork-ok",
          isOptional: true,
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Twin Towers back north to Anshun Covered Bridge / Kaiman",
            estMinutes: 20,
            estRmb: "¥25–30",
            shortInstruction: "Take DiDi (20 min) to Anshun Covered Bridge",
          },
          winterTip:
            "Free skyscraper LED show (best 19:30–21:00). Swap option: if booking the Hong Ding Yan 7-act hot pot show (18:30, Meijing Center 3F, notify 24h no pork/no lard), eat there first, then see Twin Towers & SKP lights afterward.",
          image: "/itinerary/images/gen-hongdingyan.jpg",
          images: [
            "/itinerary/images/gen-hongdingyan.jpg",
            "/itinerary/images/spot-chengdu-skp-2.jpg",
            "/itinerary/images/chengdu-jinli-2.jpg",
          ],
          swaps: [
            {
              id: "d1-s5-swap-dinner",
              title: "Early Taikoo Li Dinner & Tea Rest",
              chineseName: "太古里轻松晚餐",
              transitFromPath: "20m DiDi north to Taikoo Li",
              notes:
                "If jet-lagged from TFU landing, head straight back downtown for Sichuan beef & tea instead of waiting at Twin Towers.",
              image: "/itinerary/images/chengdu-sichuan-food-2.jpg",
              images: ["/itinerary/images/chengdu-sichuan-food-2.jpg"],
              category: "food",
            },
          ],
          nearbySpots: [
            {
              id: "d1-s5-n1",
              title: "Hong Ding Yan (Meijing Center 3F)",
              chineseName: "红鼎艳",
              transitFromPath: "3m walk / Show/Food",
              notes:
                "Hot pot + Ancient Shu show (12:30 / 18:30). Confirm 24h ahead for strictly no pork, no lard.",
              image: "/itinerary/images/gen-hongdingyan.jpg",
              images: ["/itinerary/images/gen-hongdingyan.jpg"],
              category: "food",
            },
            {
              id: "d1-s5-n2",
              title: "Jiaozi Ring Night Viewpoint",
              chineseName: "交子之环",
              transitFromPath: "2m walk / Sight",
              notes:
                "Open-air circular skybridge angle for shooting Twin Towers night lights.",
              image: "/itinerary/images/spot-chengdu-skp-1.jpg",
              images: ["/itinerary/images/spot-chengdu-skp-1.jpg"],
              category: "sight",
            },
          ],
        },
        {
          id: "d1-s6",
          timeSlot: "21:15–22:15",
          duration: "1h 00m",
          title: "Anshun Covered Bridge Night Walk & Taikoo Li Dinner",
          chineseName: "安顺廊桥 / 成都太古里",
          stepType: "food",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk north past Dongmen Bridge to Kaiman 51F",
            estMinutes: 12,
            estRmb: "¥0",
            shortInstruction: "Walk 12 min back to Kaiman Top Floor",
          },
          winterTip:
            "Anshun Covered Bridge along Jin River is best lit 19:30–22:00 (10–15m walk south of Kaiman). Pair with relaxed no-pork Sichuan beef or Lanzhou halal noodles back around Taikoo Li.",
          image: "/itinerary/images/chengdu-taikooli-2.jpg",
          images: [
            "/itinerary/images/chengdu-taikooli-2.jpg",
            "/itinerary/images/chengdu-sichuan-food-2.jpg",
          ],
          swaps: [
            {
              id: "d1-s6-swap-wangping",
              title: "Wangping Riverside Evening Walk",
              chineseName: "望平街滨河夜游",
              transitFromPath: "10m walk along Jin River",
              notes:
                "Quiet tree-lined Jin River walkway past bakery strips & indie bars north of Dongmen Bridge.",
              image: "/itinerary/images/spot-iirice-1.jpg",
              images: ["/itinerary/images/spot-iirice-1.jpg"],
              category: "sight",
            },
          ],
          nearbySpots: [
            {
              id: "d1-s6-n1",
              title: "Dachuan Lane & Shuijingtang",
              chineseName: "大川巷 / 水锦塘",
              transitFromPath: "5m walk / Indie",
              notes:
                "Independent designer boutiques for cropped jackets, selvedge denim & handmade silver rings.",
              image: "/itinerary/images/spot-regular-2.jpg",
              images: ["/itinerary/images/spot-regular-2.jpg"],
              category: "shopping",
            },
            {
              id: "d1-s6-n2",
              title: "Tangba Street Cafes & Late Bites",
              chineseName: "镗钯街",
              transitFromPath: "5m walk / Cafe/Food",
              notes:
                "Specialty coffee bars, boutique bakeries & late Sichuan beef bowls south of Daci Temple.",
              image: "/itinerary/images/spot-chuan-na-1.jpg",
              images: ["/itinerary/images/spot-chuan-na-1.jpg"],
              category: "cafe",
            },
            {
              id: "d1-s6-n3",
              title: "Taikoo Li Sichuan Beef Dinner",
              chineseName: "太古里清真 / 牛肉川菜",
              transitFromPath: "8m walk / Food",
              notes:
                "Order beef dry hotpot, Kung Pao chicken, or steamed sea bass (show Waiter Card for no pork/lard).",
              image: "/itinerary/images/chengdu-sichuan-food-2.jpg",
              images: ["/itinerary/images/chengdu-sichuan-food-2.jpg"],
              category: "food",
            },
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
            "Quick 25-min walkthrough of the massive indoor atrium if arriving south early before 18:00.",
          image: "/itinerary/images/fix-chengdu-global.jpg",
          images: [
            "/itinerary/images/fix-chengdu-global.jpg",
            "/itinerary/images/chengdu-global-centre.jpg",
          ],
        },
        {
          id: "d1-b2",
          title: "Hong Ding Yan Dinner Show (12:30 Lunch or 18:30 Dinner)",
          chineseName: "红鼎艳",
          transitFromPath: "10m DiDi from SKP (Meijing Center 3F, Xindao Exit C)",
          notes:
            "Hot pot + 7-act Ancient Shu dinner show (~$44–$55 / ~$80–$95 VIP). Book 1–2 weeks out on Trip.com/Klook and notify 24h ahead for strictly no pork, no lard.",
          image: "/itinerary/images/gen-hongdingyan.jpg",
          images: [
            "/itinerary/images/gen-hongdingyan.jpg",
            "/itinerary/images/chengdu-jinli-2.jpg",
          ],
        },
        {
          id: "d1-b3",
          title: "The Atrium & Dachuan Lane (Indie Menswear & Slings)",
          chineseName: "晶融汇 / 大川巷",
          transitFromPath: "5–10m walk from Kaiman / Taikoo Li",
          notes:
            "Walkable streetwear cluster: BADMARKET, BASEMENT FG (baggy nylon pants), HARMAY, plus Dachuan Lane cropped boxy jackets, selvedge denim & handmade silver rings.",
          image: "/itinerary/images/chengdu-taikooli.jpg",
          images: ["/itinerary/images/chengdu-taikooli.jpg"],
        },
      ],
    },

    {
      dayNumber: 2,
      date: "2027-01-13",
      weekdayLabel: "Wed Jan 13",
      regionId: "chengdu",
      headline: "Dujiangyan: Winter Pandas, Mirrored Books & Dark Blue Tears",
      baseLocation: "Chunxi Road / Taikoo Li",
      steps: [
        {
          id: "d2-s1",
          timeSlot: "09:00–10:15",
          duration: "1h 15m",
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
            shortInstruction: "Take DiDi (15 min) to Panda Valley",
          },
          winterTip:
            "Start relaxed at 09:00 (grab Tangba or Taikoo Li coffee first) so you hit full-dark Blue Tears at 18:40 without sitting around for 2 hours. Same-level Line 2 to CRH hall at Xipu; use passport at manual gate.",
          image: "/itinerary/images/chengdu-dujiangyan-2.jpg",
          images: [
            "/itinerary/images/chengdu-dujiangyan-2.jpg",
            "/itinerary/images/chengdu-dujiangyan-3.jpg",
          ],
          nearbySpots: [
            {
              id: "d2-s1-n1",
              title: "Morning Coffee Near Kaiman",
              chineseName: "太古里 / 镗钯街早餐咖啡",
              transitFromPath: "3m walk / Cafe",
              notes: "Grab warm coffee or pastry around Taikoo Li / Tangba St before hopping Metro Line 2.",
              image: "/itinerary/images/spot-chuan-na-1.jpg",
              images: ["/itinerary/images/spot-chuan-na-1.jpg"],
              category: "cafe",
            },
          ],
        },
        {
          id: "d2-s2",
          timeSlot: "10:30–12:45",
          duration: "2h 15m",
          title: "Dujiangyan Panda Valley (Active Winter Morning)",
          chineseName: "都江堰熊猫谷",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Panda Valley to Dujiangyan Sunac Mall",
            estMinutes: 15,
            estRmb: "¥20–25",
            shortInstruction: "Take DiDi (15 min) to Sunac Mall",
          },
          winterTip:
            "Cool 5°C January mornings keep giant pandas and roaming red pandas active outdoors past noon. Note: Dujiangyan Panda Valley is a natural hillside valley; the larger Chengdu Research Base sits in North Chengdu (swap slide right).",
          image: "/itinerary/images/chengdu-panda-valley.jpg",
          images: [
            "/itinerary/images/chengdu-panda-valley.jpg",
            "/itinerary/images/chengdu-panda-2.jpg",
            "/itinerary/images/chengdu-red-panda.jpg",
            "/itinerary/images/chengdu-panda-3.jpg",
          ],
          swaps: [
            {
              id: "d2-s2-swap-base",
              title: "Chengdu Panda Research Base (North) + Afternoon CRH",
              chineseName: "成都大熊猫繁育研究基地",
              transitFromPath: "08:30 North Chengdu, then 14:00 train",
              notes:
                "Prefer the flagship Chengdu Panda Research Base? Visit 08:30–11:15 in North Chengdu, browse Fulicheng Optical or Dongjiao Memory, then ride a 14:00 CRH train west to Dujiangyan for sunset + dark Blue Tears.",
              image: "/itinerary/images/chengdu-panda-2.jpg",
              images: ["/itinerary/images/chengdu-panda-2.jpg"],
              category: "sight",
            },
          ],
          nearbySpots: [
            {
              id: "d2-s2-n1",
              title: "Red Panda Forest Walk",
              chineseName: "小熊猫放养区",
              transitFromPath: "Inside valley / Sight",
              notes: "Walk-through bamboo woods where red pandas cross the stone path right in front of you.",
              image: "/itinerary/images/chengdu-red-panda.jpg",
              images: ["/itinerary/images/chengdu-red-panda.jpg"],
              category: "sight",
            },
            {
              id: "d2-s2-n2",
              title: "Panda Valley Bamboo Tea Stand",
              chineseName: "熊猫谷茶饮亭",
              transitFromPath: "Gate exit / Cafe",
              notes: "Hot ginger tea and snacks while ordering your DiDi over to Sunac Mall.",
              image: "/itinerary/images/saved-cafe-1.jpg",
              images: ["/itinerary/images/saved-cafe-1.jpg"],
              category: "cafe",
            },
          ],
        },
        {
          id: "d2-s3",
          timeSlot: "13:00–14:10",
          duration: "1h 10m",
          title: "Lunch & Mall Browse at Dujiangyan Sunac Mall",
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
            "Warm indoor lunch break with beef noodles, Sichuan chicken, and Lanzhou halal lamian options plus sports & cold-weather stores inside the mall.",
          image: "/itinerary/images/chengdu-sichuan-food-3.jpg",
          images: [
            "/itinerary/images/chengdu-sichuan-food-3.jpg",
            "/itinerary/images/chengdu-sichuan-food-2.jpg",
          ],
          swaps: [
            {
              id: "d2-s3-swap-halal",
              title: "Lanzhou Halal Beef Lamian",
              chineseName: "兰州清真牛肉拉面",
              transitFromPath: "Inside / beside Sunac Mall",
              notes:
                "Certified halal pulled beef noodles and hand-torn bread cooked fresh without pork or lard.",
              image: "/itinerary/images/chengdu-halal-lamb.jpg",
              images: ["/itinerary/images/chengdu-halal-lamb.jpg"],
              category: "food",
            },
          ],
          nearbySpots: [
            {
              id: "d2-s3-n1",
              title: "Sunac Mall Sportswear & Layers",
              chineseName: "融创茂运动户外店",
              transitFromPath: "Inside mall / Shopping",
              notes: "Anta, Li-Ning & Uniqlo basics inside Sunac Mall if you want extra thermal gloves or fleece before evening.",
              image: "/itinerary/images/chengdu-taikooli-3.jpg",
              images: ["/itinerary/images/chengdu-taikooli-3.jpg"],
              category: "shopping",
            },
          ],
        },
        {
          id: "d2-s4",
          timeSlot: "14:10–15:00",
          duration: "50m",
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
            "Quiet afternoon window for the mirrored ceiling optical-illusion shots (2nd floor of Sunac Mall).",
          image: "/itinerary/images/chengdu-zhongshuge.jpg",
          images: [
            "/itinerary/images/chengdu-zhongshuge.jpg",
            "/itinerary/images/chengdu-zhongshuge-2.jpg",
          ],
        },
        {
          id: "d2-s5",
          timeSlot: "15:15–17:40",
          duration: "2h 25m",
          title: "Dujiangyan Irrigation System (Downhill to Dusk)",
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
            "Enter from Qinyan Tower (Top Gate) and walk downhill past Anlan Suspension Bridge to Fish Mouth & Bottle-Neck Channel as late-afternoon golden light drops toward dusk.",
          image: "/itinerary/images/chengdu-dujiangyan-bridge.jpg",
          images: [
            "/itinerary/images/chengdu-dujiangyan-bridge.jpg",
            "/itinerary/images/chengdu-dujiangyan-2.jpg",
            "/itinerary/images/chengdu-dujiangyan-3.jpg",
          ],
          nearbySpots: [
            {
              id: "d2-s5-n1",
              title: "Yulei Pavilion Escalator",
              chineseName: "玉垒阁",
              transitFromPath: "Inside park / Sight",
              notes: "Outdoor escalator up for panoramic views over the ancient river split.",
              image: "/itinerary/images/chengdu-dujiangyan-3.jpg",
              images: ["/itinerary/images/chengdu-dujiangyan-3.jpg"],
              category: "sight",
            },
            {
              id: "d2-s5-n2",
              title: "Anlan Suspension Bridge",
              chineseName: "安澜索桥",
              transitFromPath: "Downhill path / Sight",
              notes: "Classic swinging wooden bridge across Minjiang River.",
              image: "/itinerary/images/chengdu-dujiangyan-bridge.jpg",
              images: ["/itinerary/images/chengdu-dujiangyan-bridge.jpg"],
              category: "sight",
            },
          ],
        },
        {
          id: "d2-s6",
          timeSlot: "17:45–18:35",
          duration: "50m",
          title: "Guanxian Old Town Warm-Up: Beef Guokui & Tea",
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
            "Timed neatly across 18:22 sunset (no 2-hour dead wait): warm up with jasmine tea and flaky beef guokui flatbread while full night sets in for Blue Tears.",
          image: "/itinerary/images/chengdu-heming-tea.jpg",
          images: [
            "/itinerary/images/chengdu-heming-tea.jpg",
            "/itinerary/images/chengdu-dujiangyan-3.jpg",
          ],
          nearbySpots: [
            {
              id: "d2-s6-n1",
              title: "Beef Guokui & Warm Milk Tea",
              chineseName: "灌县牛肉锅盔",
              transitFromPath: "2m walk / Food",
              notes: "Crispy flaky beef flatbread (check oil/beef filling) plus hot local ginger tea.",
              image: "/itinerary/images/chengdu-sichuan-food-2.jpg",
              images: ["/itinerary/images/chengdu-sichuan-food-2.jpg"],
              category: "food",
            },
            {
              id: "d2-s6-n2",
              title: "Yangtianwo Selfie Panda",
              chineseName: "仰天窝广场",
              transitFromPath: "10m walk / Photo",
              notes: "Giant reclining panda sculpture outside Lidui Park Square.",
              image: "/itinerary/images/chengdu-panda-2.jpg",
              images: ["/itinerary/images/chengdu-panda-2.jpg"],
              category: "sight",
            },
          ],
        },
        {
          id: "d2-s7",
          timeSlot: "18:40–19:35",
          duration: "55m",
          title: "South Bridge & Tianfuyuan Bridge Blue Tears (Full Dark)",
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
            "Now in full darkness (~18:40–19:35): cobalt-blue river lights glow strongest against the night sky. River wind is cold—wear gloves and a beanie.",
          image: "/itinerary/images/chengdu-dujiangyan-3.jpg",
          images: [
            "/itinerary/images/chengdu-dujiangyan-3.jpg",
            "/itinerary/images/chengdu-dujiangyan-bridge.jpg",
            "/itinerary/images/chengdu-dujiangyan-2.jpg",
          ],
        },
        {
          id: "d2-s8",
          timeSlot: "19:55–21:00",
          duration: "1h 05m",
          title: "Return Train to Chunxi Rd + Evening Shopping Window (21:00–22:00)",
          chineseName: "都江堰站 → 犀浦站 → 春熙路",
          stepType: "transit",
          halalStatus: "n/a",
          winterTip:
            "Depart from Dujiangyan Station (32 trains/day until 21:33–22:21). Back at Kaiman by ~21:00: malls (The Atrium, Kowloon 4F–5F, Anta ARENA, Taikoo Li) and Anshun Bridge lights stay open until 22:00.",
          image: "/itinerary/images/chengdu-dujiangyan-2.jpg",
          images: ["/itinerary/images/chengdu-dujiangyan-2.jpg"],
          nearbySpots: [
            {
              id: "d2-s8-n1",
              title: "The Atrium (BADMARKET / BASEMENT FG)",
              chineseName: "晶融汇 (开放至22:00)",
              transitFromPath: "8m walk / Shopping",
              notes: "Open until 22:00: baggy nylon pants at BASEMENT FG and carabiner slings at BADMARKET.",
              image: "/itinerary/images/chengdu-taikooli.jpg",
              images: ["/itinerary/images/chengdu-taikooli.jpg"],
              category: "shopping",
            },
            {
              id: "d2-s8-n2",
              title: "Kowloon 4F–5F & Anta ARENA",
              chineseName: "九龙广场 / 安踏冠军",
              transitFromPath: "5m walk / Shopping",
              notes: "Last-hour lap around Chunxi outdoor shells (Anta, Pelliot) and Kowloon washed denim.",
              image: "/itinerary/images/chengdu-taikooli-2.jpg",
              images: ["/itinerary/images/chengdu-taikooli-2.jpg"],
              category: "shopping",
            },
            {
              id: "d2-s8-n3",
              title: "Dachuan Lane & Wangping St",
              chineseName: "大川巷 / 望平街",
              transitFromPath: "6–10m walk / Indie & Cafe",
              notes: "Boxy cropped jackets, silver rings & Chunfeng / IIRice riverside cafes beside Dongmen Bridge.",
              image: "/itinerary/images/spot-iirice-1.jpg",
              images: ["/itinerary/images/spot-iirice-1.jpg"],
              category: "cafe",
            },
            {
              id: "d2-s8-n4",
              title: "Late Halal Supper Near Chunxi",
              chineseName: "春熙路清真宵夜",
              transitFromPath: "5m walk / Food",
              notes: "Lanzhou halal noodles & Xinjiang grilled beef skewers open past 22:30.",
              image: "/itinerary/images/chengdu-halal-lamb.jpg",
              images: ["/itinerary/images/chengdu-halal-lamb.jpg"],
              category: "food",
            },
          ],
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
      headline: "West Tea, Halal Feast, Streetwear/Gorpcore & Night Show",
      baseLocation: "Chunxi Road / Taikoo Li",
      steps: [
        {
          id: "d3-s1",
          timeSlot: "09:30–11:00",
          duration: "1h 30m",
          title: "Kuanzhai Alley & Tea (Charger Tea / Daqi Teahouse)",
          chineseName: "宽窄巷子 / Charger茶电 / 大旗茶馆",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Kuanzhai Alley to People's Park",
            estMinutes: 10,
            estRmb: "¥0",
          },
          winterTip:
            "Arrive before 10:30 to beat tour groups. Try Charger Tea (No. 13 Zhai Alley, 2F rooftop) or Daqi Teahouse (No. 72 Shuhua St).",
          image: "/itinerary/images/chengdu-kuanzhai.jpg",
          images: [
            "/itinerary/images/chengdu-kuanzhai.jpg",
            "/itinerary/images/chengdu-kuanzhai-2.jpg",
            "/itinerary/images/chengdu-kuanzhai-3.jpg",
          ],
          swaps: [
            {
              id: "d3-s1-swap-maden",
              title: "Maden Workwear (Qingyang Wanda)",
              chineseName: "马登工装 (青羊万达)",
              transitFromPath: "20m Metro/DiDi west from Kuanzhai",
              notes:
                "Swap morning alleys for raw 14–16oz selvedge denim & boxy chore jackets (~¥150–¥400).",
              image: "/itinerary/images/chengdu-kuanzhai-3.jpg",
              images: ["/itinerary/images/chengdu-kuanzhai-3.jpg"],
              category: "shopping",
            },
            {
              id: "d3-s1-swap-wenshu",
              title: "Wenshu Monastery & Vegetarian Tea",
              chineseName: "文殊院",
              transitFromPath: "15m Metro north",
              notes: "Quiet red-wall courtyard temple with serene garden tea & meat-free snacks.",
              image: "/itinerary/images/chengdu-heming-tea.jpg",
              images: ["/itinerary/images/chengdu-heming-tea.jpg"],
              category: "sight",
            },
          ],
          nearbySpots: [
            {
              id: "d3-s1-n1",
              title: "Charger Tea (2F Rooftop)",
              chineseName: "Charger茶电 (窄巷子13号)",
              transitFromPath: "Inside Zhai Alley / Tea",
              notes: "Minimalist 2nd-floor rooftop overlooking tiled courtyard roofs.",
              image: "/itinerary/images/chengdu-kuanzhai-2.jpg",
              images: ["/itinerary/images/chengdu-kuanzhai-2.jpg"],
              category: "cafe",
            },
            {
              id: "d3-s1-n2",
              title: "Daqi Teahouse",
              chineseName: "大旗茶馆 (蜀华街72号)",
              transitFromPath: "4m walk / Tea",
              notes: "Relaxed local neighborhood teahouse right behind Kuanzhai.",
              image: "/itinerary/images/chengdu-heming-2.jpg",
              images: ["/itinerary/images/chengdu-heming-2.jpg"],
              category: "cafe",
            },
            {
              id: "d3-s1-n3",
              title: "Laochengdu Sanyang Beef Noodles",
              chineseName: "老成都三样面",
              transitFromPath: "6m walk / Food",
              notes: "Michelin Bib Gourmand noodle spot (ask for beef/veg bowl using Waiter Card).",
              image: "/itinerary/images/spot-sanyang-noodles-1.jpg",
              images: ["/itinerary/images/spot-sanyang-noodles-1.jpg"],
              category: "food",
            },
            {
              id: "d3-s1-n4",
              title: "Maden Workwear (Selvedge Denim)",
              chineseName: "马登工装 (青羊万达)",
              transitFromPath: "20m west / Shopping",
              notes: "14–16oz raw selvedge denim (赤耳原牛) & boxy canvas/denim chore jackets (~¥150–¥400).",
              image: "/itinerary/images/chengdu-kuanzhai-3.jpg",
              images: ["/itinerary/images/chengdu-kuanzhai-3.jpg"],
              category: "shopping",
            },
          ],
        },
        {
          id: "d3-s2",
          timeSlot: "11:05–12:20",
          duration: "1h 15m",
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
          swaps: [
            {
              id: "d3-s2-swap-museum",
              title: "Chengdu Museum (Indoor Culture)",
              chineseName: "成都博物馆",
              transitFromPath: "6m walk east to Tianfu Square",
              notes: "Free indoor museum backup right on Tianfu Square if winter drizzle hits.",
              image: "/itinerary/images/chengdu-global-centre.jpg",
              images: ["/itinerary/images/chengdu-global-centre.jpg"],
              category: "sight",
            },
            {
              id: "d3-s2-swap-maden",
              title: "Maden Workwear (Qingyang Wanda)",
              chineseName: "马登工装",
              transitFromPath: "20m Metro Line 4 west",
              notes: "Hop straight from People's Park to pick up 14–16oz selvedge jeans and workwear jackets.",
              image: "/itinerary/images/chengdu-kuanzhai-3.jpg",
              images: ["/itinerary/images/chengdu-kuanzhai-3.jpg"],
              category: "shopping",
            },
          ],
          nearbySpots: [
            {
              id: "d3-s2-n1",
              title: "Tianfu Square & Uniqlo",
              chineseName: "天府广场地下商业街",
              transitFromPath: "6m walk / Shopping",
              notes: "Quick browse of Uniqlo winter basics and Tianfu Square underground shopping promenade.",
              image: "/itinerary/images/chengdu-taikooli-3.jpg",
              images: ["/itinerary/images/chengdu-taikooli-3.jpg"],
              category: "shopping",
            },
            {
              id: "d3-s2-n2",
              title: "Qingyang Halal Bakery",
              chineseName: "青羊清真糕点",
              transitFromPath: "7m walk / Food",
              notes: "Fresh beef-oil-free sesame pastries and walnut cakes from the Halal Quarter.",
              image: "/itinerary/images/saved-bakery-1.jpg",
              images: ["/itinerary/images/saved-bakery-1.jpg"],
              category: "food",
            },
          ],
        },
        {
          id: "d3-s3",
          timeSlot: "12:30–13:50",
          duration: "1h 20m",
          title:
            "Lunch: Qingyang Halal (Tianfanglou / Huangchengba)",
          chineseName: "天方楼 / 皇城坝牛肉",
          stepType: "food",
          halalStatus: "halal-bonus",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Qingyang east to Dongjiao Memory (or Metro Line 8)",
            estMinutes: 22,
            estRmb: "¥22–28",
            shortInstruction: "Take DiDi (~22 min) east to Dongjiao Memory",
          },
          winterTip:
            "Tianfanglou (roasted lamb chops & cumin lamb) and Huangchengba Beef (halal Sichuan beef mapo tofu & dan dan noodles) are stress-free eat-everything picks.",
          image: "/itinerary/images/chengdu-halal-lamb.jpg",
          images: [
            "/itinerary/images/chengdu-halal-lamb.jpg",
            "/itinerary/images/chengdu-sichuan-food-3.jpg",
            "/itinerary/images/chengdu-mapo-tofu.jpg",
          ],
          swaps: [
            {
              id: "d3-s3-swap-hb",
              title: "Huangchengba Beef (Halal Sichuan)",
              chineseName: "皇城坝牛肉",
              transitFromPath: "Same Qingyang Halal block",
              notes: "100% halal beef mapo tofu, kung pao dishes & beef dan dan noodles.",
              image: "/itinerary/images/chengdu-mapo-tofu.jpg",
              images: ["/itinerary/images/chengdu-mapo-tofu.jpg"],
              category: "food",
            },
          ],
          nearbySpots: [
            {
              id: "d3-s3-n1",
              title: "Huangcheng Mosque Area Snacks",
              chineseName: "皇城清真寺周边小吃",
              transitFromPath: "3m walk / Food",
              notes: "Halal beef pies, lamb skewers & sesame flatbreads right along the mosque lane.",
              image: "/itinerary/images/chengdu-halal-lamb.jpg",
              images: ["/itinerary/images/chengdu-halal-lamb.jpg"],
              category: "food",
            },
            {
              id: "d3-s3-n2",
              title: "Kuanzhai Silver & Leather Lanes",
              chineseName: "宽窄文创小店",
              transitFromPath: "6m walk / Shopping",
              notes: "Independent leather workshops and handmade silver ring booths beside Kuanzhai.",
              image: "/itinerary/images/spot-regular-2.jpg",
              images: ["/itinerary/images/spot-regular-2.jpg"],
              category: "shopping",
            },
          ],
        },
        {
          id: "d3-s4",
          timeSlot: "14:15–16:45",
          duration: "2h 30m",
          title: "East Creative & Outdoor Loop: Dongjiao Memory & The MixC",
          chineseName: "东郊记忆 / 成都万象城",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "The MixC west to Wuhou Shrine / Jinli",
            estMinutes: 22,
            estRmb: "¥22",
            shortInstruction: "Take DiDi (~22 min) to Wuhou & Jinli",
          },
          winterTip:
            "Start at Dongjiao Memory (No. 4 Jianshe S. Branch Rd: Crying Center, 1807 Bldg 32, STAHOOD bags & indie labels), then 10m to The MixC for Decathlon B1 (Quechua MH500 ~¥500–600), Kailas Rock Space/FUGA & Carhartt WIP.",
          image: "/itinerary/images/chengdu-global-centre.jpg",
          images: [
            "/itinerary/images/chengdu-global-centre.jpg",
            "/itinerary/images/chengdu-taikooli-3.jpg",
          ],
          swaps: [
            {
              id: "d3-s4-swap-yulin",
              title: "Yulin North/4th Lane & Fanghua St Vintage",
              chineseName: "玉林北巷 / 芳华街",
              transitFromPath: "Metro Line 8 to Fangcaojie",
              notes:
                "Swap the east industrial loop for Play Vintage, Special By Side (墟), ROCKHOUSE, Nautilus Co. coffee & Yulin Scissors Potatoes.",
              image: "/itinerary/images/spot-yulin-market-1.jpg",
              images: ["/itinerary/images/spot-yulin-market-1.jpg"],
              category: "shopping",
            },
            {
              id: "d3-s4-swap-core",
              title: "The Atrium & Dachuan Lane Core",
              chineseName: "晶融汇 / 大川巷",
              transitFromPath: "15m Metro back downtown",
              notes:
                "Stay central for BADMARKET slings, BASEMENT FG baggy nylon pants & indie cropped jackets.",
              image: "/itinerary/images/chengdu-taikooli.jpg",
              images: ["/itinerary/images/chengdu-taikooli.jpg"],
              category: "shopping",
            },
          ],
          nearbySpots: [
            {
              id: "d3-s4-n1",
              title: "Crying Center, 1807 & STAHOOD",
              chineseName: "哭喊中心 / 1807 / STAHOOD",
              transitFromPath: "Inside Dongjiao / Gear",
              notes: "1807CORP Bldg 32, RANDOMEVENT, ROARINGWILD & waxed-leather/rope slings.",
              image: "/itinerary/images/spot-regular-1.jpg",
              images: ["/itinerary/images/spot-regular-1.jpg"],
              category: "shopping",
            },
            {
              id: "d3-s4-n2",
              title: "The MixC: Decathlon & Kailas",
              chineseName: "万象城 迪卡侬 / 凯乐石",
              transitFromPath: "10m DiDi south / Gear",
              notes: "Decathlon B1 Quechua MH500 (~¥500–¥600), Kailas Rock Space Phase 2 B-101, FUGA & Carhartt WIP.",
              image: "/itinerary/images/chengdu-taikooli-3.jpg",
              images: ["/itinerary/images/chengdu-taikooli-3.jpg"],
              category: "shopping",
            },
            {
              id: "d3-s4-n2b",
              title: "Carhartt WIP & JINS (The MixC)",
              chineseName: "万象城 Carhartt / JINS",
              transitFromPath: "Inside The MixC / Shopping",
              notes: "Essentials & Payton ripstop slings at Carhartt WIP plus minimal Japanese frames at JINS.",
              image: "/itinerary/images/chengdu-taikooli.jpg",
              images: ["/itinerary/images/chengdu-taikooli.jpg"],
              category: "shopping",
            },
            {
              id: "d3-s4-n3",
              title: "Wangping St Coffee & Bakery",
              chineseName: "望平街 / IIRice",
              transitFromPath: "10m DiDi west / Food/Cafe",
              notes: "Roasted rice dirty lattes at IIRice, Chunfeng Bakery & riverside pastries en route west.",
              image: "/itinerary/images/spot-iirice-1.jpg",
              images: ["/itinerary/images/spot-iirice-1.jpg"],
              category: "cafe",
            },
          ],
        },
        {
          id: "d3-s5",
          timeSlot: "17:05–17:45",
          duration: "40m",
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
          swaps: [
            {
              id: "d3-s5-swap-yulin",
              title: "Yulin Market & Fanghua Street Walk",
              chineseName: "玉林菜市场 / 芳华街",
              transitFromPath: "8m DiDi south to Yulin",
              notes: "Skip the shrine for Yulin citrus stalls, vintage workwear & Scissors Potatoes.",
              image: "/itinerary/images/spot-yulin-potatoes-1.jpg",
              images: ["/itinerary/images/spot-yulin-potatoes-1.jpg"],
              category: "food",
            },
          ],
          nearbySpots: [
            {
              id: "d3-s5-n1",
              title: "Yulin Vintage Workwear Lanes",
              chineseName: "玉林北巷 / 芳华街复古店",
              transitFromPath: "8m DiDi south / Shopping",
              notes: "Play Vintage, Special By Side (墟), ROCKHOUSE & indie design boutiques.",
              image: "/itinerary/images/spot-nautilus-1.jpg",
              images: ["/itinerary/images/spot-nautilus-1.jpg"],
              category: "shopping",
            },
            {
              id: "d3-s5-n2",
              title: "Nautilus Co. Coffee",
              chineseName: "Nautilus Co. (玉林)",
              transitFromPath: "8m DiDi south / Cafe",
              notes: "Calm single-origin espresso bar tucked inside the Yulin residential lanes.",
              image: "/itinerary/images/saved-cafe-1.jpg",
              images: ["/itinerary/images/saved-cafe-1.jpg"],
              category: "cafe",
            },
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
            routeDetail: "Jinli to Shufengya Yun Opera (10m) or Taikoo Li (15m)",
            estMinutes: 15,
            estRmb: "¥15–20",
            shortInstruction: "Take DiDi (15 min) to Opera or Taikoo Li",
          },
          winterTip:
            "Lanterns switch on at ~18:15–18:30. Treat as a photogenic stroll plus sweet snacks; head either to 20:00 Sichuan Opera or downtown dinner.",
          image: "/itinerary/images/chengdu-jinli.jpg",
          images: [
            "/itinerary/images/chengdu-jinli.jpg",
            "/itinerary/images/chengdu-jinli-2.jpg",
            "/itinerary/images/chengdu-jinli-3.jpg",
          ],
          nearbySpots: [
            {
              id: "d3-s6-n1",
              title: "Halal Beef Skewers & Tangyou Guozi",
              chineseName: "锦里牛肉串 / 糖油果子",
              transitFromPath: "Inside Jinli / Food",
              notes: "Sweet fried rice dough balls & beef skewers (verify no pork).",
              image: "/itinerary/images/chengdu-sichuan-food-2.jpg",
              images: ["/itinerary/images/chengdu-sichuan-food-2.jpg"],
              category: "food",
            },
          ],
        },
        {
          id: "d3-s7",
          timeSlot: "19:30–21:30",
          duration: "2h 00m",
          title: "Shufengya Yun Opera (20:00) or Taikoo Li & Optical Pickup",
          chineseName: "蜀风雅韵 / IFS / 成都太古里",
          stepType: "food",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk back to Kaiman 51F & pack for train",
            estMinutes: 8,
            estRmb: "¥0",
          },
          winterTip:
            "Option A: Shufengya Yun Sichuan Opera at Culture Park (arrive 19:30 for 20:00 face-changing show, ~¥120–¥260). Option B: IFS 7F Panda, Mi Xun / Taikoo Li dinner, pickup photochromic glasses & pre-shipped watches at Kaiman 51F.",
          image: "/itinerary/images/chengdu-taikooli.jpg",
          images: [
            "/itinerary/images/chengdu-taikooli.jpg",
            "/itinerary/images/chengdu-taikooli-2.jpg",
            "/itinerary/images/chengdu-jinli-2.jpg",
          ],
          swaps: [
            {
              id: "d3-s7-swap-opera",
              title: "Shufengya Yun Sichuan Opera (20:00)",
              chineseName: "蜀风雅韵川剧变脸",
              transitFromPath: "10m DiDi from Jinli to Culture Park",
              notes:
                "Face-changing, fire-spitting & shadow puppets in a courtyard teahouse (~¥120–¥260; arrive 19:30).",
              image: "/itinerary/images/chengdu-jinli-2.jpg",
              images: ["/itinerary/images/chengdu-jinli-2.jpg"],
              category: "activity",
            },
            {
              id: "d3-s7-swap-taikooli",
              title: "Taikoo Li Dinner & Kowloon 4F–5F Final Run",
              chineseName: "太古里晚餐 / 九龙广场",
              transitFromPath: "15m DiDi back to Kaiman Core",
              notes:
                "Skip the opera for IFS 7F Panda, final Chunxi shopping, no-pork beef dinner & optical/watch pickup.",
              image: "/itinerary/images/chengdu-taikooli-2.jpg",
              images: ["/itinerary/images/chengdu-taikooli-2.jpg"],
              category: "food",
            },
          ],
          nearbySpots: [
            {
              id: "d3-s7-n1",
              title: "The Atrium (BADMARKET / BASEMENT FG)",
              chineseName: "晶融汇",
              transitFromPath: "6m walk / Shopping",
              notes: "Final stop before 22:00 close for unisex baggy nylon pants, slings & HARMAY.",
              image: "/itinerary/images/chengdu-taikooli.jpg",
              images: ["/itinerary/images/chengdu-taikooli.jpg"],
              category: "shopping",
            },
            {
              id: "d3-s7-n2",
              title: "Dachuan Lane Jackets & Silver",
              chineseName: "大川巷 / 水锦塘",
              transitFromPath: "5m walk / Shopping",
              notes: "Independent designer cropped boxy jackets, selvedge denim & handmade silver rings.",
              image: "/itinerary/images/spot-regular-2.jpg",
              images: ["/itinerary/images/spot-regular-2.jpg"],
              category: "shopping",
            },
            {
              id: "d3-s7-n3",
              title: "Anta ARENA / Pelliot / Kowloon 4F",
              chineseName: "春熙路户外及九龙广场",
              transitFromPath: "4m walk / Shopping",
              notes: "Last-chance outdoor waterproof shells, Li-Ning trail kicks & washed wide-leg denim.",
              image: "/itinerary/images/chengdu-taikooli-3.jpg",
              images: ["/itinerary/images/chengdu-taikooli-3.jpg"],
              category: "shopping",
            },
            {
              id: "d3-s7-n4",
              title: "IFS 7F Climbing Panda",
              chineseName: "IFS七楼爬墙熊猫",
              transitFromPath: "3m walk / Sight",
              notes: "Take the IFS elevator to 7F rooftop sculpture terrace for the panda photo.",
              image: "/itinerary/images/chengdu-taikooli.jpg",
              images: ["/itinerary/images/chengdu-taikooli.jpg"],
              category: "sight",
            },
            {
              id: "d3-s7-n5",
              title: "Glasses & Watch Desk Check",
              chineseName: "刺鸟眼镜 / 凯缦51楼前台",
              transitFromPath: "5m walk / Logistics",
              notes: "Collect finished photochromic glasses (or verify SF Express to CQ) & Taobao watch parcels at 51F.",
              image: "/itinerary/images/gen-kaiman-51f.jpg",
              images: ["/itinerary/images/gen-kaiman-51f.jpg"],
              category: "activity",
            },
            {
              id: "d3-s7-n6",
              title: "Taikoo Li Halal / No-Pork Hotpot",
              chineseName: "太古里清真牛肉火锅",
              transitFromPath: "5m walk / Food",
              notes: "Fresh sliced beef clear-broth hotpot or Sichuan beef noodles (no pork, no lard).",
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
          title: "Yulin North/4th Lane & Fanghua St (Vintage Loop)",
          chineseName: "玉林北巷 / 芳华街",
          transitFromPath: "Metro Line 8 to Fangcaojie",
          notes:
            "Play Vintage, Special By Side (墟), ROCKHOUSE, indie coffee & Fanghua Street neighborhood walk.",
          image: "/itinerary/images/spot-yulin-market-1.jpg",
          images: ["/itinerary/images/spot-yulin-market-1.jpg"],
        },
        {
          id: "d3-b2",
          title: "Maden Workwear (Qingyang Wanda Plaza)",
          chineseName: "马登工装 (青羊万达)",
          transitFromPath: "20m Metro/DiDi west from Kuanzhai",
          notes:
            "Heritage amekaji gear: 14–16oz raw selvedge denim (赤耳原牛) & boxy canvas/denim chore jackets (~¥150–¥400).",
          image: "/itinerary/images/chengdu-kuanzhai-3.jpg",
          images: ["/itinerary/images/chengdu-kuanzhai-3.jpg"],
        },
        {
          id: "d3-b3",
          title: "Wenshu Monastery & Vegetarian Tea",
          chineseName: "文殊院",
          transitFromPath: "15m Metro Line 1 from Tianfu Sq",
          notes: "Free, peaceful Buddhist temple with great vegetarian dining.",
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
          timeSlot: "10:30–17:30",
          duration: "7h 00m",
          title: "Slow Chongqing Checkout, Shibati / Raffles Stroll & Early Dinner",
          chineseName: "解放碑 / 十八梯 / 来福士广场",
          stepType: "free-time",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "DiDi",
            routeDetail:
              "Jiefangbei (S·island 43F) to Chongqing Jiangbei Airport (CKG)",
            estMinutes: 40,
            estRmb: "¥65",
          },
          winterTip:
            "Keep luggage stored at S·island (43F Xinhua International) for an unhurried Jiefangbei coffee and lunch before leaving for CKG around 17:45.",
          image: "/itinerary/images/chongqing-shibati.jpg",
          images: [
            "/itinerary/images/chongqing-shibati.jpg",
            "/itinerary/images/chongqing-jiefangbei.jpg",
          ],
        },
        {
          id: "d7-s2",
          timeSlot: "18:15–22:00",
          duration: "3h 45m",
          title: "Evening Flight: Chongqing (CKG) to Lijiang (LJG)",
          chineseName: "重庆江北机场 → 丽江三义机场",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Lijiang Airport (LJG) to Shuhe Ancient Town (~45m, ¥90–110)",
            estMinutes: 45,
            estRmb: "¥90–110",
          },
          winterTip:
            "Landing ~22:00 at LJG in chilly 2°C night air: wear your down jacket in carry-on and keep your hotel's Chinese name ready for DiDi.",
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
          title: "Late Check-In in Shuhe Ancient Town (TBD Hotel)",
          chineseName: "束河古镇入住",
          stepType: "hotel",
          halalStatus: "n/a",
          winterTip:
            "Action needed: replace the duplicate Chongqing booking with a Shuhe courtyard stay and message the host ahead about your ~22:45 late arrival.",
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
            "Confirm whether this 11-night China exit (Jan 12–23) runs under 30-day visa-free passport eligibility or L-visa, as 240h TWOV caps at Jan 22 23:59.",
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
      criticalNote: "Print PDF itinerary and verify 30d visa-free / entry paperwork before TFU arrival.",
      coverImage: "/itinerary/images/chengdu-hero.jpg",
    },
    {
      id: "bk-flt-2",
      category: "flight",
      item: "Kunming (KMG) to Krabi (KBV): ~13:00 dep / ~18:00–19:00 land",
      tripDate: "Sat Jan 23, 2027",
      bookByDate: "Confirm Flight & Visa",
      status: "alarm-required",
      bestPlatform: "Airline / Trip.com",
      estNok: "Booked / Check Dates",
      costBasis: "booked",
      criticalNote:
        "CRITICAL CHECK: Leaving China Sat Jan 23 (~13:00 KMG) after landing Jan 12 equals 11 nights (past Jan 22 23:59 240h TWOV limit). Confirm 30-day unilateral visa-free eligibility for your passport or obtain L-visa.",
      coverImage: "/itinerary/images/thailand-hero.jpg",
    },
    {
      id: "bk-flt-3",
      category: "flight",
      item: "Chongqing (CKG) to Lijiang (LJG): Evening flight (~22:00 landing)",
      tripDate: "Mon Jan 18, 2027",
      bookByDate: "Dec 15–20, 2026",
      status: "to-book",
      bestPlatform: "Trip.com",
      estNok: "650–1,050 NOK",
      costBasis: "per-person",
      criticalNote:
        "Check checked-baggage allowance closely and message Shuhe hotel about ~22:45 late arrival.",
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
      item: "China 3: Shuhe Ancient Town Hotel (TBD / Replace Duplicate CQ)",
      tripDate: "Mon Jan 18 – Thu Jan 21, 2027 (3n)",
      bookByDate: "Replace ASAP",
      status: "alarm-required",
      bestPlatform: "Trip.com",
      estNok: "400–850 NOK",
      costBasis: "per-room-night",
      criticalNote:
        "ACTION REQUIRED: Replace duplicate Chongqing reservation with a heated Shuhe Ancient Town stay and notify host of ~22:45 late arrival on Jan 18.",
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
      item: "Thailand 3: Ao Nang / Phuket Finale (Pending, 5n)",
      tripDate: "Wed Jan 27 – Mon Feb 1, 2027",
      bookByDate: "Dec 25, 2026",
      status: "to-book",
      bestPlatform: "Trip.com / Agoda",
      estNok: "TBD",
      costBasis: "per-room-night",
      criticalNote:
        "Decide night split between Ao Nang and Phuket before Feb 1 HKT return flight.",
      coverImage: "/itinerary/images/thailand-2.jpg",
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
      item: "Hong Ding Yan Hot Pot Show (12:30 Lunch or 18:30 Dinner)",
      tripDate: "Tue Jan 12, 2027",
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
      id: "bk-tkt-2",
      category: "ticket",
      item: "Dujiangyan Panda Valley (09:30–11:00 winter morning slot)",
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
      id: "alert-0",
      dayRef: "Day 12 (Sat Jan 23)",
      severity: "critical",
      title: "11 China Nights Exceeds 240h TWOV Limit (Jan 22 23:59)",
      detail:
        "Landing TFU Jan 12 and flying out of KMG on Sat Jan 23 gives 11 nights inside China. Under 240h TWOV (clock starting Jan 13 00:00), mandatory exit is Jan 22 23:59.",
      fixApplied:
        "Confirm 30-day unilateral visa-free eligibility for your passport (e.g. Norwegian passport covers 30 days) or obtain an L-visa before departure, or pull KMG exit back to Jan 22.",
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
      id: "alert-3",
      dayRef: "Day 1 (Tue Jan 12)",
      severity: "warning",
      title: "Day 1 Optical Turnaround & Hong Ding Yan vs. SKP Lights",
      detail:
        "Photochromic lenses often take 1–5 days, and Hong Ding Yan's 18:30 dinner show collides directly with SKP's 18:00 lights-on.",
      fixApplied:
        "Measure photochromic glasses at Ciniao/JINS at 17:00 on Day 1 (arrange SF Express 顺丰速运 to Chongqing if pickup misses Jan 15). Default 18:45 SKP + 20:00 Twin Towers, or swap into 18:30 Hong Ding Yan first and see lights afterward.",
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
        transitNote: "Boat transfer back to Krabi / Ao Nang on Wed Jan 27",
        tip: "Directly on Main East Beach; wear shorts and sandals Sunday morning for the shallow-water beach landing.",
      },
      {
        id: "th-3",
        dateRange: "Wed Jan 27 – Mon Feb 1",
        nights: "5n",
        location: "Ao Nang / Phuket",
        hotelName: "Not booked yet (Pending)",
        address: "Ao Nang / Phuket split before HKT return",
        status: "to-book",
        transitNote: "Phuket Airport (HKT) to Oslo (OSL) on Mon Feb 1",
        tip: "Pick split between Ao Nang beach base and Phuket Town / Patong / Kamala before Feb 1 flight.",
      },
    ],
    note: "Krabi Town and Koh Ngai hotels locked in; stock up on THB cash and 7-Eleven snacks in Krabi Town before Sunday's island boat.",
  },
};
