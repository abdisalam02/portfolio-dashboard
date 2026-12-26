import { RegionId } from "./chinaItineraryData";

export interface MapClusterPreset {
  id: string;
  label: string;
  center: [number, number];
  zoom: number;
  pitch?: number;
}

/**
 * Camera jump presets for wide multi-zone legs across Chengdu, Chongqing, and Yunnan.
 */
export const REGION_MAP_PRESETS: Record<RegionId, MapClusterPreset[]> = {
  chengdu: [
    { id: "all", label: "Urban Chengdu", center: [104.075, 30.654], zoom: 12.6, pitch: 0 },
    { id: "core", label: "Taikoo Li", center: [104.083, 30.653], zoom: 15.0, pitch: 0 },
    { id: "east", label: "Dongjiao & MixC", center: [104.119, 30.659], zoom: 13.8, pitch: 0 },
    { id: "west", label: "West & Citang", center: [104.053, 30.662], zoom: 14.0, pitch: 0 },
    { id: "yulin", label: "Yulin", center: [104.056, 30.633], zoom: 14.2, pitch: 0 },
  ],
  chongqing: [
    { id: "all", label: "Urban Chongqing", center: [106.565, 29.565], zoom: 12.1, pitch: 0 },
    { id: "yuzhong", label: "Jiefangbei & Raffles", center: [106.579, 29.561], zoom: 14.4, pitch: 0 },
    { id: "southbank", label: "Xiahaoli & Changjiahui", center: [106.587, 29.571], zoom: 13.7, pitch: 0 },
    { id: "zoo", label: "Zoo & Graffiti St", center: [106.521, 29.499], zoom: 13.2, pitch: 0 },
    { id: "north", label: "Beicang & The Ring", center: [106.535, 29.615], zoom: 12.2, pitch: 0 },
    { id: "wulong", label: "Wulong Karst", center: [107.792, 29.425], zoom: 12.1, pitch: 0 },
  ],
  yunnan: [
    { id: "all", label: "All Yunnan", center: [101.4, 26.2], zoom: 6.5, pitch: 0 },
    { id: "lijiang", label: "Lijiang, Shuhe & Baisha", center: [100.22, 26.915], zoom: 12.1, pitch: 15 },
    { id: "yulong", label: "Jade Dragon Snow Mtn", center: [100.244, 27.118], zoom: 12.2, pitch: 30 },
    { id: "tlg", label: "Upper TLG & Hetaoyuan", center: [100.132, 27.208], zoom: 12.2, pitch: 35 },
    { id: "kunming", label: "Kunming & KMG", center: [102.795, 25.065], zoom: 11.0, pitch: 10 },
  ],
};

/**
 * WGS-84 coordinates ([longitude, latitude]) matching MapLibre/MapTiler vector tiles.
 * Amap deep links still search by chineseName so GCJ-02 offset never affects ride-hailing.
 */
export const STEP_COORDS: Record<string, [number, number]> = {
  // Chengdu Day 1 (WGS-84; d1-s1 TFU shown as edge chip on map)
  "d1-s1": [104.4413, 30.3125],
  "d1-s2": [104.0835, 30.6542],
  "d1-s3": [104.0762, 30.6548],
  "d1-s4": [104.0805, 30.6552],
  "d1-s5": [104.0885, 30.6438],

  // Chengdu Day 2 (Core -> East Creative -> Core Night)
  "d2-s1": [104.0833, 30.6531],
  "d2-s2": [104.0846, 30.6512],
  "d2-s3": [104.0840, 30.6520],
  "d2-s4": [104.1228, 30.6685],
  "d2-s5": [104.0842, 30.6540],
  "d2-s6": [104.0822, 30.6534],

  // Chengdu Day 3 (West Teahouse & Citang -> Halal -> Yulin -> Pickup -> Opera)
  "d3-s1": [104.0565, 30.6595],
  "d3-s2": [104.0602, 30.6578],
  "d3-s3": [104.0552, 30.6335],
  "d3-s4": [104.0762, 30.6548],
  "d3-s5": [104.0458, 30.6598],

  // Chongqing Day 4 (Arrival, Temple Mist Cafe, Daijia Vintage & Hongyadong)
  "d4-s1": [106.5495, 29.6095],
  "d4-s2": [106.5772, 29.5572],
  "d4-s3": [106.5821, 29.5605],
  "d4-s4": [106.5785, 29.5588],
  "d4-s5": [106.5792, 29.5602],
  "d4-s6": [106.5792, 29.5628],
  "d4-s7": [106.6095, 29.5522],

  // Chongqing Day 5 (Shancheng/Shibati, 1949, Liziba, Kuixinglou, Cloud Eye, Deyi, Changjiahui, Halal)
  "d5-s1": [106.5688, 29.5529],
  "d5-s2": [106.4508, 29.5812],
  "d5-s3": [106.4472, 29.5785],
  "d5-s4": [106.5378, 29.5535],
  "d5-s5": [106.5742, 29.5618],
  "d5-s6": [106.5795, 29.5592],
  "d5-s7": [106.5748, 29.5542],
  "d5-s8": [106.5855, 29.5745],
  "d5-s9": [106.5718, 29.5522],

  // Chongqing Day 6 (Wulong Karst & Bayi Haochi)
  "d6-s1": [106.678, 29.476],
  "d6-s2": [107.7918, 29.431],
  "d6-s3": [107.8045, 29.4292],
  "d6-s4": [107.7912, 29.4302],
  "d6-s5": [107.781, 29.4165],
  "d6-s6": [107.752, 29.326],
  "d6-s7": [106.5762, 29.5562],

  // Chongqing Day 7 (Zoo, Graffiti St, Shancheng Lamb, Capybara & The Ring; d7-s5 flight excluded as edge chip)
  "d7-s1": [106.5022, 29.5066],
  "d7-s2": [106.5403, 29.4908],
  "d7-s3": [106.5768, 29.5568],
  "d7-s4": [106.5286, 29.6540],
  "d7-s5": [100.2460, 26.6792],

  // Yunnan Day 8 (Shuhe, Baisha & Lijiang Old Town)
  "d8-s1": [100.2055, 26.9218],
  "d8-s2": [100.2068, 26.9210],
  "d8-s3": [100.2148, 26.9612],
  "d8-s4": [100.2328, 26.8726],

  // Yunnan Day 9 (Jade Dragon Snow Mountain, Blue Moon & Shuhe Halal Dinner)
  "d9-s1": [100.2528, 27.0985],
  "d9-s2": [100.2545, 27.1025],
  "d9-s3": [100.2368, 27.1362],
  "d9-s4": [100.2425, 27.1290],
  "d9-s5": [100.2512, 27.0972],
  "d9-s6": [100.2492, 27.0998],
  "d9-s7": [100.2056, 26.9216],
  "d9-s8": [100.2072, 26.9205],

  // Yunnan Day 10 (Upper Tiger Leaping Gorge, Halfway Balcony, Jijing Xilu & Qiya/MoYe)
  "d10-s1": [100.1172, 27.1856],
  "d10-s2": [100.1172, 27.1856],
  "d10-s3": [100.1325, 27.2185],
  "d10-s4": [100.1438, 27.2268],
  "d10-s5": [100.1412, 27.2255],
  "d10-s6": [100.1438, 27.2268],

  // Yunnan Day 11 (Hetaoyuan Sunrise, Lijiang to Kunming C456, Atour X & Shuncheng Halal St)
  "d11-s1": [100.1438, 27.2268],
  "d11-s2": [100.2248, 26.8095],
  "d11-s3": [102.7230, 25.0150],
  "d11-s4": [102.7078, 25.0398],
  "d11-s5": [102.7070, 25.0372],

  // Yunnan Day 12 (Green Lake & Wenlin St, KMG Departure; d12-s4 omitted intentionally as Krabi Thailand)
  "d12-s1": [102.7032, 25.0495],
  "d12-s2": [102.9280, 25.1012],
  "d12-s3": [102.9295, 25.1022],
};

export const BACKUP_COORDS: Record<string, [number, number]> = {
  "d1-b1": [104.0942, 30.6598],
  "d2-b1": [104.0695, 30.5808],
  "d2-b2": [103.6138, 30.9958],
  "d3-b1": [103.6535, 31.0285],
  "d4-b1": [106.5325, 29.5785],
  "d4-b2": [106.5768, 29.5578],
  "d5-b1": [106.5808, 29.5612],
  "d5-b2": [106.5838, 29.5588],
  "d6-b1": [106.5916, 29.5605],
  "d6-b2": [106.5775, 29.5572],
  "d7-b1": [100.2055, 26.9218],
  "d8-b1": [100.2338, 26.8830],
  "d9-b1": [100.2150, 26.9602],
  "d10-b1": [100.1325, 27.2185],
  "d11-b1": [102.7128, 25.0355],
  "d12-b1": [102.7078, 25.0398],
};

export const HOTEL_COORDS: Record<string, [number, number]> = {
  "Kaiman Top Floor High Altitude Hotel (Taikoo Li Branch)": [104.0835, 30.6542],
  "Tianfu Square / People's Park Area (Backup Zone)": [104.0658, 30.6578],
  "S·island High Altitude River View Hotel": [106.5775, 29.5572],
  "Yunmiao | Yijing Nebula Retreat Snow Mountain View Homestay": [100.2056, 26.9216],
  "Jijing Xilu Bieyuan (Starry Canyon Homestay)": [100.1438, 27.2268],
  "Atour X Hotel Kunming Old Street Wuyi Road": [102.7078, 25.0398],
};
