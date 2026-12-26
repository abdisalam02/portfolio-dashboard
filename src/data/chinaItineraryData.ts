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

export interface VideoPreview {
  platform: "youtube" | "tiktok";
  label: string;
  url: string;
  isSearch?: boolean;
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
  videoPreviews?: VideoPreview[];
  shotList?: string[];
  lookForNote?: string;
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
  videoPreviews?: VideoPreview[];
  shotList?: string[];
  lookForNote?: string;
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
  videoPreviews?: VideoPreview[];
  shotList?: string[];
  lookForNote?: string;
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
          image: "/itinerary/images/venues/chengdu/kaiman-top-floor-hotel/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/kaiman-top-floor-hotel/01.webp",
            "/itinerary/images/venues/chengdu/kaiman-top-floor-hotel/02.webp",
            "/itinerary/images/venues/chengdu/kaiman-top-floor-hotel/03.webp",
            "/itinerary/images/venues/chengdu/kaiman-top-floor-hotel/04.webp",
          ],
                  videoPreviews: [
            {
              "platform": "tiktok",
              "label": "TikTok: Kaiman 51F",
              "url": "https://www.tiktok.com/search?q=Kaiman%20hotel%20Chengdu%2051F%20Taikoo%20Li%20%E6%88%90%E9%83%BD%E5%87%AF%E7%BC%A6%E9%AB%98%E7%A9%BA%E9%85%92%E5%BA%97",
              "isSearch": true
            },
            {
              "platform": "youtube",
              "label": "Shorts: High-altitude stays",
              "url": "https://www.youtube.com/results?search_query=Chengdu%20high%20altitude%20hotel%20Taikoo%20Li%20%E6%88%90%E9%83%BD%E9%AB%98%E7%A9%BA%E9%85%92%E5%BA%97%E5%A4%AA%E5%8F%A4%E9%87%8C%20%23shorts",
              "isSearch": true
            }
          ],
          shotList: [
            "51F floor-to-ceiling twilight skyline view facing Taikoo Li & IFS.",
            "Minimalist warm-lit bedroom framing the window wall.",
            "Langyu Building lobby & elevator bank arrival context."
          ],
          lookForNote: "Confirm front-desk parcel storage for pre-shipped watches at check-in; skip street-level touts outside Langyu Bldg.",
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
          image: "/itinerary/images/venues/chengdu/tianfu-square-peoples-park-zone/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/tianfu-square-peoples-park-zone/01.webp",
            "/itinerary/images/venues/chengdu/tianfu-square-peoples-park-zone/02.webp",
            "/itinerary/images/venues/chengdu/tianfu-square-peoples-park-zone/03.webp",
            "/itinerary/images/venues/chengdu/tianfu-square-peoples-park-zone/04.webp",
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
          image: "/itinerary/images/venues/chongqing/s-island-high-altitude-hotel/01.webp",
          images: [
            "/itinerary/images/venues/chongqing/s-island-high-altitude-hotel/01.webp",
            "/itinerary/images/venues/chongqing/s-island-high-altitude-hotel/02.webp",
            "/itinerary/images/venues/chongqing/s-island-high-altitude-hotel/03.webp",
            "/itinerary/images/venues/chongqing/s-island-high-altitude-hotel/04.webp",
          ],
                  videoPreviews: [
            {
              "platform": "tiktok",
              "label": "TikTok: S·island 43F",
              "url": "https://www.tiktok.com/search?q=S%20island%20high%20altitude%20hotel%20Chongqing%20Jiefangbei%20%E9%87%8D%E5%BA%86S%20island%E9%AB%98%E7%A9%BA%E6%B1%9F%E6%99%AF%E9%85%92%E5%BA%97",
              "isSearch": true
            },
            {
              "platform": "youtube",
              "label": "Shorts: Jiefangbei high-rise",
              "url": "https://www.youtube.com/results?search_query=Chongqing%20high%20altitude%20river%20view%20hotel%20Jiefangbei%20%E9%87%8D%E5%BA%86%E8%A7%A3%E6%94%BE%E7%A2%91%E9%AB%98%E7%A9%BA%E9%85%92%E5%BA%97%20%23shorts",
              "isSearch": true
            }
          ],
          shotList: [
            "43F floor-to-ceiling night river and Jiefangbei skyline window view.",
            "High-rise lobby arrival inside Xinhua International, No. 27 Minquan Rd.",
            "Walkable street-level distance: 170m to Jiefangbei, 8m to Deyi World, 560m to Shibati."
          ],
          lookForNote: "Reception sits on 43F of Xinhua International. Confirm front-desk parcel holding for Jan 9–10 watch orders and any SF Express optical shipment from Chengdu.",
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
            "Booked 3-night Shuhe base (云南省丽江市古城区束河街道办事处龙泉居委会文明村宏法寺东南侧50米). TODO-VERIFY bookingRef/PNR. Message the host on Trip.com/WeChat about ~22:45 late arrival after 3U8011 lands at LJG (22:00) on Mon Jan 18.",
          status: "booked",
          image: "/itinerary/images/venues/yunnan/yunmiao-yijing-retreat/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/yunmiao-yijing-retreat/01.webp",
            "/itinerary/images/venues/yunnan/yunmiao-yijing-retreat/02.webp",
            "/itinerary/images/venues/yunnan/yunmiao-yijing-retreat/03.webp",
            "/itinerary/images/venues/yunnan/yunmiao-yijing-retreat/04.webp",
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Watch: Lijiang Old Town vs Shuhe (Lynxtour)",
              url: "https://www.youtube.com/watch?v=bEAdrRRdYK8",
              isSearch: false,
            },
            {
              platform: "youtube",
              label: "Watch: Lijiang Shuhe Ancient Town (Simon)",
              url: "https://www.youtube.com/watch?v=INrGOsJ5QrQ",
              isSearch: false,
            },
            {
              platform: "tiktok",
              label: "TikTok: Shuhe Snow Mountain Homestay",
              url: "https://www.tiktok.com/search?q=Shuhe%20Ancient%20Town%20snow%20mountain%20homestay%20%E4%B8%BD%E6%B1%9F%E6%9D%9F%E6%B2%B3%E5%8F%A4%E9%95%87%E9%9B%AA%E5%B1%B1%E6%B0%91%E5%AE%BF",
              isSearch: true,
            },
          ],
          shotList: [
            "Morning terrace or window view framing Jade Dragon Snow Mountain over Shuhe rooftops.",
            "Warm timber Naxi courtyard and sunlit guest room interior.",
            "Shuhe cobble lane entrance near Hongfa Temple and luggage cart arrival context.",
          ],
          lookForNote:
            "Message host before landing on 3U8011 (~22:45 arrival) for outer-gate luggage cart pickup; skip rolling suitcases over Shuhe cobbles yourself.",
        },
        {
          name: "Jijing Xilu Bieyuan (Starry Canyon Homestay)",
          chineseName: "极景西麓别院(虎跳峡店)",
          area: "No. 22, Hetaoyuan Village Group 1, Yongsheng Village, Hutiaoxia (~350m to Qiya/MoYe Cafe, cliff-road access)",
          vibeTags: [
            "Confirmed Stay",
            "Cliff-Road Access",
            "Canyon & Star Views",
          ],
          estNokPerRoomNight: "Booked",
          estNokPerPersonNight: "Confirmed",
          notes:
            "Confirmed Hetaoyuan Village stay (1n: Jan 21–22), reached via the scenic cliff road after Upper Tiger Leaping Gorge and Halfway Balcony (High Trail and Middle Gorge riverbed stairs are closed due to rockfalls). TODO-VERIFY bookingRef/PNR. Message host on Trip.com/WeChat for steep-lane luggage pickup.",
          status: "booked",
          image: "/itinerary/images/venues/yunnan/jijing-xilu-bieyuan/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/jijing-xilu-bieyuan/01.webp",
            "/itinerary/images/venues/yunnan/jijing-xilu-bieyuan/02.webp",
            "/itinerary/images/venues/yunnan/jijing-xilu-bieyuan/03.webp",
            "/itinerary/images/venues/yunnan/jijing-xilu-bieyuan/04.webp",
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Watch: TLG Canyon View Hotel (Sparkledjoy)",
              url: "https://www.youtube.com/watch?v=BUDxsHjv_4A",
              isSearch: false,
            },
            {
              platform: "youtube",
              label: "Shorts: Tiger Leaping Gorge Hotel",
              url: "https://www.youtube.com/results?search_query=Tiger+Leaping+Gorge+canyon+view+hotel+%E8%99%8E%E8%B7%B3%E5%B3%A1%E8%A7%82%E6%99%AF%E6%B0%91%E5%AE%BF+shorts",
              isSearch: true,
            },
            {
              platform: "tiktok",
              label: "TikTok: Jijing Xilu Bieyuan TLG",
              url: "https://www.tiktok.com/search?q=Jijing%20Xilu%20Bieyuan%20Tiger%20Leaping%20Gorge%20%E8%99%8E%E8%B7%B3%E5%B3%A1%E6%9E%81%E6%99%AF%E8%A5%BF%E9%BA%93%E5%88%AB%E9%99%A2",
              isSearch: true,
            },
          ],
          shotList: [
            "Floor-to-ceiling canyon window and balcony framing pink sunrise/sunset alpenglow on the snow cliffs.",
            "Minimalist warm-wood boutique bedroom and starlit night deck at Hetaoyuan Village.",
            "Simple homestay canyon dinner table (chicken pot, stir-fried beef, highland potatoes; no pork or lard).",
          ],
          lookForNote:
            "Message host on Trip.com/WeChat for steep-lane luggage pickup; eat dinner on-site since Hetaoyuan Village dining is limited at night.",
        },
        {
          name: "Atour X Hotel Kunming Old Street Wuyi Road",
          chineseName: "亚朵X酒店(昆明老街五一路店)",
          area: "No. 96 Dongfeng West Rd, Wuhua (200m to Wuyi Rd Metro Exit C, steps from Old Street & Shuncheng St)",
          vibeTags: ["Confirmed Stay", "24h Desk + Free Laundry", "Halal Street Steps"],
          estNokPerRoomNight: "Booked",
          estNokPerPersonNight: "Confirmed",
          notes:
            "Confirmed 24-hour check-in with free guest laundry (great reset before Thailand), 15m from Kunming Railway Station, and steps from Shuncheng Halal Street. TODO-VERIFY bookingRef/PNR. Entrance sits on the side of a commercial building.",
          status: "booked",
          image: "/itinerary/images/venues/yunnan/atour-x-kunming-wuyi/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/atour-x-kunming-wuyi/01.webp",
            "/itinerary/images/venues/yunnan/atour-x-kunming-wuyi/02.webp",
            "/itinerary/images/venues/yunnan/atour-x-kunming-wuyi/03.webp",
            "/itinerary/images/venues/yunnan/atour-x-kunming-wuyi/04.webp",
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Shorts: Atour Hotel China Laundry",
              url: "https://www.youtube.com/results?search_query=Atour+Hotel+China+laundry+room+review+%E4%BA%9A%E6%9C%B5%E9%85%92%E5%BA%97%E6%B4%97%E8%A1%A3%E6%88%BF+shorts",
              isSearch: true,
            },
            {
              platform: "tiktok",
              label: "TikTok: Atour X Kunming Old Street",
              url: "https://www.tiktok.com/search?q=Atour%20X%20Hotel%20Kunming%20Old%20Street%20Wuyi%20Road%20%E6%98%86%E6%98%8E%E4%BA%9A%E6%9C%B5X%E9%85%92%E5%BA%97%E8%80%81%E8%A1%97%E4%BA%94%E4%B8%80%E8%B7%AF",
              isSearch: true,
            },
          ],
          shotList: [
            "Clean modern Atour X guest room and warm timber reading-lounge lobby.",
            "24-hour complimentary self-service laundry room (washer plus dryer pre-Thailand reset).",
            "Commercial building side entrance steps from Wuyi Rd Metro Exit C and Shuncheng St.",
          ],
          lookForNote:
            "Use the free laundry immediately on Friday evening so summer clothes are dry for Saturday flight; entrance sits on the side of the building.",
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
          image: "/itinerary/images/venues/chengdu/kaiman-top-floor-hotel/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/kaiman-top-floor-hotel/01.webp",
            "/itinerary/images/venues/chengdu/kaiman-top-floor-hotel/02.webp",
            "/itinerary/images/venues/chengdu/kaiman-top-floor-hotel/03.webp",
            "/itinerary/images/venues/chengdu/kaiman-top-floor-hotel/04.webp",
          ],
                  videoPreviews: [
            {
              "platform": "tiktok",
              "label": "TikTok: Kaiman 51F",
              "url": "https://www.tiktok.com/search?q=Kaiman%20hotel%20Chengdu%2051F%20Taikoo%20Li%20%E6%88%90%E9%83%BD%E5%87%AF%E7%BC%A6%E9%AB%98%E7%A9%BA%E9%85%92%E5%BA%97",
              "isSearch": true
            },
            {
              "platform": "youtube",
              "label": "Shorts: High-altitude stays",
              "url": "https://www.youtube.com/results?search_query=Chengdu%20high%20altitude%20hotel%20Taikoo%20Li%20%E6%88%90%E9%83%BD%E9%AB%98%E7%A9%BA%E9%85%92%E5%BA%97%E5%A4%AA%E5%8F%A4%E9%87%8C%20%23shorts",
              "isSearch": true
            }
          ],
          shotList: [
            "51F floor-to-ceiling twilight skyline view facing Taikoo Li & IFS.",
            "Minimalist warm-lit bedroom framing the window wall.",
            "Langyu Building lobby & elevator bank arrival context."
          ],
          lookForNote: "Confirm front-desk parcel storage for pre-shipped watches at check-in; skip street-level touts outside Langyu Bldg.",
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
          image: "/itinerary/images/venues/chengdu/ciniao-optical/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/ciniao-optical/01.webp",
            "/itinerary/images/venues/chengdu/ciniao-optical/02.webp",
            "/itinerary/images/venues/chengdu/ciniao-optical/03.webp",
            "/itinerary/images/venues/chengdu/ciniao-optical/04.webp",
          ],
          swaps: [
            {
              id: "d1-s3-swap-jins",
              title: "JINS (30m clear lenses / clip-ons only)",
              chineseName: "睛姿 JINS (太古里M015)",
              category: "shopping",
              transitFromPath: "4m walk",
              notes: "Use ONLY for 30-min clear lenses (from ¥399) or JINS SWITCH magnetic clip-ons. Skip JINS for photochromic (7–14 day order).",
              image: "/itinerary/images/venues/chengdu/jins-taikoo-li/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/jins-taikoo-li/01.webp",
                "/itinerary/images/venues/chengdu/jins-taikoo-li/02.webp",
                "/itinerary/images/venues/chengdu/jins-taikoo-li/03.webp",
                "/itinerary/images/venues/chengdu/jins-taikoo-li/04.webp",
              ],
                          videoPreviews: [
                {
                  "platform": "tiktok",
                  "label": "TikTok: JINS Taikoo Li",
                  "url": "https://www.tiktok.com/search?q=JINS%20Chengdu%20Taikoo%20Li%20glasses%20%E6%88%90%E9%83%BD%E5%A4%AA%E5%8F%A4%E9%87%8CJINS%E9%85%8D%E9%95%9C",
                  "isSearch": true
                },
                {
                  "platform": "youtube",
                  "label": "Shorts: JINS SWITCH",
                  "url": "https://www.youtube.com/results?search_query=JINS%20Switch%20glasses%20China%20optical%20%E7%9D%9B%E5%A7%BF%E7%A3%81%E5%90%B8%E5%A2%A8%E9%95%9C%20%23shorts",
                  "isSearch": true
                }
              ],
              shotList: [
                "Minimalist wood display tables with JINS SWITCH frames + magnetic clip-ons.",
                "Clean in-store lens edging bar & bright Taikoo Li courtyard storefront.",
                "Baodao Optical clinical refraction counter & branded lens display."
              ],
              lookForNote: "Skip JINS for photochromic (7–14 day special order); use only for 30-min clear lenses (from ¥399) or JINS SWITCH magnetic clip-ons.",
},
            {
              id: "d1-s3-swap-baodao",
              title: "Baodao & Jingyi Optical",
              chineseName: "宝岛眼镜 / 精益眼镜",
              category: "shopping",
              transitFromPath: "6m walk, North Chunxi Rd",
              notes: "Reliable backup opticians near Chunxi Rd; verify stock lens (现片) turnaround before ordering.",
              image: "/itinerary/images/venues/chengdu/baodao-jingyi-optical/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/baodao-jingyi-optical/01.webp",
                "/itinerary/images/venues/chengdu/baodao-jingyi-optical/02.webp",
                "/itinerary/images/venues/chengdu/baodao-jingyi-optical/03.webp",
                "/itinerary/images/venues/chengdu/baodao-jingyi-optical/04.webp",
              ],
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
              image: "/itinerary/images/venues/chengdu/anta-arena-pelliot-chunxi/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/anta-arena-pelliot-chunxi/01.webp",
                "/itinerary/images/venues/chengdu/anta-arena-pelliot-chunxi/02.webp",
                "/itinerary/images/venues/chengdu/anta-arena-pelliot-chunxi/03.webp",
                "/itinerary/images/venues/chengdu/anta-arena-pelliot-chunxi/04.webp",
              ],
                          videoPreviews: [
                {
                  "platform": "youtube",
                  "label": "Shorts: Anta & Pelliot",
                  "url": "https://www.youtube.com/results?search_query=Chengdu%20Chunxi%20Road%20shopping%20Anta%20Pelliot%20%E6%98%A5%E7%86%99%E8%B7%AF%E6%88%B7%E5%A4%96%E4%B9%9D%E9%BE%99%E5%B9%BF%E5%9C%BA%20%23shorts",
                  "isSearch": true
                },
                {
                  "platform": "tiktok",
                  "label": "TikTok: Chunxi outdoor",
                  "url": "https://www.tiktok.com/search?q=Chengdu%20Anta%20ARENA%20Pelliot%20gorpcore%20shopping",
                  "isSearch": true
                }
              ],
              shotList: [
                "Gorpcore technical shells, windbreakers & trail packs on Anta ARENA / Pelliot racks.",
                "Waterproof 3L–7L slings & lightweight nylon hiking pants.",
                "Multi-story neon Chunxi pedestrian street facade."
              ],
              lookForNote: "Try on shells over a hoodie since Chinese sizing often runs 1 size slim.",
},
            {
              id: "d1-s3-n2",
              title: "Kowloon Plaza (4F–5F Menswear)",
              chineseName: "九龙广场4-5楼",
              category: "shopping",
              transitFromPath: "5m walk",
              notes: "Skip lower floors; head straight up to 4F–5F for affordable washed wide-leg denim and hoodies.",
              image: "/itinerary/images/venues/chengdu/chunxi-outdoor-kowloon-plaza/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/chunxi-outdoor-kowloon-plaza/01.webp",
                "/itinerary/images/venues/chengdu/chunxi-outdoor-kowloon-plaza/02.webp",
                "/itinerary/images/venues/chengdu/chunxi-outdoor-kowloon-plaza/03.webp",
                "/itinerary/images/venues/chengdu/chunxi-outdoor-kowloon-plaza/04.webp",
              ],
                          videoPreviews: [
                {
                  "platform": "tiktok",
                  "label": "TikTok: Kowloon Plaza",
                  "url": "https://www.tiktok.com/search?q=Chengdu%20Kowloon%20Plaza%20menswear%20shopping%20%E6%88%90%E9%83%BD%E4%B9%9D%E9%BE%99%E5%B9%BF%E5%9C%BA%E7%94%B7%E8%A3%85",
                  "isSearch": true
                },
                {
                  "platform": "youtube",
                  "label": "Shorts: Kowloon 4F–5F",
                  "url": "https://www.youtube.com/results?search_query=Chengdu%20Kowloon%20Plaza%20menswear%20shopping%20%E6%88%90%E9%83%BD%E4%B9%9D%E9%BE%99%E5%B9%BF%E5%9C%BA%E7%94%B7%E8%A3%85%20%23shorts",
                  "isSearch": true
                }
              ],
              shotList: [
                "Dense 4F–5F menswear stalls with boxy hoodies, cargos & wide denim.",
                "Washed vintage-style tees, zip hoodies & workwear jackets on open racks.",
                "Kowloon Plaza multi-story facade off Chunxi Rd."
              ],
              lookForNote: "Go straight to 4F–5F at Kowloon Plaza for menswear; skip lower floors.",
},
            {
              id: "d1-s3-n3",
              title: "Fang Suo Commune Bookstore",
              chineseName: "方所书店 (太古里B1)",
              category: "shopping",
              transitFromPath: "4m walk",
              notes: "Cavernous concrete underground bookstore and design objects under Taikoo Li.",
              image: "/itinerary/images/venues/chengdu/fang-suo-commune/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/fang-suo-commune/01.webp",
                "/itinerary/images/venues/chengdu/fang-suo-commune/02.webp",
                "/itinerary/images/venues/chengdu/fang-suo-commune/03.webp",
                "/itinerary/images/venues/chengdu/fang-suo-commune/04.webp",
              ],
            },
          ],
                  videoPreviews: [
            {
              "platform": "tiktok",
              "label": "TikTok: Ciniao Optical",
              "url": "https://www.tiktok.com/search?q=Ciniao%20Optical%20Chengdu%20glasses%20%E6%88%90%E9%83%BD%E5%88%BA%E9%B8%9F%E7%9C%BC%E9%95%9C%E9%85%8D%E9%95%9C",
              "isSearch": true
            },
            {
              "platform": "youtube",
              "label": "Shorts: Upstairs optical",
              "url": "https://www.youtube.com/results?search_query=Chengdu%20upstairs%20optical%20shop%20glasses%20%E6%88%90%E9%83%BD%E5%86%99%E5%AD%97%E6%A5%BC%E7%9C%BC%E9%95%9C%E5%BA%97%E5%88%BA%E9%B8%9F%20%23shorts",
              "isSearch": true
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Kowloon Plaza",
              "url": "https://www.tiktok.com/search?q=Chengdu%20Kowloon%20Plaza%20menswear%20shopping%20%E6%88%90%E9%83%BD%E4%B9%9D%E9%BE%99%E5%B9%BF%E5%9C%BA%E7%94%B7%E8%A3%85",
              "isSearch": true
            }
          ],
          shotList: [
            "Upstairs optical studio wall racks (500+ titanium, acetate & thin-rim frames).",
            "Refraction room & Zeiss/Essilor sealed lens packet (片袋) verification.",
            "Anta ARENA / Pelliot gorpcore shells & First City Bldg B 25F studio entrance."
          ],
          lookForNote: "Closes strictly at 20:00. Bring Oslo prescription + PD, ask for grey 现片 ready by Jan 14, and confirm SF Express (顺丰) backup to S·island Chongqing.",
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
          image: "/itinerary/images/venues/chengdu/kaojiang-grilled-fish-ifs/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/kaojiang-grilled-fish-ifs/01.webp",
            "/itinerary/images/venues/chengdu/kaojiang-grilled-fish-ifs/02.webp",
            "/itinerary/images/venues/chengdu/kaojiang-grilled-fish-ifs/03.webp",
            "/itinerary/images/venues/chengdu/kaojiang-grilled-fish-ifs/04.webp",
          ],
          swaps: [
            {
              id: "d1-s4-swap-sultan",
              title: "The Sultan Halal Turkish",
              chineseName: "苏坦土耳其餐吧 (太古里)",
              category: "food",
              transitFromPath: "4m walk, Taikoo Li",
              notes: "100% halal comfort backup right in Taikoo Li if you want zero spice after landing.",
              image: "/itinerary/images/venues/chengdu/the-sultan-turkish/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/the-sultan-turkish/01.webp",
                "/itinerary/images/venues/chengdu/the-sultan-turkish/02.webp",
                "/itinerary/images/venues/chengdu/the-sultan-turkish/03.webp",
                "/itinerary/images/venues/chengdu/the-sultan-turkish/04.webp",
              ],
                          videoPreviews: [
                {
                  "platform": "tiktok",
                  "label": "TikTok: The Sultan Halal",
                  "url": "https://www.tiktok.com/search?q=The%20Sultan%20Turkish%20restaurant%20Chengdu%20Taikoo%20Li%20%E6%88%90%E9%83%BD%E8%8B%8F%E5%9D%A6%E5%9C%9F%E8%80%B3%E5%85%B6%E9%A4%90%E5%8E%85",
                  "isSearch": true
                },
                {
                  "platform": "youtube",
                  "label": "Shorts: The Sultan Chengdu",
                  "url": "https://www.youtube.com/results?search_query=The%20Sultan%20halal%20restaurant%20Chengdu%20%E6%88%90%E9%83%BD%E5%A4%AA%E5%8F%A4%E9%87%8C%E6%B8%85%E7%9C%9F%E9%A4%90%E5%8E%85%E8%8B%8F%E5%9D%A6%20%23shorts",
                  "isSearch": true
                }
              ],
              shotList: [
                "Sizzling charcoal-grilled lamb & beef Adana kebab platter with charred peppers.",
                "Warm blistered balloon flatbread with hummus & baba ganoush mezze.",
                "Lantern-lit patterned booth interior overlooking Taikoo Li rooftops."
              ],
              lookForNote: "100% halal safe harbor steps from Kaiman if Sichuan spice fatigue hits; request a terrace or window table in the evening.",
},
            {
              id: "d1-s4-swap-lanzhou",
              title: "Lanzhou Halal Beef Lamian",
              chineseName: "兰州拉面 (清真)",
              category: "food",
              transitFromPath: "3m walk",
              notes: "Fast, warming hand-pulled beef noodle soup (~¥18–25).",
              image: "/itinerary/images/venues/chengdu/lanzhou-halal-lamian/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/lanzhou-halal-lamian/01.webp",
                "/itinerary/images/venues/chengdu/lanzhou-halal-lamian/02.webp",
                "/itinerary/images/venues/chengdu/lanzhou-halal-lamian/03.webp",
                "/itinerary/images/venues/chengdu/lanzhou-halal-lamian/04.webp",
              ],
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
              image: "/itinerary/images/venues/chengdu/taikoo-li-3d-screen/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/taikoo-li-3d-screen/01.webp",
                "/itinerary/images/venues/chengdu/taikoo-li-3d-screen/02.webp",
                "/itinerary/images/venues/chengdu/taikoo-li-3d-screen/03.webp",
                "/itinerary/images/venues/chengdu/taikoo-li-3d-screen/04.webp",
              ],
            },
          ],
                  videoPreviews: [
            {
              "platform": "youtube",
              "label": "Watch: Kaojiang (Glen & Jessie)",
              "url": "https://www.youtube.com/watch?v=4PKab2ng-LY",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Spicy Kaoyu (Tora's World)",
              "url": "https://www.youtube.com/watch?v=_bKNRv_sfb8",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Kaojiang IFS",
              "url": "https://www.tiktok.com/search?q=Kaojiang%20grilled%20fish%20Chengdu%20IFS%20%E6%88%90%E9%83%BD%E7%83%A4%E5%8C%A0%E9%BA%BB%E8%BE%A3%E7%83%A4%E9%B1%BC",
              "isSearch": true
            }
          ],
          shotList: [
            "Bubbling whole grilled sea bass in green-pepper (青花椒) or mala broth with black tofu pudding (黑豆花).",
            "Caramelized cheese sweet potato (芝士烤红薯) side dish.",
            "Dark brick-and-neon dining room with cat motif & lively booth seating."
          ],
          lookForNote: "Order green-pepper (青花椒) or mala sea bass with black tofu pudding (pork-free). Dodge peak 19:00 queues via an early online ticket or The Atrium 3F branch.",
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
          image: "/itinerary/images/venues/chengdu/anshun-covered-bridge/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/anshun-covered-bridge/01.webp",
            "/itinerary/images/venues/chengdu/anshun-covered-bridge/02.webp",
            "/itinerary/images/venues/chengdu/anshun-covered-bridge/03.webp",
            "/itinerary/images/venues/chengdu/anshun-covered-bridge/04.webp",
          ],
          nearbySpots: [
            {
              id: "d1-s5-n1",
              title: "Wangping Riverside Night Stroll",
              chineseName: "望平街滨河步道",
              category: "sight",
              transitFromPath: "10m walk north",
              notes: "Lantern-lit riverside walk lined with bakeries and quiet benches.",
              image: "/itinerary/images/venues/chengdu/wangping-riverside/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/wangping-riverside/01.webp",
                "/itinerary/images/venues/chengdu/wangping-riverside/02.webp",
                "/itinerary/images/venues/chengdu/wangping-riverside/03.webp",
                "/itinerary/images/venues/chengdu/wangping-riverside/04.webp",
              ],
            },
          ],
                  videoPreviews: [
            {
              "platform": "youtube",
              "label": "Watch: Anshun Night (Harivox17)",
              "url": "https://www.youtube.com/watch?v=ylpbTc_cHaU",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Anshun Night (ChinaWalaVlog)",
              "url": "https://www.youtube.com/watch?v=5TmHZsqUIbM",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Anshun Bridge",
              "url": "https://www.tiktok.com/search?q=Anshun%20Covered%20Bridge%20Chengdu%20night%20%E6%88%90%E9%83%BD%E5%AE%89%E9%A1%BA%E5%BB%8A%E6%A1%A5%E5%A4%9C%E6%99%AF",
              "isSearch": true
            }
          ],
          shotList: [
            "Blue-hour wide shot from Jin River south bank capturing golden bridge reflections (19:30–21:30).",
            "Close-up of carved Qing-style upturned eaves & warm red lanterns.",
            "Calm riverside promenade walk from Dongmen Bridge toward the bridge."
          ],
          lookForNote: "Shoot from the downstream riverbank walkway for full reflection symmetry; skip paying for the overpriced bridge restaurant inside.",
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
          image: "/itinerary/images/venues/chengdu/wangping-riverside/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/wangping-riverside/01.webp",
            "/itinerary/images/venues/chengdu/wangping-riverside/02.webp",
            "/itinerary/images/venues/chengdu/wangping-riverside/03.webp",
            "/itinerary/images/venues/chengdu/wangping-riverside/04.webp",
          ],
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
          image: "/itinerary/images/venues/chengdu/daci-temple-tea/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/daci-temple-tea/01.webp",
            "/itinerary/images/venues/chengdu/daci-temple-tea/02.webp",
            "/itinerary/images/venues/chengdu/daci-temple-tea/03.webp",
            "/itinerary/images/venues/chengdu/daci-temple-tea/04.webp",
          ],
          swaps: [
            {
              id: "d2-s1-swap-mixun",
              title: "Mi Xun Teahouse (Plant-Based)",
              chineseName: "谧寻茶室 (太古里博舍)",
              category: "cafe",
              transitFromPath: "4m walk",
              notes: "100% plant-based courtyard tea room inside restored The Temple House.",
              image: "/itinerary/images/venues/chengdu/mi-xun-teahouse/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/mi-xun-teahouse/01.webp",
                "/itinerary/images/venues/chengdu/mi-xun-teahouse/02.webp",
                "/itinerary/images/venues/chengdu/mi-xun-teahouse/03.webp",
                "/itinerary/images/venues/chengdu/mi-xun-teahouse/04.webp",
              ],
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
              image: "/itinerary/images/venues/chengdu/the-burrow-co-coffee/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/the-burrow-co-coffee/01.webp",
                "/itinerary/images/venues/chengdu/the-burrow-co-coffee/02.webp",
                "/itinerary/images/venues/chengdu/the-burrow-co-coffee/03.webp",
                "/itinerary/images/venues/chengdu/the-burrow-co-coffee/04.webp",
              ],
                          videoPreviews: [
                {
                  "platform": "youtube",
                  "label": "Watch: Chengdu Cafes Ep 1 (SG Nomad)",
                  "url": "https://www.youtube.com/watch?v=VSQeQBVGVa4",
                  "isSearch": false
                },
                {
                  "platform": "tiktok",
                  "label": "TikTok: Tangba St cafes",
                  "url": "https://www.tiktok.com/search?q=Chengdu%20Tangba%20Street%20cafes%20Mondoli%20%E6%88%90%E9%83%BD%E9%95%97%E9%92%AF%E8%A1%97%E5%92%96%E5%95%A1%E9%A6%86",
                  "isSearch": true
                }
              ],
              shotList: [
                "Specialty pour-over brewed in moody dark-wood & minimalist concrete interior.",
                "Compact counter seating tucked off Tangba / Zhongdao St.",
                "Leafy low-rise alleyway storefront view at mid-morning."
              ],
              lookForNote: "Chuan Na Fang Hai & The Burrow Co sit steps apart on Zhongdao St.",
},
            {
              id: "d2-s1-n2",
              title: "Mondoli Cafe (Butter Dirty)",
              chineseName: "Mondoli (天仙桥南路8号附10号)",
              category: "cafe",
              transitFromPath: "6m walk",
              notes: "Signature Butter Dirty coffee by day, relaxed cocktails at night.",
              image: "/itinerary/images/venues/chengdu/mondoli-cafe/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/mondoli-cafe/01.webp",
                "/itinerary/images/venues/chengdu/mondoli-cafe/02.webp",
                "/itinerary/images/venues/chengdu/mondoli-cafe/03.webp",
                "/itinerary/images/venues/chengdu/mondoli-cafe/04.webp",
              ],
                          videoPreviews: [
                {
                  "platform": "youtube",
                  "label": "Watch: Mondoli Preview (SG Nomad)",
                  "url": "https://www.youtube.com/watch?v=X1ueL3mrfyk",
                  "isSearch": false
                },
                {
                  "platform": "tiktok",
                  "label": "TikTok: Mondoli Chengdu",
                  "url": "https://www.tiktok.com/search?q=Mondoli%20cafe%20Chengdu%20Butter%20Dirty%20%E6%88%90%E9%83%BDMondoli%E5%92%96%E5%95%A1",
                  "isSearch": true
                }
              ],
              shotList: [
                "Signature Butter Dirty espresso in amber-lit bar setting.",
                "Antique curios & warm wood interior at 天仙桥南路8号附10号.",
                "Quiet Tangba-adjacent corner storefront."
              ],
              lookForNote: "Hit Mondoli after 13:00 for Butter Dirty espresso or relaxed evening drinks.",
},
          ],
                  videoPreviews: [
            {
              "platform": "youtube",
              "label": "Watch: Daci Tea House (Sam City Life)",
              "url": "https://www.youtube.com/watch?v=Kl-9mlhRjME",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Daci Temple Walk",
              "url": "https://www.youtube.com/watch?v=OVQSgFSJ030",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Chengdu Cafes Ep 1 (SG Nomad)",
              "url": "https://www.youtube.com/watch?v=VSQeQBVGVa4",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Mondoli Preview (SG Nomad)",
              "url": "https://www.youtube.com/watch?v=X1ueL3mrfyk",
              "isSearch": false
            }
          ],
          shotList: [
            "Morning light (09:00–10:00) on vermilion Daci Temple walls framed by Taikoo Li glass towers.",
            "Traditional bamboo chair, lidded 盖碗 jasmine tea & incense haze under ancient trees.",
            "Tangba St dark-wood/concrete cafe interiors & Butter Dirty espresso at Mondoli."
          ],
          lookForNote: "Go before 10:00 for quiet light; order jasmine/Sanhua tea + vegetarian tofu pudding (豆花), and skip Taikoo Li chain coffee right outside.",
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
          image: "/itinerary/images/venues/chengdu/the-atrium-vintage-dachuan/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/the-atrium-vintage-dachuan/01.webp",
            "/itinerary/images/venues/chengdu/the-atrium-vintage-dachuan/02.webp",
            "/itinerary/images/venues/chengdu/the-atrium-vintage-dachuan/03.webp",
            "/itinerary/images/venues/chengdu/the-atrium-vintage-dachuan/04.webp",
          ],
          nearbySpots: [
            {
              id: "d2-s2-n1",
              title: "Wangping Bakery Strip (IIRice / Chunfeng)",
              chineseName: "望平街面包街 (IIRice / 春风)",
              category: "cafe",
              transitFromPath: "8m walk east",
              notes: "Independent sourdough, croissants, and riverside espresso.",
              image: "/itinerary/images/venues/chengdu/wangping-bakery-strip/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/wangping-bakery-strip/01.webp",
                "/itinerary/images/venues/chengdu/wangping-bakery-strip/02.webp",
                "/itinerary/images/venues/chengdu/wangping-bakery-strip/03.webp",
                "/itinerary/images/venues/chengdu/wangping-bakery-strip/04.webp",
              ],
            },
            {
              id: "d2-s2-n2",
              title: "BUTTERFUL & CREAMOROUS / CHAGEE",
              chineseName: "黄油与面包 / 霸王茶姬",
              category: "cafe",
              transitFromPath: "3m walk, Taikoo Li",
              notes: "Quick pastry or tea pick-me-up between stores.",
              image: "/itinerary/images/venues/chengdu/butterful-creamorous-chagee/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/butterful-creamorous-chagee/01.webp",
                "/itinerary/images/venues/chengdu/butterful-creamorous-chagee/02.webp",
                "/itinerary/images/venues/chengdu/butterful-creamorous-chagee/03.webp",
                "/itinerary/images/venues/chengdu/butterful-creamorous-chagee/04.webp",
              ],
            },
          ],
                  videoPreviews: [
            {
              "platform": "youtube",
              "label": "Watch: Residential Vintage (Sunny Back)",
              "url": "https://www.youtube.com/watch?v=-LCXNxN-xxI",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: The Atrium",
              "url": "https://www.tiktok.com/search?q=Chengdu%20The%20Atrium%20BADMARKET%20BASEMENT%20FG%20%E6%88%90%E9%83%BD%E6%99%B6%E8%9E%8D%E6%B1%87%E9%80%9B%E8%A1%97",
              "isSearch": true
            },
            {
              "platform": "youtube",
              "label": "Shorts: Dachuan Lane",
              "url": "https://www.youtube.com/results?search_query=Dachuan%20Lane%20Chengdu%20street%20walk%20%E6%88%90%E9%83%BD%E5%A4%A7%E5%B7%9D%E5%B7%B7%E9%80%9B%E8%A1%97%20%23shorts",
              "isSearch": true
            }
          ],
          shotList: [
            "Boxy graphic tees, oversized sweats & workwear racks inside BASEMENT FG + BADMARKET totes.",
            "Dense worn leather jackets, structured wool coats & shoulder bags in residential vintage units.",
            "Dachuan Lane indie racks (cropped jackets, cotton trousers, silver rings) along the Jin River."
          ],
          lookForNote: "Check Unit 1 (BAR APRIKO) & ¥10–¥99 bins; inspect zippers on vintage leather. Skip HARMAY unless grabbing travel minis. Most Dachuan doors open after 11:00–12:00.",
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
          image: "/itinerary/images/venues/chengdu/ma-wang-zi/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/ma-wang-zi/01.webp",
            "/itinerary/images/venues/chengdu/ma-wang-zi/02.webp",
            "/itinerary/images/venues/chengdu/ma-wang-zi/03.webp",
            "/itinerary/images/venues/chengdu/ma-wang-zi/04.webp",
          ],
                  videoPreviews: [
            {
              "platform": "tiktok",
              "label": "TikTok: Ma Wang Zi",
              "url": "https://www.tiktok.com/search?q=Ma%20Wang%20Zi%20Chengdu%20Michelin%20Sichuan%20%E6%88%90%E9%83%BD%E9%A9%AC%E6%97%BA%E5%AD%90%E5%B7%9D%E5%B0%8F%E9%A6%86",
              "isSearch": true
            },
            {
              "platform": "youtube",
              "label": "Shorts: Ma Wang Zi",
              "url": "https://www.youtube.com/results?search_query=Ma%20Wang%20Zi%20Chengdu%20Taikoo%20Li%20%E6%88%90%E9%83%BD%E9%A9%AC%E6%97%BA%E5%AD%90%E5%A4%AA%E5%8F%A4%E9%87%8C%20%23shorts",
              "isSearch": true
            }
          ],
          shotList: [
            "Glossy Kung Pao Shrimp with Eggplant (宫保茄香虾球) with roasted peanuts & dried chilies.",
            "Crispy amber Leshan Sweet-Skin Duck (乐山甜皮鸭) or sizzling Water-Boiled Beef/Fish.",
            "Warm wood-paneled Michelin-star Sichuan dining hall & bustling open-kitchen glow."
          ],
          lookForNote: "Show 不要猪肉，不要猪油 when ordering (skip pork blood curd & pork ribs); join the queue before 12:00 or right at 17:00 to dodge 60-min waits.",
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
          image: "/itinerary/images/venues/chengdu/dongjiao-memory/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/dongjiao-memory/01.webp",
            "/itinerary/images/venues/chengdu/dongjiao-memory/02.webp",
            "/itinerary/images/venues/chengdu/dongjiao-memory/03.webp",
            "/itinerary/images/venues/chengdu/dongjiao-memory/04.webp",
          ],
          nearbySpots: [
            {
              id: "d2-s4-n1",
              title: "Soarin Cafe (Dongjiao Memory)",
              chineseName: "Soarin 咖啡 (东郊记忆)",
              category: "cafe",
              transitFromPath: "On-site",
              notes: "Minimal industrial coffee break inside the creative park.",
              image: "/itinerary/images/venues/chengdu/soarin-cafe-dongjiao/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/soarin-cafe-dongjiao/01.webp",
                "/itinerary/images/venues/chengdu/soarin-cafe-dongjiao/02.webp",
                "/itinerary/images/venues/chengdu/soarin-cafe-dongjiao/03.webp",
                "/itinerary/images/venues/chengdu/soarin-cafe-dongjiao/04.webp",
              ],
            },
          ],
                  videoPreviews: [
            {
              "platform": "youtube",
              "label": "Watch: Dongjiao Memory (Yulia Nikitina)",
              "url": "https://www.youtube.com/watch?v=osGBuRmMyqM",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Dongjiao Highlights (Happy Cab)",
              "url": "https://www.youtube.com/watch?v=owS6OKDWonE",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: MixC Gear",
              "url": "https://www.tiktok.com/search?q=Chengdu%20MixC%20Kailas%20Decathlon%20MH500%20%E6%88%90%E9%83%BD%E4%B8%87%E8%B1%A1%E5%9F%8E%E5%87%AF%E4%B9%90%E7%9F%B3%E8%BF%AA%E5%8D%A1%E4%BE%AC",
              "isSearch": true
            }
          ],
          shotList: [
            "Oversized boxy denim, heavy knitwear & crossbodies at Crying Center, 1807 (Bldg 32) & STAHOOD.",
            "1950s red-brick factory interiors, steel trusses, OldSpeak coffee & \"成都\" brick mural.",
            "The MixC: Decathlon B1 MH500 shells, Kailas Rock Space (Phase 2 B-101) & Carhartt WIP canvas."
          ],
          lookForNote: "Prioritize Bldg 32 (1807), Crying Center & STAHOOD; shoot side alleys if the mural is crowded. At MixC go straight to B1 (Decathlon MH500) & Phase 2 B-101 (Kailas); skip ground-floor luxury wings.",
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
          image: "/itinerary/images/venues/chengdu/triple-major-le-xiaotui/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/triple-major-le-xiaotui/01.webp",
            "/itinerary/images/venues/chengdu/triple-major-le-xiaotui/02.webp",
            "/itinerary/images/venues/chengdu/triple-major-le-xiaotui/03.webp",
            "/itinerary/images/venues/chengdu/triple-major-le-xiaotui/04.webp",
          ],
          swaps: [
            {
              id: "d2-s5-swap-dacheng",
              title: "Dacheng Jiangnan 8K Cinema Foot Spa",
              chineseName: "大诚江南 (春熙路青石桥北街51号2楼)",
              category: "activity",
              transitFromPath: "6m walk",
              notes: "Recliner 8K screen foot spa backup if Le Xiaotui has a wait.",
              image: "/itinerary/images/venues/chengdu/dacheng-jiangnan-foot-spa/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/dacheng-jiangnan-foot-spa/01.webp",
                "/itinerary/images/venues/chengdu/dacheng-jiangnan-foot-spa/02.webp",
                "/itinerary/images/venues/chengdu/dacheng-jiangnan-foot-spa/03.webp",
                "/itinerary/images/venues/chengdu/dacheng-jiangnan-foot-spa/04.webp",
              ],
            },
          ],
                  videoPreviews: [
            {
              "platform": "youtube",
              "label": "Watch: Hot Pepper Foot Spa (15:49)",
              "url": "https://www.youtube.com/watch?v=uc-kf1iySq0",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Triple Major",
              "url": "https://www.tiktok.com/search?q=Triple%20Major%20Chengdu%20menswear%20%E6%88%90%E9%83%BDTriple%20Major%E9%9D%92%E8%8E%B2%E4%B8%8A%E8%A1%97",
              "isSearch": true
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Le Xiaotui",
              "url": "https://www.tiktok.com/search?q=Chengdu%20spicy%20foot%20massage%20Le%20Xiaotui%20%E6%88%90%E9%83%BD%E4%B9%90%E5%B0%8F%E8%85%BF%E8%BE%A3%E6%A4%92%E6%B3%A1%E8%84%9A",
              "isSearch": true
            }
          ],
          shotList: [
            "Triple Major minimalist menswear rails (boxy wool coats, wide pleated trousers, mfpen pieces).",
            "Steaming wooden foot-soak bucket infused with whole red chilies, Sichuan peppercorns & herbs.",
            "Cozy dim-lit Le Xiaotui recliner suite with covered-bowl tea tray on 6F Silver Stone Plaza."
          ],
          lookForNote: "Triple Major runs ~14:00–20:00. At Le Xiaotui ask for medium pressure (中等力度) on calves; skip add-on upsells and stick to the 60-min chili-herb soak + massage.",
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
          image: "/itinerary/images/venues/chengdu/junkys-garage-jazz-kissa/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/junkys-garage-jazz-kissa/01.webp",
            "/itinerary/images/venues/chengdu/junkys-garage-jazz-kissa/02.webp",
            "/itinerary/images/venues/chengdu/junkys-garage-jazz-kissa/03.webp",
            "/itinerary/images/venues/chengdu/junkys-garage-jazz-kissa/04.webp",
          ],
          swaps: [
            {
              id: "d2-s6-swap-jah",
              title: "Jah Bar Live Indie Rock",
              chineseName: "家吧 (老南门大桥宏门街36-118号)",
              category: "activity",
              transitFromPath: "10m DiDi south",
              notes: "Intimate live indie music bar if skipping Taikoo Li bars.",
              image: "/itinerary/images/venues/chengdu/jah-bar-indie-rock/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/jah-bar-indie-rock/01.webp",
                "/itinerary/images/venues/chengdu/jah-bar-indie-rock/02.webp",
                "/itinerary/images/venues/chengdu/jah-bar-indie-rock/03.webp",
                "/itinerary/images/venues/chengdu/jah-bar-indie-rock/04.webp",
              ],
            },
          ],
                  videoPreviews: [
            {
              "platform": "youtube",
              "label": "Watch: Junky's Garage (24:29)",
              "url": "https://www.youtube.com/watch?v=uc-kf1iySq0",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Junky's Garage",
              "url": "https://www.tiktok.com/search?q=Junky's%20Garage%20Chengdu%20cyberpunk%20bar%20%E6%88%90%E9%83%BD%E7%A0%B4%E7%83%82%E8%BD%A6%E5%BA%93%E9%85%92%E5%90%A7",
              "isSearch": true
            },
            {
              "platform": "youtube",
              "label": "Shorts: Junky's Garage",
              "url": "https://www.youtube.com/results?search_query=Junky's%20Garage%20Chengdu%20hidden%20bar%20%E6%88%90%E9%83%BD%E7%A0%B4%E7%83%82%E8%BD%A6%E5%BA%93%20%23shorts",
              "isSearch": true
            }
          ],
          shotList: [
            "Junky's Garage blinking upcycled cyberpunk interior & ceiling espresso rig.",
            "Warm 40-year-old vintage wood & vinyl speakers inside the hidden Japanese Jazz Kissa (or Ralph's Bar).",
            "Unassuming Taikoo Li side-alley residential gate entrance (中纱帽街) with flashing arrow."
          ],
          lookForNote: "Enter the residential gate beside Taikoo Li and turn right at the 2nd intersection. At Ralph's Bar order a Sichuan-spiced cocktail or mocktail. Don't miss the 21:00 CST snow mountain alarm.",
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
          image: "/itinerary/images/venues/chengdu/south-modern-hongdingyan-skp-loop/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/south-modern-hongdingyan-skp-loop/01.webp",
            "/itinerary/images/venues/chengdu/south-modern-hongdingyan-skp-loop/02.webp",
            "/itinerary/images/venues/chengdu/south-modern-hongdingyan-skp-loop/03.webp",
            "/itinerary/images/venues/chengdu/south-modern-hongdingyan-skp-loop/04.webp",
          ],
        },
        {
          id: "d2-b2",
          title: "Swap B: Dujiangyan Afternoon & Blue Tears",
          chineseName: "都江堰 / 南桥蓝眼泪",
          category: "sight",
          transitFromPath: "13:30–21:30 (replaces East loop)",
          notes: "Metro to Xipu -> train to Lidui Park (离堆公园站) -> Yangtianwo Plaza + Dujiangyan Irrigation (enter by 15:15, winter close 17:30, ¥80) -> South Bridge Blue Tears (18:30–20:00, free) -> 15m DiDi to Dujiangyan Station (都江堰站) for return.",
          image: "/itinerary/images/venues/chengdu/dujiangyan-blue-tears/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/dujiangyan-blue-tears/01.webp",
            "/itinerary/images/venues/chengdu/dujiangyan-blue-tears/02.webp",
            "/itinerary/images/venues/chengdu/dujiangyan-blue-tears/03.webp",
            "/itinerary/images/venues/chengdu/dujiangyan-blue-tears/04.webp",
          ],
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
          image: "/itinerary/images/venues/chengdu/heming-citang-kuanzhai/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/heming-citang-kuanzhai/01.webp",
            "/itinerary/images/venues/chengdu/heming-citang-kuanzhai/02.webp",
            "/itinerary/images/venues/chengdu/heming-citang-kuanzhai/03.webp",
            "/itinerary/images/venues/chengdu/heming-citang-kuanzhai/04.webp",
          ],
          swaps: [
            {
              id: "d3-s1-swap-wenshu",
              title: "Wenshu Monastery & Guangshenggong Tea",
              chineseName: "文殊院 / 广生宫茶社",
              category: "sight",
              transitFromPath: "Line 1 Exit K",
              notes: "Free historic monastery with calm red walls and courtyard tea.",
              image: "/itinerary/images/venues/chengdu/wenshu-monastery/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/wenshu-monastery/01.webp",
                "/itinerary/images/venues/chengdu/wenshu-monastery/02.webp",
                "/itinerary/images/venues/chengdu/wenshu-monastery/03.webp",
                "/itinerary/images/venues/chengdu/wenshu-monastery/04.webp",
              ],
            },
            {
              id: "d3-s1-swap-museum",
              title: "Chengdu Museum (Rain Backup)",
              chineseName: "成都博物馆 (天府广场)",
              category: "sight",
              transitFromPath: "8m walk, Tianfu Sq",
              notes: "Top indoor rain backup with free Sanxingdui masks and shadow puppets.",
              image: "/itinerary/images/venues/chengdu/chengdu-museum/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/chengdu-museum/01.webp",
                "/itinerary/images/venues/chengdu/chengdu-museum/02.webp",
                "/itinerary/images/venues/chengdu/chengdu-museum/03.webp",
                "/itinerary/images/venues/chengdu/chengdu-museum/04.webp",
              ],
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
              image: "/itinerary/images/venues/chengdu/charger-tea-daqi/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/charger-tea-daqi/01.webp",
                "/itinerary/images/venues/chengdu/charger-tea-daqi/02.webp",
                "/itinerary/images/venues/chengdu/charger-tea-daqi/03.webp",
                "/itinerary/images/venues/chengdu/charger-tea-daqi/04.webp",
              ],
            },
            {
              id: "d3-s1-n2",
              title: "Huanhua Xi Park Bamboo Walk",
              chineseName: "浣花溪公园",
              category: "sight",
              transitFromPath: "10m DiDi west",
              notes: "Calm bamboo grove lakeside path, ideal in light drizzle.",
              image: "/itinerary/images/venues/chengdu/huanhua-xi-park/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/huanhua-xi-park/01.webp",
                "/itinerary/images/venues/chengdu/huanhua-xi-park/02.webp",
                "/itinerary/images/venues/chengdu/huanhua-xi-park/03.webp",
                "/itinerary/images/venues/chengdu/huanhua-xi-park/04.webp",
              ],
            },
            {
              id: "d3-s1-n3",
              title: "Maden Workwear (Raw Denim)",
              chineseName: "马登工装 (青羊万达)",
              category: "shopping",
              transitFromPath: "15m DiDi west",
              notes: "Only if hunting 14–16oz raw selvedge denim & chore jackets (~¥150–400).",
              image: "/itinerary/images/venues/chengdu/maden-workwear/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/maden-workwear/01.webp",
                "/itinerary/images/venues/chengdu/maden-workwear/02.webp",
                "/itinerary/images/venues/chengdu/maden-workwear/03.webp",
                "/itinerary/images/venues/chengdu/maden-workwear/04.webp",
              ],
            },
          ],
                  videoPreviews: [
            {
              "platform": "youtube",
              "label": "Watch: Heming Teahouse (Asia Odyssey)",
              "url": "https://www.youtube.com/watch?v=0n0rqjFu8dg",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Kungfu Tea (Prasetyo)",
              "url": "https://www.youtube.com/watch?v=nvFs31lhn-8",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Cell Aging* Fit Check (Tommi)",
              "url": "https://www.youtube.com/watch?v=pJSNGrDcz_8",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Kuanzhai Tip (Uncle Li)",
              "url": "https://www.youtube.com/watch?v=1iAqlyZBWzI",
              "isSearch": false
            }
          ],
          shotList: [
            "Pre-09:00 sun over People's Park lake, bamboo chairs & bronze kettle kungfu tea pour at Heming.",
            "Citang St Cell Aging* boxy neutral knits, cropped outerwear & historic red-wall Patagonia.",
            "Quiet morning gray-brick perspective down Kuanzhai's calmer Jingxiang (井巷子) lane."
          ],
          lookForNote: "Arrive Heming before 09:00 (order ¥18–30 jasmine tea; skip minced-meat dim sum). Cap Kuanzhai at 25m via Jingxiang lane; skip alley snack stalls (lard risk).",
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
          image: "/itinerary/images/venues/chengdu/qingyang-halal-tianfanglou-huangchengba/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/qingyang-halal-tianfanglou-huangchengba/01.webp",
            "/itinerary/images/venues/chengdu/qingyang-halal-tianfanglou-huangchengba/02.webp",
            "/itinerary/images/venues/chengdu/qingyang-halal-tianfanglou-huangchengba/03.webp",
            "/itinerary/images/venues/chengdu/qingyang-halal-tianfanglou-huangchengba/04.webp",
          ],
          swaps: [
            {
              id: "d3-s2-swap-sanyang",
              title: "Laochengdu Sanyang Noodles (Beef/Veg)",
              chineseName: "老成都三样面",
              category: "food",
              transitFromPath: "8m walk north",
              notes: "Request beef or vegetable toppings only (不要猪肉，不要猪油).",
              image: "/itinerary/images/venues/chengdu/laochengdu-sanyang-noodles/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/laochengdu-sanyang-noodles/01.webp",
                "/itinerary/images/venues/chengdu/laochengdu-sanyang-noodles/02.webp",
                "/itinerary/images/venues/chengdu/laochengdu-sanyang-noodles/03.webp",
                "/itinerary/images/venues/chengdu/laochengdu-sanyang-noodles/04.webp",
              ],
            },
          ],
                  videoPreviews: [
            {
              "platform": "youtube",
              "label": "Watch: Halal Guide (Lee)",
              "url": "https://www.youtube.com/watch?v=_pq-ilFV9FA",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Halal Finds (Foodie Lovers)",
              "url": "https://www.youtube.com/watch?v=epEQlNoJSm0",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Halal Streets (chengdu-tour)",
              "url": "https://www.youtube.com/watch?v=WNw_H4VLx_A",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Tianfanglou",
              "url": "https://www.tiktok.com/search?q=Tianfanglou%20halal%20Chengdu%20Qingyang%20%E6%88%90%E9%83%BD%E5%A4%A9%E6%96%B9%E6%A5%BC%E6%B8%85%E7%9C%9F%E9%A4%90%E5%8E%85",
              "isSearch": true
            }
          ],
          shotList: [
            "Crisp-edged roasted halal lamb chops (烤羊排) dusted in cumin & chili at Tianfanglou.",
            "Bamboo steamers of powder-steamed beef (粉蒸牛肉) & flaky crispy beef pie at Huangchengba.",
            "Classic green-and-gold 清真 neighborhood dining halls filled with local regulars."
          ],
          lookForNote: "100% halal (zero pork/lard). Arrive around 12:00 at Tianfanglou (No. 6–8 Xiyu St) or Huangchengba (No. 51 Sangui Qianjie) before lunch rush.",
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
          image: "/itinerary/images/venues/chengdu/yulin-vintage-market-fanghua/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/yulin-vintage-market-fanghua/01.webp",
            "/itinerary/images/venues/chengdu/yulin-vintage-market-fanghua/02.webp",
            "/itinerary/images/venues/chengdu/yulin-vintage-market-fanghua/03.webp",
            "/itinerary/images/venues/chengdu/yulin-vintage-market-fanghua/04.webp",
          ],
          nearbySpots: [
            {
              id: "d3-s3-n1",
              title: "Wuhou Shrine Red-Wall Bamboo",
              chineseName: "武侯祠",
              category: "sight",
              transitFromPath: "8m walk north of Yulin",
              notes: "¥50 + passport. Quiet iconic crimson walls and bamboo lanes.",
              image: "/itinerary/images/venues/chengdu/wuhou-shrine/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/wuhou-shrine/01.webp",
                "/itinerary/images/venues/chengdu/wuhou-shrine/02.webp",
                "/itinerary/images/venues/chengdu/wuhou-shrine/03.webp",
                "/itinerary/images/venues/chengdu/wuhou-shrine/04.webp",
              ],
            },
            {
              id: "d3-s3-n2",
              title: "Qingcheng Footprint 4K Cinema Spa",
              chineseName: "青橙足印 (玉林北路3号2楼)",
              category: "activity",
              transitFromPath: "3m walk",
              notes: "Cozy midday foot spa inside Yulin.",
              image: "/itinerary/images/venues/chengdu/qingcheng-footprint-spa/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/qingcheng-footprint-spa/01.webp",
                "/itinerary/images/venues/chengdu/qingcheng-footprint-spa/02.webp",
                "/itinerary/images/venues/chengdu/qingcheng-footprint-spa/03.webp",
                "/itinerary/images/venues/chengdu/qingcheng-footprint-spa/04.webp",
              ],
            },
            {
              id: "d3-s3-n3",
              title: "Luke & Leia Egg Tarts / Polar Hub",
              chineseName: "零零挞 / Polar Hub",
              category: "cafe",
              transitFromPath: "4m walk",
              notes: "Warm snack stop along Fanghua St.",
              image: "/itinerary/images/venues/chengdu/luke-leia-egg-tarts/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/luke-leia-egg-tarts/01.webp",
                "/itinerary/images/venues/chengdu/luke-leia-egg-tarts/02.webp",
                "/itinerary/images/venues/chengdu/luke-leia-egg-tarts/03.webp",
                "/itinerary/images/venues/chengdu/luke-leia-egg-tarts/04.webp",
              ],
            },
          ],
                  videoPreviews: [
            {
              "platform": "youtube",
              "label": "Watch: Yulin Hidden Gems (Phoebe)",
              "url": "https://www.youtube.com/watch?v=hqsr8szGfzY",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Yulin Wet Market (Uncle Li)",
              "url": "https://www.youtube.com/watch?v=woBXThNXUQM",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Fanghua vintage",
              "url": "https://www.tiktok.com/search?q=Chengdu%20Yulin%20Fanghua%20Street%20vintage%20shopping%20%E6%88%90%E9%83%BD%E8%8A%B3%E5%8D%8E%E8%A1%97%E7%8E%89%E6%9E%97%E5%8F%A4%E7%9D%80",
              "isSearch": true
            }
          ],
          shotList: [
            "Play Vintage & ROCKHOUSE denim/workwear racks + minimalist concrete Special By Side (墟).",
            "Yulin Market scissors-cut fried potatoes (剪刀土豆, no sausage) + Yindou Shifu coffee.",
            "Afternoon sun at Yinshuicun suspended timber table, Nautilus Co., or Yinshanxiuxing Teahouse."
          ],
          lookForNote: "Indie shops open 13:00–14:00 (afternoon loop). At Yulin potato stall always say 不要火腿肠 (no sausage) to stay pork-free; skip novelty lattes for clean Yunnan pour-over.",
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
          image: "/itinerary/images/venues/chengdu/ciniao-pickup-kaiman-parcels/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/ciniao-pickup-kaiman-parcels/01.webp",
            "/itinerary/images/venues/chengdu/ciniao-pickup-kaiman-parcels/02.webp",
            "/itinerary/images/venues/chengdu/ciniao-pickup-kaiman-parcels/03.webp",
            "/itinerary/images/venues/chengdu/ciniao-pickup-kaiman-parcels/04.webp",
          ],
                  videoPreviews: [
            {
              "platform": "tiktok",
              "label": "TikTok: Ciniao Optical",
              "url": "https://www.tiktok.com/search?q=Ciniao%20Optical%20Chengdu%20glasses%20%E6%88%90%E9%83%BD%E5%88%BA%E9%B8%9F%E7%9C%BC%E9%95%9C%E9%85%8D%E9%95%9C",
              "isSearch": true
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Ma Wang Zi",
              "url": "https://www.tiktok.com/search?q=Ma%20Wang%20Zi%20Chengdu%20Michelin%20Sichuan%20%E6%88%90%E9%83%BD%E9%A9%AC%E6%97%BA%E5%AD%90%E5%B7%9D%E5%B0%8F%E9%A6%86",
              "isSearch": true
            }
          ],
          shotList: [
            "Final prescription glasses pickup & sealed Zeiss/Essilor lens packet check at Ciniao 25F.",
            "Front-desk watch parcel collection check inside Langyu Bldg / Kaiman 51F.",
            "Early pork-free dinner window at Ma Wang Zi (17:00) or The Sultan."
          ],
          lookForNote: "Hard cutoff: Ciniao Optical closes strictly at 20:00. Confirm SF Express tracking to S·island Chongqing if delayed.",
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
          image: "/itinerary/images/venues/chengdu/shufengya-yun-opera/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/shufengya-yun-opera/01.webp",
            "/itinerary/images/venues/chengdu/shufengya-yun-opera/02.webp",
            "/itinerary/images/venues/chengdu/shufengya-yun-opera/03.webp",
            "/itinerary/images/venues/chengdu/shufengya-yun-opera/04.webp",
          ],
          swaps: [
            {
              id: "d3-s5-swap-fufu",
              title: "FuFu Tang 24-Hour All-Inclusive Spa",
              chineseName: "FuFu汤 (一环路北二段9号7栋B1)",
              category: "activity",
              transitFromPath: "18m DiDi north",
              notes: "~¥299 Mon–Thu for 18h: hot baths, steam rooms, nap pods, cinema beds, fruit/drinks, and M5 beef hotpot/seafood buffet. Book massage slot immediately upon entry.",
              image: "/itinerary/images/venues/chengdu/fufu-tang-24h-spa/01.webp",
              images: [
                "/itinerary/images/venues/chengdu/fufu-tang-24h-spa/01.webp",
                "/itinerary/images/venues/chengdu/fufu-tang-24h-spa/02.webp",
                "/itinerary/images/venues/chengdu/fufu-tang-24h-spa/03.webp",
                "/itinerary/images/venues/chengdu/fufu-tang-24h-spa/04.webp",
              ],
            },
          ],
                  videoPreviews: [
            {
              "platform": "youtube",
              "label": "Watch: Shufeng Yayun (Teh Han Lin)",
              "url": "https://www.youtube.com/watch?v=Pn80MvG59Qw",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Opera Clips (Teh Han Lin)",
              "url": "https://www.youtube.com/watch?v=xPJseMyhD7Y",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Sichuan Opera",
              "url": "https://www.tiktok.com/search?q=Shufengyayun%20Sichuan%20Opera%20Chengdu%20face%20changing%20%E6%88%90%E9%83%BD%E8%9C%80%E9%A3%8E%E9%9B%85%E9%9F%B5%E5%B7%9D%E5%89%A7%E5%8F%98%E8%84%B8",
              "isSearch": true
            }
          ],
          shotList: [
            "Dramatic mid-action Bian Lian (变脸) face-changing & fire-spitting under red stage lights (20:00).",
            "Backstage traditional opera makeup/costume prep & hand-shadow puppetry detail.",
            "Historic wooden open-air courtyard teahouse seating with bamboo chairs & lanterns."
          ],
          lookForNote: "Arrive by 19:30 for the 20:00 show to catch backstage makeup and tea. Skip pricey VIP packages — standard / Zone A courtyard seats have great sightlines.",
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
          image: "/itinerary/images/venues/chengdu/dujiangyan-panda-valley/01.webp",
          images: [
            "/itinerary/images/venues/chengdu/dujiangyan-panda-valley/01.webp",
            "/itinerary/images/venues/chengdu/dujiangyan-panda-valley/02.webp",
            "/itinerary/images/venues/chengdu/dujiangyan-panda-valley/03.webp",
            "/itinerary/images/venues/chengdu/dujiangyan-panda-valley/04.webp",
          ],
        },
      ],
    },

    // ===================== CHONGQING =====================
    {
      "dayNumber": 4,
      "date": "2027-01-15",
      "weekdayLabel": "Fri Jan 15",
      "regionId": "chongqing",
      "headline": "Bullet Train Arrival, Temple Mist Cafe, Cliff Vintage & Hongyadong",
      "baseLocation": "Jiefangbei / Xinhua International",
      "steps": [
        {
          "id": "d4-s1",
          "timeSlot": "08:30–11:30",
          "duration": "3h 00m",
          "title": "Bullet Train: Chengdu East to Chongqing North/West",
          "chineseName": "成都东站 -> 重庆北站 / 重庆西站",
          "stepType": "transit",
          "halalStatus": "n/a",
          "transitToNext": {
            "mode": "DiDi",
            "shortInstruction": "25m DiDi to S·island 43F",
            "routeDetail": "Chongqing North/West to Xinhua International (after 25m Metro ¥4 + 1h 15m CRH ¥154)",
            "estMinutes": 25,
            "estRmb": "¥35"
          },
          "winterTip": "Target a 09:15–09:45 G-train so you reach Jiefangbei smoothly before midday rush. Passport scans directly at the gate.",
          "image": "/itinerary/images/chongqing-skyline-view.jpg",
          "images": [
            "/itinerary/images/chongqing-skyline-view.jpg",
            "/itinerary/images/chongqing-skyline-2.jpg"
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Shorts: Chengdu to CQ train",
              "url": "https://www.youtube.com/results?search_query=Chengdu%20East%20to%20Chongqing%20bullet%20train%20%E6%88%90%E9%83%BD%E4%B8%9C%E5%88%B0%E9%87%8D%E5%BA%86%E9%AB%98%E9%93%81%20%23shorts",
              "isSearch": true
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Chongqing arrival",
              "url": "https://www.tiktok.com/search?q=Chengdu%20to%20Chongqing%20high%20speed%20train%20tips",
              "isSearch": true
            }
          ],
          "shotList": [
            "Platform view boarding CRH high-speed train at Chengdu East.",
            "Arrival exit signs at Chongqing North or West toward DiDi pickup zone.",
            "First river-bridge skyline glimpse entering Yuzhong Peninsula."
          ],
          "lookForNote": "Book 15 days prior (Jan 1, 2027). Follow DiDi signage inside station garages rather than street-level unlicensed drivers."
        },
        {
          "id": "d4-s2",
          "timeSlot": "11:30–13:05",
          "duration": "1h 35m",
          "title": "Check-In S·island 43F & Yu Xiao Mu Halal Xiaomian",
          "chineseName": "S·island高空江景酒店 / 渝小穆重庆清真小面",
          "stepType": "hotel",
          "halalStatus": "halal-bonus",
          "transitToNext": {
            "mode": "Walk",
            "shortInstruction": "Walk 10m to Luohan Temple",
            "routeDetail": "Xinhua Rd north-east toward Xiaoshizi and Luohan Temple",
            "estMinutes": 10,
            "estRmb": "Free"
          },
          "winterTip": "Lobby sits on 43F of Xinhua International (No. 27 Minquan Rd). Drop bags, check front desk for watch parcels or SF Express glasses from Chengdu, and eat halal spicy Chongqing xiaomian at Yu Xiao Mu (No. 78-1 Xinhua Rd).",
          "image": "/itinerary/images/venues/chongqing/s-island-high-altitude-hotel/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/s-island-high-altitude-hotel/01.webp",
            "/itinerary/images/venues/chongqing/s-island-high-altitude-hotel/02.webp",
            "/itinerary/images/venues/chongqing/s-island-high-altitude-hotel/03.webp",
            "/itinerary/images/venues/chongqing/s-island-high-altitude-hotel/04.webp",
          ],
          "swaps": [
            {
              "id": "d4-s2-swap-lamb",
              "title": "Shancheng Lamb Restaurant",
              "chineseName": "山城羊肉馆 (民生路9号阳光星座2楼)",
              "category": "food",
              "transitFromPath": "6m walk west",
              "notes": "Historic Jiefangbei spot serving clear lamb broth, rice noodles, and lamb dishes with no pork.",
              "image": "/itinerary/images/venues/chongqing/shancheng-lamb-restaurant/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/shancheng-lamb-restaurant/01.webp",
                "/itinerary/images/venues/chongqing/shancheng-lamb-restaurant/02.webp",
                "/itinerary/images/venues/chongqing/shancheng-lamb-restaurant/03.webp",
                "/itinerary/images/venues/chongqing/shancheng-lamb-restaurant/04.webp",
              ],
              "videoPreviews": [
                {
                  "platform": "tiktok",
                  "label": "TikTok: Shancheng Lamb",
                  "url": "https://www.tiktok.com/search?q=Shancheng%20Lamb%20Chongqing%20Jiefangbei%20%E9%87%8D%E5%BA%86%E5%B1%B1%E5%9F%8E%E7%BE%8A%E8%82%89%E9%A6%86",
                  "isSearch": true
                }
              ],
              "shotList": [
                "Steaming bowl of clear lamb broth rice noodles with chili oil.",
                "Sliced braised lamb platter topped with scallions and sesame.",
                "Second-floor old-school hall opposite Shihuishi market."
              ],
              "lookForNote": "Ask for less spice if easing into Chongqing heat; arrive before 12:15 for quick seating."
            },
            {
              "id": "d4-s2-swap-kaya",
              "title": "Kaya Turkish Halal Restaurant",
              "chineseName": "卡亚土耳其餐厅 (英利大融城6楼)",
              "category": "food",
              "transitFromPath": "3m walk, Yingli IFC 6F",
              "notes": "Reliable non-spicy 100% halal comfort backup right in the center of Jiefangbei.",
              "image": "/itinerary/images/venues/chongqing/kaya-turkish-halal/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/kaya-turkish-halal/01.webp",
                "/itinerary/images/venues/chongqing/kaya-turkish-halal/02.webp",
                "/itinerary/images/venues/chongqing/kaya-turkish-halal/03.webp",
                "/itinerary/images/venues/chongqing/kaya-turkish-halal/04.webp",
              ],
              "videoPreviews": [
                {
                  "platform": "tiktok",
                  "label": "TikTok: Kaya Turkish CQ",
                  "url": "https://www.tiktok.com/search?q=Kaya%20Turkish%20restaurant%20Chongqing%20Jiefangbei%20%E5%8D%A1%E4%BA%9A%E5%9C%9F%E8%80%B3%E5%85%B6%E9%A4%90%E5%8E%85",
                  "isSearch": true
                }
              ],
              "shotList": [
                "Charcoal-grilled lamb kebab platter with blistered flatbread.",
                "Warm hummus and mezze starters.",
                "6F mall dining room steps from Jiefangbei monument."
              ],
              "lookForNote": "Zero spice, zero pork, easy fallback whenever hotpot fatigue hits."
            }
          ],
          "nearbySpots": [
            {
              "id": "d4-s2-n1",
              "title": "SND Concept Store (WFC)",
              "chineseName": "SND (环球金融中心WFC 1-2楼)",
              "category": "shopping",
              "transitFromPath": "3m walk, WFC",
              "notes": "Chongqing's flagship avant-garde menswear and unisex select shop (Jil Sander, Lemaire, Wooyoungmi, deconstructed pieces).",
              "image": "/itinerary/images/venues/chongqing/snd-concept-store-wfc/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/snd-concept-store-wfc/01.webp",
                "/itinerary/images/venues/chongqing/snd-concept-store-wfc/02.webp",
                "/itinerary/images/venues/chongqing/snd-concept-store-wfc/03.webp",
                "/itinerary/images/venues/chongqing/snd-concept-store-wfc/04.webp",
              ],
              "videoPreviews": [
                {
                  "platform": "tiktok",
                  "label": "TikTok: SND WFC Chongqing",
                  "url": "https://www.tiktok.com/search?q=SND%20concept%20store%20Chongqing%20WFC%20%E9%87%8D%E5%BA%86SND%E4%B9%B0%E6%89%8B%E5%BA%97",
                  "isSearch": true
                }
              ],
              "shotList": [
                "Concrete viaduct-inspired 2-level showroom interior.",
                "Sharp minimalist menswear racks and structured outerwear.",
                "WFC glass facade beside Jiefangbei pedestrian street."
              ],
              "lookForNote": "Designer pricing; go for architectural browsing and high-fashion sizing checks."
            }
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Watch: Chongqing Xiaomian",
              "url": "https://www.youtube.com/watch?v=XKrpbSG_27Q",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Yu Xiao Mu Halal",
              "url": "https://www.tiktok.com/search?q=Yu%20Xiao%20Mu%20halal%20Chongqing%20xiaomian%20%E6%B8%9D%E5%B0%8F%E7%A9%86%E9%87%8D%E5%BA%86%E6%B8%85%E7%9C%9F%E5%B0%8F%E9%9D%A2",
              "isSearch": true
            }
          ],
          "shotList": [
            "43F skyline window view right after dropping bags at S·island.",
            "Bowl of halal beef xiaomian slick with chili oil and Sichuan peppercorn.",
            "Street storefront of Yu Xiao Mu at No. 78-1 Xinhua Rd."
          ],
          "lookForNote": "Ask for 微辣 (mild spicy) on day one unless you already handle numbing mala heat."
        },
        {
          "id": "d4-s3",
          "timeSlot": "13:15–14:15",
          "duration": "1h 00m",
          "title": "Luohan Temple",
          "chineseName": "罗汉寺",
          "stepType": "sight",
          "halalStatus": "n/a",
          "transitToNext": {
            "mode": "Walk",
            "shortInstruction": "Walk 2m next door to S95 5F",
            "routeDetail": "Exit Luohan Temple straight into S95 Chaociyuan Center",
            "estMinutes": 2,
            "estRmb": "Free"
          },
          "winterTip": "¥20 entry. 1,000-year-old Buddhist temple boxed in tightly by modern glass skyscrapers. Quietest in the early afternoon.",
          "image": "/itinerary/images/venues/chongqing/luohan-temple/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/luohan-temple/01.webp",
            "/itinerary/images/venues/chongqing/luohan-temple/02.webp",
            "/itinerary/images/venues/chongqing/luohan-temple/03.webp",
            "/itinerary/images/venues/chongqing/luohan-temple/04.webp",
          ],
          "nearbySpots": [
            {
              "id": "d4-s3-n1",
              "title": "Baixiangju (24F No-Elevator Block)",
              "chineseName": "白象居 (白象街)",
              "category": "sight",
              "transitFromPath": "6m walk south",
              "notes": "Iconic 24-story residential complex without elevators, linking multiple street levels with Yangtze Cableway views.",
              "image": "/itinerary/images/venues/chongqing/baixiangju-skybridge/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/baixiangju-skybridge/01.webp",
                "/itinerary/images/venues/chongqing/baixiangju-skybridge/02.webp",
                "/itinerary/images/venues/chongqing/baixiangju-skybridge/03.webp",
                "/itinerary/images/venues/chongqing/baixiangju-skybridge/04.webp",
              ],
              "videoPreviews": [
                {
                  "platform": "youtube",
                  "label": "Shorts: Baixiangju 24F",
                  "url": "https://www.youtube.com/results?search_query=Baixiangju%20Chongqing%20building%20cable%20car%20%E7%99%BD%E8%B1%A1%E5%B1%85%E9%95%BF%E6%B1%9F%E7%B4%A2%E9%81%93%20%23shorts",
                  "isSearch": true
                }
              ],
              "shotList": [
                "Exposed concrete skybridge corridors framing the Yangtze Cableway.",
                "Street-level 1F vs 10F vs 15F exit illusions.",
                "Local laundry lines and retro stairwell perspective."
              ],
              "lookForNote": "Residential building: keep voices low and skip knocking on private apartment doors."
            }
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Watch: Luohan Temple Showcase",
              "url": "https://www.youtube.com/watch?v=Dt84GF1zAg4",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Inside Luohan Temple",
              "url": "https://www.youtube.com/watch?v=iqNwQdQ7eTM",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Luohan Temple",
              "url": "https://www.tiktok.com/search?q=Luohan%20Temple%20Chongqing%20skyscrapers%20%E9%87%8D%E5%BA%86%E7%BD%97%E6%B1%89%E5%AF%BA",
              "isSearch": true
            }
          ],
          "shotList": [
            "Golden temple eaves stacked directly against glass office towers.",
            "Incense courtyard and row of 500 carved Arhat statues.",
            "High-angle roof silhouette shot visible later from S95 5F."
          ],
          "lookForNote": "Pay ¥20 at the gate (cash/Alipay). Skip aggressive incense vendors outside the archway."
        },
        {
          "id": "d4-s4",
          "timeSlot": "14:20–15:35",
          "duration": "1h 15m",
          "title": "Cafe Wadingding (S95 5F Temple Roof Mist)",
          "chineseName": "S95超次元中心5楼 瓦丁丁咖啡",
          "stepType": "free-time",
          "halalStatus": "n/a",
          "transitToNext": {
            "mode": "Walk",
            "shortInstruction": "Walk 8m to Art Museum & Daijia",
            "routeDetail": "S95 center north-west past Jiefangbei to Chopsticks Museum and Daijia Alley",
            "estMinutes": 8,
            "estRmb": "Free"
          },
          "winterTip": "Dry-ice mist runs every 20–30m by the far-left window overlooking Luohan Temple roofs (~¥40/drink).",
          "image": "/itinerary/images/venues/chongqing/cafe-wadingding-s95/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/cafe-wadingding-s95/01.webp",
            "/itinerary/images/venues/chongqing/cafe-wadingding-s95/02.webp",
            "/itinerary/images/venues/chongqing/cafe-wadingding-s95/03.webp",
            "/itinerary/images/venues/chongqing/cafe-wadingding-s95/04.webp",
          ],
          "swaps": [
            {
              "id": "d4-s4-swap-dede",
              "title": "DeDe Cafe (S95 4F)",
              "chineseName": "S95超次元中心4楼 DeDe咖啡",
              "category": "cafe",
              "transitFromPath": "1 floor below Wadingding",
              "notes": "Same temple-roof framing angle with shorter wait times if 5F window seats are full.",
              "image": "/itinerary/images/venues/chongqing/dede-cafe-s95/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/dede-cafe-s95/01.webp",
                "/itinerary/images/venues/chongqing/dede-cafe-s95/02.webp",
                "/itinerary/images/venues/chongqing/dede-cafe-s95/03.webp",
                "/itinerary/images/venues/chongqing/dede-cafe-s95/04.webp",
              ]
            }
          ],
          "videoPreviews": [
            {
              "platform": "tiktok",
              "label": "TikTok: Wadingding Cafe",
              "url": "https://www.tiktok.com/search?q=Cafe%20Wadingding%20Chongqing%20Luohan%20Temple%20%E9%87%8D%E5%BA%86%E7%93%A6%E4%B8%81%E4%B8%81%E5%92%96%E5%95%A1%E7%BD%97%E6%B1%89%E5%AF%BA",
              "isSearch": true
            },
            {
              "platform": "youtube",
              "label": "Shorts: Temple view cafe CQ",
              "url": "https://www.youtube.com/results?search_query=Chongqing%20cafe%20Luohan%20temple%20view%20%E9%87%8D%E5%BA%86%E7%BD%97%E6%B1%89%E5%AF%BA%E5%92%96%E5%95%A1%E9%A6%86%20%23shorts",
              "isSearch": true
            }
          ],
          "shotList": [
            "Far-left window seat framed with rolling dry-ice mist over tiled temple roofs.",
            "Specialty pour-over or cold brew resting on the timber sill.",
            "Warm low-ceiling cafe seating looking straight down onto Luohan Temple."
          ],
          "lookForNote": "Ask staff when the next dry-ice mist cycle triggers; if the 5F line exceeds 20m, drop straight down to 4F DeDe Cafe."
        },
        {
          "id": "d4-s5",
          "timeSlot": "15:45–17:15",
          "duration": "1h 30m",
          "title": "Chopsticks Museum, Daijia Alley Cliff Vintage & SND",
          "chineseName": "重庆美术馆 / 戴家巷古着(3RE CLOSET) / SND",
          "stepType": "free-time",
          "halalStatus": "n/a",
          "transitToNext": {
            "mode": "Metro",
            "shortInstruction": "Metro L6 Xiaoshizi to Grand Theatre (18m)",
            "routeDetail": "Line 6 one stop across Jialing River + 8m walk down to riverside park",
            "estMinutes": 18,
            "estRmb": "¥2"
          },
          "winterTip": "Snap the red interlocking facade of the Art Museum, browse cliffside vintage and independent streetwear along Daijia Alley (3RE CLOSET at No. 25 Unit 1, retro jackets and silver accessories above Jialing River), and peek into SND WFC if skipped at lunch.",
          "image": "/itinerary/images/venues/chongqing/chopsticks-museum-daijia-snd/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/chopsticks-museum-daijia-snd/01.webp",
            "/itinerary/images/venues/chongqing/chopsticks-museum-daijia-snd/02.webp",
            "/itinerary/images/venues/chongqing/chopsticks-museum-daijia-snd/03.webp",
            "/itinerary/images/venues/chongqing/chopsticks-museum-daijia-snd/04.webp",
          ],
          "swaps": [
            {
              "id": "d4-s5-swap-huguang",
              "title": "Huguang Guild Hall",
              "chineseName": "湖广会馆",
              "category": "sight",
              "transitFromPath": "10m walk east",
              "notes": "Bright yellow Qing-dynasty courtyards and carved opera stages right beneath Dongshuimen Bridge (¥32, 09:00–18:00).",
              "image": "/itinerary/images/venues/chongqing/huguang-guild-hall/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/huguang-guild-hall/01.webp",
                "/itinerary/images/venues/chongqing/huguang-guild-hall/02.webp",
                "/itinerary/images/venues/chongqing/huguang-guild-hall/03.webp",
                "/itinerary/images/venues/chongqing/huguang-guild-hall/04.webp",
              ],
              "videoPreviews": [
                {
                  "platform": "youtube",
                  "label": "Watch: Huguang Guild Hall",
                  "url": "https://www.youtube.com/watch?v=EdQTrUBIfKY",
                  "isSearch": false
                },
                {
                  "platform": "youtube",
                  "label": "Watch: Guild Hall Walk",
                  "url": "https://www.youtube.com/watch?v=gylhRgPpyek",
                  "isSearch": false
                }
              ],
              "shotList": [
                "Mustard-yellow Qing walls contrasting under the red cable-stayed bridge.",
                "Tiered wooden opera stage inside the central courtyard.",
                "Elevated stone corridor view overlooking the Yangtze bend."
              ],
              "lookForNote": "Last entry is around 17:30 in winter; bring passport for ticketing."
            }
          ],
          "nearbySpots": [
            {
              "id": "d4-s5-n1",
              "title": "Raffles City Crystal Skywalk",
              "chineseName": "重庆来福士探索舱",
              "category": "sight",
              "transitFromPath": "10m walk to Chaotianmen",
              "notes": "Cantilevered outdoor glass skywalk atop the horizontal skybridge (¥198 thrill option; skip the standard ¥128 indoor deck).",
              "image": "/itinerary/images/venues/chongqing/raffles-city-crystal-skywalk/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/raffles-city-crystal-skywalk/01.webp",
                "/itinerary/images/venues/chongqing/raffles-city-crystal-skywalk/02.webp",
                "/itinerary/images/venues/chongqing/raffles-city-crystal-skywalk/03.webp",
                "/itinerary/images/venues/chongqing/raffles-city-crystal-skywalk/04.webp",
              ],
              "videoPreviews": [
                {
                  "platform": "youtube",
                  "label": "Watch: Raffles Skywalk",
                  "url": "https://www.youtube.com/watch?v=3uVlETC7Hyg",
                  "isSearch": false
                },
                {
                  "platform": "youtube",
                  "label": "Watch: Dare to Skywalk",
                  "url": "https://www.youtube.com/watch?v=XdOKaD6LUhU",
                  "isSearch": false
                }
              ],
              "shotList": [
                "Harnessed outdoor walk directly across the glass crystal corridor.",
                "Two-river confluence view looking down from 250m height.",
                "Night reflection of Raffles sail towers from the plaza below."
              ],
              "lookForNote": "Book the ¥198 Crystal Skywalk slot or skip entirely; Cloud Eye offers a better open panorama for ¥68."
            }
          ],
          "videoPreviews": [
            {
              "platform": "tiktok",
              "label": "TikTok: Daijia Alley vintage",
              "url": "https://www.tiktok.com/search?q=Daijia%20Alley%20Chongqing%20vintage%203RE%20CLOSET%20%E9%87%8D%E5%BA%86%E6%88%B4%E5%AE%B6%E5%B7%B7%E5%8F%A4%E7%9D%80",
              "isSearch": true
            },
            {
              "platform": "youtube",
              "label": "Shorts: Daijia cliff walk",
              "url": "https://www.youtube.com/results?search_query=Daijia%20Alley%20Chongqing%20cliffside%20walk%20%E9%87%8D%E5%BA%86%E6%88%B4%E5%AE%B6%E5%B7%B7%E5%B4%96%E5%A3%81%E6%AD%A5%E9%81%93%20%23shorts",
              "isSearch": true
            }
          ],
          "shotList": [
            "Red interlocking beam exterior of Chongqing Art Museum (Chopsticks Bldg).",
            "Vintage work jackets, Y2K outerwear, and second-hand racks inside 3RE CLOSET.",
            "Cliffside catwalk deck framing Hongyadong stilt roofs below."
          ],
          "lookForNote": "3RE CLOSET sits at Daijia Alley No. 25 Unit 1 above Guaguajun Cafe. Inspect zips and linings carefully on vintage jackets."
        },
        {
          "id": "d4-s6",
          "timeSlot": "17:30–19:45",
          "duration": "2h 15m",
          "title": "Hongyadong & Qiansimen Bridge from Grand Theatre Riverside",
          "chineseName": "大剧院江滩公园 / 千厮门大桥 / 洪崖洞",
          "stepType": "sight",
          "halalStatus": "n/a",
          "transitToNext": {
            "mode": "DiDi",
            "shortInstruction": "25m DiDi to Nanshan BBQ / Hotpot",
            "routeDetail": "Grand Theatre north bank across Yangtze to Nanshan hillside",
            "estMinutes": 25,
            "estRmb": "¥30–40"
          },
          "winterTip": "Winter Hongyadong lights turn on 18:00–18:30 while Qiansimen Bridge lights up ~19:30. Stay until 19:35 to catch both glowing together. Ignore fast-track scalpers.",
          "image": "/itinerary/images/venues/chongqing/hongyadong-grand-theatre-riverside/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/hongyadong-grand-theatre-riverside/01.webp",
            "/itinerary/images/venues/chongqing/hongyadong-grand-theatre-riverside/02.webp",
            "/itinerary/images/venues/chongqing/hongyadong-grand-theatre-riverside/03.webp",
            "/itinerary/images/venues/chongqing/hongyadong-grand-theatre-riverside/04.webp",
          ],
          "swaps": [
            {
              "id": "d4-s6-swap-pride",
              "title": "Pride of Times 32F Cyberpunk Rooftop",
              "chineseName": "时代天骄 (新华路4号附1号 RT32)",
              "category": "sight",
              "transitFromPath": "10m walk, Chaotianmen",
              "notes": "Open-air rooftop wedged inside skyscrapers facing Raffles City (19:00–23:00, ~¥58). Top cyberpunk portrait angle.",
              "image": "/itinerary/images/venues/chongqing/pride-of-times-rooftop/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/pride-of-times-rooftop/01.webp",
                "/itinerary/images/venues/chongqing/pride-of-times-rooftop/02.webp",
                "/itinerary/images/venues/chongqing/pride-of-times-rooftop/03.webp",
                "/itinerary/images/venues/chongqing/pride-of-times-rooftop/04.webp",
              ],
              "videoPreviews": [
                {
                  "platform": "youtube",
                  "label": "Shorts: Pride of Times CQ",
                  "url": "https://www.youtube.com/results?search_query=Pride%20of%20Times%20building%20Chongqing%20Raffles%20City%20%E6%97%B6%E4%BB%A3%E5%A4%A9%E9%AA%84%E9%87%8D%E5%BA%86%20%23shorts",
                  "isSearch": true
                },
                {
                  "platform": "tiktok",
                  "label": "TikTok: Pride of Times",
                  "url": "https://www.tiktok.com/search?q=Pride%20of%20Times%20Chongqing%2032F%20rooftop%20%E9%87%8D%E5%BA%86%E6%97%B6%E4%BB%A3%E5%A4%A9%E9%AA%84%E6%9C%BA%E4%BD%8D",
                  "isSearch": true
                }
              ],
              "shotList": [
                "Centered rooftop portrait looking directly at lit Raffles City sails.",
                "Dense flanking skyscraper canyon framing the sky.",
                "32F RT32 entrance terrace glow at blue hour."
              ],
              "lookForNote": "No. 4 Attached No. 1 Xinhua Rd, Chaotianmen (32F RT32 Cloud Deck). Arrive after 19:00 once Raffles lights are fully on."
            }
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Watch: Grand Theatre Night",
              "url": "https://www.youtube.com/watch?v=GTYmum1gqd4",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Hongyadong Night",
              "url": "https://www.youtube.com/watch?v=RKC1U8uJuw4",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Hongyadong riverside",
              "url": "https://www.tiktok.com/search?q=Grand%20Theatre%20Riverside%20Chongqing%20Hongyadong%20night%20%E5%A4%A7%E5%89%A7%E9%99%A2%E6%B1%9F%E6%BB%A9%E5%85%AC%E5%9B%AD%E6%B4%AA%E5%B4%96%E6%B4%9E",
              "isSearch": true
            }
          ],
          "shotList": [
            "Full river reflection shot of golden Hongyadong stilt houses from Grand Theatre beach.",
            "Qiansimen Bridge cable arches lit after 19:30 alongside Hongyadong.",
            "Wide skyline panorama across the Jialing River with passing cruise boats."
          ],
          "lookForNote": "Never pay ¥20–50 fast-track elevator scalpers inside Hongyadong; the opposite riverside park is free and gives the far better photo."
        },
        {
          "id": "d4-s7",
          "timeSlot": "20:15–22:00",
          "duration": "1h 45m",
          "title": "Nanshan Skyline BBQ: Zhang San De Kao Rou (or Cliff Hotpot)",
          "chineseName": "张三的烤肉 / 南山琵琶园",
          "stepType": "food",
          "halalStatus": "no-pork-ok",
          "transitToNext": {
            "mode": "DiDi",
            "shortInstruction": "25m DiDi back to S·island 43F",
            "routeDetail": "Nanshan hill back across river to Jiefangbei",
            "estMinutes": 25,
            "estRmb": "¥35"
          },
          "winterTip": "Order beef, lamb, chicken, squid, and veggies (skip pork belly and sausage; Chongqing hotpot base is beef tallow niuyou). Confirm 不要猪肉，不要猪油.",
          "image": "/itinerary/images/venues/chongqing/zhang-san-de-kao-rou-nanshan/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/zhang-san-de-kao-rou-nanshan/01.webp",
            "/itinerary/images/venues/chongqing/zhang-san-de-kao-rou-nanshan/02.webp",
            "/itinerary/images/venues/chongqing/zhang-san-de-kao-rou-nanshan/03.webp",
            "/itinerary/images/venues/chongqing/zhang-san-de-kao-rou-nanshan/04.webp",
          ],
          "swaps": [
            {
              "id": "d4-s7-swap-kaya",
              "title": "Kaya Turkish Halal Restaurant",
              "chineseName": "卡亚土耳其餐厅 (英利大融城6楼)",
              "category": "food",
              "transitFromPath": "3m walk from S·island",
              "notes": "Skip the Nanshan hill ride and eat 100% halal kebabs and flatbread right by Jiefangbei.",
              "image": "/itinerary/images/venues/chongqing/kaya-turkish-halal/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/kaya-turkish-halal/01.webp",
                "/itinerary/images/venues/chongqing/kaya-turkish-halal/02.webp",
                "/itinerary/images/venues/chongqing/kaya-turkish-halal/03.webp",
                "/itinerary/images/venues/chongqing/kaya-turkish-halal/04.webp",
              ]
            },
            {
              "id": "d4-s7-swap-pride",
              "title": "Quick Halal Noodles + Pride of Times 32F",
              "chineseName": "时代天骄 (19:00–23:00)",
              "category": "sight",
              "transitFromPath": "10m walk, Chaotianmen",
              "notes": "Swap the Nanshan dinner ride for a crisp ~¥58 late rooftop photo session facing Raffles City.",
              "image": "/itinerary/images/venues/chongqing/pride-of-times-rooftop/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/pride-of-times-rooftop/01.webp",
                "/itinerary/images/venues/chongqing/pride-of-times-rooftop/02.webp",
                "/itinerary/images/venues/chongqing/pride-of-times-rooftop/03.webp",
                "/itinerary/images/venues/chongqing/pride-of-times-rooftop/04.webp",
              ]
            }
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Watch: Nanshan Pipa Yuan",
              "url": "https://www.youtube.com/watch?v=jADtXlvY6rA",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Hilltop Hotpot Tour",
              "url": "https://www.youtube.com/watch?v=h5IQ2KNBE44",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Zhang San De BBQ",
              "url": "https://www.tiktok.com/search?q=Chongqing%20Nanshan%20skyline%20BBQ%20hotpot%20%E9%87%8D%E5%BA%86%E5%8D%97%E5%B1%B1%E5%BC%A0%E4%B8%89%E7%9A%84%E7%83%A4%E8%82%89",
              "isSearch": true
            }
          ],
          "shotList": [
            "Outdoor charcoal BBQ grill framed against glittering Yuzhong skyline.",
            "Beef brisket, spiced lamb skewers, squid, and roasted mushrooms (zero pork).",
            "Stepped hillside lantern terraces climbing Nanshan at night."
          ],
          "lookForNote": "Ask specifically for a clean grill grate or beef-only station; skip pork belly/bacon platters and double-check dipping oil."
        }
      ],
      "dayBackups": [
        {
          "id": "d4-b1",
          "title": "Beicang Cultural Park & Guanyinqiao Fangyuan LIVE",
          "chineseName": "北仓文创街区 / 观音桥方圆LIVE",
          "category": "shopping",
          "transitFromPath": "18m Metro L3 to Guanyinqiao",
          "notes": "Former textile warehouse alleys packed with independent menswear studios, vintage shops, and cafes, linked to Fangyuan LIVE underground streetwear mall (YESCCI, graphic labels).",
          "image": "/itinerary/images/venues/chongqing/beicang-fangyuan-live/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/beicang-fangyuan-live/01.webp",
            "/itinerary/images/venues/chongqing/beicang-fangyuan-live/02.webp",
            "/itinerary/images/venues/chongqing/beicang-fangyuan-live/03.webp",
            "/itinerary/images/venues/chongqing/beicang-fangyuan-live/04.webp",
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Watch: Beicang Walk",
              "url": "https://www.youtube.com/watch?v=pkhczOEwNA0",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Beicang 4K Tour",
              "url": "https://www.youtube.com/watch?v=C6HJ9H5l1MI",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Fangyuan LIVE CQ",
              "url": "https://www.tiktok.com/search?q=Guanyinqiao%20Fangyuan%20LIVE%20Chongqing%20streetwear%20%E8%A7%82%E9%9F%B3%E6%A1%A5%E6%96%B9%E5%9C%86LIVE",
              "isSearch": true
            }
          ],
          "shotList": [
            "Underground neon streetwear corridors and indie stalls inside Fangyuan LIVE.",
            "Brick-and-ivy courtyard boutiques and Beicang Library staircase.",
            "Independent coffee counters tucked down Taping residential lanes."
          ],
          "lookForNote": "Best weekday afternoon detour if arriving early or wanting heavier streetwear browsing than Daijia Alley."
        },
        {
          "id": "d4-b2",
          "title": "Kaya Turkish Restaurant (Halal Backup)",
          "chineseName": "卡亚土耳其餐厅 (英利大融城6楼)",
          "category": "food",
          "transitFromPath": "3m walk from Jiefangbei",
          "notes": "Low-effort non-spicy 100% halal dinner right beside S·island if skipping Nanshan.",
          "image": "/itinerary/images/venues/chongqing/kaya-turkish-halal/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/kaya-turkish-halal/01.webp",
            "/itinerary/images/venues/chongqing/kaya-turkish-halal/02.webp",
            "/itinerary/images/venues/chongqing/kaya-turkish-halal/03.webp",
            "/itinerary/images/venues/chongqing/kaya-turkish-halal/04.webp",
          ]
        }
      ]
    },

    {
      "dayNumber": 5,
      "date": "2027-01-16",
      "weekdayLabel": "Sat Jan 16",
      "regionId": "chongqing",
      "headline": "Shancheng-Shibati, 1949 Matinee, Cloud Eye Dusk & Drone Night",
      "baseLocation": "Jiefangbei / South Bank",
      "steps": [
        {
          "id": "d5-s1",
          "timeSlot": "09:45–11:25",
          "duration": "1h 40m",
          "title": "Shancheng Lane Downhill Cliff Walk into Shibati",
          "chineseName": "山城巷 -> 十八梯",
          "stepType": "sight",
          "halalStatus": "n/a",
          "transitToNext": {
            "mode": "Metro",
            "shortInstruction": "Metro L1 to Ciqikou (35m)",
            "routeDetail": "Line 1 Xiaoshizi to Ciqikou (~35m, ¥4) or DiDi (~30m, ¥35)",
            "estMinutes": 35,
            "estRmb": "¥4"
          },
          "winterTip": "Start uphill at Qixinggang Metro Exit 1 and walk strictly downhill along the cliffside plankways and lantern stairs straight into Shibati for morning coffee. Keeps Saturday legs fresh before a late night.",
          "image": "/itinerary/images/venues/chongqing/shancheng-lane-shibati/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/shancheng-lane-shibati/01.webp",
            "/itinerary/images/venues/chongqing/shancheng-lane-shibati/02.webp",
            "/itinerary/images/venues/chongqing/shancheng-lane-shibati/03.webp",
            "/itinerary/images/venues/chongqing/shancheng-lane-shibati/04.webp",
          ],
          "swaps": [
            {
              "id": "d5-s1-swap-beicang",
              "title": "Beicang Cultural Park & Fangyuan LIVE Streetwear",
              "chineseName": "北仓文创街区 / 观音桥方圆LIVE",
              "category": "shopping",
              "transitFromPath": "18m Metro L3 to Guanyinqiao",
              "notes": "Swap the morning cliff walk for Chongqing's top indie streetwear, warehouse cafe, and underground mall block.",
              "image": "/itinerary/images/venues/chongqing/beicang-fangyuan-live/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/beicang-fangyuan-live/01.webp",
                "/itinerary/images/venues/chongqing/beicang-fangyuan-live/02.webp",
                "/itinerary/images/venues/chongqing/beicang-fangyuan-live/03.webp",
                "/itinerary/images/venues/chongqing/beicang-fangyuan-live/04.webp",
              ],
              "videoPreviews": [
                {
                  "platform": "youtube",
                  "label": "Watch: Beicang Park",
                  "url": "https://www.youtube.com/watch?v=pkhczOEwNA0",
                  "isSearch": false
                }
              ]
            }
          ],
          "nearbySpots": [
            {
              "id": "d5-s1-n1",
              "title": "Shancheng Lamb Restaurant",
              "chineseName": "山城羊肉馆 (民生路9号阳光星座2楼)",
              "category": "food",
              "transitFromPath": "5m walk north of Shibati",
              "notes": "Warm pork-free lamb soup and rice noodles opposite Shihuishi market.",
              "image": "/itinerary/images/venues/chongqing/shancheng-lamb-restaurant/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/shancheng-lamb-restaurant/01.webp",
                "/itinerary/images/venues/chongqing/shancheng-lamb-restaurant/02.webp",
                "/itinerary/images/venues/chongqing/shancheng-lamb-restaurant/03.webp",
                "/itinerary/images/venues/chongqing/shancheng-lamb-restaurant/04.webp",
              ]
            }
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Watch: Shancheng & Shibati",
              "url": "https://www.youtube.com/watch?v=MoNiRdGBl84",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Shancheng Lane",
              "url": "https://www.tiktok.com/search?q=Shancheng%20Lane%20downhill%20walk%20Shibati%20Chongqing%20%E5%B1%B1%E5%9F%8E%E5%B7%B7%E5%8D%81%E5%85%AB%E6%A2%AF",
              "isSearch": true
            }
          ],
          "shotList": [
            "Elevated cliff plankway hugging old brick residences above the Yangtze.",
            "Tiered wooden eaves and red lantern staircases descending into Shibati.",
            "Quiet mid-morning indie coffee terrace perched halfway down the slope."
          ],
          "lookForNote": "Always start from Qixinggang (top) down to Shibati (bottom); doing it in reverse means climbing hundreds of steep steps."
        },
        {
          "id": "d5-s2",
          "timeSlot": "12:00–13:20",
          "duration": "1h 20m",
          "title": "Quick Ciqikou Stroll & Early Pork-Free Lunch",
          "chineseName": "磁器口古镇",
          "stepType": "food",
          "halalStatus": "no-pork-ok",
          "transitToNext": {
            "mode": "Walk",
            "shortInstruction": "Walk 10m to 1949 Theatre lobby",
            "routeDetail": "Ciqikou west exit toward Chongqing 1949 Grand Theatre (arrive 13:30)",
            "estMinutes": 10,
            "estRmb": "Free"
          },
          "winterTip": "Grab beef noodles or lamb skewers near Ciqikou side lanes and reach the 1949 lobby by 13:30 to collect English audio headsets.",
          "image": "/itinerary/images/venues/chongqing/ciqikou-ancient-town/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/ciqikou-ancient-town/01.webp",
            "/itinerary/images/venues/chongqing/ciqikou-ancient-town/02.webp",
            "/itinerary/images/venues/chongqing/ciqikou-ancient-town/03.webp",
            "/itinerary/images/venues/chongqing/ciqikou-ancient-town/04.webp",
          ],
          "videoPreviews": [
            {
              "platform": "tiktok",
              "label": "TikTok: Ciqikou food",
              "url": "https://www.tiktok.com/search?q=Ciqikou%20ancient%20town%20Chongqing%20beef%20noodles%20%E7%A3%81%E5%99%A8%E5%8F%A3%E5%8F%A4%E9%95%87%E7%BE%8E%E9%A3%9F",
              "isSearch": true
            }
          ],
          "shotList": [
            "Traditional carved timber storefronts along the main cobble lane.",
            "Hot bowl of braised beef noodles (牛肉面) before the matinee.",
            "Calm upper riverside tea terrace away from the main souvenir crush."
          ],
          "lookForNote": "Skip twisted fried dough stalls cooked in shared lard/oil unless confirmed vegetable oil; stick to clear beef noodle shops."
        },
        {
          "id": "d5-s3",
          "timeSlot": "14:00–15:15",
          "duration": "1h 15m",
          "title": "Chongqing 1949 Rotating Theatre (14:00 Matinee)",
          "chineseName": "重庆1949大剧院",
          "stepType": "sight",
          "halalStatus": "n/a",
          "transitToNext": {
            "mode": "DiDi",
            "shortInstruction": "20m DiDi to Liziba / Line 2",
            "routeDetail": "1949 Theatre east to Metro Line 2 boarding station before Liziba",
            "estMinutes": 20,
            "estRmb": "¥25"
          },
          "winterTip": "Book the 14:00 matinee (not 16:00) so Cloud Eye sunset, Deyi World, and the 20:30 Drone Show all fit comfortably. Latecomers are barred from rotating seats.",
          "image": "/itinerary/images/venues/chongqing/chongqing-1949-theatre/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/chongqing-1949-theatre/01.webp",
            "/itinerary/images/venues/chongqing/chongqing-1949-theatre/02.webp",
            "/itinerary/images/venues/chongqing/chongqing-1949-theatre/03.webp",
            "/itinerary/images/venues/chongqing/chongqing-1949-theatre/04.webp",
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Watch: 1949 Full Performance",
              "url": "https://www.youtube.com/watch?v=DCy-SomAE0I",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Rotating Stage Clip",
              "url": "https://www.youtube.com/watch?v=i02WnZm8w8U",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Chongqing 1949",
              "url": "https://www.tiktok.com/search?q=Chongqing%201949%20rotating%20theatre%20review%20%E9%87%8D%E5%BA%861949%E5%A4%A7%E5%89%A7%E9%99%A2",
              "isSearch": true
            }
          ],
          "shotList": [
            "Massive 360-degree rotating concentric stage rings and multi-story jailhouse sets.",
            "Red-brick architectural theatre facade beside Ciqikou.",
            "Circular seating deck perspective before the lights drop."
          ],
          "lookForNote": "Strictly non-refundable and non-changeable. Be seated before 13:50; doors lock once rings start turning."
        },
        {
          "id": "d5-s4",
          "timeSlot": "15:40–16:15",
          "duration": "35m",
          "title": "Ride Metro Line 2 Through Liziba Station",
          "chineseName": "李子坝轻轨站",
          "stepType": "transit",
          "halalStatus": "n/a",
          "visualMode": "photo",
          "transitToNext": {
            "mode": "Metro",
            "shortInstruction": "Stay on L2 to Linjiangmen (18m)",
            "routeDetail": "Line 2 east to Linjiangmen (~12m, ¥2) + 6m walk to Kuixinglou",
            "estMinutes": 18,
            "estRmb": "¥2"
          },
          "winterTip": "Stand right at the front or rear cab glass to film entering directly through the apartment building; skip the crowded street viewing deck.",
          "image": "/itinerary/images/venues/chongqing/liziba-monorail-station/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/liziba-monorail-station/01.webp",
            "/itinerary/images/venues/chongqing/liziba-monorail-station/02.webp",
            "/itinerary/images/venues/chongqing/liziba-monorail-station/03.webp",
            "/itinerary/images/venues/chongqing/liziba-monorail-station/04.webp",
          ],
          "nearbySpots": [
            {
              "id": "d5-s4-n1",
              "title": "TESTBED 2 Creative Park (Eling)",
              "chineseName": "鹅岭二厂文创公园",
              "category": "shopping",
              "transitFromPath": "1 stop / 10m DiDi uphill",
              "notes": "Converted printing factory at Yuzhong's highest point with industrial rooftops, indie graphic tee studios, workwear racks, and coffee.",
              "image": "/itinerary/images/venues/chongqing/testbed-2-creative-park/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/testbed-2-creative-park/01.webp",
                "/itinerary/images/venues/chongqing/testbed-2-creative-park/02.webp",
                "/itinerary/images/venues/chongqing/testbed-2-creative-park/03.webp",
                "/itinerary/images/venues/chongqing/testbed-2-creative-park/04.webp",
              ],
              "videoPreviews": [
                {
                  "platform": "youtube",
                  "label": "Watch: Testbed 2 Guide",
                  "url": "https://www.youtube.com/watch?v=rMxwITGbIEw",
                  "isSearch": false
                },
                {
                  "platform": "tiktok",
                  "label": "TikTok: Testbed 2 Eling",
                  "url": "https://www.tiktok.com/search?q=Testbed%202%20Eling%20Chongqing%20%E9%B9%85%E5%B2%AD%E4%BA%8C%E5%8E%82%E6%96%87%E5%88%9B%E5%85%AC%E5%9B%AD",
                  "isSearch": true
                }
              ],
              "shotList": [
                "Exposed red-brick and steel catwalk terraces looking across both rivers.",
                "Indie workwear, vintage denim, and local print-tee boutiques.",
                "Rooftop concrete sign walls in late-afternoon haze."
              ],
              "lookForNote": "Worth a quick swing only if ahead of schedule; do not delay Cloud Eye sunset (18:17)."
            }
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Watch: Riding Liziba Train",
              "url": "https://www.youtube.com/watch?v=3Iur2dihcZw",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Liziba Deck",
              "url": "https://www.youtube.com/watch?v=TORuCxWvBRw",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Liziba POV",
              "url": "https://www.tiktok.com/search?q=Liziba%20monorail%20through%20building%20POV%20Chongqing%20%E6%9D%8E%E5%AD%90%E5%9D%9D%E8%BD%BB%E8%BD%A8",
              "isSearch": true
            }
          ],
          "shotList": [
            "POV video through front monorail window approaching the residential tunnel.",
            "Riverside cliff track curving beside the Jialing River.",
            "Classic wide shot of the train emerging from floors 6–8."
          ],
          "lookForNote": "Skip the ground-floor selfie pack; filming from inside the first carriage beats standing on the platform sidewalk."
        },
        {
          "id": "d5-s5",
          "timeSlot": "16:25–17:00",
          "duration": "35m",
          "title": "Kuixinglou Square (22F Optical Illusion)",
          "chineseName": "魁星楼",
          "stepType": "sight",
          "halalStatus": "n/a",
          "transitToNext": {
            "mode": "Walk",
            "shortInstruction": "Walk 12m to Cloud Eye 67F",
            "routeDetail": "Linjiangmen south-east to United International Bldg (Cloud Eye)",
            "estMinutes": 12,
            "estRmb": "Free"
          },
          "winterTip": "Walk directly off a flat street plaza straight onto what turns out to be a 22nd-floor rooftop skybridge. Free.",
          "image": "/itinerary/images/venues/chongqing/kuixinglou-square/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/kuixinglou-square/01.webp",
            "/itinerary/images/venues/chongqing/kuixinglou-square/02.webp",
            "/itinerary/images/venues/chongqing/kuixinglou-square/03.webp",
            "/itinerary/images/venues/chongqing/kuixinglou-square/04.webp",
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Watch: 22F Ground Floor",
              "url": "https://www.youtube.com/watch?v=C1IJw9cwctY",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Kuixinglou 22F",
              "url": "https://www.tiktok.com/search?q=Kuixinglou%2022nd%20floor%20Chongqing%20%E9%AD%81%E6%98%9F%E6%A5%BC22%E6%A5%BC",
              "isSearch": true
            }
          ],
          "shotList": [
            "Walk-on shot panning from flat plaza directly over the 22-story drop.",
            "Twin steel skybridges connecting the high-rise residential towers.",
            "Street-level angle looking straight up from the lower road."
          ],
          "lookForNote": "Free 20-minute architectural photo stop right on the walking line to Cloud Eye."
        },
        {
          "id": "d5-s6",
          "timeSlot": "17:15–18:25",
          "duration": "1h 10m",
          "title": "Cloud Eye Observatory (67F Sunset & Blue Hour)",
          "chineseName": "云端之眼 (联合国际67楼)",
          "stepType": "sight",
          "halalStatus": "n/a",
          "transitToNext": {
            "mode": "Walk",
            "shortInstruction": "Walk 10m to Deyi World",
            "routeDetail": "United International Bldg west to Deyi World neon plaza",
            "estMinutes": 10,
            "estRmb": "Free"
          },
          "winterTip": "Sunset is 18:17. Arrive at 17:15 for daylight-to-neon blue hour across the 360-degree open rooftop (~¥68, open until 23:00).",
          "image": "/itinerary/images/venues/chongqing/cloud-eye-observatory/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/cloud-eye-observatory/01.webp",
            "/itinerary/images/venues/chongqing/cloud-eye-observatory/02.webp",
            "/itinerary/images/venues/chongqing/cloud-eye-observatory/03.webp",
            "/itinerary/images/venues/chongqing/cloud-eye-observatory/04.webp",
          ],
          "swaps": [
            {
              "id": "d5-s6-swap-pride",
              "title": "Pride of Times 32F Rooftop",
              "chineseName": "时代天骄 (新华路4号附1号)",
              "category": "sight",
              "transitFromPath": "8m walk, Chaotianmen",
              "notes": "19:00–23:00 (~¥58). Street-level cyberpunk skyline framing Raffles City straight ahead.",
              "image": "/itinerary/images/venues/chongqing/pride-of-times-rooftop/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/pride-of-times-rooftop/01.webp",
                "/itinerary/images/venues/chongqing/pride-of-times-rooftop/02.webp",
                "/itinerary/images/venues/chongqing/pride-of-times-rooftop/03.webp",
                "/itinerary/images/venues/chongqing/pride-of-times-rooftop/04.webp",
              ]
            },
            {
              "id": "d5-s6-swap-cableway",
              "title": "Yangtze River Cableway",
              "chineseName": "长江索道",
              "category": "sight",
              "transitFromPath": "Next door to Cloud Eye",
              "notes": "¥30 one-way. Only worth boarding if the live WeChat queue shows under 30 minutes.",
              "image": "/itinerary/images/venues/chongqing/yangtze-river-cableway/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/yangtze-river-cableway/01.webp",
                "/itinerary/images/venues/chongqing/yangtze-river-cableway/02.webp",
                "/itinerary/images/venues/chongqing/yangtze-river-cableway/03.webp",
                "/itinerary/images/venues/chongqing/yangtze-river-cableway/04.webp",
              ]
            }
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Watch: Cloud Eye 67F",
              "url": "https://www.youtube.com/watch?v=uFd_lmhvr9o",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Ticket Guide",
              "url": "https://www.youtube.com/watch?v=5zsPiEh7-rY",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Cloud Eye sunset",
              "url": "https://www.tiktok.com/search?q=Cloud%20Eye%20Chongqing%2067F%20sunset%20%E4%BA%91%E7%AB%AF%E4%B9%8B%E7%9C%BC%E9%87%8D%E5%BA%86",
              "isSearch": true
            }
          ],
          "shotList": [
            "360-degree open helipad sunset shot framing both rivers and Yuzhong spires.",
            "Blue-hour transition as Raffles City and bridges ignite below.",
            "Glass guardrail corner overlooking the Yangtze Cableway cables."
          ],
          "lookForNote": "Windy on the 67F open roof in January: keep a shell jacket and gloves handy. Check visibility before buying if heavy fog settles."
        },
        {
          "id": "d5-s7",
          "timeSlot": "18:35–19:15",
          "duration": "40m",
          "title": "Deyi World Neon Cyberpunk Alley",
          "chineseName": "得意世界",
          "stepType": "sight",
          "halalStatus": "n/a",
          "transitToNext": {
            "mode": "Metro",
            "shortInstruction": "Metro L6 to Danzishi (Nanbin closed)",
            "routeDetail": "Line 6 Xiaoshizi to Danzishi Station + walk to Xiahaoli / Changjiahui (Nanbin Rd closes to cars ~16:00)",
            "estMinutes": 25,
            "estRmb": "¥3"
          },
          "winterTip": "Shoot Deyi World BEFORE crossing the river for the drone show; winter neon facades switch off around 21:30. Only 8m walk from S·island.",
          "image": "/itinerary/images/venues/chongqing/deyi-world-neon-alley/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/deyi-world-neon-alley/01.webp",
            "/itinerary/images/venues/chongqing/deyi-world-neon-alley/02.webp",
            "/itinerary/images/venues/chongqing/deyi-world-neon-alley/03.webp",
            "/itinerary/images/venues/chongqing/deyi-world-neon-alley/04.webp",
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Watch: Cyberpunk CQ Tour",
              "url": "https://www.youtube.com/watch?v=H1MdvcpIZHA",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Deyi World neon",
              "url": "https://www.tiktok.com/search?q=Deyi%20World%20Chongqing%20cyberpunk%20neon%20%E5%BE%97%E6%84%8F%E4%B8%96%E7%95%8C%E9%87%8D%E5%BA%86",
              "isSearch": true
            }
          ],
          "shotList": [
            "Vertical stacked red/blue Chinese neon signboards along the narrow lane.",
            "Wet-pavement reflections underneath stacked pedestrian walkways.",
            "Multi-story storefront contrast looking back toward Jiefangbei towers."
          ],
          "lookForNote": "Leave by 19:15 sharp so you ride Metro Line 6 to Danzishi calmly; Nanbin Rd blocks DiDi cars from ~16:00 on drone nights."
        },
        {
          "id": "d5-s8",
          "timeSlot": "19:40–21:00",
          "duration": "1h 20m",
          "title": "Xiahaoli Lantern Archway & 20:30 Changjiahui Drone Show",
          "chineseName": "下浩里老街 / 长嘉汇无人机表演",
          "stepType": "sight",
          "halalStatus": "n/a",
          "transitToNext": {
            "mode": "Metro",
            "shortInstruction": "Metro L6 / DiDi to Jiaochangkou",
            "routeDetail": "Return from Danzishi across river to No. 5 Zhongxing Rd (Muslim Bldg)",
            "estMinutes": 20,
            "estRmb": "¥3–20"
          },
          "winterTip": "VERIFY JAN 2027 OFFICIAL SCHEDULE on Jan 3–5 (Jan 2026 paused mid-month Saturday shows). Pair lantern-lit Xiahaoli hillside alleys with Changjiahui riverfront (Metro L6 Danzishi — Nanbin Rd closes to cars ~16:00).",
          "image": "/itinerary/images/venues/chongqing/xiahaoli-changjiahui-drone-show/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/xiahaoli-changjiahui-drone-show/01.webp",
            "/itinerary/images/venues/chongqing/xiahaoli-changjiahui-drone-show/02.webp",
            "/itinerary/images/venues/chongqing/xiahaoli-changjiahui-drone-show/03.webp",
            "/itinerary/images/venues/chongqing/xiahaoli-changjiahui-drone-show/04.webp",
          ],
          "swaps": [
            {
              "id": "d5-s8-swap-commune",
              "title": "COMMUNE 2F Changjiahui (Top Pick)",
              "chineseName": "COMMUNE幻师 (长嘉汇店2楼)",
              "category": "food",
              "transitFromPath": "Changjiahui 2F window",
              "notes": "Western menu (easiest pork-free options) plus panoramic river and drone windows. Reserve a 2F window table early.",
              "image": "/itinerary/images/venues/chongqing/commune-changjiahui/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/commune-changjiahui/01.webp",
                "/itinerary/images/venues/chongqing/commune-changjiahui/02.webp",
                "/itinerary/images/venues/chongqing/commune-changjiahui/03.webp",
                "/itinerary/images/venues/chongqing/commune-changjiahui/04.webp",
              ]
            },
            {
              "id": "d5-s8-swap-sparkling",
              "title": "Sparkling Sky Bar (Changjiahui L6)",
              "chineseName": "北纬30°重庆之眼 (长嘉汇L6)",
              "category": "sight",
              "transitFromPath": "Changjiahui L6 terrace",
              "notes": "Opens 19:30 (69 Taichang Rd, beside Sisyphe Books). 270-degree river terrace, Sky Mirror, and crystal wall. Physical passport required.",
              "image": "/itinerary/images/venues/chongqing/sparkling-sky-bar/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/sparkling-sky-bar/01.webp",
                "/itinerary/images/venues/chongqing/sparkling-sky-bar/02.webp",
                "/itinerary/images/venues/chongqing/sparkling-sky-bar/03.webp",
                "/itinerary/images/venues/chongqing/sparkling-sky-bar/04.webp",
              ]
            },
            {
              "id": "d5-s8-swap-yinghuadu",
              "title": "Ying Hua Du Hotpot (3F) or Qingshu Chinese",
              "chineseName": "莺花渡火锅(3楼) / 情书·中餐厅",
              "category": "food",
              "transitFromPath": "Changjiahui 3F riverfront",
              "notes": "Ying Hua Du serves beef-tallow hotpot with high window minimum spend on show nights (skip pork buns). At Qingshu verify no-pork and no-lard dish by dish.",
              "image": "/itinerary/images/venues/chongqing/yinghuadu-hotpot/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/yinghuadu-hotpot/01.webp",
                "/itinerary/images/venues/chongqing/yinghuadu-hotpot/02.webp",
                "/itinerary/images/venues/chongqing/yinghuadu-hotpot/03.webp",
                "/itinerary/images/venues/chongqing/yinghuadu-hotpot/04.webp",
              ]
            },
            {
              "id": "d5-s8-swap-nodrone",
              "title": "No-Drone Backup: Xiahaoli + Pride of Times 32F",
              "chineseName": "下浩里老街 + 时代天骄",
              "category": "sight",
              "transitFromPath": "10m walk from S·island",
              "notes": "If Jan 16 has no drone show, take your time through Xiahaoli lantern lanes then shoot Pride of Times rooftop (19:00–23:00, ~¥58).",
              "image": "/itinerary/images/venues/chongqing/xiahaoli-pride-no-drone/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/xiahaoli-pride-no-drone/01.webp",
                "/itinerary/images/venues/chongqing/xiahaoli-pride-no-drone/02.webp",
                "/itinerary/images/venues/chongqing/xiahaoli-pride-no-drone/03.webp",
                "/itinerary/images/venues/chongqing/xiahaoli-pride-no-drone/04.webp",
              ]
            }
          ],
          "nearbySpots": [
            {
              "id": "d5-s8-n1",
              "title": "Free Viewpoints: Changjiahui 4F/6F & Clock Tower Sq",
              "chineseName": "长嘉汇4/6楼观景台 / 南滨路钟楼广场",
              "category": "sight",
              "transitFromPath": "On-site Nanbin Rd",
              "notes": "Free unobstructed angles facing Raffles City confluence. Arrive 1.5–2h early to hold railing space on confirmed show nights.",
              "image": "/itinerary/images/venues/chongqing/changjiahui-clock-tower-viewpoints/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/changjiahui-clock-tower-viewpoints/01.webp",
                "/itinerary/images/venues/chongqing/changjiahui-clock-tower-viewpoints/02.webp",
                "/itinerary/images/venues/chongqing/changjiahui-clock-tower-viewpoints/03.webp",
                "/itinerary/images/venues/chongqing/changjiahui-clock-tower-viewpoints/04.webp",
              ]
            },
            {
              "id": "d5-s8-n2",
              "title": "Xiahaoli Indie Shops & Hillside Cafes",
              "chineseName": "下浩里老街买手杂货与江景咖啡",
              "category": "shopping",
              "transitFromPath": "10m walk south along bank",
              "notes": "Restored stone alleys featuring Pllipala / BoomCup design studios, slow-fashion shops, and the archway framing Dongshuimen Bridge.",
              "image": "/itinerary/images/venues/chongqing/xiahaoli-old-street/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/xiahaoli-old-street/01.webp",
                "/itinerary/images/venues/chongqing/xiahaoli-old-street/02.webp",
                "/itinerary/images/venues/chongqing/xiahaoli-old-street/03.webp",
                "/itinerary/images/venues/chongqing/xiahaoli-old-street/04.webp",
              ]
            }
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Watch: CQ Drone Show",
              "url": "https://www.youtube.com/watch?v=lOgTKtcrbHs",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Xiahaoli Old St",
              "url": "https://www.youtube.com/watch?v=pNtSVIC0QYY",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Xiahaoli Walk",
              "url": "https://www.youtube.com/watch?v=wbsybm4iIzY",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Changjiahui drones",
              "url": "https://www.tiktok.com/search?q=Chongqing%20drone%20show%20Changjiahui%20COMMUNE%20%E9%95%BF%E5%98%89%E6%B1%87%E6%97%A0%E4%BA%BA%E6%9C%BA%E8%A1%A8%E6%BC%94",
              "isSearch": true
            }
          ],
          "shotList": [
            "Thousand-drone light formations hovering directly over Raffles City confluence.",
            "Warm lantern archway in Xiahaoli Old Street framing Dongshuimen Bridge.",
            "Panoramic 2F window seating at COMMUNE or L6 terrace at Sparkling Sky Bar."
          ],
          "lookForNote": "Bring physical passport if choosing Sparkling Sky Bar L6. Nanbin Rd shuts to cars ~16:00 on drone nights — always use Metro Line 6 to Danzishi."
        },
        {
          "id": "d5-s9",
          "timeSlot": "21:20–22:45",
          "duration": "1h 25m",
          "title": "Jiaochangkou Halal Hotpot Dinner",
          "chineseName": "真伊顺重庆火锅 (中兴路5号)",
          "stepType": "food",
          "halalStatus": "halal-bonus",
          "transitToNext": {
            "mode": "Walk",
            "shortInstruction": "Walk 8m back to S·island 43F",
            "routeDetail": "Zhongxing Rd Muslim Building north to Xinhua International",
            "estMinutes": 8,
            "estRmb": "Free"
          },
          "winterTip": "100% halal Chongqing hotpot inside the Jiaochangkou Muslim Building (open past midnight). Eating after 21:00 skips dinner queues and keeps drone night stress-free.",
          "image": "/itinerary/images/venues/chongqing/zhenyishun-halal-hotpot/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/zhenyishun-halal-hotpot/01.webp",
            "/itinerary/images/venues/chongqing/zhenyishun-halal-hotpot/02.webp",
            "/itinerary/images/venues/chongqing/zhenyishun-halal-hotpot/03.webp",
            "/itinerary/images/venues/chongqing/zhenyishun-halal-hotpot/04.webp",
          ],
          "swaps": [
            {
              "id": "d5-s9-swap-bunker",
              "title": "Underground City Bunker Hotpot",
              "chineseName": "地下之城老火锅 (吉安路临5号4号洞)",
              "category": "food",
              "transitFromPath": "18m DiDi north, Liangjiang",
              "notes": "Air-raid tunnel beef-tallow hotpot near Longtousi Park South Gate. Order beef, lamb, and veggies; double-check no pork on table.",
              "image": "/itinerary/images/venues/chongqing/underground-city-bunker-hotpot/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/underground-city-bunker-hotpot/01.webp",
                "/itinerary/images/venues/chongqing/underground-city-bunker-hotpot/02.webp",
                "/itinerary/images/venues/chongqing/underground-city-bunker-hotpot/03.webp",
                "/itinerary/images/venues/chongqing/underground-city-bunker-hotpot/04.webp",
              ],
              "videoPreviews": [
                {
                  "platform": "tiktok",
                  "label": "TikTok: Bunker hotpot CQ",
                  "url": "https://www.tiktok.com/search?q=Underground%20City%20Bunker%20hotpot%20Chongqing%20%E9%87%8D%E5%BA%86%E5%9C%B0%E4%B8%8B%E4%B9%8B%E5%9F%8E%E8%80%81%E7%81%AB%E9%94%85",
                  "isSearch": true
                }
              ]
            }
          ],
          "videoPreviews": [
            {
              "platform": "tiktok",
              "label": "TikTok: Halal hotpot CQ",
              "url": "https://www.tiktok.com/search?q=Jiaochangkou%20halal%20hotpot%20Chongqing%20%E7%9C%9F%E4%BC%8A%E9%A1%BA%E9%87%8D%E5%BA%86%E6%B8%85%E7%9C%9F%E7%81%AB%E9%94%85",
              "isSearch": true
            },
            {
              "platform": "youtube",
              "label": "Shorts: Chongqing halal food",
              "url": "https://www.youtube.com/results?search_query=Chongqing%20halal%20hotpot%20Jiefangbei%20%E9%87%8D%E5%BA%86%E6%B8%85%E7%9C%9F%E7%81%AB%E9%94%85%20%23shorts",
              "isSearch": true
            }
          ],
          "shotList": [
            "Split yuan-yang pot (half red chili beef tallow, half clear bone broth).",
            "Thin-sliced halal beef, lamb rolls, lotus root, and potato ribbons.",
            "Lively Muslim Building interior still buzzing past 22:00."
          ],
          "lookForNote": "Ask for a split pot (鸳鸯锅) so you have a mild side when the Sichuan pepper kicks in."
        }
      ],
      "dayBackups": [
        {
          "id": "d5-b1",
          "title": "No-Drone Plan: Pride of Times 32F + Xiahaoli Old Street",
          "chineseName": "时代天骄 / 下浩里老街",
          "category": "sight",
          "transitFromPath": "10m walk from S·island",
          "notes": "If Jan 16 drone show is unscheduled, eat Halal Hotpot at 19:30 then stroll lantern-lit Xiahaoli lanes or shoot Pride of Times 32F rooftop (~¥58).",
          "image": "/itinerary/images/venues/chongqing/xiahaoli-pride-no-drone/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/xiahaoli-pride-no-drone/01.webp",
            "/itinerary/images/venues/chongqing/xiahaoli-pride-no-drone/02.webp",
            "/itinerary/images/venues/chongqing/xiahaoli-pride-no-drone/03.webp",
            "/itinerary/images/venues/chongqing/xiahaoli-pride-no-drone/04.webp",
          ]
        },
        {
          "id": "d5-b2",
          "title": "Yangtze River Cableway",
          "chineseName": "长江索道",
          "category": "sight",
          "transitFromPath": "Next door to Cloud Eye",
          "notes": "¥30 one-way; only worth doing if live WeChat queue is under 30 minutes.",
          "image": "/itinerary/images/venues/chongqing/yangtze-river-cableway/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/yangtze-river-cableway/01.webp",
            "/itinerary/images/venues/chongqing/yangtze-river-cableway/02.webp",
            "/itinerary/images/venues/chongqing/yangtze-river-cableway/03.webp",
            "/itinerary/images/venues/chongqing/yangtze-river-cableway/04.webp",
          ]
        }
      ]
    },

    {
      "dayNumber": 6,
      "date": "2027-01-17",
      "weekdayLabel": "Sun Jan 17",
      "regionId": "chongqing",
      "headline": "Wulong Karst Gorges Full Day & Bayi Haochi / Pride of Times",
      "baseLocation": "Jiefangbei / Wulong Karst",
      "steps": [
        {
          "id": "d6-s1",
          "timeSlot": "07:15–08:00",
          "duration": "45m",
          "title": "Jiefangbei to Chongqing East Railway Station",
          "chineseName": "解放碑 -> 重庆东站",
          "stepType": "transit",
          "halalStatus": "n/a",
          "transitToNext": {
            "mode": "Bullet Train",
            "shortInstruction": "40m CRH train to Wulong South",
            "routeDetail": "Chongqing East to Wulong South (武隆南站) — not old Wulong Station",
            "estMinutes": 40,
            "estRmb": "¥55–70"
          },
          "winterTip": "Take a DiDi (~25m, ¥50) instead of Metro Line 6 (~40m) at 07:15 to save sleep and station walking.",
          "image": "/itinerary/images/chongqing-wulong-2.jpg",
          "images": [
            "/itinerary/images/chongqing-wulong-2.jpg"
          ]
        },
        {
          "id": "d6-s2",
          "timeSlot": "08:15–09:55",
          "duration": "1h 40m",
          "title": "Bullet Train to Wulong South + Scenic Shuttle",
          "chineseName": "重庆东站 -> 武隆南站 -> 仙女山游客中心",
          "stepType": "transit",
          "halalStatus": "n/a",
          "transitToNext": {
            "mode": "Park Shuttle",
            "shortInstruction": "15m internal bus to Three Bridges",
            "routeDetail": "Fairy Mountain Visitor Center down to Three Natural Bridges gate",
            "estMinutes": 15,
            "estRmb": "Included"
          },
          "winterTip": "CRITICAL: Book Wulong South (武隆南站), NOT old Wulong Station. Official shuttle to Fairy Mountain Visitor Center takes 45–60m (¥16).",
          "image": "/itinerary/images/chongqing-wulong-3.jpg",
          "images": [
            "/itinerary/images/chongqing-wulong-3.jpg"
          ]
        },
        {
          "id": "d6-s3",
          "timeSlot": "10:00–13:00",
          "duration": "3h 00m",
          "title": "Wulong Three Natural Bridges",
          "chineseName": "武隆天生三桥",
          "stepType": "sight",
          "halalStatus": "n/a",
          "transitToNext": {
            "mode": "Park Shuttle",
            "shortInstruction": "15m shuttle to Longshuixia Gorge",
            "routeDetail": "Internal park transfer from Three Bridges exit to Longshuixia entrance",
            "estMinutes": 15,
            "estRmb": "¥15"
          },
          "winterTip": "Winter hours: 08:30–16:30. Canyon floor sits around 2–5°C and stays damp; wear warm gloves and grippy shoes.",
          "image": "/itinerary/images/venues/chongqing/wulong-three-natural-bridges/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/wulong-three-natural-bridges/01.webp",
            "/itinerary/images/venues/chongqing/wulong-three-natural-bridges/02.webp",
            "/itinerary/images/venues/chongqing/wulong-three-natural-bridges/03.webp",
            "/itinerary/images/venues/chongqing/wulong-three-natural-bridges/04.webp",
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Watch: Three Natural Bridges",
              "url": "https://www.youtube.com/watch?v=UaJ129LTFPM",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Wulong Day Trip",
              "url": "https://www.youtube.com/watch?v=yp9fN2vq20I",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Wulong Karst",
              "url": "https://www.tiktok.com/search?q=Wulong%20Three%20Natural%20Bridges%20Chongqing%20%E6%AD%A6%E9%9A%86%E5%A4%A9%E7%94%9F%E4%B8%89%E6%A1%A5",
              "isSearch": true
            }
          ],
          "shotList": [
            "Glass elevator descent looking directly down onto the ancient stone courtyard inn.",
            "Three colossal limestone karst arches framed with mist and emerald pools.",
            "Pathway looking straight back up through Tianlong and Qinglong stone spans."
          ],
          "lookForNote": "Bring physical passports for park gates. Wear waterproof trail shoes or shells — constant canyon drip wets every stone stair."
        },
        {
          "id": "d6-s4",
          "timeSlot": "13:00–13:35",
          "duration": "35m",
          "title": "Trail Lunch / Hot Coffee Break",
          "chineseName": "仙女山游客中心简餐",
          "stepType": "free-time",
          "halalStatus": "no-pork-ok",
          "transitToNext": {
            "mode": "Walk",
            "shortInstruction": "Walk 5m to Longshuixia gate",
            "routeDetail": "Cross from Visitor Center lunch stop into Longshuixia queue",
            "estMinutes": 5,
            "estRmb": "Free"
          },
          "winterTip": "Bring bakery buns and snacks from Chongqing so lunch stays grab-and-go and you clear Longshuixia well ahead of the 16:30 winter cutoff.",
          "image": "/itinerary/images/venues/chongqing/fairy-mountain-visitor-center-lunch/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/fairy-mountain-visitor-center-lunch/01.webp",
            "/itinerary/images/venues/chongqing/fairy-mountain-visitor-center-lunch/02.webp",
            "/itinerary/images/venues/chongqing/fairy-mountain-visitor-center-lunch/03.webp",
            "/itinerary/images/venues/chongqing/fairy-mountain-visitor-center-lunch/04.webp",
          ]
        },
        {
          "id": "d6-s5",
          "timeSlot": "13:40–15:25",
          "duration": "1h 45m",
          "title": "Longshuixia Fissure Gorge",
          "chineseName": "龙水峡地缝",
          "stepType": "sight",
          "halalStatus": "n/a",
          "transitToNext": {
            "mode": "Park Shuttle",
            "shortInstruction": "75m shuttle buffer to Wulong South",
            "routeDetail": "Park shuttle (15m) to Visitor Center + Station shuttle (55m, ¥16) to Wulong South",
            "estMinutes": 75,
            "estRmb": "¥16"
          },
          "winterTip": "Steep, wet limestone staircases inside a narrow vertical crack lined with waterfalls.",
          "image": "/itinerary/images/venues/chongqing/longshuixia-fissure-gorge/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/longshuixia-fissure-gorge/01.webp",
            "/itinerary/images/venues/chongqing/longshuixia-fissure-gorge/02.webp",
            "/itinerary/images/venues/chongqing/longshuixia-fissure-gorge/03.webp",
            "/itinerary/images/venues/chongqing/longshuixia-fissure-gorge/04.webp",
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Watch: Longshuixia Guide",
              "url": "https://www.youtube.com/watch?v=ThEAB6o0skE",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Fissure Gorge Walk",
              "url": "https://www.youtube.com/watch?v=r9W1BVLZXfY",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Longshuixia",
              "url": "https://www.tiktok.com/search?q=Longshuixia%20Fissure%20Gorge%20Wulong%20%E9%BE%99%E6%B0%B4%E5%B3%A1%E5%9C%B0%E7%BC%9D",
              "isSearch": true
            }
          ],
          "shotList": [
            "Narrow cliff walkway hugging rushing turquoise gorge streams.",
            "80-meter mist waterfall cascading past steel cliff stairs.",
            "Shaft of daylight peering down between vertical mossy limestone walls."
          ],
          "lookForNote": "Keep one hand on the wet railing throughout. Skip the final exit detour if running close to 15:30 return shuttle time."
        },
        {
          "id": "d6-s6",
          "timeSlot": "15:45–18:45",
          "duration": "3h 00m",
          "title": "Return Buffer: Visitor Center to Wulong South to Chongqing East",
          "chineseName": "武隆南站 -> 重庆东站 -> 解放碑",
          "stepType": "transit",
          "halalStatus": "n/a",
          "winterTip": "Reach the Visitor Center bus stop 1.5–2h before your ~17:30–18:00 CRH train. Sunday evening return trains sell out; book 15 days ahead (Jan 2).",
          "image": "/itinerary/images/chongqing-skyline-3.jpg",
          "images": [
            "/itinerary/images/chongqing-skyline-3.jpg"
          ]
        },
        {
          "id": "d6-s7",
          "timeSlot": "19:15–21:30",
          "duration": "2h 15m",
          "title": "Bayi Haochi Street Snacks & Optional Pride of Times",
          "chineseName": "八一好吃街 / 时代天骄",
          "stepType": "food",
          "halalStatus": "no-pork-ok",
          "transitToNext": {
            "mode": "Walk",
            "shortInstruction": "Walk 5m back to S·island 43F",
            "routeDetail": "Bayi Food St back up to Xinhua International",
            "estMinutes": 5,
            "estRmb": "Free"
          },
          "winterTip": "Reward tired legs right beside Jiefangbei with grilled squid, halal beef skewers, iced jelly (冰粉), and brown sugar rice cakes (红糖糍粑). Avoid pork buns and sausage.",
          "image": "/itinerary/images/venues/chongqing/bayi-haochi-street/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/bayi-haochi-street/01.webp",
            "/itinerary/images/venues/chongqing/bayi-haochi-street/02.webp",
            "/itinerary/images/venues/chongqing/bayi-haochi-street/03.webp",
            "/itinerary/images/venues/chongqing/bayi-haochi-street/04.webp",
          ],
          "swaps": [
            {
              "id": "d6-s7-swap-lamb",
              "title": "Shancheng Lamb Restaurant",
              "chineseName": "山城羊肉馆 (民生路9号)",
              "category": "food",
              "transitFromPath": "6m walk west",
              "notes": "Warm pork-free lamb soup recovery dinner after a chilly gorge day.",
              "image": "/itinerary/images/venues/chongqing/shancheng-lamb-restaurant/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/shancheng-lamb-restaurant/01.webp",
                "/itinerary/images/venues/chongqing/shancheng-lamb-restaurant/02.webp",
                "/itinerary/images/venues/chongqing/shancheng-lamb-restaurant/03.webp",
                "/itinerary/images/venues/chongqing/shancheng-lamb-restaurant/04.webp",
              ]
            },
            {
              "id": "d6-s7-swap-kaya",
              "title": "Kaya Turkish Halal",
              "chineseName": "卡亚土耳其餐厅 (英利大融城6楼)",
              "category": "food",
              "transitFromPath": "3m walk",
              "notes": "Easy sit-down halal kebabs with zero spice.",
              "image": "/itinerary/images/venues/chongqing/kaya-turkish-halal/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/kaya-turkish-halal/01.webp",
                "/itinerary/images/venues/chongqing/kaya-turkish-halal/02.webp",
                "/itinerary/images/venues/chongqing/kaya-turkish-halal/03.webp",
                "/itinerary/images/venues/chongqing/kaya-turkish-halal/04.webp",
              ]
            }
          ],
          "nearbySpots": [
            {
              "id": "d6-s7-n1",
              "title": "Pride of Times 32F Rooftop Nightcap",
              "chineseName": "时代天骄 (新华路4号附1号 RT32)",
              "category": "sight",
              "transitFromPath": "10m walk, Chaotianmen",
              "notes": "19:00–23:00 (~¥58). Great Sunday backup if you skipped it Fri/Sat.",
              "image": "/itinerary/images/venues/chongqing/pride-of-times-rooftop/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/pride-of-times-rooftop/01.webp",
                "/itinerary/images/venues/chongqing/pride-of-times-rooftop/02.webp",
                "/itinerary/images/venues/chongqing/pride-of-times-rooftop/03.webp",
                "/itinerary/images/venues/chongqing/pride-of-times-rooftop/04.webp",
              ]
            }
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Watch: Bayi Food Street",
              "url": "https://www.youtube.com/watch?v=i1T8YkRYbPE",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Non-Spicy Bayi",
              "url": "https://www.youtube.com/watch?v=pMQjvtBkv2c",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Bayi Haochi CQ",
              "url": "https://www.tiktok.com/search?q=Bayi%20Haochi%20street%20food%20Chongqing%20%E5%85%AB%E4%B8%80%E5%A5%BD%E5%90%83%E8%A1%97",
              "isSearch": true
            }
          ],
          "shotList": [
            "Charcoal-seared halal beef skewers and giant grilled squid stalls.",
            "Chilled hand-rubbed bingfen (冰粉) iced jelly loaded with rose syrup and fruit.",
            "Crisp brown sugar glutinous rice cakes (红糖糍粑) sizzling in syrup."
          ],
          "lookForNote": "Look for 清真 signs for beef skewers; skip spicy pork intestines (肥肠) and lard-fried flatbreads."
        }
      ],
      "dayBackups": [
        {
          "id": "d6-b1",
          "title": "Skip Longshuixia: Early CRH + Xiahaoli Dusk",
          "chineseName": "下浩里老街 / 十八梯",
          "category": "sight",
          "transitFromPath": "Catch ~15:30 CRH back to CQ",
          "notes": "Smart pivot if tired or if winter gorge stairs are icy.",
          "image": "/itinerary/images/venues/chongqing/xiahaoli-shibati-dusk-backup/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/xiahaoli-shibati-dusk-backup/01.webp",
            "/itinerary/images/venues/chongqing/xiahaoli-shibati-dusk-backup/02.webp",
            "/itinerary/images/venues/chongqing/xiahaoli-shibati-dusk-backup/03.webp",
            "/itinerary/images/venues/chongqing/xiahaoli-shibati-dusk-backup/04.webp",
          ]
        },
        {
          "id": "d6-b2",
          "title": "Trip.com Private Car / Small-Group Van",
          "chineseName": "解放碑武隆直通车",
          "category": "activity",
          "transitFromPath": "~2.5h highway each way",
          "notes": "Eliminates 2 rail/shuttle transfers if Sunday train times do not align cleanly.",
          "image": "/itinerary/images/venues/chongqing/wulong-private-van-tour/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/wulong-private-van-tour/01.webp",
            "/itinerary/images/venues/chongqing/wulong-private-van-tour/02.webp",
            "/itinerary/images/venues/chongqing/wulong-private-van-tour/03.webp",
            "/itinerary/images/venues/chongqing/wulong-private-van-tour/04.webp",
          ]
        }
      ]
    },

    {
      "dayNumber": 7,
      "date": "2027-01-18",
      "weekdayLabel": "Mon Jan 18",
      "regionId": "chongqing",
      "headline": "Pandas, Graffiti Teahouse, Capybara & The Ring to Lijiang Flight",
      "baseLocation": "Chongqing to CKG T3 to Shuhe",
      "steps": [
        {
          "id": "d7-s1",
          "timeSlot": "08:30–10:35",
          "duration": "2h 05m",
          "title": "Chongqing Zoo Giant & Red Pandas (East Gate 2)",
          "chineseName": "重庆动物园 (东二门)",
          "stepType": "sight",
          "halalStatus": "n/a",
          "transitToNext": {
            "mode": "DiDi",
            "shortInstruction": "10m DiDi to Huangjueping Graffiti St",
            "routeDetail": "Chongqing Zoo east along Jiulongpo roads to Huangjueping",
            "estMinutes": 10,
            "estRmb": "¥12–16"
          },
          "winterTip": "Check out and store luggage at S·island 43F first. Take Metro Line 2 to Zoo Station, enter East Gate 2 (东二门, ¥25), and catch giant pandas actively eating breakfast + overhead red panda walkways before 10:30.",
          "image": "/itinerary/images/venues/chongqing/chongqing-zoo-pandas/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/chongqing-zoo-pandas/01.webp",
            "/itinerary/images/venues/chongqing/chongqing-zoo-pandas/02.webp",
            "/itinerary/images/venues/chongqing/chongqing-zoo-pandas/03.webp",
            "/itinerary/images/venues/chongqing/chongqing-zoo-pandas/04.webp",
          ],
          "swaps": [
            {
              "id": "d7-s1-swap-sleepin",
              "title": "Sleep-In: Huguang Guild Hall & Baixiangju",
              "chineseName": "湖广会馆 / 白象居",
              "category": "sight",
              "transitFromPath": "10m walk from S·island",
              "notes": "Start relaxed at 10:00 near Jiefangbei if worn out from Wulong.",
              "image": "/itinerary/images/venues/chongqing/huguang-baixiangju-sleepin/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/huguang-baixiangju-sleepin/01.webp",
                "/itinerary/images/venues/chongqing/huguang-baixiangju-sleepin/02.webp",
                "/itinerary/images/venues/chongqing/huguang-baixiangju-sleepin/03.webp",
                "/itinerary/images/venues/chongqing/huguang-baixiangju-sleepin/04.webp",
              ]
            }
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Watch: CQ Zoo Pandas",
              "url": "https://www.youtube.com/watch?v=va3i40qui00",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Day at CQ Zoo",
              "url": "https://www.youtube.com/watch?v=54ogPdXwQDo",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Chongqing Zoo pandas",
              "url": "https://www.tiktok.com/search?q=Chongqing%20Zoo%20pandas%20East%20Gate%202%20%E9%87%8D%E5%BA%86%E5%8A%A8%E7%89%A9%E5%9B%AD%E4%B8%9C%E4%BA%8C%E9%97%A8",
              "isSearch": true
            }
          ],
          "shotList": [
            "Four-panda mahjong table breakfast scene right inside East Gate 2.",
            "Overhead wooden walkways where red pandas stroll above visitors.",
            "Early morning misty enclosure view before tour groups arrive."
          ],
          "lookForNote": "East Gate 2 drops you straight at the Panda House (skip the long main-gate uphill walk). Be there 08:30–10:30 before pandas nap."
        },
        {
          "id": "d7-s2",
          "timeSlot": "10:50–13:00",
          "duration": "2h 10m",
          "title": "Huangjueping Graffiti St, Jiaotong Teahouse & Jun Ge",
          "chineseName": "黄桷坪涂鸦艺术街 / 交通茶馆 / 军哥书屋",
          "stepType": "sight",
          "halalStatus": "n/a",
          "transitToNext": {
            "mode": "DiDi",
            "shortInstruction": "22m DiDi back to Jiefangbei",
            "routeDetail": "Huangjueping north back to Shancheng Lamb / S·island 43F",
            "estMinutes": 22,
            "estRmb": "¥22–28"
          },
          "winterTip": "Wander the art-school mural apartment blocks, drink ~¥10 covered-bowl tea beneath the 1987 timber rafters at Jiaotong Teahouse, and duck into Jun Ge Bunker Bookstore.",
          "image": "/itinerary/images/venues/chongqing/huangjueping-graffiti-jiaotong-junge/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/huangjueping-graffiti-jiaotong-junge/01.webp",
            "/itinerary/images/venues/chongqing/huangjueping-graffiti-jiaotong-junge/02.webp",
            "/itinerary/images/venues/chongqing/huangjueping-graffiti-jiaotong-junge/03.webp",
            "/itinerary/images/venues/chongqing/huangjueping-graffiti-jiaotong-junge/04.webp",
          ],
          "swaps": [
            {
              "id": "d7-s2-swap-liyan",
              "title": "Liyan Baguo Palace Lunch Banquet",
              "chineseName": "华礼宴·礼宴巴国 (九龙坡红狮大道6号巴国城)",
              "category": "food",
              "transitFromPath": "18m DiDi west",
              "notes": "Immersive Ba-Yu cultural palace lunch banquet inside Baguocheng Park. Book 1–2 weeks ahead and request strictly no pork and no lard.",
              "image": "/itinerary/images/venues/chongqing/liyan-baguo-banquet/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/liyan-baguo-banquet/01.webp",
                "/itinerary/images/venues/chongqing/liyan-baguo-banquet/02.webp",
                "/itinerary/images/venues/chongqing/liyan-baguo-banquet/03.webp",
                "/itinerary/images/venues/chongqing/liyan-baguo-banquet/04.webp",
              ]
            },
            {
              "id": "d7-s2-swap-beicang",
              "title": "Guanyinqiao Fangyuan LIVE & Beicang Streetwear",
              "chineseName": "观音桥方圆LIVE / 北仓文创街区",
              "category": "shopping",
              "transitFromPath": "20m DiDi north",
              "notes": "Final streetwear and vintage sweep (YESCCI, warehouse boutiques, indie cafes) before heading north to CKG.",
              "image": "/itinerary/images/venues/chongqing/beicang-fangyuan-live/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/beicang-fangyuan-live/01.webp",
                "/itinerary/images/venues/chongqing/beicang-fangyuan-live/02.webp",
                "/itinerary/images/venues/chongqing/beicang-fangyuan-live/03.webp",
                "/itinerary/images/venues/chongqing/beicang-fangyuan-live/04.webp",
              ]
            }
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Watch: Graffiti St Tour",
              "url": "https://www.youtube.com/watch?v=ieI5eCKxhgU",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: Huangjueping & Tea",
              "url": "https://www.youtube.com/watch?v=FOKRYGG61ow",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Jiaotong Teahouse",
              "url": "https://www.tiktok.com/search?q=Huangjueping%20Jiaotong%20Teahouse%20Chongqing%20%E4%BA%A4%E9%80%9A%E8%8C%B6%E9%A6%86%E9%BB%84%E6%A1%B7%E5%9D%AA",
              "isSearch": true
            }
          ],
          "shotList": [
            "Entire multi-story Soviet-era apartment blocks covered in street murals.",
            "Aged wooden stools, hanging thermos flasks, and mahjong smoke in Jiaotong Teahouse.",
            "Floor-to-ceiling stacked vintage books inside Jun Ge Bunker Bookstore."
          ],
          "lookForNote": "Tea costs roughly ¥10–15 inside Jiaotong Teahouse; order simple jasmine or green tea and pay in Alipay/cash at the counter."
        },
        {
          "id": "d7-s3",
          "timeSlot": "13:30–15:25",
          "duration": "1h 55m",
          "title": "Shancheng Lamb Lunch, Baixiangju & Bag Pickup (43F)",
          "chineseName": "山城羊肉馆 / 白象居 / S·island取行李",
          "stepType": "food",
          "halalStatus": "no-pork-ok",
          "transitToNext": {
            "mode": "DiDi",
            "shortInstruction": "30m DiDi north to Capybara & The Ring",
            "routeDetail": "Jiefangbei north across river with luggage to No. 2 Huixing Rd / The Ring",
            "estMinutes": 30,
            "estRmb": "¥35–48"
          },
          "winterTip": "Warm pork-free lamb broth and rice noodles at Shancheng Lamb (No. 9 Minsheng Rd), quick peek at Baixiangju 24F or SND WFC, then collect stored bags at S·island 43F around 15:10.",
          "image": "/itinerary/images/venues/chongqing/shancheng-lamb-baixiangju-pickup/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/shancheng-lamb-baixiangju-pickup/01.webp",
            "/itinerary/images/venues/chongqing/shancheng-lamb-baixiangju-pickup/02.webp",
            "/itinerary/images/venues/chongqing/shancheng-lamb-baixiangju-pickup/03.webp",
            "/itinerary/images/venues/chongqing/shancheng-lamb-baixiangju-pickup/04.webp",
          ],
          "swaps": [
            {
              "id": "d7-s3-swap-skywalk",
              "title": "Raffles City Crystal Skywalk",
              "chineseName": "重庆来福士探索舱",
              "category": "sight",
              "transitFromPath": "10m walk, Chaotianmen",
              "notes": "Optional ¥198 cantilevered glass skywalk thrill; skip the standard ¥128 indoor deck.",
              "image": "/itinerary/images/venues/chongqing/raffles-city-crystal-skywalk/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/raffles-city-crystal-skywalk/01.webp",
                "/itinerary/images/venues/chongqing/raffles-city-crystal-skywalk/02.webp",
                "/itinerary/images/venues/chongqing/raffles-city-crystal-skywalk/03.webp",
                "/itinerary/images/venues/chongqing/raffles-city-crystal-skywalk/04.webp",
              ]
            }
          ],
          "nearbySpots": [
            {
              "id": "d7-s3-n1",
              "title": "Huguang Guild Hall",
              "chineseName": "湖广会馆",
              "category": "sight",
              "transitFromPath": "10m walk east",
              "notes": "Yellow Qing-era courtyards and bridge-framed opera stages (¥32, 09:00–18:00).",
              "image": "/itinerary/images/venues/chongqing/huguang-guild-hall/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/huguang-guild-hall/01.webp",
                "/itinerary/images/venues/chongqing/huguang-guild-hall/02.webp",
                "/itinerary/images/venues/chongqing/huguang-guild-hall/03.webp",
                "/itinerary/images/venues/chongqing/huguang-guild-hall/04.webp",
              ]
            }
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Watch: Huguang Guild Hall",
              "url": "https://www.youtube.com/watch?v=EdQTrUBIfKY",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Shancheng Lamb",
              "url": "https://www.tiktok.com/search?q=Shancheng%20Lamb%20Chongqing%20Jiefangbei%20%E9%87%8D%E5%BA%86%E5%B1%B1%E5%9F%8E%E7%BE%8A%E8%82%89%E9%A6%86",
              "isSearch": true
            }
          ],
          "shotList": [
            "Steaming clear lamb soup bowl and chili oil condiment tray.",
            "Baixiangju corridor framing the passing Yangtze Cableway car.",
            "Final luggage check and watch parcel check before departing 43F."
          ],
          "lookForNote": "Leave S·island with suitcases by 15:25 so you enjoy the north-side stop relaxed before your 20:30 flight."
        },
        {
          "id": "d7-s4",
          "timeSlot": "16:00–18:20",
          "duration": "2h 20m",
          "title": "En-Route North: Capybara House & The Ring Indoor Forest",
          "chineseName": "卡皮巴拉之家(汇星路2号) / 重庆光环购物公园",
          "stepType": "free-time",
          "halalStatus": "no-pork-ok",
          "transitToNext": {
            "mode": "DiDi",
            "shortInstruction": "25m DiDi to CKG Terminal 3",
            "routeDetail": "The Ring Mall north-east to Chongqing Jiangbei Airport T3 (arrive ~18:45)",
            "estMinutes": 25,
            "estRmb": "¥45–60"
          },
          "winterTip": "Active Capybara House branch at No. 2 Huixing Rd, Liangjiang New Area (skip closed Beibin Rd branch). Pair with The Ring's 7-story indoor botanical forest, SND select shop, luggage storage desk, and early pork-free dinner en route to CKG T3.",
          "image": "/itinerary/images/venues/chongqing/capybara-house-the-ring/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/capybara-house-the-ring/01.webp",
            "/itinerary/images/venues/chongqing/capybara-house-the-ring/02.webp",
            "/itinerary/images/venues/chongqing/capybara-house-the-ring/03.webp",
            "/itinerary/images/venues/chongqing/capybara-house-the-ring/04.webp",
          ],
          "swaps": [
            {
              "id": "d7-s4-swap-bunker",
              "title": "Underground City Bunker Hotpot (Early Dinner)",
              "chineseName": "地下之城老火锅 (吉安路临5号4号洞)",
              "category": "food",
              "transitFromPath": "12m DiDi south, Longtousi",
              "notes": "Air-raid tunnel beef-tallow hotpot in Liangjiang New Area. Order beef, lamb, and veggies; double-check no pork.",
              "image": "/itinerary/images/venues/chongqing/underground-city-bunker-hotpot/01.webp",
              "images": [
                "/itinerary/images/venues/chongqing/underground-city-bunker-hotpot/01.webp",
                "/itinerary/images/venues/chongqing/underground-city-bunker-hotpot/02.webp",
                "/itinerary/images/venues/chongqing/underground-city-bunker-hotpot/03.webp",
                "/itinerary/images/venues/chongqing/underground-city-bunker-hotpot/04.webp",
              ]
            }
          ],
          "videoPreviews": [
            {
              "platform": "youtube",
              "label": "Watch: The Ring Mall Forest",
              "url": "https://www.youtube.com/watch?v=sQr6oLcZvUs",
              "isSearch": false
            },
            {
              "platform": "youtube",
              "label": "Watch: The Ring 4K Walk",
              "url": "https://www.youtube.com/watch?v=8cpiqhdz5Zo",
              "isSearch": false
            },
            {
              "platform": "tiktok",
              "label": "TikTok: Capybara House CQ",
              "url": "https://www.tiktok.com/search?q=Capybara%20House%20Chongqing%20Huixing%20Rd%20%E9%87%8D%E5%BA%86%E5%8D%A1%E7%9A%AE%E5%B7%B4%E6%8B%89%E4%B9%8B%E5%AE%B6%E6%B1%87%E6%98%9F%E8%B7%AF",
              "isSearch": true
            }
          ],
          "shotList": [
            "Close-up feeding capybaras inside the active No. 2 Huixing Rd cafe.",
            "7-story glass botanical atrium, hanging walkways, and waterfalls at The Ring.",
            "Quick final browse at The Ring's SND concept store before airport transfer."
          ],
          "lookForNote": "Always double-check DiDi pin is No. 2 Huixing Rd (汇星路2号), NOT the closed Beibin Rd address. Store bags at The Ring concierge if roaming."
        },
        {
          "id": "d7-s5",
          "timeSlot": "20:30–23:30",
          "duration": "3h 00m",
          "title": "Flight 3U8011 (CKG T3 to LJG) & Shuhe Late Check-In",
          "chineseName": "四川航空 3U8011 -> 云渺·逸境雪山观景民宿",
          "stepType": "transit",
          "halalStatus": "n/a",
          "transitToNext": {
            "mode": "DiDi",
            "shortInstruction": "45m host pickup / DiDi to Shuhe",
            "routeDetail": "Lijiang Airport (LJG) to Yunmiao Retreat, Shuhe Ancient Town (~22:45)",
            "estMinutes": 45,
            "estRmb": "¥90–110"
          },
          "winterTip": "Airbus A320 (Economy), Terminal 3 at CKG. TODO-VERIFY PNR and baggage allowance. Keep ONLY a 3C/CCC-marked power bank (<100Wh) in carry-on for domestic security. Land LJG 22:00 in 2°C night air: pack down jacket in carry-on and prefer pre-arranged Shuhe host pickup (d7-b1) with luggage cart around 22:45.",
          "image": "/itinerary/images/yunnan-hero.jpg",
          "images": [
            "/itinerary/images/yunnan-hero.jpg",
            "/itinerary/images/yunnan-shuhe.jpg"
          ],
          "lookForNote": "Message Shuhe host before boarding 3U8011 (~22:45 arrival) for outer-gate luggage cart pickup; keep 3C/CCC power bank in carry-on."
        }
      ],
      "dayBackups": [
        {
          "id": "d7-b1",
          "title": "Private Airport Pickup via Shuhe Host",
          "chineseName": "束河客栈接机",
          "category": "activity",
          "transitFromPath": "Direct LJG to Shuhe gate (~45m, ~¥100)",
          "notes": "Recommended for a ~22:00 arrival so the host meets you with a luggage cart at the Shuhe outer gate.",
          "image": "/itinerary/images/venues/chongqing/shuhe-private-airport-pickup/01.webp",
          "images": [
            "/itinerary/images/venues/chongqing/shuhe-private-airport-pickup/01.webp",
            "/itinerary/images/venues/chongqing/shuhe-private-airport-pickup/02.webp",
            "/itinerary/images/venues/chongqing/shuhe-private-airport-pickup/03.webp",
            "/itinerary/images/venues/chongqing/shuhe-private-airport-pickup/04.webp",
          ]
        }
      ]
    },

    // ===================== YUNNAN =====================
    {
      dayNumber: 8,
      date: "2027-01-19",
      weekdayLabel: "Tue Jan 19",
      regionId: "yunnan",
      headline: "Shuhe Lanes, Baisha Snow-Peak Cafes & Lijiang Lanterns",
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
            "2,400m altitude reset: hydrate heavily after last night's flight, stroll Sifang Listening Sound Square and Qinglong Bridge before tour groups arrive, and swap down coat for fleece in midday sun.",
          image: "/itinerary/images/venues/yunnan/shuhe-ancient-town/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/shuhe-ancient-town/01.webp",
            "/itinerary/images/venues/yunnan/shuhe-ancient-town/02.webp",
            "/itinerary/images/venues/yunnan/shuhe-ancient-town/03.webp",
            "/itinerary/images/venues/yunnan/shuhe-ancient-town/04.webp",
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Watch: Lijiang Shuhe Ancient Town (Simon)",
              url: "https://www.youtube.com/watch?v=INrGOsJ5QrQ",
              isSearch: false,
            },
            {
              platform: "youtube",
              label: "Watch: Lijiang vs Shuhe (Lynxtour)",
              url: "https://www.youtube.com/watch?v=bEAdrRRdYK8",
              isSearch: false,
            },
            {
              platform: "tiktok",
              label: "TikTok: Shuhe Morning Walk",
              url: "https://www.tiktok.com/search?q=Shuhe%20Ancient%20Town%20Lijiang%20morning%20walk%20%E4%B8%BD%E6%B1%9F%E6%9D%9F%E6%B2%B3%E5%8F%A4%E9%95%87%E6%B8%85%E6%99%A8",
              isSearch: true,
            },
          ],
          shotList: [
            "Quiet 09:30 morning sun over clear canals, weeping willows and stone Qinglong Bridge.",
            "Traditional wooden Naxi eaves and cobbled Sifang Listening Sound Square.",
            "Stream-side teahouse chairs in morning calm before tour buses arrive.",
          ],
          lookForNote:
            "Walk early (09:30–11:30) at 2,400m to acclimatize gently; skip generic silver-bracelet tourist stalls along the main entry street.",
        },
        {
          id: "d8-s2",
          timeSlot: "12:15–13:45",
          duration: "1h 30m",
          title: "Shuhe Halal Yak-Beef or Wild Mushroom Lunch",
          chineseName: "束河新月阁清真饭店 / 杰佳清真牛肉馆 / 野生菌火锅",
          stepType: "food",
          halalStatus: "halal-bonus",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Return to lane exit for DiDi to Baisha",
            estMinutes: 5,
            estRmb: "¥0",
          },
          winterTip:
            "Flavor reset after Sichuan spice: halal highland yak-beef hotpot or wild mushroom chicken broth (strictly pork-free and lard-free).",
          image: "/itinerary/images/venues/yunnan/shuhe-xinyuege-halal/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/shuhe-xinyuege-halal/01.webp",
            "/itinerary/images/venues/yunnan/shuhe-xinyuege-halal/02.webp",
            "/itinerary/images/venues/yunnan/shuhe-xinyuege-halal/03.webp",
            "/itinerary/images/venues/yunnan/shuhe-xinyuege-halal/04.webp",
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Shorts: Lijiang Shuhe Halal Food",
              url: "https://www.youtube.com/results?search_query=Lijiang+halal+food+yak+beef+hotpot+%E4%B8%BD%E6%B1%9F%E6%9D%9F%E6%B2%B3%E6%B8%85%E7%9C%9F%E7%BE%8E%E9%A3%9F+shorts",
              isSearch: true,
            },
            {
              platform: "tiktok",
              label: "TikTok: Shuhe Halal Yak-Beef Hotpot",
              url: "https://www.tiktok.com/search?q=Lijiang%20Shuhe%20halal%20yak%20beef%20hotpot%20%E4%B8%BD%E6%B1%9F%E6%9D%9F%E6%B2%B3%E6%B8%85%E7%9C%9F%E7%89%9B%E8%82%89%E7%81%AB%E9%94%85",
              isSearch: true,
            },
          ],
          shotList: [
            "Simmering copper-pot highland halal yak-beef hotpot with radish and greens.",
            "Golden wild-mushroom chicken broth pot or sizzling cumin beef platter (no pork or lard).",
            "Cozy timber Naxi courtyard dining room with green 清真 signage.",
          ],
          lookForNote:
            "Reliable 100% halal Day 8 lunch anchor; confirm mushroom hotpot uses pure chicken or vegetable broth (no pork bone or lard).",
        },
        {
          id: "d8-s3",
          timeSlot: "14:00–17:15",
          duration: "3h 15m",
          title: "Snow-Peak Rooftop Coffee (Baisha Ancient Town or Shuhe)",
          chineseName: "白沙古镇 / 云起天台咖啡 / 美乐咖啡",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "15m DiDi Shuhe to Baisha (~¥20), then 20m DiDi to Dayan (~¥25)",
            estMinutes: 20,
            estRmb: "¥25",
          },
          winterTip:
            "Afternoon golden light hits Jade Dragon Snow Mountain directly over Baisha's quiet wooden roofs (Yunqi Rooftop Cafe, Melet Cafe, or The Bivou). Stay in Shuhe stream cafes if keeping it low-key.",
          image: "/itinerary/images/venues/yunnan/baisha-rooftop-cafes/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/baisha-rooftop-cafes/01.webp",
            "/itinerary/images/venues/yunnan/baisha-rooftop-cafes/02.webp",
            "/itinerary/images/venues/yunnan/baisha-rooftop-cafes/03.webp",
            "/itinerary/images/venues/yunnan/baisha-rooftop-cafes/04.webp",
          ],
          nearbySpots: [
            {
              id: "d8-s3-n1",
              title: "Baisha Qingzhenyuan Halal",
              chineseName: "白沙清真园",
              category: "food",
              transitFromPath: "5m walk, Baisha entrance",
              notes:
                "Local halal Yunnan beef restaurant near Baisha entrance for lunch or an early snack while cafe-hopping (Yun Laoguan Fire-Pit Beef nearby as backup).",
              image: "/itinerary/images/venues/yunnan/baisha-qingzhenyuan-halal/01.webp",
              images: [
                "/itinerary/images/venues/yunnan/baisha-qingzhenyuan-halal/01.webp",
                "/itinerary/images/venues/yunnan/baisha-qingzhenyuan-halal/02.webp",
                "/itinerary/images/venues/yunnan/baisha-qingzhenyuan-halal/03.webp",
                "/itinerary/images/venues/yunnan/baisha-qingzhenyuan-halal/04.webp",
              ],
            },
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Watch: Baisha Ancient Town (Swan_Hangoutz)",
              url: "https://www.youtube.com/watch?v=jQn4nkMx1K8",
              isSearch: false,
            },
            {
              platform: "youtube",
              label: "Watch: Baisha Village 4K (Silk Road)",
              url: "https://www.youtube.com/watch?v=ft4Z00UQn3Y",
              isSearch: false,
            },
            {
              platform: "tiktok",
              label: "TikTok: Baisha Rooftop Cafe",
              url: "https://www.tiktok.com/search?q=Baisha%20Ancient%20Town%20rooftop%20cafe%20Lijiang%20%E4%B8%BD%E6%B1%9F%E7%99%BD%E6%B2%99%E5%8F%A4%E9%95%87%E9%9B%AA%E5%B1%B1%E5%92%96%E5%95%A1",
              isSearch: true,
            },
          ],
          shotList: [
            "Second-floor wooden rooftop deck framing Jade Dragon Snow Mountain behind terracotta eaves (14:30–16:30).",
            "Fresh Yunnan pour-over or dirty latte on a sunlit timber rail facing the peaks.",
            "Quiet cobbled Naxi village lane and hand-dyed indigo fabric storefronts below.",
          ],
          lookForNote:
            "15m DiDi from Shuhe; grab a 2F rail seat at Yunqi Rooftop or Melet Cafe in mid-afternoon sun and skip crowded Dayan rooftop traps at midday.",
        },
        {
          id: "d8-s4",
          timeSlot: "17:45–20:45",
          duration: "3h 00m",
          title: "Lijiang Old Town (Dayan) Lanterns & Lion Hill Dusk",
          chineseName: "丽江古城 / 大研古镇 / 狮子山 / 山卡卡咖啡",
          stepType: "sight",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Lijiang Old Town back to Shuhe hotel",
            estMinutes: 20,
            estRmb: "¥25",
          },
          winterTip:
            "Sunset is 18:46. Claim a Lion Hill or Shankaka cafe terrace seat by 18:15 for blue-hour tiled-roof views; sample roasted milk fan (烤乳扇) and confirm vegetable-oil rose cakes (鲜花饼, no lard).",
          image: "/itinerary/images/venues/yunnan/lijiang-old-town-lion-hill/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/lijiang-old-town-lion-hill/01.webp",
            "/itinerary/images/venues/yunnan/lijiang-old-town-lion-hill/02.webp",
            "/itinerary/images/venues/yunnan/lijiang-old-town-lion-hill/03.webp",
            "/itinerary/images/venues/yunnan/lijiang-old-town-lion-hill/04.webp",
          ],
          swaps: [
            {
              id: "d8-s4-swap-blackdragon",
              title: "Black Dragon Pool Park",
              chineseName: "黑龙潭公园",
              category: "sight",
              transitFromPath: "10m DiDi from Dayan",
              notes:
                "Classic mirror-pond reflection of Jade Dragon Snow Mountain before Lion Hill dusk (best on clear, windless days).",
              image: "/itinerary/images/venues/yunnan/black-dragon-pool-park/01.webp",
              images: [
                "/itinerary/images/venues/yunnan/black-dragon-pool-park/01.webp",
                "/itinerary/images/venues/yunnan/black-dragon-pool-park/02.webp",
                "/itinerary/images/venues/yunnan/black-dragon-pool-park/03.webp",
                "/itinerary/images/venues/yunnan/black-dragon-pool-park/04.webp",
              ],
            },
            {
              id: "d8-s4-swap-weishan",
              title: "Weishan Halal Tongpiao Beef",
              chineseName: "巍山清真铜瓢牛肉馆",
              category: "food",
              transitFromPath: "Inside Dayan Old Town edge",
              notes:
                "Traditional hammered copper-pot halal beef hotpot right in Lijiang Old Town if eating dinner in Dayan before heading back to Shuhe.",
              image: "/itinerary/images/venues/yunnan/weishan-halal-tongpiao-beef/01.webp",
              images: [
                "/itinerary/images/venues/yunnan/weishan-halal-tongpiao-beef/01.webp",
                "/itinerary/images/venues/yunnan/weishan-halal-tongpiao-beef/02.webp",
                "/itinerary/images/venues/yunnan/weishan-halal-tongpiao-beef/03.webp",
                "/itinerary/images/venues/yunnan/weishan-halal-tongpiao-beef/04.webp",
              ],
            },
          ],
          nearbySpots: [
            {
              id: "d8-s4-n1",
              title: "Shankaka Cafe (Lion Hill)",
              chineseName: "山卡卡咖啡",
              category: "cafe",
              transitFromPath: "Short climb inside Dayan",
              notes:
                "Panoramic sunset rooftop cafe overlooking Lijiang Old Town grey-tiled roofs before lanterns switch on.",
              image: "/itinerary/images/venues/yunnan/shankaka-cafe-lion-hill/01.webp",
              images: [
                "/itinerary/images/venues/yunnan/shankaka-cafe-lion-hill/01.webp",
                "/itinerary/images/venues/yunnan/shankaka-cafe-lion-hill/02.webp",
                "/itinerary/images/venues/yunnan/shankaka-cafe-lion-hill/03.webp",
                "/itinerary/images/venues/yunnan/shankaka-cafe-lion-hill/04.webp",
              ],
            },
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Watch: Lijiang Lantern Streets (Unbound Atlas)",
              url: "https://www.youtube.com/watch?v=stHTmQgKhI0",
              isSearch: false,
            },
            {
              platform: "youtube",
              label: "Watch: Lijiang Old Town UNESCO (Menlo GO GO)",
              url: "https://www.youtube.com/watch?v=KxQlY26TobQ",
              isSearch: false,
            },
            {
              platform: "tiktok",
              label: "TikTok: Lijiang Lion Hill Sunset",
              url: "https://www.tiktok.com/search?q=Lijiang%20Old%20Town%20Lion%20Hill%20sunset%20lanterns%20%E4%B8%BD%E6%B1%9F%E5%8F%A4%E5%9F%8E%E7%8B%AE%E5%AD%90%E5%B1%B1%E5%A4%9C%E6%99%AF",
              isSearch: true,
            },
          ],
          shotList: [
            "Blue-hour panorama from Lion Hill / Shankaka terrace as lanterns switch on across grey-tiled roofs (18:15–19:15).",
            "Illuminated red lantern alleys and waterwheel canal bridges after dark.",
            "Freshly griddled roasted milk fan (烤乳扇) and warm rose pastry stall detail.",
          ],
          lookForNote:
            "Claim a Lion Hill cafe seat by 18:15 (sunset ~18:46); verify rose cakes use vegetable oil (no lard) and skip loud bar-street clubs.",
        },
      ],
      dayBackups: [
        {
          id: "d8-b1",
          title: "Black Dragon Pool Park (Snow Reflection)",
          chineseName: "黑龙潭公园",
          category: "sight",
          transitFromPath: "10m DiDi from Lijiang Old Town",
          notes:
            "Only worth prioritizing on crisp, clear, low-wind skies when the mountain reflection behind Five-Arch Bridge is sharp; free with Lijiang maintenance ticket.",
          image: "/itinerary/images/venues/yunnan/black-dragon-pool-park/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/black-dragon-pool-park/01.webp",
            "/itinerary/images/venues/yunnan/black-dragon-pool-park/02.webp",
            "/itinerary/images/venues/yunnan/black-dragon-pool-park/03.webp",
            "/itinerary/images/venues/yunnan/black-dragon-pool-park/04.webp",
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Shorts: Black Dragon Pool Lijiang",
              url: "https://www.youtube.com/results?search_query=Black+Dragon+Pool+Lijiang+Yunnan+%E4%B8%BD%E6%B1%9F%E9%BB%91%E9%BE%99%E6%BD%AD%E5%85%AC%E5%9B%AD+shorts",
              isSearch: true,
            },
            {
              platform: "tiktok",
              label: "TikTok: Black Dragon Pool Reflection",
              url: "https://www.tiktok.com/search?q=Black%20Dragon%20Pool%20Lijiang%20Jade%20Dragon%20reflection%20%E4%B8%BD%E6%B1%9F%E9%BB%91%E9%BE%99%E6%BD%AD%E5%85%AC%E5%9B%AD%E7%8E%89%E9%BE%99%E9%9B%AA%E5%B1%B1",
              isSearch: true,
            },
          ],
          shotList: [
            "Mirror reflection of Jade Dragon Snow Mountain behind Five-Arch Bridge and Deyue Pavilion.",
            "Clear spring pool framed by ancient cypress trees and red wooden pavilion eaves.",
            "Paved lakeside walking loop 10m from Lijiang Old Town.",
          ],
          lookForNote:
            "Only worth prioritizing on crisp, clear, low-wind skies when the mountain reflection is sharp.",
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
          timeSlot: "06:30–07:30",
          duration: "1h 00m",
          title: "Early Car: Shuhe to Gan Haizi / Dongba Valley",
          chineseName: "束河 -> 甘海子 / 东巴谷",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Park Shuttle",
            routeDetail: "Mandatory park eco-bus (¥20 separate from ¥100 entry) from Gan Haizi Visitor Center",
            estMinutes: 15,
            estRmb: "¥20",
          },
          winterTip:
            "Leave Shuhe at 06:30–06:40 (not 07:00) for Baisha gate ticket check buffer before sunrise. Pre-book DiDi/car (~¥80–100). Freezing 0–3°C morning: full down jacket, beanie, and gloves.",
          image: "/itinerary/images/yunnan-jade-2.jpg",
          images: ["/itinerary/images/yunnan-jade-2.jpg"],
        },
        {
          id: "d9-s2",
          timeSlot: "07:40–08:25",
          duration: "45m",
          title: "Golden Mountain Sunrise (Rizhao Jinshan)",
          chineseName: "日照金山",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Park Shuttle",
            routeDetail: "Park eco-bus to Spruce Meadow lower cable station",
            estMinutes: 15,
            estRmb: "Included",
          },
          winterTip:
            "Mid-Jan sunrise is ~08:08; peak pink-gold alpenglow strikes 5,596m Shanzidou at 07:55–08:12. Dry January gives highest clear-sky odds.",
          image: "/itinerary/images/venues/yunnan/rizhao-jinshan-sunrise/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/rizhao-jinshan-sunrise/01.webp",
            "/itinerary/images/venues/yunnan/rizhao-jinshan-sunrise/02.webp",
            "/itinerary/images/venues/yunnan/rizhao-jinshan-sunrise/03.webp",
            "/itinerary/images/venues/yunnan/rizhao-jinshan-sunrise/04.webp",
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Watch: Jade Dragon Snow Mountain (Asia Odyssey)",
              url: "https://www.youtube.com/watch?v=P-2Auos9uDg",
              isSearch: false,
            },
            {
              platform: "youtube",
              label: "Watch: Jade Dragon Vlog (Roots Abroad)",
              url: "https://www.youtube.com/watch?v=aZEJ1x1T85s",
              isSearch: false,
            },
            {
              platform: "tiktok",
              label: "TikTok: Jade Dragon Sunrise & Spruce",
              url: "https://www.tiktok.com/search?q=Jade%20Dragon%20Snow%20Mountain%20Spruce%20Meadow%20Blue%20Moon%20Valley%20%E7%8E%89%E9%BE%99%E9%9B%AA%E5%B1%B1%E4%BA%91%E6%9D%89%E5%9D%AA%E8%93%9D%E6%9C%88%E8%B0%B7",
              isSearch: true,
            },
          ],
          shotList: [
            "08:00 pink-gold Rizhao Jinshan alpenglow hitting 5,596m Shanzidou peak from Gan Haizi / Dongba Valley.",
            "3,240m Spruce Meadow wooden boardwalks through snow-dusted spruce forest facing the glacier wall.",
            "High-noon glacial turquoise terraced pools and waterfalls of Blue Moon Valley.",
          ],
          lookForNote:
            "Leave Shuhe at 06:30; book Spruce Meadow (¥40) Wed Jan 13 at 21:00 CST plus separate ¥100 entry and ¥20 eco-bus (Trip.com or Shuhe host fallback).",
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
            routeDetail: "Eco-bus down to Blue Moon Valley",
            estMinutes: 15,
            estRmb: "Included",
          },
          winterTip:
            "08:30–09:30 slot: Spruce Meadow cable car (¥40 return, releases Wed Jan 13 at 21:00 CST) is sold separately from park entry (¥100) and eco-bus (¥20). Yak Meadow cable car is closed until ~2028. WeChat 丽江旅游集团 uses Chinese UI and face scan, so use Trip.com foreign-passport packages or Shuhe host booking as fallback. Walk boardwalks (skip ¥20 electric cart).",
          image: "/itinerary/images/venues/yunnan/jade-dragon-spruce-meadow/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/jade-dragon-spruce-meadow/01.webp",
            "/itinerary/images/venues/yunnan/jade-dragon-spruce-meadow/02.webp",
            "/itinerary/images/venues/yunnan/jade-dragon-spruce-meadow/03.webp",
            "/itinerary/images/venues/yunnan/jade-dragon-spruce-meadow/04.webp",
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Watch: Jade Dragon Snow Mountain (Asia Odyssey)",
              url: "https://www.youtube.com/watch?v=P-2Auos9uDg",
              isSearch: false,
            },
            {
              platform: "tiktok",
              label: "TikTok: Spruce Meadow Cable Car",
              url: "https://www.tiktok.com/search?q=Jade%20Dragon%20Snow%20Mountain%20Spruce%20Meadow%20%E7%8E%89%E9%BE%99%E9%9B%AA%E5%B1%B1%E4%BA%91%E6%9D%89%E5%9D%AA",
              isSearch: true,
            },
          ],
        },
        {
          id: "d9-s4",
          timeSlot: "11:00–12:30",
          duration: "1h 30m",
          title: "Blue Moon Valley",
          chineseName: "蓝月谷",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Park Shuttle",
            routeDetail: "Eco-bus back to Gan Haizi theatre",
            estMinutes: 15,
            estRmb: "Included",
          },
          winterTip:
            "Brightest glacial turquoise under midday sun. Ride eco-bus to the top stop and walk downhill past all 4 terraced lakes (skip the ¥50 battery car).",
          image: "/itinerary/images/venues/yunnan/blue-moon-valley/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/blue-moon-valley/01.webp",
            "/itinerary/images/venues/yunnan/blue-moon-valley/02.webp",
            "/itinerary/images/venues/yunnan/blue-moon-valley/03.webp",
            "/itinerary/images/venues/yunnan/blue-moon-valley/04.webp",
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Watch: Jade Dragon & Blue Moon (Roots Abroad)",
              url: "https://www.youtube.com/watch?v=aZEJ1x1T85s",
              isSearch: false,
            },
            {
              platform: "tiktok",
              label: "TikTok: Blue Moon Valley Lijiang",
              url: "https://www.tiktok.com/search?q=Blue%20Moon%20Valley%20Lijiang%20%E4%B8%BD%E6%B1%9F%E8%93%9D%E6%9C%88%E8%B0%B7",
              isSearch: true,
            },
          ],
        },
        {
          id: "d9-s5",
          timeSlot: "12:35–13:15",
          duration: "40m",
          title: "Lunch & Warm Rest at Gan Haizi",
          chineseName: "甘海子雪厨餐厅 / 简餐休息",
          stepType: "free-time",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk to Impression Lijiang outdoor theatre gates",
            estMinutes: 5,
            estRmb: "¥0",
          },
          winterTip:
            "Hot noodles/coffee and UV sunglasses before the outdoor show; verify no pork/lard or bring halal trail snacks from Shuhe.",
          image: "/itinerary/images/venues/yunnan/gan-haizi-snow-kitchen/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/gan-haizi-snow-kitchen/01.webp",
            "/itinerary/images/venues/yunnan/gan-haizi-snow-kitchen/02.webp",
            "/itinerary/images/venues/yunnan/gan-haizi-snow-kitchen/03.webp",
            "/itinerary/images/venues/yunnan/gan-haizi-snow-kitchen/04.webp",
          ],
        },
        {
          id: "d9-s6",
          timeSlot: "13:20–14:40",
          duration: "1h 20m",
          title: "Impression Lijiang Outdoor Show",
          chineseName: "印象丽江",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Gan Haizi back to Shuhe Ancient Town (~45m, ¥80–100)",
            estMinutes: 45,
            estRmb: "¥80–100",
          },
          winterTip:
            "70-min open-air show backed by the snow peak (resumes Jan 1, 2027; ¥280 separate from park entry). Verify 13:20/13:30 or 14:50 Jan showtime 3–5d out; bring sunglasses and windproof layer at 3,100m.",
          image: "/itinerary/images/venues/yunnan/impression-lijiang-show/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/impression-lijiang-show/01.webp",
            "/itinerary/images/venues/yunnan/impression-lijiang-show/02.webp",
            "/itinerary/images/venues/yunnan/impression-lijiang-show/03.webp",
            "/itinerary/images/venues/yunnan/impression-lijiang-show/04.webp",
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Watch: Lijiang Impressions Show (Solotrip)",
              url: "https://www.youtube.com/watch?v=j6LKqgNYIo8",
              isSearch: false,
            },
            {
              platform: "youtube",
              label: "Watch: Impression Lijiang (AyunkanLangkahmu)",
              url: "https://www.youtube.com/watch?v=vrCgFgenbyk",
              isSearch: false,
            },
            {
              platform: "tiktok",
              label: "TikTok: Impression Lijiang Show",
              url: "https://www.tiktok.com/search?q=Impression%20Lijiang%20outdoor%20show%20Jade%20Dragon%20%E4%B8%BD%E6%B1%9F%E5%8D%B0%E8%B1%A1%E4%B8%BD%E6%B1%9F%E6%BC%94%E5%87%BA",
              isSearch: true,
            },
          ],
          shotList: [
            "Wide shot of 500+ Naxi, Yi and Bai performers in crimson costumes against the snow-capped mountain stage.",
            "Galloping highland horses and synchronized drum chorus in the open-air sandstone amphitheater.",
            "Daytime spectator seating at 3,100m altitude under bright winter sun.",
          ],
          lookForNote:
            "Resumes Jan 1, 2027 (¥280 separate from park entry); confirm exact 13:20/13:30 or 14:50 Jan slot 3–5d out.",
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
            routeDetail: "8m walk inside Shuhe to halal dinner",
            estMinutes: 8,
            estRmb: "¥0",
          },
          winterTip:
            "Rest legs, warm shower, and reconfirm tomorrow's 09:00 private car (Upper Tiger Leaping Gorge stop, Halfway Balcony, and direct bag drop at Jijing Xilu Bieyuan).",
          image: "/itinerary/images/venues/yunnan/yunmiao-yijing-retreat/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/yunmiao-yijing-retreat/01.webp",
            "/itinerary/images/venues/yunnan/yunmiao-yijing-retreat/02.webp",
            "/itinerary/images/venues/yunnan/yunmiao-yijing-retreat/03.webp",
            "/itinerary/images/venues/yunnan/yunmiao-yijing-retreat/04.webp",
          ],
        },
        {
          id: "d9-s8",
          timeSlot: "18:15–20:00",
          duration: "1h 45m",
          title: "Walkable Shuhe Halal Dinner (Yixingyuan / Xinyuege / Fuxian)",
          chineseName: "一兴园清真餐厅 / 束河新月阁清真饭店 / 浮娴小锅饭",
          stepType: "food",
          halalStatus: "halal-bonus",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk back to Yunmiao Retreat in Shuhe",
            estMinutes: 8,
            estRmb: "¥0",
          },
          winterTip:
            "True 8m Shuhe walk after a 06:30 sunrise day (replaces the old 20m Dayan commute). Order halal beef/lamb hotpot at Yixingyuan or Xinyuege, or pineapple beef and steam-pot chicken at Fuxian Xiaoguofan (confirm no pork or lard).",
          image: "/itinerary/images/venues/yunnan/yixingyuan-halal-shuhe/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/yixingyuan-halal-shuhe/01.webp",
            "/itinerary/images/venues/yunnan/yixingyuan-halal-shuhe/02.webp",
            "/itinerary/images/venues/yunnan/yixingyuan-halal-shuhe/03.webp",
            "/itinerary/images/venues/yunnan/yixingyuan-halal-shuhe/04.webp",
          ],
          swaps: [
            {
              id: "d9-s8-swap-weishan",
              title: "Weishan Halal Tongpiao Beef (Dayan)",
              chineseName: "巍山清真铜瓢牛肉馆",
              category: "food",
              transitFromPath: "20m DiDi to Lijiang Old Town",
              notes:
                "Traditional hammered copper-pot halal beef hotpot near Lijiang Old Town if craving one final evening in Dayan.",
              image: "/itinerary/images/venues/yunnan/weishan-halal-tongpiao-beef/01.webp",
              images: [
                "/itinerary/images/venues/yunnan/weishan-halal-tongpiao-beef/01.webp",
                "/itinerary/images/venues/yunnan/weishan-halal-tongpiao-beef/02.webp",
                "/itinerary/images/venues/yunnan/weishan-halal-tongpiao-beef/03.webp",
                "/itinerary/images/venues/yunnan/weishan-halal-tongpiao-beef/04.webp",
              ],
              videoPreviews: [
                {
                  platform: "youtube",
                  label: "Shorts: Yunnan Copper Pot Halal Beef",
                  url: "https://www.youtube.com/results?search_query=Yunnan+copper+pot+halal+beef+hotpot+%E4%BA%91%E5%8D%97%E9%93%9C%E7%93%A2%E7%89%9B%E8%82%89%E6%B8%85%E7%9C%9F+shorts",
                  isSearch: true,
                },
                {
                  platform: "tiktok",
                  label: "TikTok: Weishan Tongpiao Beef",
                  url: "https://www.tiktok.com/search?q=Lijiang%20Weishan%20halal%20copper%20pot%20beef%20%E4%B8%BD%E6%B1%9F%E5%B7%8D%E5%B1%B1%E6%B8%85%E7%9C%9F%E9%93%9C%E7%93%A2%E7%89%9B%E8%82%89",
                  isSearch: true,
                },
              ],
            },
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Shorts: Lijiang Shuhe Halal Hotpot",
              url: "https://www.youtube.com/results?search_query=Lijiang+halal+food+yak+beef+hotpot+%E4%B8%BD%E6%B1%9F%E6%9D%9F%E6%B2%B3%E6%B8%85%E7%9C%9F%E7%BE%8E%E9%A3%9F+shorts",
              isSearch: true,
            },
            {
              platform: "tiktok",
              label: "TikTok: Shuhe Halal Dinner",
              url: "https://www.tiktok.com/search?q=Lijiang%20Shuhe%20halal%20yak%20beef%20hotpot%20%E4%B8%BD%E6%B1%9F%E6%9D%9F%E6%B2%B3%E6%B8%85%E7%9C%9F%E7%89%9B%E8%82%89%E7%81%AB%E9%94%85",
              isSearch: true,
            },
          ],
          shotList: [
            "Copper-pot highland halal beef or yak hotpot with winter greens.",
            "Cumin beef or pineapple beef stir-fry (strictly no pork or lard).",
            "Lantern-lit Shuhe lane walk 8m back to Yunmiao Retreat.",
          ],
          lookForNote:
            "Stay walkable in Shuhe after the 06:30 mountain start; confirm zero pork or lard if picking Fuxian Xiaoguofan.",
        },
      ],
      dayBackups: [
        {
          id: "d9-b1",
          title: "Wind Closure Backup: Blue Moon Valley + Baisha Ancient Town",
          chineseName: "白沙古镇",
          category: "sight",
          transitFromPath: "25m DiDi from Jade Dragon gate",
          notes:
            "If high winter wind suspends Spruce Meadow cable car, finish Blue Moon Valley and Impression Lijiang then spend the afternoon cafe-hopping in Baisha.",
          image: "/itinerary/images/venues/yunnan/baisha-rooftop-cafes/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/baisha-rooftop-cafes/01.webp",
            "/itinerary/images/venues/yunnan/baisha-rooftop-cafes/02.webp",
            "/itinerary/images/venues/yunnan/baisha-rooftop-cafes/03.webp",
            "/itinerary/images/venues/yunnan/baisha-rooftop-cafes/04.webp",
          ],
        },
      ],
    },

    {
      dayNumber: 10,
      date: "2027-01-21",
      weekdayLabel: "Thu Jan 21",
      regionId: "yunnan",
      headline: "Upper Tiger Leaping Gorge, Halfway Balcony & Canyon Night",
      baseLocation: "Hetaoyuan Village (Jijing Xilu Bieyuan), Tiger Leaping Gorge",
      steps: [
        {
          id: "d10-s1",
          timeSlot: "09:00–10:30",
          duration: "1h 30m",
          title: "Private Car: Shuhe to Upper Tiger Leaping Gorge",
          chineseName: "束河 -> 上虎跳峡景区",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Private Car",
            routeDetail: "Driver holds suitcases at Upper Gorge parking lot (~¥450–550/day car)",
            estMinutes: 90,
            estRmb: "~¥450–550",
          },
          winterTip:
            "Leave at 09:00 so morning black ice melts off mountain bends. Driver holds suitcases in trunk all day.",
          image: "/itinerary/images/yunnan-tlg-2.jpg",
          images: ["/itinerary/images/yunnan-tlg-2.jpg"],
        },
        {
          id: "d10-s2",
          timeSlot: "10:30–12:15",
          duration: "1h 45m",
          title: "Upper Tiger Leaping Gorge Scenic Boardwalk",
          chineseName: "上虎跳峡景区",
          stepType: "sight",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Private Car",
            routeDetail: "45m scenic cliff-road drive to Halfway Balcony",
            estMinutes: 45,
            estRmb: "Included",
          },
          winterTip:
            "100% OPEN official developed route (¥45, 08:00–18:00; optional escalator saves knees). Stand right above the roaring Jinsha rapids and Tiger Leaping Rock. Strictly skip prohibited High Trail and closed Middle Gorge riverbed (168-step Sky Ladder / Teacher Zhang's Path).",
          image: "/itinerary/images/venues/yunnan/upper-tiger-leaping-gorge/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/upper-tiger-leaping-gorge/01.webp",
            "/itinerary/images/venues/yunnan/upper-tiger-leaping-gorge/02.webp",
            "/itinerary/images/venues/yunnan/upper-tiger-leaping-gorge/03.webp",
            "/itinerary/images/venues/yunnan/upper-tiger-leaping-gorge/04.webp",
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Watch: Tiger Leaping Gorge (Backtonature)",
              url: "https://www.youtube.com/watch?v=LHrrxqwYRbQ",
              isSearch: false,
            },
            {
              platform: "youtube",
              label: "Watch: China's Wildest River (Mega Structures)",
              url: "https://www.youtube.com/watch?v=4LnJsID7Ux0",
              isSearch: false,
            },
            {
              platform: "tiktok",
              label: "TikTok: Upper Tiger Leaping Gorge",
              url: "https://www.tiktok.com/search?q=Upper%20Tiger%20Leaping%20Gorge%20boardwalk%20Yunnan%20%E4%BA%91%E5%8D%97%E4%B8%8A%E8%99%8E%E8%B7%B3%E5%B3%A1%E6%99%AF%E5%8C%BA",
              isSearch: true,
            },
          ],
          shotList: [
            "Roaring glacial-teal Jinsha River rapids crashing around Tiger Leaping Rock.",
            "Developed wooden boardwalks and viewing decks clinging to the lower canyon wall.",
            "Snow-capped Jade Dragon and Haba gorge walls rising straight from the river.",
          ],
          lookForNote:
            "100% open developed route (¥45, 08:00–18:00; optional escalator). Strictly skip prohibited High Trail and closed Middle Gorge riverbed stairs.",
        },
        {
          id: "d10-s3",
          timeSlot: "12:45–14:00",
          duration: "1h 15m",
          title: "Halfway Balcony Lunch & Canyon View",
          chineseName: "中途客栈·爽死你阳台",
          stepType: "food",
          halalStatus: "no-pork-ok",
          transitToNext: {
            mode: "Private Car",
            routeDetail: "15m cliff-road drive to Hetaoyuan Village",
            estMinutes: 15,
            estRmb: "Included",
          },
          winterTip:
            "Iconic cliffside wooden deck facing Jade Dragon's snow wall; order coffee, noodles, or fried eggs (no pork or lard). Watch for loose rockfall signs when passing Dashengou Waterfall (大深沟瀑布).",
          image: "/itinerary/images/venues/yunnan/halfway-shuangshuang-balcony/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/halfway-shuangshuang-balcony/01.webp",
            "/itinerary/images/venues/yunnan/halfway-shuangshuang-balcony/02.webp",
            "/itinerary/images/venues/yunnan/halfway-shuangshuang-balcony/03.webp",
            "/itinerary/images/venues/yunnan/halfway-shuangshuang-balcony/04.webp",
          ],
          nearbySpots: [
            {
              id: "d10-s3-n1",
              title: "Tea Horse Guesthouse Terrace",
              chineseName: "茶马客栈观景台",
              category: "cafe",
              transitFromPath: "Short cliff-road stop before Halfway",
              notes:
                "Optional 20-min coffee photo stop along the scenic cliff road before Halfway Balcony.",
              image: "/itinerary/images/venues/yunnan/tea-horse-guesthouse-terrace/01.webp",
              images: [
                "/itinerary/images/venues/yunnan/tea-horse-guesthouse-terrace/01.webp",
                "/itinerary/images/venues/yunnan/tea-horse-guesthouse-terrace/02.webp",
                "/itinerary/images/venues/yunnan/tea-horse-guesthouse-terrace/03.webp",
                "/itinerary/images/venues/yunnan/tea-horse-guesthouse-terrace/04.webp",
              ],
            },
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Watch: Halfway Guesthouse TLG (Nicole Pang)",
              url: "https://www.youtube.com/watch?v=Egda-9MRz1g",
              isSearch: false,
            },
            {
              platform: "youtube",
              label: "Shorts: Halfway Guesthouse Balcony",
              url: "https://www.youtube.com/results?search_query=Halfway+Guesthouse+Tiger+Leaping+Gorge+balcony+%E8%99%8E%E8%B7%B3%E5%B3%A1%E4%B8%AD%E9%80%94%E5%AE%A2%E6%A0%88+shorts",
              isSearch: true,
            },
            {
              platform: "tiktok",
              label: "TikTok: Halfway Shuangshuang Balcony",
              url: "https://www.tiktok.com/search?q=Halfway%20Guesthouse%20balcony%20Tiger%20Leaping%20Gorge%20%E8%99%8E%E8%B7%B3%E5%B3%A1%E4%B8%AD%E9%80%94%E5%AE%A2%E6%A0%88%E7%88%BD%E6%AD%BB%E4%BD%A0%E9%98%B3%E5%8F%B0",
              isSearch: true,
            },
          ],
          shotList: [
            "Panoramic cliff-edge timber deck looking across the canyon onto Jade Dragon snow peaks.",
            "Hot Yunnan coffee or fried-egg noodle lunch on the sunlit balcony rail.",
            "Road-level village courtyard approach along the scenic cliff drive toward Hetaoyuan.",
          ],
          lookForNote:
            "Best mid-drive lunch and canyon photo stop on Day 10; watch for rockfall signs near Dashengou Waterfall along the cliff road.",
        },
        {
          id: "d10-s4",
          timeSlot: "14:15–15:15",
          duration: "1h 00m",
          title: "Check-In at Jijing Xilu Bieyuan",
          chineseName: "极景西麓别院 (合桃园村)",
          stepType: "hotel",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Short ~350m stone-village walk to Qiya Cafe / MoYe terrace",
            estMinutes: 6,
            estRmb: "¥0",
          },
          winterTip:
            "No. 22 Hetaoyuan Village Group 1. Message host on Trip.com/WeChat ahead for steep-lane luggage pickup; settle into panoramic canyon room.",
          image: "/itinerary/images/venues/yunnan/jijing-xilu-bieyuan/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/jijing-xilu-bieyuan/01.webp",
            "/itinerary/images/venues/yunnan/jijing-xilu-bieyuan/02.webp",
            "/itinerary/images/venues/yunnan/jijing-xilu-bieyuan/03.webp",
            "/itinerary/images/venues/yunnan/jijing-xilu-bieyuan/04.webp",
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Watch: TLG Canyon View Hotel (Sparkledjoy)",
              url: "https://www.youtube.com/watch?v=BUDxsHjv_4A",
              isSearch: false,
            },
          ],
        },
        {
          id: "d10-s5",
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
            "Only ~350m walk from Jijing Xilu Bieyuan. Warm 12–15°C afternoon sun on the cliff deck before temperature drops after 17:30.",
          image: "/itinerary/images/venues/yunnan/qiya-moye-cliff-cafe/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/qiya-moye-cliff-cafe/01.webp",
            "/itinerary/images/venues/yunnan/qiya-moye-cliff-cafe/02.webp",
            "/itinerary/images/venues/yunnan/qiya-moye-cliff-cafe/03.webp",
            "/itinerary/images/venues/yunnan/qiya-moye-cliff-cafe/04.webp",
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Shorts: TLG Cliff Cafe Yunnan",
              url: "https://www.youtube.com/results?search_query=Tiger+Leaping+Gorge+cliff+cafe+Yunnan+%E8%99%8E%E8%B7%B3%E5%B3%A1%E6%82%AC%E5%B4%96%E5%92%96%E5%95%A1+shorts",
              isSearch: true,
            },
            {
              platform: "tiktok",
              label: "TikTok: Qiya Cafe & MoYe TLG",
              url: "https://www.tiktok.com/search?q=Qiya%20Cafe%20MoYe%20Tiger%20Leaping%20Gorge%20%E8%99%8E%E8%B7%B3%E5%B3%A1%E5%A5%87%E5%B2%A9%E5%92%96%E5%95%A1%E7%89%A7%E9%87%8E%E6%82%AC%E5%B4%96",
              isSearch: true,
            },
          ],
          shotList: [
            "Cantilevered cliff deck perched above the Jinsha canyon in 15:30 winter sun.",
            "Hand-brewed Yunnan coffee framed against jagged snow peaks across the valley.",
            "Short ~350m stone-village walk connecting Jijing Xilu Bieyuan to the cliff cafe.",
          ],
          lookForNote:
            "Ideal 15:15–17:30 slow chill before dusk cools sharply; bring a down jacket as soon as sun drops behind the ridge.",
        },
        {
          id: "d10-s6",
          timeSlot: "17:30–20:30",
          duration: "3h 00m",
          title: "Canyon Sunset, Stargazing & Homestay Dinner",
          chineseName: "峡谷日落 + 星空 + 客栈晚餐",
          stepType: "food",
          halalStatus: "no-pork-ok",
          winterTip:
            "Sunset ~18:47; pink alpenglow fades into pitch-black canyon stargazing. Limited dining in Hetaoyuan Village: eat on-site (chicken pot, stir-fried beef, highland potatoes, veggies; show no-pork/no-lard card).",
          image: "/itinerary/images/venues/yunnan/tlg-homestay-canyon-dinner/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/tlg-homestay-canyon-dinner/01.webp",
            "/itinerary/images/venues/yunnan/tlg-homestay-canyon-dinner/02.webp",
            "/itinerary/images/venues/yunnan/tlg-homestay-canyon-dinner/03.webp",
            "/itinerary/images/venues/yunnan/tlg-homestay-canyon-dinner/04.webp",
          ],
        },
      ],
      dayBackups: [
        {
          id: "d10-b1",
          title: "Zero-Stop Direct Drive to Halfway & Jijing Xilu",
          chineseName: "包车直达中途客栈与极景西麓",
          category: "sight",
          transitFromPath: "Direct cliff-road drive from Shuhe (~2h)",
          notes:
            "Skip Upper Gorge stairs if legs feel heavy after Jade Dragon Day 9; drive straight from Shuhe to Halfway Balcony, Jijing Xilu Bieyuan, and Qiya/MoYe Cafe.",
          image: "/itinerary/images/venues/yunnan/tlg-zero-stop-direct-drive/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/tlg-zero-stop-direct-drive/01.webp",
            "/itinerary/images/venues/yunnan/tlg-zero-stop-direct-drive/02.webp",
            "/itinerary/images/venues/yunnan/tlg-zero-stop-direct-drive/03.webp",
            "/itinerary/images/venues/yunnan/tlg-zero-stop-direct-drive/04.webp",
          ],
        },
      ],
    },

    {
      dayNumber: 11,
      date: "2027-01-22",
      weekdayLabel: "Fri Jan 22",
      regionId: "yunnan",
      headline: "Canyon Sunrise, Train C456 (Chunyun Day 1) & Kunming Halal Night",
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
            routeDetail: "Jijing Xilu Bieyuan (Hetaoyuan) to Lijiang Railway Station (~2h)",
            estMinutes: 120,
            estRmb: "~¥450–550",
          },
          winterTip:
            "Sunrise illuminates the opposite snow cliff around 08:08–08:25; confirm driver ready for 09:15 sharp (Chunyun road buffer).",
          image: "/itinerary/images/venues/yunnan/jijing-xilu-bieyuan/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/jijing-xilu-bieyuan/01.webp",
            "/itinerary/images/venues/yunnan/jijing-xilu-bieyuan/02.webp",
            "/itinerary/images/venues/yunnan/jijing-xilu-bieyuan/03.webp",
            "/itinerary/images/venues/yunnan/jijing-xilu-bieyuan/04.webp",
          ],
        },
        {
          id: "d11-s2",
          timeSlot: "09:15–11:30",
          duration: "2h 15m",
          title: "Private Car: TLG to Lijiang Railway Station",
          chineseName: "虎跳峡 -> 丽江站",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Bullet Train",
            routeDetail: "CRH C456 (backups C644 / C396): Lijiang Station to central Kunming Station (4h)",
            estMinutes: 240,
            estRmb: "¥220",
          },
          winterTip:
            "Arrive station >= 60m early for Chunyun Day 1 security lines; grab halal or veg travel snacks before boarding.",
          image: "/itinerary/images/yunnan-lijiang-3.jpg",
          images: ["/itinerary/images/yunnan-lijiang-3.jpg"],
        },
        {
          id: "d11-s3",
          timeSlot: "13:01–17:01",
          duration: "4h 00m",
          title: "CRH Train C456: Lijiang to Central Kunming Station",
          chineseName: "丽江站 -> 昆明站 (C456)",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Kunming Station to Atour X Hotel Wuyi Rd (~15m, ¥15–20)",
            estMinutes: 15,
            estRmb: "¥15–20",
          },
          winterTip:
            "CHUNYUN 2027 DAY 1 (CNY falls Feb 6): arm Trip.com auto-book on Jan 6–7 (before Jan 8 12306 drop) for C456 with C644 / C396 backups. Select central Kunming Station (昆明站), NOT Kunming South. Passport scans directly at e-gates.",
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
            "No. 96 Dongfeng West Rd (200m to Wuyi Rd Metro Exit C; side-building entrance). Toss winter layers into free 24h guest laundry so clothes are fresh for Thailand.",
          image: "/itinerary/images/venues/yunnan/atour-x-kunming-wuyi/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/atour-x-kunming-wuyi/01.webp",
            "/itinerary/images/venues/yunnan/atour-x-kunming-wuyi/02.webp",
            "/itinerary/images/venues/yunnan/atour-x-kunming-wuyi/03.webp",
            "/itinerary/images/venues/yunnan/atour-x-kunming-wuyi/04.webp",
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Shorts: Atour Hotel Laundry Room",
              url: "https://www.youtube.com/results?search_query=Atour+Hotel+China+laundry+room+review+%E4%BA%9A%E6%9C%B5%E9%85%92%E5%BA%97%E6%B4%97%E8%A1%A3%E6%88%BF+shorts",
              isSearch: true,
            },
            {
              platform: "tiktok",
              label: "TikTok: Atour X Kunming Wuyi Rd",
              url: "https://www.tiktok.com/search?q=Atour%20X%20Hotel%20Kunming%20Old%20Street%20Wuyi%20Road%20%E6%98%86%E6%98%8E%E4%BA%9A%E6%9C%B5X%E9%85%92%E5%BA%97%E8%80%81%E8%A1%97%E4%BA%94%E4%B8%80%E8%B7%AF",
              isSearch: true,
            },
          ],
        },
        {
          id: "d11-s5",
          timeSlot: "19:00–21:30",
          duration: "2h 30m",
          title: "Shuncheng Mosque Halal Street & Kunming Old Street Feast",
          chineseName: "顺城清真寺 / 顺城街 / 昆明老街",
          stepType: "food",
          halalStatus: "halal-bonus",
          transitToNext: {
            mode: "Walk",
            routeDetail: "Walk back to Atour X Wuyi Rd",
            estMinutes: 5,
            estRmb: "¥0",
          },
          winterTip:
            "Steps from Atour X: eat at Yingjianglou Halal (映江楼清真), Majia Xiaochu (马家小厨), or Shuncheng Hui stalls (braised beef noodles 大酥牛肉面, small-pot beef rice noodles 小锅米线, pan-fried halal dumplings 顺城老锅贴, crispy beef jerky 牛干巴, halal lard-free rose cakes 云香斋), then stroll yellow-walled Kunming Old Street.",
          image: "/itinerary/images/venues/yunnan/shuncheng-halal-street-kunming/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/shuncheng-halal-street-kunming/01.webp",
            "/itinerary/images/venues/yunnan/shuncheng-halal-street-kunming/02.webp",
            "/itinerary/images/venues/yunnan/shuncheng-halal-street-kunming/03.webp",
            "/itinerary/images/venues/yunnan/shuncheng-halal-street-kunming/04.webp",
          ],
          nearbySpots: [
            {
              id: "d11-s5-n1",
              title: "Shuncheng Old Dumplings & Yunxiangzhai Pastries",
              chineseName: "顺城老锅贴 / 云香斋清真糕点",
              category: "food",
              transitFromPath: "3–5m walk from Atour X",
              notes:
                "Pan-fried halal beef potstickers and lard-free Yunnan halal rose cakes right off Shuncheng St (Hui Dai halal fish nearby).",
              image: "/itinerary/images/venues/yunnan/shuncheng-dumplings-yunxiangzhai/01.webp",
              images: [
                "/itinerary/images/venues/yunnan/shuncheng-dumplings-yunxiangzhai/01.webp",
                "/itinerary/images/venues/yunnan/shuncheng-dumplings-yunxiangzhai/02.webp",
                "/itinerary/images/venues/yunnan/shuncheng-dumplings-yunxiangzhai/03.webp",
                "/itinerary/images/venues/yunnan/shuncheng-dumplings-yunxiangzhai/04.webp",
              ],
            },
            {
              id: "d11-s5-n2",
              title: "Wenlin Street & Wenhua Alley",
              chineseName: "文林街 / 文化巷",
              category: "cafe",
              transitFromPath: "10m DiDi north",
              notes:
                "Quieter plane-tree indie coffee, Rubber Bookstore (橡皮书店), Tianjundian Lane street art and vintage stroll beside Green Lake.",
              image: "/itinerary/images/venues/yunnan/wenlin-street-wenhua-alley/01.webp",
              images: [
                "/itinerary/images/venues/yunnan/wenlin-street-wenhua-alley/01.webp",
                "/itinerary/images/venues/yunnan/wenlin-street-wenhua-alley/02.webp",
                "/itinerary/images/venues/yunnan/wenlin-street-wenhua-alley/03.webp",
                "/itinerary/images/venues/yunnan/wenlin-street-wenhua-alley/04.webp",
              ],
            },
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Watch: Shuncheng Halal District (Maranao Tours)",
              url: "https://www.youtube.com/watch?v=v4Q511N9Q1g",
              isSearch: false,
            },
            {
              platform: "youtube",
              label: "Watch: Kunming Old Street (Beautiful Day)",
              url: "https://www.youtube.com/watch?v=XpzmCrxPy58",
              isSearch: false,
            },
            {
              platform: "youtube",
              label: "Shorts: Shuncheng Halal Beef Noodles",
              url: "https://www.youtube.com/results?search_query=Kunming+Shuncheng+halal+beef+noodles+%E6%98%86%E6%98%8E%E9%A1%BA%E5%9F%8E%E6%B8%85%E7%9C%9F%E7%89%9B%E8%82%89%E7%B1%B3%E7%BA%BF+shorts",
              isSearch: true,
            },
            {
              platform: "tiktok",
              label: "TikTok: Kunming Shuncheng Halal Food",
              url: "https://www.tiktok.com/search?q=Kunming%20Shuncheng%20Street%20halal%20food%20%E6%98%86%E6%98%8E%E9%A1%BA%E5%9F%8E%E8%A1%97%E6%B8%85%E7%9C%9F%E7%BE%8E%E9%A3%9F",
              isSearch: true,
            },
          ],
          shotList: [
            "Halal braised beef noodles (大酥牛肉面) or small-pot beef rice noodles with chili oil and mint.",
            "Pan-fried halal beef potstickers (顺城老锅贴), crispy beef jerky (牛干巴), and lard-free rose cakes (云香斋).",
            "Mustard-yellow curved Wine Cup Building (酒杯楼) and Shuncheng Mosque lanterns at dusk.",
          ],
          lookForNote:
            "100% halal hub 5m walk from Atour X; buy rose cakes at Yunxiangzhai (云香斋) so they are confirmed lard-free.",
        },
      ],
      dayBackups: [
        {
          id: "d11-b1",
          title: "Nanqiang Street Night Market",
          chineseName: "南强街巷",
          category: "food",
          transitFromPath: "8m walk from Shuncheng St",
          notes:
            "Historic pedestrian lantern lane for Yunnan coffee and evening strolls (Atour X desk is 24h); double-check stall ingredients if snacking outside Shuncheng.",
          image: "/itinerary/images/venues/yunnan/nanqiang-night-market/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/nanqiang-night-market/01.webp",
            "/itinerary/images/venues/yunnan/nanqiang-night-market/02.webp",
            "/itinerary/images/venues/yunnan/nanqiang-night-market/03.webp",
            "/itinerary/images/venues/yunnan/nanqiang-night-market/04.webp",
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Watch: Discover China's Kunming 4K (SeiuTravel)",
              url: "https://www.youtube.com/watch?v=2P0uyRujC00",
              isSearch: false,
            },
            {
              platform: "tiktok",
              label: "TikTok: Kunming Old St & Nanqiang",
              url: "https://www.tiktok.com/search?q=Kunming%20Old%20Street%20Nanqiang%20Night%20Market%20%E6%98%86%E6%98%8E%E8%80%81%E8%A1%97%E5%8D%97%E5%BC%BA%E8%A1%97%E5%B7%B7%E5%A4%9C%E6%99%AF",
              isSearch: true,
            },
          ],
        },
      ],
    },

    {
      dayNumber: 12,
      date: "2027-01-23",
      weekdayLabel: "Sat Jan 23",
      regionId: "yunnan",
      headline: "Green Lake Seagulls, Wenlin Coffee & Flight KMG to Krabi",
      baseLocation: "Kunming to Krabi Town, Thailand",
      steps: [
        {
          id: "d12-s1",
          timeSlot: "08:00–09:30",
          duration: "1h 30m",
          title: "Green Lake Winter Seagulls & Wenlin St Coffee",
          chineseName: "翠湖公园 / 文林街 / 文化巷",
          stepType: "free-time",
          halalStatus: "n/a",
          transitToNext: {
            mode: "Walk",
            routeDetail: "12m walk or 5m DiDi back to Atour X Wuyi Rd for laundry and bags",
            estMinutes: 10,
            estRmb: "¥12",
          },
          winterTip:
            "Watch Siberian red-billed gulls over Green Lake (peak Nov–Feb), then grab a quick Yunnan pour-over on plane-tree-lined Wenlin St (steps from the park west gate) before checkout.",
          image: "/itinerary/images/venues/yunnan/green-lake-park-kunming/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/green-lake-park-kunming/01.webp",
            "/itinerary/images/venues/yunnan/green-lake-park-kunming/02.webp",
            "/itinerary/images/venues/yunnan/green-lake-park-kunming/03.webp",
            "/itinerary/images/venues/yunnan/green-lake-park-kunming/04.webp",
          ],
          videoPreviews: [
            {
              platform: "youtube",
              label: "Watch: Kunming 4K Green Lake (SeiuTravel)",
              url: "https://www.youtube.com/watch?v=2P0uyRujC00",
              isSearch: false,
            },
            {
              platform: "youtube",
              label: "Watch: Haigeng Dam & Gulls Kunming",
              url: "https://www.youtube.com/watch?v=Fp_H0EoKE-I",
              isSearch: false,
            },
            {
              platform: "tiktok",
              label: "TikTok: Kunming Green Lake Gulls",
              url: "https://www.tiktok.com/search?q=Kunming%20Green%20Lake%20winter%20seagulls%20%E6%98%86%E6%98%8E%E7%BF%A0%E6%B9%96%E5%85%AC%E5%9B%AD%E7%BA%A2%E5%98%B4%E9%B8%A5",
              isSearch: true,
            },
          ],
          shotList: [
            "Crisp 08:30 winter sun over pavilions and Siberian red-billed gulls wheeling above Green Lake.",
            "Locals feeding gulls along arched stone bridges and willow-lined promenades.",
            "Sunlit plane trees and indie Yunnan coffee shops along Wenlin St west of the park.",
          ],
          lookForNote:
            "Winter gull peak runs Nov–Feb; go right at 08:00–08:45 for calm light and plenty of buffer before your 09:45 KMG departure.",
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
            "~40m DiDi (or Metro Line 3 from Wuyi Rd Exit C, 200m from Atour X, transfer Line 6 straight into KMG terminal if Chunyun highway traffic jams). International counters close 60m prior.",
          image: "/itinerary/images/yunnan-hero.jpg",
          images: ["/itinerary/images/yunnan-hero.jpg"],
        },
        {
          id: "d12-s3",
          timeSlot: "13:00–19:00",
          duration: "5h 30m",
          title: "Flight: Kunming (KMG) to Krabi (KBV)",
          chineseName: "昆明长水 -> 泰国甲米机场 (KBV)",
          stepType: "transit",
          halalStatus: "n/a",
          transitToNext: {
            mode: "DiDi",
            routeDetail: "Krabi Airport (KBV) to The Brown Hotel Krabi (~20–25m)",
            estMinutes: 25,
            estRmb: "Taxi / Grab",
          },
          winterTip:
            "TODO-VERIFY airline, flight number, terminal and PNR. Smooth 30-day visa-free exit. Have your free Thailand TDAC QR code (submit Jan 20–22 at tdac.immigration.go.th), HKT to OSL return ticket PDF, and 20,000 THB equivalent ready for KBV immigration. Zero vapes or e-cigs in luggage.",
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
            "24-hour front desk (check-in runs past 23:00). Excluded from Yunnan map bounds. Grab THB cash at an ATM and 7-Eleven supplies before Koh Ngai; halal street food runs at Saturday Walking Street until 22:00.",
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
          category: "activity",
          transitFromPath: "Wuyi Rd Exit C (200m from Atour X)",
          notes: "Bypass Chunyun highway traffic straight into KMG terminal if roads jam.",
          image: "/itinerary/images/venues/yunnan/kunming-metro-line3-line6-kmg/01.webp",
          images: [
            "/itinerary/images/venues/yunnan/kunming-metro-line3-line6-kmg/01.webp",
            "/itinerary/images/venues/yunnan/kunming-metro-line3-line6-kmg/02.webp",
            "/itinerary/images/venues/yunnan/kunming-metro-line3-line6-kmg/03.webp",
            "/itinerary/images/venues/yunnan/kunming-metro-line3-line6-kmg/04.webp",
          ],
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
        "TODO-VERIFY airline, flight number, terminal and PNR. China 30-day visa-free exit is resolved (extended to Dec 31, 2028 for Norway). Submit the free Thailand TDAC (tdac.immigration.go.th) Jan 20–22.",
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
        "Airbus A320, Economy, 1h 30m nonstop from CKG Terminal 3. TODO-VERIFY PNR and baggage allowance. Pack only a 3C/CCC-marked power bank (<100Wh, carry-on), and message Shuhe stay about ~22:45 late arrival.",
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
        "云渺·逸境雪山观景民宿（束河古镇店）: 50m SE of Hongfa Temple, Wenming Village, Longquan, Shuhe. TODO-VERIFY bookingRef/PNR. Message host about ~22:45 late arrival after 3U8011 lands at 22:00.",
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
        "No. 22 Hetaoyuan Village Group 1, Hutiaoxia (~350m to Qiya/MoYe Cafe, cliff-road access after Upper TLG; High Trail and Middle Gorge riverbed stairs closed). TODO-VERIFY bookingRef/PNR. Message host for steep-lane luggage pickup.",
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
        "No. 96 Dongfeng West Rd (200m to Wuyi Rd Metro Exit C, steps to Old St & Shuncheng Halal St). TODO-VERIFY bookingRef/PNR. 24h desk + free laundry; entrance on building side.",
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
      item: "Train 4: Lijiang Station to Kunming Station (C456, 13:01–17:01)",
      tripDate: "Fri Jan 22, 2027",
      bookByDate: "Jan 6–7, 2027 (arm Trip.com auto-book before Jan 8)",
      status: "alarm-required",
      bestPlatform: "Trip.com (auto-reserve) / 12306",
      estNok: "~325 NOK",
      costBasis: "per-person",
      criticalNote:
        "HIGHEST CHUNYUN RISK (CNY 2027 is Feb 6; Jan 22 is Chunyun Day 1): arm Trip.com auto-book Jan 6–7 for C456 (¥220, 4h00m) with C644 / C396 backups. Select central Kunming Station (昆明站), NOT Kunming South.",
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
      item: "Jade Dragon Entry (¥100) + Eco-Bus (¥20) + Spruce Meadow Cable Car (¥40)",
      tripDate: "Wed Jan 20, 2027",
      bookByDate: "Wed Jan 13 at 21:00 CST (exact 7d release)",
      status: "alarm-required",
      bestPlatform:
        "Trip.com foreign-passport package / Shuhe host (WeChat 丽江旅游集团 uses Chinese UI + face scan)",
      estNok: "~240 NOK",
      costBasis: "per-person",
      criticalNote:
        "SET PHONE ALARM for Day 2 night in Chengdu (Wed Jan 13 21:00 CST) for 08:30–09:30 Spruce Meadow slot. Park entry (¥100) and eco-bus (¥20) sell separately from cable car (¥40). Yak Meadow is closed until ~2028; depart Shuhe 06:30.",
      coverImage: "/itinerary/images/yunnan-jade-dragon.jpg",
    },
    {
      id: "bk-tkt-6",
      category: "ticket",
      item: "Impression Lijiang Outdoor Show (verify 13:20/13:30 or 14:50)",
      tripDate: "Wed Jan 20, 2027",
      bookByDate: "Jan 15–17, 2027 (3–5d prior)",
      status: "to-book",
      bestPlatform: "Trip.com / Hotel concierge",
      estNok: "~415 NOK (¥280)",
      costBasis: "per-person",
      criticalNote:
        "Resumes Jan 1, 2027; ¥280 separate from park entry. Wait until 3–5 days out to confirm clear-sky forecast and exact Jan showtime.",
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
      id: "alert-tlg-closure",
      dayRef: "Day 10 (Thu Jan 21)",
      severity: "critical",
      title: "Tiger Leaping Gorge High Trail & Middle Gorge Closed (Rockfalls)",
      detail:
        "Official 2026 Shangri-La / Haba Nature Reserve notices closed the High Trail (虎跳峡高路), Middle Gorge riverbed (中虎跳峡 / 168-step Sky Ladder / Teacher Zhang's Path / 一线天), and Lower Gorge after fatal rockfalls.",
      fixApplied:
        "Reframed Day 10 to road-accessed Upper Tiger Leaping Gorge scenic boardwalk (¥45, 08:00–18:00), Halfway Balcony (watch Dashengou Waterfall rockfall signs), cliff-road drive to Jijing Xilu Bieyuan, and Qiya/MoYe Cafe.",
    },
    {
      id: "alert-6",
      dayRef: "Days 9, 11 & 12 (Jan 20–23)",
      severity: "critical",
      title: "Jade Dragon 06:30 Start & Chunyun 2027 Day 1 (Jan 22)",
      detail:
        "Day 9 requires separate entry (¥100), eco-bus (¥20), Spruce Meadow (¥40), and Impression Lijiang (¥280) tickets; Yak Meadow is closed until ~2028. Fri Jan 22 is Chunyun Day 1 (CNY Feb 6).",
      fixApplied:
        "Depart Shuhe at 06:30 for Baisha gate queues, use Trip.com or Shuhe host if WeChat face scan blocks foreign passports, arm C456 auto-book Jan 6–7 (backups C644 / C396), and keep walkable Shuhe halal dinner on Day 9.",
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
