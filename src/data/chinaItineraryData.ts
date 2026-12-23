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
      baseLocation: "Chunxi Road / Taikoo Li",
      steps: [
        {
          id: "d1-s1",
          timeSlot: "13:55–15:00",
          duration: "1h 05m",
          title: "Land TFU & 30-Day Visa-Free Arrival",
          chineseName: "成都天府国际机场",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            shortInstruction: "DiDi (~1h) or Metro Line 18 Express to Kaiman 51F",
            routeDetail: "TFU to Chunxi Rd / Dacisi Rd (~¥160–200 DiDi, or Metro L18 -> L1 -> L2, ¥11–18)",
            estMinutes: 60,
            estRmb: "¥160–200",
          },
          winterTip:
            "Clear regular foreign passport lanes under China's 30-day visa-free rule (free NIA digital arrival card submitted ahead). Keep Kaiman address ready.",
          image: "/itinerary/images/chengdu-hero.jpg",
          images: ["/itinerary/images/chengdu-hero.jpg"],
        },
        {
          id: "d1-s2",
          timeSlot: "15:30–16:45",
          duration: "1h 15m",
          title: "Check-In & Reset at Kaiman 51F",
          chineseName: "凯缦·顶层高空酒店公寓(大慈寺路3号)",
          stepType: "hotel",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            shortInstruction: "Walk 8m into Chunxi Rd core",
            routeDetail: "51F Langyu Bldg to First City Bldg B 2505",
            estMinutes: 8,
            estRmb: "Free",
          },
          winterTip:
            "Reception sits on 51F, Unit 1, Langyu Building, No. 3 Dacisi Rd. Shower, unpack, and check front desk for any pre-shipped Chinese watch parcels.",
          image: "/itinerary/images/gen-kaiman-51f.jpg",
          images: ["/itinerary/images/gen-kaiman-51f.jpg", "/itinerary/images/chengdu-hotel-1.jpg"],
        },
        {
          id: "d1-s3",
          timeSlot: "16:50–18:30",
          duration: "1h 40m",
          title: "Ciniao Optical & Chunxi Outdoor",
          chineseName: "刺鸟眼镜(第一城B座2505) / 春熙路户外",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            shortInstruction: "Walk 6m to IFS 7F",
            routeDetail: "First City Bldg B to IFS / The Atrium",
            estMinutes: 6,
            estRmb: "Free",
          },
          winterTip:
            "Closes strictly at 20:00. Bring Oslo prescription + PD; ask for grey photochromic in-stock blanks (现片, Essilor Transitions Gen S or Zeiss PhotoFusion X) ready by Jan 14, or confirm SF Express (顺丰) to S·island Chongqing. Quick warm-up browse at Anta ARENA and Pelliot Outdoor.",
          notes:
            "Counter script: 你好，我的度数比较常规，想配一副灰色变色镜片（比如依视路全视线 Gen S 或蔡司焕色视界 X）。我1月15日离开成都，请问你们店里有我度数的现片吗？最晚1月14日前能不能拿到？可以当面扫码验真吗？ Scan sealed lens packets (片袋) in person.",
          image: "/itinerary/images/chengdu-taikooli-2.jpg",
          images: ["/itinerary/images/chengdu-taikooli-2.jpg", "/itinerary/images/chengdu-taikooli.jpg"],
          swaps: [
            {
              id: "d1-s3-swap-jins",
              title: "JINS (30m clear lenses / clip-ons only)",
              chineseName: "睛姿 JINS (太古里M015)",
              category: "shopping",
              transitFromPath: "4m walk",
              notes: "Use ONLY for 30-min clear lenses (from ¥399) or JINS SWITCH magnetic clip-ons. Skip JINS for photochromic (7–14 day order).",
              image: "/itinerary/images/chengdu-taikooli.jpg",
              images: ["/itinerary/images/chengdu-taikooli.jpg"],
            },
            {
              id: "d1-s3-swap-baodao",
              title: "Baodao & Jingyi Optical",
              chineseName: "宝岛眼镜 / 精益眼镜",
              category: "shopping",
              transitFromPath: "6m walk, North Chunxi Rd",
              notes: "Reliable backup opticians near Chunxi Rd; verify stock lens (现片) turnaround before ordering.",
              image: "/itinerary/images/chengdu-taikooli-3.jpg",
              images: ["/itinerary/images/chengdu-taikooli-3.jpg"],
            },
          ],
          nearbySpots: [
            {
              id: "d1-s3-n1",
              title: "Anta ARENA & Pelliot Outdoor",
              chineseName: "安踏冠军 / 伯希和 (金开百货)",
              category: "shopping",
              transitFromPath: "5m walk",
              notes: "Quiet-gorpcore waterproof shells, nylon pants, and trail shoes.",
              image: "/itinerary/images/chengdu-taikooli-2.jpg",
              images: ["/itinerary/images/chengdu-taikooli-2.jpg"],
            },
            {
              id: "d1-s3-n2",
              title: "Kowloon Plaza (4F–5F Menswear)",
              chineseName: "九龙广场4-5楼",
              category: "shopping",
              transitFromPath: "5m walk",
              notes: "Skip lower floors; head straight up to 4F–5F for affordable washed wide-leg denim and hoodies.",
              image: "/itinerary/images/chengdu-taikooli-3.jpg",
              images: ["/itinerary/images/chengdu-taikooli-3.jpg"],
            },
            {
              id: "d1-s3-n3",
              title: "Fang Suo Commune Bookstore",
              chineseName: "方所书店 (太古里B1)",
              category: "shopping",
              transitFromPath: "4m walk",
              notes: "Cavernous concrete underground bookstore and design objects under Taikoo Li.",
              image: "/itinerary/images/chengdu-zhongshuge.jpg",
              images: ["/itinerary/images/chengdu-zhongshuge.jpg"],
            },
          ],
        },
        {
          id: "d1-s4",
          timeSlot: "18:40–20:00",
          duration: "1h 20m",
          title: "Kaojiang Grilled Fish & Climbing Panda",
          chineseName: "烤匠麻辣烤鱼 (IFS 7楼 L707)",
          stepType: "food",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "Walk",
            shortInstruction: "Walk 12m south to Anshun Bridge",
            routeDetail: "IFS 7F south along Dongmen Bridge to Jin River",
            estMinutes: 12,
            estRmb: "Free",
          },
          winterTip:
            "Order mala or green-pepper sea bass, black tofu pudding, and cheese sweet potato. Confirm no pork, no lard (不要猪肉，不要猪油). Step onto IFS 7F rooftop for the Climbing Panda photo.",
          image: "/itinerary/images/chengdu-mapo-tofu.jpg",
          images: ["/itinerary/images/chengdu-mapo-tofu.jpg", "/itinerary/images/chengdu-taikooli.jpg"],
          swaps: [
            {
              id: "d1-s4-swap-sultan",
              title: "The Sultan Halal Turkish",
              chineseName: "苏坦土耳其餐吧 (太古里)",
              category: "food",
              transitFromPath: "4m walk, Taikoo Li",
              notes: "100% halal comfort backup right in Taikoo Li if you want zero spice after landing.",
              image: "/itinerary/images/chengdu-halal-lamb.jpg",
              images: ["/itinerary/images/chengdu-halal-lamb.jpg"],
            },
            {
              id: "d1-s4-swap-lanzhou",
              title: "Lanzhou Halal Beef Lamian",
              chineseName: "兰州拉面 (清真)",
              category: "food",
              transitFromPath: "3m walk",
              notes: "Fast, warming hand-pulled beef noodle soup (~¥18–25).",
              image: "/itinerary/images/saved-noodles-1.jpg",
              images: ["/itinerary/images/saved-noodles-1.jpg"],
            },
          ],
          nearbySpots: [
            {
              id: "d1-s4-n1",
              title: "Taikoo Li 3D Naked-Eye Screen",
              chineseName: "太古里3D大屏",
              category: "sight",
              transitFromPath: "3m walk",
              notes: "Giant corner LED installation best photographed after dark.",
              image: "/itinerary/images/chengdu-taikooli-3.jpg",
              images: ["/itinerary/images/chengdu-taikooli-3.jpg"],
            },
          ],
        },
        {
          id: "d1-s5",
          timeSlot: "20:15–21:30",
          duration: "1h 15m",
          title: "Anshun Covered Bridge & Jin River",
          chineseName: "安顺廊桥 / 锦江夜游",
          stepType: "sight",
          halalStatus: "n/a",
          winterTip:
            "Best illuminated 19:30–22:00. Calm evening riverside stroll and bridge reflection photos before heading back to Kaiman 51F.",
          image: "/itinerary/images/chengdu-jinli.jpg",
          images: ["/itinerary/images/chengdu-jinli.jpg", "/itinerary/images/chengdu-jinli-2.jpg"],
          nearbySpots: [
            {
              id: "d1-s5-n1",
              title: "Wangping Riverside Night Stroll",
              chineseName: "望平街滨河步道",
              category: "sight",
              transitFromPath: "10m walk north",
              notes: "Lantern-lit riverside walk lined with bakeries and quiet benches.",
              image: "/itinerary/images/spot-iirice-1.jpg",
              images: ["/itinerary/images/spot-iirice-1.jpg"],
            },
          ],
        },
      ],
      dayBackups: [
        {
          id: "d1-b1",
          title: "Wangping Riverside Evening Walk",
          chineseName: "望平街夜景",
          category: "sight",
          transitFromPath: "10m walk from hotel",
          notes: "Easy flat riverfront option if tired from travel.",
          image: "/itinerary/images/spot-iirice-1.jpg",
          images: ["/itinerary/images/spot-iirice-1.jpg"],
        },
      ],
    },
    {
      dayNumber: 2,
      date: "2027-01-13",
      weekdayLabel: "Wed Jan 13",
      regionId: "chengdu",
      headline: "Temple Tea, Streetwear, East Gear & Core Night",
      baseLocation: "Core to East Creative to Core Night",
      steps: [
        {
          id: "d2-s1",
          timeSlot: "09:30–10:30",
          duration: "1h 00m",
          title: "Daci Temple Tea & Tangba St Coffee",
          chineseName: "大慈寺茶舍 (大慈寺路23号) / 镗钯街",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            shortInstruction: "Walk 5m to The Atrium",
            routeDetail: "Tangba St south-east to No. 99 Dongda St",
            estMinutes: 5,
            estRmb: "Free",
          },
          winterTip:
            "Opens 08:00, just 2–3m from Kaiman. Red walls and calm morning gaiwan tea, then specialty coffee on Tangba St (Chuan Na Fang Hai or The Burrow Co).",
          image: "/itinerary/images/spot-chuan-na-1.jpg",
          images: ["/itinerary/images/spot-chuan-na-1.jpg", "/itinerary/images/chengdu-heming-tea.jpg"],
          swaps: [
            {
              id: "d2-s1-swap-mixun",
              title: "Mi Xun Teahouse (Plant-Based)",
              chineseName: "谧寻茶室 (太古里博舍)",
              category: "cafe",
              transitFromPath: "4m walk",
              notes: "100% plant-based courtyard tea room inside restored The Temple House.",
              image: "/itinerary/images/chengdu-heming-2.jpg",
              images: ["/itinerary/images/chengdu-heming-2.jpg"],
            },
          ],
          nearbySpots: [
            {
              id: "d2-s1-n1",
              title: "The Burrow Co Coffee",
              chineseName: "陋屋咖啡 (中道街159-38号)",
              category: "cafe",
              transitFromPath: "3m walk on Tangba St",
              notes: "Cozy independent pour-over counter tucked off Daci Temple.",
              image: "/itinerary/images/spot-chuan-na-2.jpg",
              images: ["/itinerary/images/spot-chuan-na-2.jpg"],
            },
            {
              id: "d2-s1-n2",
              title: "Mondoli Cafe (Butter Dirty)",
              chineseName: "Mondoli (天仙桥南路8号附10号)",
              category: "cafe",
              transitFromPath: "6m walk",
              notes: "Signature Butter Dirty coffee by day, relaxed cocktails at night.",
              image: "/itinerary/images/saved-cafe-1.jpg",
              images: ["/itinerary/images/saved-cafe-1.jpg"],
            },
          ],
        },
        {
          id: "d2-s2",
          timeSlot: "10:30–12:15",
          duration: "1h 45m",
          title: "The Atrium, Hidden Vintage & Dachuan Lane",
          chineseName: "晶融汇 / 太古里vintage / 大川巷",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            shortInstruction: "Walk 5m to Ma Wang Zi (drop bags 51F)",
            routeDetail: "Quick bag drop at Kaiman 51F, then walk to E. Kangshi St",
            estMinutes: 5,
            estRmb: "Free",
          },
          winterTip:
            "Hit BADMARKET, BASEMENT FG, and HARMAY at The Atrium; unmarked residential vintage courtyard next to IFS/niko and... (Lover Juice, Kevin Vintage, BAR APRIKO); then Dachuan Lane & Shuijingtang for boxy jackets and silver rings.",
          image: "/itinerary/images/chengdu-taikooli-3.jpg",
          images: ["/itinerary/images/chengdu-taikooli-3.jpg", "/itinerary/images/chengdu-taikooli-2.jpg"],
          nearbySpots: [
            {
              id: "d2-s2-n1",
              title: "Wangping Bakery Strip (IIRice / Chunfeng)",
              chineseName: "望平街面包街 (IIRice / 春风)",
              category: "cafe",
              transitFromPath: "8m walk east",
              notes: "Independent sourdough, croissants, and riverside espresso.",
              image: "/itinerary/images/spot-iirice-1.jpg",
              images: ["/itinerary/images/spot-iirice-1.jpg"],
            },
            {
              id: "d2-s2-n2",
              title: "BUTTERFUL & CREAMOROUS / CHAGEE",
              chineseName: "黄油与面包 / 霸王茶姬",
              category: "cafe",
              transitFromPath: "3m walk, Taikoo Li",
              notes: "Quick pastry or tea pick-me-up between stores.",
              image: "/itinerary/images/saved-bakery-1.jpg",
              images: ["/itinerary/images/saved-bakery-1.jpg"],
            },
          ],
        },
        {
          id: "d2-s3",
          timeSlot: "12:15–13:30",
          duration: "1h 15m",
          title: "Ma Wang Zi Michelin Sichuan Lunch",
          chineseName: "马旺子(东糠市街1号)",
          stepType: "food",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "DiDi",
            shortInstruction: "18m DiDi east to Dongjiao Memory",
            routeDetail: "E. Kangshi St to No. 4 Jianshe South Branch Rd (Metro L8 alternative)",
            estMinutes: 18,
            estRmb: "¥20–28",
          },
          winterTip:
            "Order Kung Pao Shrimp with Eggplant, Water-Boiled Fish/Beef, and Leshan Sweet-Skin Duck. Confirm strictly no pork, no lard (不要猪肉，不要猪油).",
          image: "/itinerary/images/chengdu-sichuan-food-3.jpg",
          images: ["/itinerary/images/chengdu-sichuan-food-3.jpg", "/itinerary/images/chengdu-mapo-tofu.jpg"],
        },
        {
          id: "d2-s4",
          timeSlot: "13:45–17:30",
          duration: "3h 45m",
          title: "Dongjiao Memory & The MixC Gear Loop",
          chineseName: "东郊记忆 / 成都万象城",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            shortInstruction: "18m DiDi back to Core (Triple Major)",
            routeDetail: "The MixC to Qinglian Shangjie No. 5–8",
            estMinutes: 18,
            estRmb: "¥20–25",
          },
          winterTip:
            "Dongjiao Memory: Crying Center, 1807 (Bldg 32), STAHOOD, coffee at OldSpeak Factory. 10m DiDi to The MixC: Decathlon B1 (MH500 shell/pants), Kailas Rock Space (Phase 2 B-101), Carhartt WIP, tea'stone.",
          image: "/itinerary/images/chengdu-taikooli.jpg",
          images: ["/itinerary/images/chengdu-taikooli.jpg", "/itinerary/images/chengdu-taikooli-2.jpg"],
          nearbySpots: [
            {
              id: "d2-s4-n1",
              title: "Soarin Cafe (Dongjiao Memory)",
              chineseName: "Soarin 咖啡 (东郊记忆)",
              category: "cafe",
              transitFromPath: "On-site",
              notes: "Minimal industrial coffee break inside the creative park.",
              image: "/itinerary/images/saved-cafe-2.jpg",
              images: ["/itinerary/images/saved-cafe-2.jpg"],
            },
          ],
        },
        {
          id: "d2-s5",
          timeSlot: "18:00–19:30",
          duration: "1h 30m",
          title: "Triple Major & Le Xiaotui Foot Spa",
          chineseName: "Triple Major (青莲上街5-8号) / 乐小腿功夫推拿",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            shortInstruction: "Walk 5m to Core night spots",
            routeDetail: "Silver Stone Plaza 6F to Taikoo Li / Zhongshamao St",
            estMinutes: 5,
            estRmb: "Free",
          },
          winterTip:
            "Triple Major (closes 20:00) for boxy independent menswear & mfpen stock. Unwind next with a 60m chili-herb hotpot foot soak and massage at Le Xiaotui (6F Silver Stone Plaza).",
          image: "/itinerary/images/chengdu-hero.jpg",
          images: ["/itinerary/images/chengdu-hero.jpg", "/itinerary/images/chengdu-taikooli-3.jpg"],
          swaps: [
            {
              id: "d2-s5-swap-dacheng",
              title: "Dacheng Jiangnan 8K Cinema Foot Spa",
              chineseName: "大诚江南 (春熙路青石桥北街51号2楼)",
              category: "activity",
              transitFromPath: "6m walk",
              notes: "Recliner 8K screen foot spa backup if Le Xiaotui has a wait.",
              image: "/itinerary/images/chengdu-hotel-1.jpg",
              images: ["/itinerary/images/chengdu-hotel-1.jpg"],
            },
          ],
        },
        {
          id: "d2-s6",
          timeSlot: "19:45–22:00",
          duration: "2h 15m",
          title: "Junky's Garage, Jazz Kissa & 21:00 Alarm",
          chineseName: "破烂车库 / 爵士酒吧 / 玉龙雪山抢票",
          stepType: "sight",
          halalStatus: "no-pork-ok",
          winterTip:
            "Grab casual no-pork dinner (The Sultan, Kaojiang, or Ma Wang Zi), then Junky's Garage upcycled cyberpunk bar + adjacent Japanese Jazz Kissa or Ralph's Bar. HARD ALARM 21:00 CST: book Jade Dragon Snow Mountain + Spruce Meadow (Wed Jan 20).",
          notes:
            "21:00 CST alarm on WeChat mini-program 丽江旅游集团 (or Trip.com proxy). Do not miss the exact 7-day release window.",
          image: "/itinerary/images/chengdu-jinli-2.jpg",
          images: ["/itinerary/images/chengdu-jinli-2.jpg", "/itinerary/images/chengdu-taikooli.jpg"],
          swaps: [
            {
              id: "d2-s6-swap-jah",
              title: "Jah Bar Live Indie Rock",
              chineseName: "家吧 (老南门大桥宏门街36-118号)",
              category: "activity",
              transitFromPath: "10m DiDi south",
              notes: "Intimate live indie music bar if skipping Taikoo Li bars.",
              image: "/itinerary/images/chengdu-jinli-3.jpg",
              images: ["/itinerary/images/chengdu-jinli-3.jpg"],
            },
          ],
        },
      ],
      dayBackups: [
        {
          id: "d2-b1",
          title: "Swap A: South Modern, Hong Ding Yan & SKP",
          chineseName: "源野 / 红鼎艳 / 天府双塔 / 成都SKP",
          category: "sight",
          transitFromPath: "16:00–21:45 (replaces Core evening)",
          notes: "REGULAR Dayuan Park (16:00–18:00) -> Hong Ding Yan dinner show (18:30, book Jan 2, no pork/lard) -> Twin Towers (20:30) -> SKP Tower of Vitality (20:55–21:45; shuts off sharply 22:00). Nearby: Tiexiang Temple Water St & Chen Jin Teahouse.",
          image: "/itinerary/images/gen-hongdingyan.jpg",
          images: ["/itinerary/images/gen-hongdingyan.jpg", "/itinerary/images/spot-chengdu-skp-1.jpg", "/itinerary/images/spot-regular-1.jpg"],
        },
        {
          id: "d2-b2",
          title: "Swap B: Dujiangyan Afternoon & Blue Tears",
          chineseName: "都江堰 / 南桥蓝眼泪",
          category: "sight",
          transitFromPath: "13:30–21:30 (replaces East loop)",
          notes: "Metro to Xipu -> train to Lidui Park (离堆公园站) -> Yangtianwo Plaza + Dujiangyan Irrigation (enter by 15:15, winter close 17:30, ¥80) -> South Bridge Blue Tears (18:30–20:00, free) -> 15m DiDi to Dujiangyan Station (都江堰站) for return.",
          image: "/itinerary/images/chengdu-dujiangyan-bridge.jpg",
          images: ["/itinerary/images/chengdu-dujiangyan-bridge.jpg", "/itinerary/images/chengdu-dujiangyan-2.jpg"],
        },
      ],
    },
    {
      dayNumber: 3,
      date: "2027-01-14",
      weekdayLabel: "Thu Jan 14",
      regionId: "chengdu",
      headline: "West Teahouse, Citang St, Halal & Yulin",
      baseLocation: "West Teahouse to Halal to Yulin",
      steps: [
        {
          id: "d3-s1",
          timeSlot: "08:45–11:45",
          duration: "3h 00m",
          title: "Heming Teahouse, Citang St & Kuanzhai",
          chineseName: "鹤鸣茶社 / 祠堂街艺术社区 / 宽窄巷子",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            shortInstruction: "Walk 10m to Qingyang Halal lunch",
            routeDetail: "Kuanzhai east to Xiyu St / Sangui Qianjie",
            estMinutes: 10,
            estRmb: "Free",
          },
          winterTip:
            "Arrive Heming before 09:00 for lakeside bamboo-chair gaiwan tea + optional ear cleaning (skip minced-meat dim sum). Walk straight to Citang Street (Cell Aging*, BUNKER, red-wall Patagonia, M Woods), then 25m pass through Kuanzhai Jingxiang lane.",
          image: "/itinerary/images/chengdu-heming-tea.jpg",
          images: ["/itinerary/images/chengdu-heming-tea.jpg", "/itinerary/images/chengdu-kuanzhai-2.jpg", "/itinerary/images/chengdu-kuanzhai-3.jpg"],
          swaps: [
            {
              id: "d3-s1-swap-wenshu",
              title: "Wenshu Monastery & Guangshenggong Tea",
              chineseName: "文殊院 / 广生宫茶社",
              category: "sight",
              transitFromPath: "Line 1 Exit K",
              notes: "Free historic monastery with calm red walls and courtyard tea.",
              image: "/itinerary/images/chengdu-heming-2.jpg",
              images: ["/itinerary/images/chengdu-heming-2.jpg"],
            },
            {
              id: "d3-s1-swap-museum",
              title: "Chengdu Museum (Rain Backup)",
              chineseName: "成都博物馆 (天府广场)",
              category: "sight",
              transitFromPath: "8m walk, Tianfu Sq",
              notes: "Top indoor rain backup with free Sanxingdui masks and shadow puppets.",
              image: "/itinerary/images/chengdu-zhongshuge-2.jpg",
              images: ["/itinerary/images/chengdu-zhongshuge-2.jpg"],
            },
          ],
          nearbySpots: [
            {
              id: "d3-s1-n1",
              title: "Charger Tea 2F Rooftop & Daqi Teahouse",
              chineseName: "Charger茶电 / 大旗茶馆",
              category: "cafe",
              transitFromPath: "On-site, Kuanzhai",
              notes: "No. 13 Zhai Alley rooftop tea or No. 72 Shuhua St old-school courtyard.",
              image: "/itinerary/images/chengdu-kuanzhai-2.jpg",
              images: ["/itinerary/images/chengdu-kuanzhai-2.jpg"],
            },
            {
              id: "d3-s1-n2",
              title: "Huanhua Xi Park Bamboo Walk",
              chineseName: "浣花溪公园",
              category: "sight",
              transitFromPath: "10m DiDi west",
              notes: "Calm bamboo grove lakeside path, ideal in light drizzle.",
              image: "/itinerary/images/saved-park-1.jpg",
              images: ["/itinerary/images/saved-park-1.jpg"],
            },
            {
              id: "d3-s1-n3",
              title: "Maden Workwear (Raw Denim)",
              chineseName: "马登工装 (青羊万达)",
              category: "shopping",
              transitFromPath: "15m DiDi west",
              notes: "Only if hunting 14–16oz raw selvedge denim & chore jackets (~¥150–400).",
              image: "/itinerary/images/chengdu-taikooli-3.jpg",
              images: ["/itinerary/images/chengdu-taikooli-3.jpg"],
            },
          ],
        },
        {
          id: "d3-s2",
          timeSlot: "12:00–13:15",
          duration: "1h 15m",
          title: "Qingyang Halal: Tianfanglou or Huangchengba",
          chineseName: "天方楼(西御街6-8号) / 皇城坝牛肉馆",
          stepType: "food",
          halalStatus: "halal-bonus",
          transitToNext: {
            mode: "Metro",
            shortInstruction: "20m Metro/DiDi to Yulin (Fangcaojie)",
            routeDetail: "Metro Line 8 to Fangcaojie Station",
            estMinutes: 20,
            estRmb: "¥3–18",
          },
          winterTip:
            "100% Halal lunch (zero pork/lard): roasted lamb chops & cumin lamb at Tianfanglou, OR steamed/braised beef & crisp beef pancakes at Huangchengba (No. 51 Sangui Qianjie).",
          image: "/itinerary/images/chengdu-halal-lamb.jpg",
          images: ["/itinerary/images/chengdu-halal-lamb.jpg", "/itinerary/images/chengdu-sichuan-food-2.jpg"],
          swaps: [
            {
              id: "d3-s2-swap-sanyang",
              title: "Laochengdu Sanyang Noodles (Beef/Veg)",
              chineseName: "老成都三样面",
              category: "food",
              transitFromPath: "8m walk north",
              notes: "Request beef or vegetable toppings only (不要猪肉，不要猪油).",
              image: "/itinerary/images/spot-sanyang-noodles-1.jpg",
              images: ["/itinerary/images/spot-sanyang-noodles-1.jpg"],
            },
          ],
        },
        {
          id: "d3-s3",
          timeSlot: "13:35–16:45",
          duration: "3h 10m",
          title: "Yulin Vintage, Market & Fanghua St",
          chineseName: "玉林北巷 / 玉林综合市场 / 芳华街",
          stepType: "free-time",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "DiDi",
            shortInstruction: "15m DiDi to Ciniao Optical (before 20:00)",
            routeDetail: "Yulin to First City Bldg B 2505, Chunxi Rd",
            estMinutes: 15,
            estRmb: "¥15–20",
          },
          winterTip:
            "Play Vintage, Special By Side (墟), ROCKHOUSE; Yulin Market (Yindou Shifu coffee + Scissors Potatoes — say 不要火腿肠 to skip sausage); Nautilus Co., Yinshuicun Coffee, or Yinshanxiuxing Teahouse.",
          image: "/itinerary/images/spot-nautilus-1.jpg",
          images: ["/itinerary/images/spot-nautilus-1.jpg", "/itinerary/images/spot-yulin-market-1.jpg", "/itinerary/images/spot-yulin-potatoes-1.jpg"],
          nearbySpots: [
            {
              id: "d3-s3-n1",
              title: "Wuhou Shrine Red-Wall Bamboo",
              chineseName: "武侯祠",
              category: "sight",
              transitFromPath: "8m walk north of Yulin",
              notes: "¥50 + passport. Quiet iconic crimson walls and bamboo lanes.",
              image: "/itinerary/images/chengdu-jinli-2.jpg",
              images: ["/itinerary/images/chengdu-jinli-2.jpg"],
            },
            {
              id: "d3-s3-n2",
              title: "Qingcheng Footprint 4K Cinema Spa",
              chineseName: "青橙足印 (玉林北路3号2楼)",
              category: "activity",
              transitFromPath: "3m walk",
              notes: "Cozy midday foot spa inside Yulin.",
              image: "/itinerary/images/chengdu-hotel-1.jpg",
              images: ["/itinerary/images/chengdu-hotel-1.jpg"],
            },
            {
              id: "d3-s3-n3",
              title: "Luke & Leia Egg Tarts / Polar Hub",
              chineseName: "零零挞 / Polar Hub",
              category: "cafe",
              transitFromPath: "4m walk",
              notes: "Warm snack stop along Fanghua St.",
              image: "/itinerary/images/saved-bakery-1.jpg",
              images: ["/itinerary/images/saved-bakery-1.jpg"],
            },
          ],
        },
        {
          id: "d3-s4",
          timeSlot: "17:00–19:00",
          duration: "2h 00m",
          title: "Optical Pickup, Parcels & Early Dinner",
          chineseName: "刺鸟眼镜取镜 / 凯缦51楼取包裹",
          stepType: "free-time",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "DiDi",
            shortInstruction: "15m DiDi to Shufengya Yun (19:30)",
            routeDetail: "Chunxi Rd to Culture Park, Qintai Rd",
            estMinutes: 15,
            estRmb: "¥15–20",
          },
          winterTip:
            "Hard cutoff: Ciniao Optical closes strictly at 20:00 (confirm SF Express tracking to S·island Chongqing if delayed). Collect watch parcels at Kaiman 51F, final Core sweep, early dinner (Ma Wang Zi 17:00, Kaojiang, or The Sultan).",
          image: "/itinerary/images/gen-kaiman-51f.jpg",
          images: ["/itinerary/images/gen-kaiman-51f.jpg", "/itinerary/images/chengdu-taikooli-2.jpg"],
        },
        {
          id: "d3-s5",
          timeSlot: "19:30–21:30",
          duration: "2h 00m",
          title: "Shufengya Yun Sichuan Opera",
          chineseName: "蜀风雅韵(琴台路文化公园)",
          stepType: "sight",
          halalStatus: "n/a",
          winterTip:
            "Arrive 19:30 for the 20:00 show (face-changing 变脸, fire-spitting, shadow puppets, courtyard tea, ~¥120–260). If Hong Ding Yan was done on Day 2, swap to FuFu Tang 24h spa or Junky's Garage.",
          image: "/itinerary/images/chengdu-jinli-2.jpg",
          images: ["/itinerary/images/chengdu-jinli-2.jpg", "/itinerary/images/chengdu-jinli-3.jpg"],
          swaps: [
            {
              id: "d3-s5-swap-fufu",
              title: "FuFu Tang 24-Hour All-Inclusive Spa",
              chineseName: "FuFu汤 (一环路北二段9号7栋B1)",
              category: "activity",
              transitFromPath: "18m DiDi north",
              notes: "~¥299 Mon–Thu for 18h: hot baths, steam rooms, nap pods, cinema beds, fruit/drinks, and M5 beef hotpot/seafood buffet. Book massage slot immediately upon entry.",
              image: "/itinerary/images/chengdu-hotel-1.jpg",
              images: ["/itinerary/images/chengdu-hotel-1.jpg"],
            },
          ],
        },
      ],
      dayBackups: [
        {
          id: "d3-b1",
          title: "Early Swap: Dujiangyan Panda Valley",
          chineseName: "熊猫谷 (都江堰)",
          category: "sight",
          transitFromPath: "07:30–13:00 (replaces West morning)",
          notes: "Online passport ticket ¥55 (no on-site window). Strictly Panda Valley (熊猫谷) — Dujiangyan Panda Base closed Apr 2026. Only trigger if skipping pandas at Chongqing Zoo.",
          image: "/itinerary/images/chengdu-panda-valley.jpg",
          images: ["/itinerary/images/chengdu-panda-valley.jpg", "/itinerary/images/chengdu-red-panda.jpg"],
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
      item: "Optional (Swap A only): Hong Ding Yan Show (Wed Jan 13, 18:30)",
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
