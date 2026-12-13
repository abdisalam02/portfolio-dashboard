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
    { id: "all", label: "All Chengdu", center: [103.95, 30.78], zoom: 9.2, pitch: 0 },
    { id: "core", label: "Core & Taikoo Li", center: [104.083, 30.652], zoom: 14.6, pitch: 35 },
    { id: "east", label: "East: Dongjiao & MixC", center: [104.119, 30.659], zoom: 13.8, pitch: 25 },
    { id: "west", label: "West: Kuanzhai & Opera", center: [104.048, 30.661], zoom: 13.5, pitch: 20 },
    { id: "south", label: "South: Yulin / SKP", center: [104.063, 30.585], zoom: 12.0, pitch: 30 },
    { id: "dujiangyan", label: "Dujiangyan & Pandas", center: [103.625, 31.002], zoom: 12.3, pitch: 15 },
  ],
  chongqing: [
    { id: "all", label: "All Chongqing", center: [107.15, 29.5], zoom: 8.3, pitch: 0 },
    { id: "yuzhong", label: "Jiefangbei & Hongyadong", center: [106.577, 29.56], zoom: 13.6, pitch: 45 },
    { id: "west", label: "Ciqikou & Liziba", center: [106.495, 29.566], zoom: 12.2, pitch: 25 },
    { id: "wulong", label: "Wulong Karst", center: [107.792, 29.425], zoom: 11.8, pitch: 20 },
  ],
  yunnan: [
    { id: "all", label: "All Yunnan", center: [101.4, 26.2], zoom: 6.5, pitch: 0 },
    { id: "lijiang", label: "Lijiang & Shuhe", center: [100.22, 26.905], zoom: 12.2, pitch: 15 },
    { id: "yulong", label: "Jade Dragon Snow Mtn", center: [100.244, 27.125], zoom: 12.2, pitch: 30 },
    { id: "tlg", label: "Tiger Leaping Gorge", center: [100.12, 27.205], zoom: 12.0, pitch: 35 },
    { id: "kunming", label: "Kunming & KMG", center: [102.775, 25.055], zoom: 11.1, pitch: 10 },
  ],
};

/**
 * WGS-84 coordinates ([longitude, latitude]) matching MapLibre/MapTiler vector tiles.
 * Amap deep links still search by chineseName so GCJ-02 offset never affects ride-hailing.
 */
export const STEP_COORDS: Record<string, [number, number]> = {
  // Chengdu Day 1
  "d1-s1": [104.4413, 30.3125],
  "d1-s2": [104.0835, 30.6542],
  "d1-s3": [104.0762, 30.6548],
  "d1-s4": [104.0805, 30.6552],
  "d1-s5": [104.0885, 30.6438],

  // Chengdu Day 2 (Core & East Loop -> South Show & Lights)
  "d2-s1": [104.0846, 30.6512],
  "d2-s2": [104.0840, 30.6520],
  "d2-s3": [104.1228, 30.6685],
  "d2-s4": [104.0472, 30.5508],
  "d2-s5": [104.0695, 30.5808],
  "d2-s6": [104.0715, 30.5698],

  // Chengdu Day 3 (West Heritage -> Qingyang Halal -> Yulin -> Core Pickup -> Opera)
  "d3-s1": [104.0545, 30.6641],
  "d3-s2": [104.0532, 30.6665],
  "d3-s3": [104.0552, 30.6335],
  "d3-s4": [104.0805, 30.6552],
  "d3-s5": [104.0458, 30.6598],

  // Chongqing Day 4
  "d4-s1": [106.5495, 29.6095],
  "d4-s2": [106.5772, 29.5572],
  "d4-s3": [106.5821, 29.5605],
  "d4-s4": [106.5785, 29.5588],
  "d4-s5": [106.5774, 29.5582],
  "d4-s6": [106.5792, 29.5628],
  "d4-s7": [106.6095, 29.5522],

  // Chongqing Day 5
  "d5-s1": [106.5732, 29.5528],
  "d5-s2": [106.4508, 29.5812],
  "d5-s3": [106.4472, 29.5785],
  "d5-s4": [106.5378, 29.5535],
  "d5-s5": [106.5742, 29.5618],
  "d5-s6": [106.5795, 29.5592],
  "d5-s7": [106.5748, 29.5542],
  "d5-s8": [106.5882, 29.5665],
  "d5-s9": [106.5718, 29.5522],

  // Chongqing Day 6 (Wulong)
  "d6-s1": [106.678, 29.476],
  "d6-s2": [107.7918, 29.431],
  "d6-s3": [107.8045, 29.4292],
  "d6-s4": [107.7912, 29.4302],
  "d6-s5": [107.781, 29.4165],
  "d6-s6": [107.752, 29.326],
  "d6-s7": [106.5762, 29.5562],

  // Yunnan Day 7 (Chongqing to Lijiang & Shuhe late arrival)
  "d7-s1": [106.5772, 29.5572],
  "d7-s2": [100.246, 26.6792],
  "d7-s3": [100.2055, 26.9218],

  // Yunnan Day 8 (Shuhe & Lijiang Old Town)
  "d8-s1": [100.2055, 26.9218],
  "d8-s2": [100.2068, 26.921],
  "d8-s3": [100.2042, 26.9228],
  "d8-s4": [100.2335, 26.8722],

  // Yunnan Day 9 (Jade Dragon Snow Mountain & Blue Moon)
  "d9-s1": [100.2528, 27.0985],
  "d9-s2": [100.2545, 27.1025],
  "d9-s3": [100.2368, 27.1362],
  "d9-s4": [100.2425, 27.129],
  "d9-s5": [100.2512, 27.0972],
  "d9-s6": [100.2492, 27.0998],
  "d9-s7": [100.205, 26.9212],
  "d9-s8": [100.2285, 26.881],

  // Yunnan Day 10 (Tiger Leaping Gorge Tea Horse/Halfway to Middle Gorge)
  "d10-s1": [100.125, 27.211],
  "d10-s2": [100.145, 27.229],
  "d10-s3": [100.1438, 27.2268],
  "d10-s4": [100.1412, 27.2255],
  "d10-s5": [100.1432, 27.2262],
  "d10-s6": [100.1436, 27.2265],

  // Yunnan Day 11 (Cliff Sunrise, Lijiang to Kunming Train & Atour X Wuyi Rd)
  "d11-s1": [100.1438, 27.2268],
  "d11-s2": [100.2248, 26.8095],
  "d11-s3": [102.723, 25.015],
  "d11-s4": [102.7078, 25.0398],
  "d11-s5": [102.7072, 25.0368],

  // Yunnan Day 12 (Green Lake, KMG Departure; d12-s4 omitted as Krabi Thailand)
  "d12-s1": [102.7032, 25.0495],
  "d12-s2": [102.928, 25.1012],
  "d12-s3": [102.9295, 25.1022],
};

export const BACKUP_COORDS: Record<string, [number, number]> = {
  "d1-b1": [104.0846, 30.6512],
  "d1-b2": [104.0828, 30.6525],
  "d1-b3": [104.0840, 30.6520],
  "d2-b1": [103.6138, 30.9958],
  "d2-b2": [104.0642, 30.5692],
  "d2-b3": [104.1155, 30.6502],
  "d3-b1": [103.6535, 31.0285],
  "d3-b2": [103.9825, 30.6688],
  "d3-b3": [104.1228, 30.6685],
  "d3-b4": [104.0725, 30.6752],
  "d4-b1": [106.5782, 29.5585],
  "d4-b2": [106.5768, 29.5578],
  "d5-b1": [106.5762, 29.5618],
  "d5-b2": [106.5838, 29.5588],
  "d6-b1": [106.574, 29.5535],
  "d7-b1": [100.2055, 26.9218],
  "d8-b1": [100.2338, 26.883],
  "d9-b1": [100.215, 26.9602],
  "d10-b1": [100.1485, 27.2312],
  "d11-b1": [102.7128, 25.0355],
  "d12-b1": [102.7078, 25.0398],
};

export const HOTEL_COORDS: Record<string, [number, number]> = {
  "Kaiman Top Floor High Altitude Hotel (Taikoo Li Branch)": [104.0835, 30.6542],
  "Tianfu Square / People's Park Area (Backup Zone)": [104.0658, 30.6578],
  "S·island High Altitude River View Hotel": [106.5775, 29.5572],
  "Shuhe Ancient Town Hotel (TBD / Replace Duplicate Chongqing)": [100.2056, 26.9216],
  "Jijing Xilu Bieyuan (Starry Canyon Homestay)": [100.1438, 27.2268],
  "Atour X Hotel Kunming Old Street Wuyi Road": [102.7078, 25.0398],
};
