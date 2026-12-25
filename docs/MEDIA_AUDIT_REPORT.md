# Chengdu & Chongqing Media Audit Report

- **Generated:** 2026-12-25 (read-only audit; no data files, code files, or images modified)
- **Scope:** `chengdu` and `chongqing` only
- **Sources scanned:**
  1. `src/data/chinaItineraryData.ts` — `regions[].hotels[]` and `days[]` where `regionId` is `"chengdu"` or `"chongqing"` (Days 1–3 Chengdu, Days 4–7 Chongqing): all `steps[]` (including `transit` and `hotel` steps, labeled by `stepType`), nested `swaps[]`, nested `nearbySpots[]`, and `dayBackups[]`. (`regions[].heroImage`/`heroImages` were also checked — all 8 refs are subsets of the 84 spot images.)
  2. `src/data/savedReelsPlaces.json` — all entries where `regionId` is `"chengdu"` or `"chongqing"` (52 of 52 entries in the file).
- **Verification method:** Parsed `chinaItineraryData.ts` via the local TypeScript compiler (`typescript`), loaded `savedReelsPlaces.json` directly, inspected every referenced file on disk under `public/` with Python Pillow (`PIL.Image`) for format and exact pixel dimensions, and checked case-sensitivity against actual directory entries. All `uniqueImages` counts deduplicate `[spot.image, ...spot.images]`.

## Executive Summary

| Metric | Count | Notes |
|---|---:|---|
| Total Chengdu spots | **79** | Hotels: 2, Itinerary: 16, Swaps: 11, Nearby: 16, Backups: 4, Saved: 30 |
| Total Chongqing spots | **89** | Hotels: 1, Itinerary: 28, Swaps: 22, Nearby: 9, Backups: 7, Saved: 22 |
| Total spots audited | **168** | Includes 7 `stepType: "transit"` steps (incl. `d7-s5` Flight 3U8011) and 2 `stepType: "hotel"` check-in steps |
| Total distinct local image files referenced | **84** | All `.jpg` (JPEG) under `public/itinerary/images/`; 0 hero-only extra files |
| Total reused images (`> 1` spot) | **55** | 55 of 84 files (65.5%) are shared across multiple spots; only 29 files belong to a single Chengdu/Chongqing spot |
| Total spots with `< 4` unique images | **168** | **100%** (Chengdu: 79, Chongqing: 89). Distribution: 86 with 1 image, 57 with 2, 25 with 3, 0 with 4+, 0 with 0 |
| Total image slots missing to reach 4/spot | **397** | `168 × 4 = 672` slots total, `275` currently filled (many with reused images) |
| Total external hotlinked image URLs | **0** | 0 external image URLs (only YouTube/TikTok video links in `videoPreviews` and Instagram/TikTok/XHS `sourceUrl` metadata) |
| Total broken / missing files | **0** | 84/84 exist on disk, exact filename case matches, all decode cleanly in Pillow |
| Total images `< 600px` wide | **0** | Smallest width is `771px` (`fix-ciqikou-oldtown.jpg`, `771 × 755`). Note: 3 images are `< 600px` *tall* (see Section 3) |

### Data Integrity & Transit Utility Step Check

- Duplicate IDs across the 168 spots: **0**.
- Spots with `0` images: **0**.
- Spots where `image` is missing from `images[]`: **0**.
- Spots with duplicate paths inside their own `images[]`: **0**.
- `regions[].heroImage` / `heroImages` (Chengdu & Chongqing): all 4 Chengdu hero images (`chengdu-hero.jpg`, `chengdu-taikooli-2.jpg`, `spot-chengdu-skp-1.jpg`, `chengdu-jinli.jpg`) and all 4 Chongqing hero images (`chongqing-hero.jpg`, `chongqing-skyline-view.jpg`, `chongqing-hongyadong-2.jpg`, `chongqing-skyline-4.jpg`) are already included in the 84 referenced files.
- **Transit & hotel check-in steps included in the 168 count** (labeled with `stepType` and `visualMode`):

| ID | City | Title | `stepType` | `visualMode` | Img Count | Images |
|---|---|---|---|---|---:|---|
| `d1-s1` | chengdu | Land TFU & 30-Day Visa-Free Arrival | `transit` | *(unset)* | 1 | `/itinerary/images/chengdu-hero.jpg` |
| `d1-s2` | chengdu | Check-In & Reset at Kaiman 51F | `hotel` | *(unset)* | 2 | `/itinerary/images/gen-kaiman-51f.jpg`, `/itinerary/images/chengdu-hotel-1.jpg` |
| `d4-s1` | chongqing | Bullet Train: Chengdu East to Chongqing North/West | `transit` | *(unset)* | 2 | `/itinerary/images/chongqing-skyline-view.jpg`, `/itinerary/images/chongqing-skyline-2.jpg` |
| `d4-s2` | chongqing | Check-In S·island 43F & Yu Xiao Mu Halal Xiaomian | `hotel` | *(unset)* | 3 | `/itinerary/images/gen-sisland-43f.jpg`, `/itinerary/images/chongqing-hotpot-3.jpg`, `/itinerary/images/chongqing-jiefangbei.jpg` |
| `d5-s4` | chongqing | Ride Metro Line 2 Through Liziba Station | `transit` | `photo` | 3 | `/itinerary/images/chongqing-liziba.jpg`, `/itinerary/images/chongqing-liziba-2.jpg`, `/itinerary/images/chongqing-skyline-3.jpg` |
| `d6-s1` | chongqing | Jiefangbei to Chongqing East Railway Station | `transit` | *(unset)* | 1 | `/itinerary/images/chongqing-wulong-2.jpg` |
| `d6-s2` | chongqing | Bullet Train to Wulong South + Scenic Shuttle | `transit` | *(unset)* | 1 | `/itinerary/images/chongqing-wulong-3.jpg` |
| `d6-s6` | chongqing | Return Buffer: Visitor Center to Wulong South to Chongqing East | `transit` | *(unset)* | 1 | `/itinerary/images/chongqing-skyline-3.jpg` |
| `d7-s5` | chongqing | Flight 3U8011 (CKG T3 to LJG) & Shuhe Late Check-In | `transit` | *(unset)* | 2 | `/itinerary/images/yunnan-hero.jpg`, `/itinerary/images/yunnan-shuhe.jpg` |

Note: `d5-s4` (*Ride Metro Line 2 Through Liziba Station*) has `visualMode: "photo"` and is a major photo landmark, whereas the other 6 `transit` steps (`d1-s1`, `d4-s1`, `d6-s1`, `d6-s2`, `d6-s6`, `d7-s5`) are pure transfer/flight utility cards. Notably, `d7-s5` (*Flight 3U8011*) references Yunnan images (`yunnan-hero.jpg`, `yunnan-shuhe.jpg`), which are also used by Yunnan days/hotels.

## Section 1: Reused Images (`> 1` Spot)

**55** of the 84 distinct local image files are referenced by more than 1 Chengdu/Chongqing spot (sorted highest reuse count first). Relationships note whether reuse is same-venue sharing (e.g., an Itinerary step sharing with its own Hotel or Saved entry, or a venue duplicated across Swap/Nearby/Backup), cross-city reuse, or unrelated cross-spot reuse.

### `/itinerary/images/chengdu-taikooli-2.jpg` — 13 spots (1280×960)
- **Relationship:** Mixed: Hotel ↔ own Itinerary step + other spots
- **Cities:** chengdu, chongqing | **Groups:** Backups, Hotels, Itinerary, Nearby, Saved, Swaps

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Hotels | `hotel-chengdu-1` | Kaiman Top Floor High Altitude Hotel (Taikoo Li Branch) | 凯缦·顶层高空酒店公寓(成都太古里春熙路店) | Area: 51F, Unit 1, Langyu Building, No. 3 Dacisi Rd, Jinjiang (270m to Taikoo Li, 650m to IFS) \| Status: booked |
| chengdu | Itinerary | `d1-s3` | Ciniao Optical & Chunxi Outdoor | 刺鸟眼镜(第一城B座2505) / 春熙路户外 | Day 1 (16:50–18:30) |
| chengdu | Itinerary | `d2-s2` | The Atrium, Hidden Vintage & Dachuan Lane | 晶融汇 / 太古里vintage / 大川巷 | Day 2 (10:30–12:15) |
| chengdu | Itinerary | `d2-s4` | Dongjiao Memory & The MixC Gear Loop | 东郊记忆 / 成都万象城 | Day 2 (13:45–17:30) |
| chengdu | Itinerary | `d3-s4` | Optical Pickup, Parcels & Early Dinner | 刺鸟眼镜取镜 / 凯缦51楼取包裹 | Day 3 (17:00–19:00) |
| chengdu | Nearby | `d1-s3-n1` | Anta ARENA & Pelliot Outdoor | 安踏冠军 / 伯希和 (金开百货) | Day 1 nearby d1-s3 (Ciniao Optical & Chunxi Outdoor) |
| chengdu | Saved | `cd-master-anshun` | Anshun Covered Bridge | 安顺廊桥 | Saved (Core / Jin River) [seeded] |
| chengdu | Saved | `cd-master-chunxi-outdoor` | Chunxi Outdoor & Kowloon Plaza (4F–5F) | 春熙路户外 / 九龙广场4-5楼 | Saved (Core / Chunxi Rd) [seeded] |
| chengdu | Saved | `cd-master-mixc` | The MixC Chengdu (Outdoor Gear) | 成都万象城 | Saved (East / Shuangqiao Rd) [seeded] |
| chongqing | Backups | `d4-b1` | Beicang Cultural Park & Guanyinqiao Fangyuan LIVE | 北仓文创街区 / 观音桥方圆LIVE | Day 4 backup |
| chongqing | Saved | `cq-spot-beicang-fangyuan` | Beicang Cultural Park & Fangyuan LIVE | 北仓文创街区 / 观音桥方圆LIVE | Saved (Guanyinqiao / Jiangbei) [seeded] |
| chongqing | Swaps | `d5-s1-swap-beicang` | Beicang Cultural Park & Fangyuan LIVE Streetwear | 北仓文创街区 / 观音桥方圆LIVE | Day 5 swap for d5-s1 (Shancheng Lane Downhill Cliff Walk into Shibati) |
| chongqing | Swaps | `d7-s2-swap-beicang` | Guanyinqiao Fangyuan LIVE & Beicang Streetwear | 观音桥方圆LIVE / 北仓文创街区 | Day 7 swap for d7-s2 (Huangjueping Graffiti St, Jiaotong Teahouse & Jun Ge) |

### `/itinerary/images/chengdu-taikooli-3.jpg` — 13 spots (1280×838)
- **Relationship:** Cross-city reuse (Chengdu + Chongqing)
- **Cities:** chengdu, chongqing | **Groups:** Itinerary, Nearby, Saved, Swaps

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Itinerary | `d2-s2` | The Atrium, Hidden Vintage & Dachuan Lane | 晶融汇 / 太古里vintage / 大川巷 | Day 2 (10:30–12:15) |
| chengdu | Itinerary | `d2-s5` | Triple Major & Le Xiaotui Foot Spa | Triple Major (青莲上街5-8号) / 乐小腿功夫推拿 | Day 2 (18:00–19:30) |
| chengdu | Nearby | `d1-s3-n2` | Kowloon Plaza (4F–5F Menswear) | 九龙广场4-5楼 | Day 1 nearby d1-s3 (Ciniao Optical & Chunxi Outdoor) |
| chengdu | Nearby | `d1-s4-n1` | Taikoo Li 3D Naked-Eye Screen | 太古里3D大屏 | Day 1 nearby d1-s4 (Kaojiang Grilled Fish & Climbing Panda) |
| chengdu | Nearby | `d3-s1-n3` | Maden Workwear (Raw Denim) | 马登工装 (青羊万达) | Day 3 nearby d3-s1 (Heming Teahouse, Citang St & Kuanzhai) |
| chengdu | Saved | `cd-master-atrium` | The Atrium (晶融汇) | 晶融汇 | Saved (Core / Dongda St) [seeded] |
| chengdu | Saved | `cd-master-mixc` | The MixC Chengdu (Outdoor Gear) | 成都万象城 | Saved (East / Shuangqiao Rd) [seeded] |
| chengdu | Swaps | `d1-s3-swap-baodao` | Baodao & Jingyi Optical | 宝岛眼镜 / 精益眼镜 | Day 1 swap for d1-s3 (Ciniao Optical & Chunxi Outdoor) |
| chongqing | Itinerary | `d7-s4` | En-Route North: Capybara House & The Ring Indoor Forest | 卡皮巴拉之家(汇星路2号) / 重庆光环购物公园 | Day 7 (16:00–18:20) |
| chongqing | Nearby | `d4-s2-n1` | SND Concept Store (WFC) | SND (环球金融中心WFC 1-2楼) | Day 4 nearby d4-s2 (Check-In S·island 43F & Yu Xiao Mu Halal Xiaomian) |
| chongqing | Nearby | `d5-s4-n1` | TESTBED 2 Creative Park (Eling) | 鹅岭二厂文创公园 | Day 5 nearby d5-s4 (Ride Metro Line 2 Through Liziba Station) |
| chongqing | Saved | `cq-spot-snd-wfc` | SND Concept Store (WFC) | SND (重庆环球金融中心1-2楼) | Saved (Jiefangbei Core) [seeded] |
| chongqing | Saved | `cq-spot-the-ring` | The Ring Indoor Forest Mall | 重庆光环购物公园 | Saved (Yubei / Chongguang) [seeded] |

### `/itinerary/images/chengdu-halal-lamb.jpg` — 11 spots (1280×853 | Also used outside CD/CQ: 2 ref(s))
- **Relationship:** Cross-city reuse (Chengdu + Chongqing)
- **Cities:** chengdu, chongqing | **Groups:** Backups, Itinerary, Saved, Swaps

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Itinerary | `d3-s2` | Qingyang Halal: Tianfanglou or Huangchengba | 天方楼(西御街6-8号) / 皇城坝牛肉馆 | Day 3 (12:00–13:15) |
| chengdu | Saved | `cd-master-huangchengba` | Huangchengba Beef | 皇城坝牛肉馆 | Saved (West / No. 51 Sangui Qianjie) [seeded] |
| chengdu | Saved | `cd-master-sultan` | The Sultan Turkish | 苏坦土耳其餐吧 | Saved (Core / Taikoo Li) [seeded] |
| chengdu | Saved | `cd-master-tianfanglou` | Tianfanglou Halal | 天方楼 | Saved (West / No. 6–8 Xiyu St) [seeded] |
| chengdu | Swaps | `d1-s4-swap-sultan` | The Sultan Halal Turkish | 苏坦土耳其餐吧 (太古里) | Day 1 swap for d1-s4 (Kaojiang Grilled Fish & Climbing Panda) |
| chongqing | Backups | `d4-b2` | Kaya Turkish Restaurant (Halal Backup) | 卡亚土耳其餐厅 (英利大融城6楼) | Day 4 backup |
| chongqing | Itinerary | `d5-s9` | Jiaochangkou Halal Hotpot Dinner | 真伊顺重庆火锅 (中兴路5号) | Day 5 (21:20–22:45) |
| chongqing | Swaps | `d4-s2-swap-kaya` | Kaya Turkish Halal Restaurant | 卡亚土耳其餐厅 (英利大融城6楼) | Day 4 swap for d4-s2 (Check-In S·island 43F & Yu Xiao Mu Halal Xiaomian) |
| chongqing | Swaps | `d4-s2-swap-lamb` | Shancheng Lamb Restaurant | 山城羊肉馆 (民生路9号阳光星座2楼) | Day 4 swap for d4-s2 (Check-In S·island 43F & Yu Xiao Mu Halal Xiaomian) |
| chongqing | Swaps | `d4-s7-swap-kaya` | Kaya Turkish Halal Restaurant | 卡亚土耳其餐厅 (英利大融城6楼) | Day 4 swap for d4-s7 (Nanshan Skyline BBQ: Zhang San De Kao Rou (or Cliff Hotpot)) |
| chongqing | Swaps | `d6-s7-swap-kaya` | Kaya Turkish Halal | 卡亚土耳其餐厅 (英利大融城6楼) | Day 6 swap for d6-s7 (Bayi Haochi Street Snacks & Optional Pride of Times) |

### `/itinerary/images/chengdu-taikooli.jpg` — 10 spots (1200×800)
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (Itinerary ↔ Saved)
- **Cities:** chengdu | **Groups:** Hotels, Itinerary, Saved, Swaps

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Hotels | `hotel-chengdu-1` | Kaiman Top Floor High Altitude Hotel (Taikoo Li Branch) | 凯缦·顶层高空酒店公寓(成都太古里春熙路店) | Area: 51F, Unit 1, Langyu Building, No. 3 Dacisi Rd, Jinjiang (270m to Taikoo Li, 650m to IFS) \| Status: booked |
| chengdu | Itinerary | `d1-s3` | Ciniao Optical & Chunxi Outdoor | 刺鸟眼镜(第一城B座2505) / 春熙路户外 | Day 1 (16:50–18:30) |
| chengdu | Itinerary | `d1-s4` | Kaojiang Grilled Fish & Climbing Panda | 烤匠麻辣烤鱼 (IFS 7楼 L707) | Day 1 (18:40–20:00) |
| chengdu | Itinerary | `d2-s4` | Dongjiao Memory & The MixC Gear Loop | 东郊记忆 / 成都万象城 | Day 2 (13:45–17:30) |
| chengdu | Itinerary | `d2-s6` | Junky's Garage, Jazz Kissa & 21:00 Alarm | 破烂车库 / 爵士酒吧 / 玉龙雪山抢票 | Day 2 (19:45–22:00) |
| chengdu | Saved | `cd-master-atrium` | The Atrium (晶融汇) | 晶融汇 | Saved (Core / Dongda St) [seeded] |
| chengdu | Saved | `cd-master-chunxi-outdoor` | Chunxi Outdoor & Kowloon Plaza (4F–5F) | 春熙路户外 / 九龙广场4-5楼 | Saved (Core / Chunxi Rd) [seeded] |
| chengdu | Saved | `cd-master-dachuan` | Dachuan Lane & Shuijingtang | 大川巷 / 水锦塘 | Saved (Core / Dongmen Bridge) [seeded] |
| chengdu | Saved | `cd-master-kaojiang` | Kaojiang Spicy Grilled Fish (IFS 7F) | 烤匠麻辣烤鱼 (IFS店) | Saved (Core / IFS 7F (L707)) [seeded] |
| chengdu | Swaps | `d1-s3-swap-jins` | JINS (30m clear lenses / clip-ons only) | 睛姿 JINS (太古里M015) | Day 1 swap for d1-s3 (Ciniao Optical & Chunxi Outdoor) |

### `/itinerary/images/chongqing-skyline-2.jpg` — 10 spots (1280×853)
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (Itinerary ↔ Saved)
- **Cities:** chongqing | **Groups:** Hotels, Itinerary, Nearby, Saved, Swaps

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Hotels | `hotel-chongqing-1` | S·island High Altitude River View Hotel | S·island高空江景酒店(重庆解放碑洪崖洞店) | Area: 43F, Xinhua International, No. 27 Minquan Rd, Jiefangbei, Yuzhong (170m to Jiefangbei, 560m to Shibati) \| Status: booked |
| chongqing | Itinerary | `d4-s1` | Bullet Train: Chengdu East to Chongqing North/West | 成都东站 -> 重庆北站 / 重庆西站 | Day 4 (08:30–11:30) |
| chongqing | Itinerary | `d5-s6` | Cloud Eye Observatory (67F Sunset & Blue Hour) | 云端之眼 (联合国际67楼) | Day 5 (17:15–18:25) |
| chongqing | Itinerary | `d5-s8` | Xiahaoli Lantern Archway & 20:30 Changjiahui Drone Show | 下浩里老街 / 长嘉汇无人机表演 | Day 5 (19:40–21:00) |
| chongqing | Nearby | `d4-s5-n1` | Raffles City Crystal Skywalk | 重庆来福士探索舱 | Day 4 nearby d4-s5 (Chopsticks Museum, Daijia Alley Cliff Vintage & SND) |
| chongqing | Saved | `cq-spot-commune-changjiahui` | COMMUNE 2F Changjiahui | COMMUNE幻师 (长嘉汇店2楼) | Saved (Changjiahui / Nanbin Rd) [seeded] |
| chongqing | Saved | `cq-spot-pride-of-times` | Pride of Times 32F Rooftop | 时代天骄 (新华路4号附1号 RT32) | Saved (Chaotianmen / Jiefangbei) [seeded] |
| chongqing | Swaps | `d4-s6-swap-pride` | Pride of Times 32F Cyberpunk Rooftop | 时代天骄 (新华路4号附1号 RT32) | Day 4 swap for d4-s6 (Hongyadong & Qiansimen Bridge from Grand Theatre Riverside) |
| chongqing | Swaps | `d4-s7-swap-pride` | Quick Halal Noodles + Pride of Times 32F | 时代天骄 (19:00–23:00) | Day 4 swap for d4-s7 (Nanshan Skyline BBQ: Zhang San De Kao Rou (or Cliff Hotpot)) |
| chongqing | Swaps | `d5-s8-swap-commune` | COMMUNE 2F Changjiahui (Top Pick) | COMMUNE幻师 (长嘉汇店2楼) | Day 5 swap for d5-s8 (Xiahaoli Lantern Archway & 20:30 Changjiahui Drone Show) |

### `/itinerary/images/chongqing-skyline-3.jpg` — 9 spots (1280×960)
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (Itinerary ↔ Saved)
- **Cities:** chongqing | **Groups:** Backups, Itinerary, Nearby, Saved, Swaps

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Backups | `d5-b2` | Yangtze River Cableway | 长江索道 | Day 5 backup |
| chongqing | Itinerary | `d5-s4` | Ride Metro Line 2 Through Liziba Station | 李子坝轻轨站 | Day 5 (15:40–16:15) |
| chongqing | Itinerary | `d5-s6` | Cloud Eye Observatory (67F Sunset & Blue Hour) | 云端之眼 (联合国际67楼) | Day 5 (17:15–18:25) |
| chongqing | Itinerary | `d6-s6` | Return Buffer: Visitor Center to Wulong South to Chongqing East | 武隆南站 -> 重庆东站 -> 解放碑 | Day 6 (15:45–18:45) |
| chongqing | Nearby | `d4-s3-n1` | Baixiangju (24F No-Elevator Block) | 白象居 (白象街) | Day 4 nearby d4-s3 (Luohan Temple) |
| chongqing | Nearby | `d4-s5-n1` | Raffles City Crystal Skywalk | 重庆来福士探索舱 | Day 4 nearby d4-s5 (Chopsticks Museum, Daijia Alley Cliff Vintage & SND) |
| chongqing | Saved | `cq-spot-raffles-skywalk` | Raffles City Crystal Skywalk | 重庆来福士探索舱 | Saved (Chaotianmen / Yuzhong) [seeded] |
| chongqing | Swaps | `d5-s6-swap-cableway` | Yangtze River Cableway | 长江索道 | Day 5 swap for d5-s6 (Cloud Eye Observatory (67F Sunset & Blue Hour)) |
| chongqing | Swaps | `d7-s3-swap-skywalk` | Raffles City Crystal Skywalk | 重庆来福士探索舱 | Day 7 swap for d7-s3 (Shancheng Lamb Lunch, Baixiangju & Bag Pickup (43F)) |

### `/itinerary/images/chengdu-heming-tea.jpg` — 7 spots (1280×960)
- **Relationship:** Cross-city reuse (Chengdu + Chongqing)
- **Cities:** chengdu, chongqing | **Groups:** Hotels, Itinerary, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Hotels | `hotel-chengdu-2` | Tianfu Square / People's Park Area (Backup Zone) | 天府广场 / 人民公园 | Area: Qingyang District \| Status: to-book |
| chengdu | Itinerary | `d2-s1` | Daci Temple Tea & Tangba St Coffee | 大慈寺茶舍 (大慈寺路23号) / 镗钯街 | Day 2 (09:30–10:30) |
| chengdu | Itinerary | `d3-s1` | Heming Teahouse, Citang St & Kuanzhai | 鹤鸣茶社 / 祠堂街艺术社区 / 宽窄巷子 | Day 3 (08:45–11:45) |
| chengdu | Saved | `cd-master-mixun` | Mi Xun Teahouse & Taikoo Li Cafes | 谧寻茶室 / BUTTERFUL / % Arabica | Saved (Core / Taikoo Li) [seeded] |
| chengdu | Saved | `cd-master-taimei` | Tai Mei Yuan Zi Li | 太美院子里 | Saved (North / Wenshu Monastery) [seeded] |
| chongqing | Itinerary | `d7-s2` | Huangjueping Graffiti St, Jiaotong Teahouse & Jun Ge | 黄桷坪涂鸦艺术街 / 交通茶馆 / 军哥书屋 | Day 7 (10:50–13:00) |
| chongqing | Saved | `cq-spot-jiaotong-tea` | Jiaotong Teahouse | 交通茶馆 | Saved (Huangjueping / Jiulongpo) [seeded] |

### `/itinerary/images/chongqing-shibati.jpg` — 7 spots (1280×1280)
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (Itinerary ↔ Saved)
- **Cities:** chongqing | **Groups:** Backups, Itinerary, Nearby, Saved, Swaps

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Backups | `d6-b1` | Skip Longshuixia: Early CRH + Xiahaoli Dusk | 下浩里老街 / 十八梯 | Day 6 backup |
| chongqing | Itinerary | `d5-s1` | Shancheng Lane Downhill Cliff Walk into Shibati | 山城巷 -> 十八梯 | Day 5 (09:45–11:25) |
| chongqing | Nearby | `d7-s3-n1` | Huguang Guild Hall | 湖广会馆 | Day 7 nearby d7-s3 (Shancheng Lamb Lunch, Baixiangju & Bag Pickup (43F)) |
| chongqing | Saved | `cq-spot-huguang` | Huguang Guild Hall | 湖广会馆 | Saved (Yuzhong / Dongshuimen) [seeded] |
| chongqing | Saved | `cq-spot-shancheng-lane` | Shancheng Lane Cliff Walk | 山城巷 | Saved (Qixinggang / Yuzhong) [seeded] |
| chongqing | Swaps | `d4-s5-swap-huguang` | Huguang Guild Hall | 湖广会馆 | Day 4 swap for d4-s5 (Chopsticks Museum, Daijia Alley Cliff Vintage & SND) |
| chongqing | Swaps | `d7-s1-swap-sleepin` | Sleep-In: Huguang Guild Hall & Baixiangju | 湖广会馆 / 白象居 | Day 7 swap for d7-s1 (Chongqing Zoo Giant & Red Pandas (East Gate 2)) |

### `/itinerary/images/chongqing-skyline-4.jpg` — 7 spots (1024×768)
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (Itinerary ↔ Saved)
- **Cities:** chongqing | **Groups:** Itinerary, Nearby, Saved, Swaps

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Itinerary | `d4-s7` | Nanshan Skyline BBQ: Zhang San De Kao Rou (or Cliff Hotpot) | 张三的烤肉 / 南山琵琶园 | Day 4 (20:15–22:00) |
| chongqing | Itinerary | `d5-s8` | Xiahaoli Lantern Archway & 20:30 Changjiahui Drone Show | 下浩里老街 / 长嘉汇无人机表演 | Day 5 (19:40–21:00) |
| chongqing | Nearby | `d5-s8-n1` | Free Viewpoints: Changjiahui 4F/6F & Clock Tower Sq | 长嘉汇4/6楼观景台 / 南滨路钟楼广场 | Day 5 nearby d5-s8 (Xiahaoli Lantern Archway & 20:30 Changjiahui Drone Show) |
| chongqing | Nearby | `d6-s7-n1` | Pride of Times 32F Rooftop Nightcap | 时代天骄 (新华路4号附1号 RT32) | Day 6 nearby d6-s7 (Bayi Haochi Street Snacks & Optional Pride of Times) |
| chongqing | Saved | `cq-spot-pride-of-times` | Pride of Times 32F Rooftop | 时代天骄 (新华路4号附1号 RT32) | Saved (Chaotianmen / Jiefangbei) [seeded] |
| chongqing | Swaps | `d4-s6-swap-pride` | Pride of Times 32F Cyberpunk Rooftop | 时代天骄 (新华路4号附1号 RT32) | Day 4 swap for d4-s6 (Hongyadong & Qiansimen Bridge from Grand Theatre Riverside) |
| chongqing | Swaps | `d5-s6-swap-pride` | Pride of Times 32F Rooftop | 时代天骄 (新华路4号附1号) | Day 5 swap for d5-s6 (Cloud Eye Observatory (67F Sunset & Blue Hour)) |

### `/itinerary/images/chengdu-jinli-2.jpg` — 6 spots (1280×822 | Also used outside CD/CQ: 1 ref(s))
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (Itinerary ↔ Saved)
- **Cities:** chengdu | **Groups:** Itinerary, Nearby, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Itinerary | `d1-s5` | Anshun Covered Bridge & Jin River | 安顺廊桥 / 锦江夜游 | Day 1 (20:15–21:30) |
| chengdu | Itinerary | `d2-s6` | Junky's Garage, Jazz Kissa & 21:00 Alarm | 破烂车库 / 爵士酒吧 / 玉龙雪山抢票 | Day 2 (19:45–22:00) |
| chengdu | Itinerary | `d3-s5` | Shufengya Yun Sichuan Opera | 蜀风雅韵(琴台路文化公园) | Day 3 (19:30–21:30) |
| chengdu | Nearby | `d3-s3-n1` | Wuhou Shrine Red-Wall Bamboo | 武侯祠 | Day 3 nearby d3-s3 (Yulin Vintage, Market & Fanghua St) |
| chengdu | Saved | `cd-master-hongdingyan` | Hong Ding Yan Dinner Show | 红鼎艳 | Saved (South / Tianfu Ave North) [seeded] |
| chengdu | Saved | `cd-master-shufeng` | Shufengya Yun Sichuan Opera | 蜀风雅韵 | Saved (West / Qintai Rd) [seeded] |

### `/itinerary/images/chongqing-hotpot-2.jpg` — 6 spots (1280×1251)
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (Itinerary ↔ Saved)
- **Cities:** chongqing | **Groups:** Itinerary, Saved, Swaps

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Itinerary | `d4-s7` | Nanshan Skyline BBQ: Zhang San De Kao Rou (or Cliff Hotpot) | 张三的烤肉 / 南山琵琶园 | Day 4 (20:15–22:00) |
| chongqing | Itinerary | `d5-s9` | Jiaochangkou Halal Hotpot Dinner | 真伊顺重庆火锅 (中兴路5号) | Day 5 (21:20–22:45) |
| chongqing | Saved | `cq-spot-liyan-baguo` | Liyan Baguo Palace Banquet | 华礼宴·礼宴巴国 | Saved (Jiulongpo / Baguocheng) [seeded] |
| chongqing | Saved | `cq-spot-yinghuadu` | Ying Hua Du Hotpot 3F | 莺花渡火锅 (长嘉汇店3楼) | Saved (Changjiahui / Nanbin Rd) [seeded] |
| chongqing | Swaps | `d5-s8-swap-yinghuadu` | Ying Hua Du Hotpot (3F) or Qingshu Chinese | 莺花渡火锅(3楼) / 情书·中餐厅 | Day 5 swap for d5-s8 (Xiahaoli Lantern Archway & 20:30 Changjiahui Drone Show) |
| chongqing | Swaps | `d7-s2-swap-liyan` | Liyan Baguo Palace Lunch Banquet | 华礼宴·礼宴巴国 (九龙坡红狮大道6号巴国城) | Day 7 swap for d7-s2 (Huangjueping Graffiti St, Jiaotong Teahouse & Jun Ge) |

### `/itinerary/images/chongqing-hotpot-3.jpg` — 6 spots (1280×853)
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (Itinerary ↔ Saved)
- **Cities:** chongqing | **Groups:** Itinerary, Saved, Swaps

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Itinerary | `d4-s2` | Check-In S·island 43F & Yu Xiao Mu Halal Xiaomian | S·island高空江景酒店 / 渝小穆重庆清真小面 | Day 4 (11:30–13:05) |
| chongqing | Itinerary | `d5-s2` | Quick Ciqikou Stroll & Early Pork-Free Lunch | 磁器口古镇 | Day 5 (12:00–13:20) |
| chongqing | Itinerary | `d6-s7` | Bayi Haochi Street Snacks & Optional Pride of Times | 八一好吃街 / 时代天骄 | Day 6 (19:15–21:30) |
| chongqing | Saved | `cq-spot-bunker-hotpot` | Underground City Bunker Hotpot | 地下之城老火锅 (吉安路临5号4号洞) | Saved (Liangjiang / Longtousi) [seeded] |
| chongqing | Swaps | `d5-s9-swap-bunker` | Underground City Bunker Hotpot | 地下之城老火锅 (吉安路临5号4号洞) | Day 5 swap for d5-s9 (Jiaochangkou Halal Hotpot Dinner) |
| chongqing | Swaps | `d7-s4-swap-bunker` | Underground City Bunker Hotpot (Early Dinner) | 地下之城老火锅 (吉安路临5号4号洞) | Day 7 swap for d7-s4 (En-Route North: Capybara House & The Ring Indoor Forest) |

### `/itinerary/images/chongqing-jiefangbei.jpg` — 6 spots (1280×853)
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (Itinerary ↔ Saved)
- **Cities:** chongqing | **Groups:** Itinerary, Nearby, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Itinerary | `d4-s2` | Check-In S·island 43F & Yu Xiao Mu Halal Xiaomian | S·island高空江景酒店 / 渝小穆重庆清真小面 | Day 4 (11:30–13:05) |
| chongqing | Itinerary | `d4-s3` | Luohan Temple | 罗汉寺 | Day 4 (13:15–14:15) |
| chongqing | Itinerary | `d4-s5` | Chopsticks Museum, Daijia Alley Cliff Vintage & SND | 重庆美术馆 / 戴家巷古着(3RE CLOSET) / SND | Day 4 (15:45–17:15) |
| chongqing | Itinerary | `d5-s5` | Kuixinglou Square (22F Optical Illusion) | 魁星楼 | Day 5 (16:25–17:00) |
| chongqing | Nearby | `d4-s2-n1` | SND Concept Store (WFC) | SND (环球金融中心WFC 1-2楼) | Day 4 nearby d4-s2 (Check-In S·island 43F & Yu Xiao Mu Halal Xiaomian) |
| chongqing | Saved | `cq-spot-snd-wfc` | SND Concept Store (WFC) | SND (重庆环球金融中心1-2楼) | Saved (Jiefangbei Core) [seeded] |

### `/itinerary/images/chongqing-shibati-2.jpg` — 6 spots (1280×960)
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (Itinerary ↔ Saved)
- **Cities:** chongqing | **Groups:** Itinerary, Nearby, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Itinerary | `d5-s1` | Shancheng Lane Downhill Cliff Walk into Shibati | 山城巷 -> 十八梯 | Day 5 (09:45–11:25) |
| chongqing | Itinerary | `d5-s2` | Quick Ciqikou Stroll & Early Pork-Free Lunch | 磁器口古镇 | Day 5 (12:00–13:20) |
| chongqing | Itinerary | `d5-s3` | Chongqing 1949 Rotating Theatre (14:00 Matinee) | 重庆1949大剧院 | Day 5 (14:00–15:15) |
| chongqing | Nearby | `d5-s8-n2` | Xiahaoli Indie Shops & Hillside Cafes | 下浩里老街买手杂货与江景咖啡 | Day 5 nearby d5-s8 (Xiahaoli Lantern Archway & 20:30 Changjiahui Drone Show) |
| chongqing | Saved | `cq-spot-shancheng-lane` | Shancheng Lane Cliff Walk | 山城巷 | Saved (Qixinggang / Yuzhong) [seeded] |
| chongqing | Saved | `cq-spot-xiahaoli` | Xiahaoli Old Street | 下浩里老街 | Saved (South Bank / Nanbin Rd) [seeded] |

### `/itinerary/images/saved-cafe-2.jpg` — 6 spots (1280×960)
- **Relationship:** Cross-city reuse (Chengdu + Chongqing)
- **Cities:** chengdu, chongqing | **Groups:** Backups, Itinerary, Nearby, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Nearby | `d2-s4-n1` | Soarin Cafe (Dongjiao Memory) | Soarin 咖啡 (东郊记忆) | Day 2 nearby d2-s4 (Dongjiao Memory & The MixC Gear Loop) |
| chongqing | Backups | `d4-b1` | Beicang Cultural Park & Guanyinqiao Fangyuan LIVE | 北仓文创街区 / 观音桥方圆LIVE | Day 4 backup |
| chongqing | Itinerary | `d7-s4` | En-Route North: Capybara House & The Ring Indoor Forest | 卡皮巴拉之家(汇星路2号) / 重庆光环购物公园 | Day 7 (16:00–18:20) |
| chongqing | Nearby | `d5-s4-n1` | TESTBED 2 Creative Park (Eling) | 鹅岭二厂文创公园 | Day 5 nearby d5-s4 (Ride Metro Line 2 Through Liziba Station) |
| chongqing | Saved | `cq-spot-beicang-fangyuan` | Beicang Cultural Park & Fangyuan LIVE | 北仓文创街区 / 观音桥方圆LIVE | Saved (Guanyinqiao / Jiangbei) [seeded] |
| chongqing | Saved | `cq-spot-capybara-house` | Capybara House (Huixing Rd) | 卡皮巴拉之家 (汇星路2号) | Saved (Yubei / Liangjiang New Area) [seeded] |

### `/itinerary/images/saved-noodles-1.jpg` — 6 spots (1280×814)
- **Relationship:** Cross-city reuse (Chengdu + Chongqing)
- **Cities:** chengdu, chongqing | **Groups:** Itinerary, Nearby, Saved, Swaps

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Swaps | `d1-s4-swap-lanzhou` | Lanzhou Halal Beef Lamian | 兰州拉面 (清真) | Day 1 swap for d1-s4 (Kaojiang Grilled Fish & Climbing Panda) |
| chongqing | Itinerary | `d7-s3` | Shancheng Lamb Lunch, Baixiangju & Bag Pickup (43F) | 山城羊肉馆 / 白象居 / S·island取行李 | Day 7 (13:30–15:25) |
| chongqing | Nearby | `d5-s1-n1` | Shancheng Lamb Restaurant | 山城羊肉馆 (民生路9号阳光星座2楼) | Day 5 nearby d5-s1 (Shancheng Lane Downhill Cliff Walk into Shibati) |
| chongqing | Saved | `cq-spot-shancheng-lamb` | Shancheng Lamb Restaurant | 山城羊肉馆 (民生路9号阳光星座2楼) | Saved (Jiefangbei / Minsheng Rd) [seeded] |
| chongqing | Swaps | `d4-s2-swap-lamb` | Shancheng Lamb Restaurant | 山城羊肉馆 (民生路9号阳光星座2楼) | Day 4 swap for d4-s2 (Check-In S·island 43F & Yu Xiao Mu Halal Xiaomian) |
| chongqing | Swaps | `d6-s7-swap-lamb` | Shancheng Lamb Restaurant | 山城羊肉馆 (民生路9号) | Day 6 swap for d6-s7 (Bayi Haochi Street Snacks & Optional Pride of Times) |

### `/itinerary/images/chengdu-hotel-1.jpg` — 5 spots (1280×853)
- **Relationship:** Cross-spot reuse (Kaiman 51F check-in step + 3 spas + optical saved entry)
- **Cities:** chengdu | **Groups:** Itinerary, Nearby, Saved, Swaps

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Itinerary | `d1-s2` | Check-In & Reset at Kaiman 51F | 凯缦·顶层高空酒店公寓(大慈寺路3号) | Day 1 (15:30–16:45) |
| chengdu | Nearby | `d3-s3-n2` | Qingcheng Footprint 4K Cinema Spa | 青橙足印 (玉林北路3号2楼) | Day 3 nearby d3-s3 (Yulin Vintage, Market & Fanghua St) |
| chengdu | Saved | `cd-master-optical-core` | Ciniao Optical & JINS (Photochromic) | 刺鸟眼镜 / 睛姿 JINS | Saved (Core / Chunxi & Taikoo Li) [seeded] |
| chengdu | Swaps | `d2-s5-swap-dacheng` | Dacheng Jiangnan 8K Cinema Foot Spa | 大诚江南 (春熙路青石桥北街51号2楼) | Day 2 swap for d2-s5 (Triple Major & Le Xiaotui Foot Spa) |
| chengdu | Swaps | `d3-s5-swap-fufu` | FuFu Tang 24-Hour All-Inclusive Spa | FuFu汤 (一环路北二段9号7栋B1) | Day 3 swap for d3-s5 (Shufengya Yun Sichuan Opera) |

### `/itinerary/images/chongqing-hongyadong-2.jpg` — 5 spots (1280×960)
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (Itinerary ↔ Saved)
- **Cities:** chongqing | **Groups:** Backups, Itinerary, Saved, Swaps

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Backups | `d5-b1` | No-Drone Plan: Pride of Times 32F + Xiahaoli Old Street | 时代天骄 / 下浩里老街 | Day 5 backup |
| chongqing | Itinerary | `d4-s6` | Hongyadong & Qiansimen Bridge from Grand Theatre Riverside | 大剧院江滩公园 / 千厮门大桥 / 洪崖洞 | Day 4 (17:30–19:45) |
| chongqing | Itinerary | `d5-s8` | Xiahaoli Lantern Archway & 20:30 Changjiahui Drone Show | 下浩里老街 / 长嘉汇无人机表演 | Day 5 (19:40–21:00) |
| chongqing | Saved | `cq-spot-xiahaoli` | Xiahaoli Old Street | 下浩里老街 | Saved (South Bank / Nanbin Rd) [seeded] |
| chongqing | Swaps | `d5-s8-swap-nodrone` | No-Drone Backup: Xiahaoli + Pride of Times 32F | 下浩里老街 + 时代天骄 | Day 5 swap for d5-s8 (Xiahaoli Lantern Archway & 20:30 Changjiahui Drone Show) |

### `/itinerary/images/chongqing-jiefangbei-2.jpg` — 5 spots (1280×853)
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (Itinerary ↔ Saved)
- **Cities:** chongqing | **Groups:** Itinerary, Nearby, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Itinerary | `d4-s5` | Chopsticks Museum, Daijia Alley Cliff Vintage & SND | 重庆美术馆 / 戴家巷古着(3RE CLOSET) / SND | Day 4 (15:45–17:15) |
| chongqing | Itinerary | `d5-s5` | Kuixinglou Square (22F Optical Illusion) | 魁星楼 | Day 5 (16:25–17:00) |
| chongqing | Itinerary | `d7-s3` | Shancheng Lamb Lunch, Baixiangju & Bag Pickup (43F) | 山城羊肉馆 / 白象居 / S·island取行李 | Day 7 (13:30–15:25) |
| chongqing | Nearby | `d4-s3-n1` | Baixiangju (24F No-Elevator Block) | 白象居 (白象街) | Day 4 nearby d4-s3 (Luohan Temple) |
| chongqing | Saved | `cq-spot-baixiangju` | Baixiangju 24F Skybridge Building | 白象居 | Saved (Jiefangbei / Chaotianmen) [seeded] |

### `/itinerary/images/chongqing-skyline-view.jpg` — 5 spots (1280×959)
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (Itinerary ↔ Saved)
- **Cities:** chongqing | **Groups:** Hotels, Itinerary, Saved, Swaps

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Hotels | `hotel-chongqing-1` | S·island High Altitude River View Hotel | S·island高空江景酒店(重庆解放碑洪崖洞店) | Area: 43F, Xinhua International, No. 27 Minquan Rd, Jiefangbei, Yuzhong (170m to Jiefangbei, 560m to Shibati) \| Status: booked |
| chongqing | Itinerary | `d4-s1` | Bullet Train: Chengdu East to Chongqing North/West | 成都东站 -> 重庆北站 / 重庆西站 | Day 4 (08:30–11:30) |
| chongqing | Itinerary | `d5-s6` | Cloud Eye Observatory (67F Sunset & Blue Hour) | 云端之眼 (联合国际67楼) | Day 5 (17:15–18:25) |
| chongqing | Saved | `cq-spot-sparkling-sky-bar` | Sparkling Sky Bar L6 | 北纬30°重庆之眼 (长嘉汇L6) | Saved (Changjiahui / Nanbin Rd) [seeded] |
| chongqing | Swaps | `d5-s8-swap-sparkling` | Sparkling Sky Bar (Changjiahui L6) | 北纬30°重庆之眼 (长嘉汇L6) | Day 5 swap for d5-s8 (Xiahaoli Lantern Archway & 20:30 Changjiahui Drone Show) |

### `/itinerary/images/spot-iirice-1.jpg` — 5 spots (1280×1815)
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (multi-spot)
- **Cities:** chengdu | **Groups:** Backups, Nearby, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Backups | `d1-b1` | Wangping Riverside Evening Walk | 望平街夜景 | Day 1 backup |
| chengdu | Nearby | `d1-s5-n1` | Wangping Riverside Night Stroll | 望平街滨河步道 | Day 1 nearby d1-s5 (Anshun Covered Bridge & Jin River) |
| chengdu | Nearby | `d2-s2-n1` | Wangping Bakery Strip (IIRice / Chunfeng) | 望平街面包街 (IIRice / 春风) | Day 2 nearby d2-s2 (The Atrium, Hidden Vintage & Dachuan Lane) |
| chengdu | Saved | `cd-master-wangping` | Wangping Street Bakery Strip | 望平街 (春风面包 / ANEEE BREAD) | Saved (Riverside / Wangping St) [seeded] |
| chengdu | Saved | `reel-1796071788615-1-bgpe` | IIRice | IIRice | Saved (Wangping St / Chengdu) [seeded] |

### `/itinerary/images/chengdu-kuanzhai-2.jpg` — 4 spots (1280×810)
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (Itinerary ↔ Saved)
- **Cities:** chengdu | **Groups:** Hotels, Itinerary, Nearby, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Hotels | `hotel-chengdu-2` | Tianfu Square / People's Park Area (Backup Zone) | 天府广场 / 人民公园 | Area: Qingyang District \| Status: to-book |
| chengdu | Itinerary | `d3-s1` | Heming Teahouse, Citang St & Kuanzhai | 鹤鸣茶社 / 祠堂街艺术社区 / 宽窄巷子 | Day 3 (08:45–11:45) |
| chengdu | Nearby | `d3-s1-n1` | Charger Tea 2F Rooftop & Daqi Teahouse | Charger茶电 / 大旗茶馆 | Day 3 nearby d3-s1 (Heming Teahouse, Citang St & Kuanzhai) |
| chengdu | Saved | `cd-master-charger-tea` | Charger Tea & Daqi Teahouse | Charger茶电 / 大旗茶馆 | Saved (West / Kuanzhai Alley) [seeded] |

### `/itinerary/images/chongqing-wulong-2.jpg` — 4 spots (1280×851)
- **Relationship:** Shared Day 6 Wulong corridor (transfer step, bridges, trail lunch, gorge)
- **Cities:** chongqing | **Groups:** Itinerary

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Itinerary | `d6-s1` | Jiefangbei to Chongqing East Railway Station | 解放碑 -> 重庆东站 | Day 6 (07:15–08:00) |
| chongqing | Itinerary | `d6-s3` | Wulong Three Natural Bridges | 武隆天生三桥 | Day 6 (10:00–13:00) |
| chongqing | Itinerary | `d6-s4` | Trail Lunch / Hot Coffee Break | 仙女山游客中心简餐 | Day 6 (13:00–13:35) |
| chongqing | Itinerary | `d6-s5` | Longshuixia Fissure Gorge | 龙水峡地缝 | Day 6 (13:40–15:25) |

### `/itinerary/images/chengdu-heming-2.jpg` — 3 spots (1280×853)
- **Relationship:** Cross-spot reuse (distinct venues)
- **Cities:** chengdu | **Groups:** Saved, Swaps

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Saved | `cd-master-charger-tea` | Charger Tea & Daqi Teahouse | Charger茶电 / 大旗茶馆 | Saved (West / Kuanzhai Alley) [seeded] |
| chengdu | Swaps | `d2-s1-swap-mixun` | Mi Xun Teahouse (Plant-Based) | 谧寻茶室 (太古里博舍) | Day 2 swap for d2-s1 (Daci Temple Tea & Tangba St Coffee) |
| chengdu | Swaps | `d3-s1-swap-wenshu` | Wenshu Monastery & Guangshenggong Tea | 文殊院 / 广生宫茶社 | Day 3 swap for d3-s1 (Heming Teahouse, Citang St & Kuanzhai) |

### `/itinerary/images/chengdu-mapo-tofu.jpg` — 3 spots (1280×854)
- **Relationship:** Cross-spot reuse (distinct venues)
- **Cities:** chengdu | **Groups:** Itinerary, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Itinerary | `d1-s4` | Kaojiang Grilled Fish & Climbing Panda | 烤匠麻辣烤鱼 (IFS 7楼 L707) | Day 1 (18:40–20:00) |
| chengdu | Itinerary | `d2-s3` | Ma Wang Zi Michelin Sichuan Lunch | 马旺子(东糠市街1号) | Day 2 (12:15–13:30) |
| chengdu | Saved | `cd-master-huangchengba` | Huangchengba Beef | 皇城坝牛肉馆 | Saved (West / No. 51 Sangui Qianjie) [seeded] |

### `/itinerary/images/chengdu-panda-valley.jpg` — 3 spots (1024×768 | Also used outside CD/CQ: 1 ref(s))
- **Relationship:** Cross-city reuse (Chengdu + Chongqing)
- **Cities:** chengdu, chongqing | **Groups:** Backups, Itinerary, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Backups | `d3-b1` | Early Swap: Dujiangyan Panda Valley | 熊猫谷 (都江堰) | Day 3 backup |
| chongqing | Itinerary | `d7-s1` | Chongqing Zoo Giant & Red Pandas (East Gate 2) | 重庆动物园 (东二门) | Day 7 (08:30–10:35) |
| chongqing | Saved | `cq-spot-chongqing-zoo` | Chongqing Zoo Pandas (East Gate 2) | 重庆动物园 (东二门) | Saved (Jiulongpo / Yangjiaping) [seeded] |

### `/itinerary/images/chengdu-red-panda.jpg` — 3 spots (1024×768)
- **Relationship:** Cross-city reuse (Chengdu + Chongqing)
- **Cities:** chengdu, chongqing | **Groups:** Backups, Itinerary, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Backups | `d3-b1` | Early Swap: Dujiangyan Panda Valley | 熊猫谷 (都江堰) | Day 3 backup |
| chongqing | Itinerary | `d7-s1` | Chongqing Zoo Giant & Red Pandas (East Gate 2) | 重庆动物园 (东二门) | Day 7 (08:30–10:35) |
| chongqing | Saved | `cq-spot-chongqing-zoo` | Chongqing Zoo Pandas (East Gate 2) | 重庆动物园 (东二门) | Saved (Jiulongpo / Yangjiaping) [seeded] |

### `/itinerary/images/chengdu-sichuan-food-2.jpg` — 3 spots (1280×1092)
- **Relationship:** Cross-spot reuse (distinct venues)
- **Cities:** chengdu | **Groups:** Itinerary, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Itinerary | `d3-s2` | Qingyang Halal: Tianfanglou or Huangchengba | 天方楼(西御街6-8号) / 皇城坝牛肉馆 | Day 3 (12:00–13:15) |
| chengdu | Saved | `cd-master-kaojiang` | Kaojiang Spicy Grilled Fish (IFS 7F) | 烤匠麻辣烤鱼 (IFS店) | Saved (Core / IFS 7F (L707)) [seeded] |
| chengdu | Saved | `cd-master-mawangzi` | Ma Wang Zi (Michelin 1-Star) | 马旺子 | Saved (Core / No. 1 E. Kangshi St) [seeded] |

### `/itinerary/images/chengdu-sichuan-food-3.jpg` — 3 spots (1280×960)
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (Itinerary ↔ Saved)
- **Cities:** chengdu | **Groups:** Itinerary, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Itinerary | `d2-s3` | Ma Wang Zi Michelin Sichuan Lunch | 马旺子(东糠市街1号) | Day 2 (12:15–13:30) |
| chengdu | Saved | `cd-master-mawangzi` | Ma Wang Zi (Michelin 1-Star) | 马旺子 | Saved (Core / No. 1 E. Kangshi St) [seeded] |
| chengdu | Saved | `cd-master-tianfanglou` | Tianfanglou Halal | 天方楼 | Saved (West / No. 6–8 Xiyu St) [seeded] |

### `/itinerary/images/chengdu-zhongshuge.jpg` — 3 spots (1280×960)
- **Relationship:** Cross-city reuse (Chengdu + Chongqing)
- **Cities:** chengdu, chongqing | **Groups:** Itinerary, Nearby, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Nearby | `d1-s3-n3` | Fang Suo Commune Bookstore | 方所书店 (太古里B1) | Day 1 nearby d1-s3 (Ciniao Optical & Chunxi Outdoor) |
| chongqing | Itinerary | `d7-s2` | Huangjueping Graffiti St, Jiaotong Teahouse & Jun Ge | 黄桷坪涂鸦艺术街 / 交通茶馆 / 军哥书屋 | Day 7 (10:50–13:00) |
| chongqing | Saved | `cq-spot-junge-bookstore` | Jun Ge Bunker Bookstore | 军哥书屋 | Saved (Huangjueping / Jiulongpo) [seeded] |

### `/itinerary/images/chongqing-hongyadong-3.jpg` — 3 spots (1280×853)
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (Itinerary ↔ Saved)
- **Cities:** chongqing | **Groups:** Itinerary, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Itinerary | `d4-s6` | Hongyadong & Qiansimen Bridge from Grand Theatre Riverside | 大剧院江滩公园 / 千厮门大桥 / 洪崖洞 | Day 4 (17:30–19:45) |
| chongqing | Itinerary | `d5-s7` | Deyi World Neon Cyberpunk Alley | 得意世界 | Day 5 (18:35–19:15) |
| chongqing | Saved | `cq-spot-daijia-vintage` | Daijia Alley & 3RE CLOSET Vintage | 戴家巷 / 3RE CLOSET古着 | Saved (Jiefangbei / Hongyadong Cliff) [seeded] |

### `/itinerary/images/chongqing-hotpot.jpg` — 3 spots (1280×959)
- **Relationship:** Cross-spot reuse (distinct venues)
- **Cities:** chongqing | **Groups:** Itinerary

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Itinerary | `d4-s7` | Nanshan Skyline BBQ: Zhang San De Kao Rou (or Cliff Hotpot) | 张三的烤肉 / 南山琵琶园 | Day 4 (20:15–22:00) |
| chongqing | Itinerary | `d5-s9` | Jiaochangkou Halal Hotpot Dinner | 真伊顺重庆火锅 (中兴路5号) | Day 5 (21:20–22:45) |
| chongqing | Itinerary | `d6-s7` | Bayi Haochi Street Snacks & Optional Pride of Times | 八一好吃街 / 时代天骄 | Day 6 (19:15–21:30) |

### `/itinerary/images/chongqing-luohan.jpg` — 3 spots (1280×720)
- **Relationship:** Adjacent venues (Luohan Temple ↔ S95 cafes overlooking its roof)
- **Cities:** chongqing | **Groups:** Itinerary, Swaps

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Itinerary | `d4-s3` | Luohan Temple | 罗汉寺 | Day 4 (13:15–14:15) |
| chongqing | Itinerary | `d4-s4` | Cafe Wadingding (S95 5F Temple Roof Mist) | S95超次元中心5楼 瓦丁丁咖啡 | Day 4 (14:20–15:35) |
| chongqing | Swaps | `d4-s4-swap-dede` | DeDe Cafe (S95 4F) | S95超次元中心4楼 DeDe咖啡 | Day 4 swap for d4-s4 (Cafe Wadingding (S95 5F Temple Roof Mist)) |

### `/itinerary/images/chongqing-wulong-3.jpg` — 3 spots (1280×960)
- **Relationship:** Shared Day 6 Wulong corridor (transfer step, bridges, gorge)
- **Cities:** chongqing | **Groups:** Itinerary

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Itinerary | `d6-s2` | Bullet Train to Wulong South + Scenic Shuttle | 重庆东站 -> 武隆南站 -> 仙女山游客中心 | Day 6 (08:15–09:55) |
| chongqing | Itinerary | `d6-s3` | Wulong Three Natural Bridges | 武隆天生三桥 | Day 6 (10:00–13:00) |
| chongqing | Itinerary | `d6-s5` | Longshuixia Fissure Gorge | 龙水峡地缝 | Day 6 (13:40–15:25) |

### `/itinerary/images/gen-kaiman-51f.jpg` — 3 spots (1248×832 | Also used outside CD/CQ: 2 ref(s))
- **Relationship:** Same venue (Hotel ↔ own Itinerary steps)
- **Cities:** chengdu | **Groups:** Hotels, Itinerary

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Hotels | `hotel-chengdu-1` | Kaiman Top Floor High Altitude Hotel (Taikoo Li Branch) | 凯缦·顶层高空酒店公寓(成都太古里春熙路店) | Area: 51F, Unit 1, Langyu Building, No. 3 Dacisi Rd, Jinjiang (270m to Taikoo Li, 650m to IFS) \| Status: booked |
| chengdu | Itinerary | `d1-s2` | Check-In & Reset at Kaiman 51F | 凯缦·顶层高空酒店公寓(大慈寺路3号) | Day 1 (15:30–16:45) |
| chengdu | Itinerary | `d3-s4` | Optical Pickup, Parcels & Early Dinner | 刺鸟眼镜取镜 / 凯缦51楼取包裹 | Day 3 (17:00–19:00) |

### `/itinerary/images/gen-sisland-43f.jpg` — 3 spots (1248×832 | Also used outside CD/CQ: 1 ref(s))
- **Relationship:** Same venue (Hotel ↔ own Itinerary steps)
- **Cities:** chongqing | **Groups:** Hotels, Itinerary

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Hotels | `hotel-chongqing-1` | S·island High Altitude River View Hotel | S·island高空江景酒店(重庆解放碑洪崖洞店) | Area: 43F, Xinhua International, No. 27 Minquan Rd, Jiefangbei, Yuzhong (170m to Jiefangbei, 560m to Shibati) \| Status: booked |
| chongqing | Itinerary | `d4-s2` | Check-In S·island 43F & Yu Xiao Mu Halal Xiaomian | S·island高空江景酒店 / 渝小穆重庆清真小面 | Day 4 (11:30–13:05) |
| chongqing | Itinerary | `d7-s3` | Shancheng Lamb Lunch, Baixiangju & Bag Pickup (43F) | 山城羊肉馆 / 白象居 / S·island取行李 | Day 7 (13:30–15:25) |

### `/itinerary/images/saved-bakery-1.jpg` — 3 spots (800×600)
- **Relationship:** Cross-spot reuse (distinct venues)
- **Cities:** chengdu | **Groups:** Nearby, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Nearby | `d2-s2-n2` | BUTTERFUL & CREAMOROUS / CHAGEE | 黄油与面包 / 霸王茶姬 | Day 2 nearby d2-s2 (The Atrium, Hidden Vintage & Dachuan Lane) |
| chengdu | Nearby | `d3-s3-n3` | Luke & Leia Egg Tarts / Polar Hub | 零零挞 / Polar Hub | Day 3 nearby d3-s3 (Yulin Vintage, Market & Fanghua St) |
| chengdu | Saved | `cd-master-mixun` | Mi Xun Teahouse & Taikoo Li Cafes | 谧寻茶室 / BUTTERFUL / % Arabica | Saved (Core / Taikoo Li) [seeded] |

### `/itinerary/images/saved-cafe-1.jpg` — 3 spots (1280×854)
- **Relationship:** Cross-city reuse (Chengdu + Chongqing)
- **Cities:** chengdu, chongqing | **Groups:** Nearby, Saved, Swaps

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Nearby | `d2-s1-n2` | Mondoli Cafe (Butter Dirty) | Mondoli (天仙桥南路8号附10号) | Day 2 nearby d2-s1 (Daci Temple Tea & Tangba St Coffee) |
| chengdu | Saved | `cd-master-wangping` | Wangping Street Bakery Strip | 望平街 (春风面包 / ANEEE BREAD) | Saved (Riverside / Wangping St) [seeded] |
| chongqing | Swaps | `d4-s4-swap-dede` | DeDe Cafe (S95 4F) | S95超次元中心4楼 DeDe咖啡 | Day 4 swap for d4-s4 (Cafe Wadingding (S95 5F Temple Roof Mist)) |

### `/itinerary/images/saved-park-1.jpg` — 3 spots (1280×853)
- **Relationship:** Cross-city reuse (Chengdu + Chongqing)
- **Cities:** chengdu, chongqing | **Groups:** Itinerary, Nearby, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Nearby | `d3-s1-n2` | Huanhua Xi Park Bamboo Walk | 浣花溪公园 | Day 3 nearby d3-s1 (Heming Teahouse, Citang St & Kuanzhai) |
| chongqing | Itinerary | `d7-s2` | Huangjueping Graffiti St, Jiaotong Teahouse & Jun Ge | 黄桷坪涂鸦艺术街 / 交通茶馆 / 军哥书屋 | Day 7 (10:50–13:00) |
| chongqing | Saved | `cq-spot-huangjueping` | Huangjueping Graffiti Street | 黄桷坪涂鸦艺术街 | Saved (Jiulongpo / Art District) [seeded] |

### `/itinerary/images/spot-chuan-na-1.jpg` — 3 spots (900×995)
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (Itinerary ↔ Saved)
- **Cities:** chengdu | **Groups:** Itinerary, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Itinerary | `d2-s1` | Daci Temple Tea & Tangba St Coffee | 大慈寺茶舍 (大慈寺路23号) / 镗钯街 | Day 2 (09:30–10:30) |
| chengdu | Saved | `cd-master-tangba` | Tangba Street (Coffee & Bakeries) | 镗钯街 | Saved (Core / South of Daci Temple) [seeded] |
| chengdu | Saved | `reel-1796071788424-0-umg3` | Chuan Na Fang Hai | 川纳方海 | Saved (Jinjiang / Chengdu) [seeded] |

### `/itinerary/images/spot-nautilus-1.jpg` — 3 spots (1280×720)
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (Itinerary ↔ Saved)
- **Cities:** chengdu | **Groups:** Itinerary, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Itinerary | `d3-s3` | Yulin Vintage, Market & Fanghua St | 玉林北巷 / 玉林综合市场 / 芳华街 | Day 3 (13:35–16:45) |
| chengdu | Saved | `cd-master-yulin-vintage` | Yulin North/4th Lane & Fanghua St | 玉林北巷 / 玉林四巷 / 芳华街 | Saved (Southwest / Yulin) [seeded] |
| chengdu | Saved | `reel-1796071790971-3-vd8w` | Nautilus Co. | nautilus co. | Saved (Yulin / Chengdu) [seeded] |

### `/itinerary/images/spot-regular-1.jpg` — 3 spots (1280×960)
- **Relationship:** Mixed: partial same-venue overlap + unrelated spot reuse (multi-spot)
- **Cities:** chengdu | **Groups:** Backups, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Backups | `d2-b1` | Swap A: South Modern, Hong Ding Yan & SKP | 源野 / 红鼎艳 / 天府双塔 / 成都SKP | Day 2 backup |
| chengdu | Saved | `cd-master-dongjiao` | Dongjiao Memory (东郊记忆) | 东郊记忆 | Saved (East / Jianshe S. Branch Rd) [seeded] |
| chengdu | Saved | `reel-1796071875943-0-361e` | REGULAR | 源野 | Saved (Dayuan / South Chengdu) [seeded] |

### `/itinerary/images/spot-yulin-market-1.jpg` — 3 spots (1280×960)
- **Relationship:** Same venue / shared hub (Itinerary ↔ Saved: yulin)
- **Cities:** chengdu | **Groups:** Itinerary, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Itinerary | `d3-s3` | Yulin Vintage, Market & Fanghua St | 玉林北巷 / 玉林综合市场 / 芳华街 | Day 3 (13:35–16:45) |
| chengdu | Saved | `cd-master-yulin-vintage` | Yulin North/4th Lane & Fanghua St | 玉林北巷 / 玉林四巷 / 芳华街 | Saved (Southwest / Yulin) [seeded] |
| chengdu | Saved | `reel-1796071638449-1-2whx` | Yulin Market | 玉林菜市场 | Saved (Yulin / Chengdu) [seeded] |

### `/itinerary/images/chengdu-hero.jpg` — 2 spots (1200×800 | Also used outside CD/CQ: 1 ref(s))
- **Relationship:** Cross-spot reuse (distinct venues)
- **Cities:** chengdu | **Groups:** Itinerary

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Itinerary | `d1-s1` | Land TFU & 30-Day Visa-Free Arrival | 成都天府国际机场 | Day 1 (13:55–15:00) |
| chengdu | Itinerary | `d2-s5` | Triple Major & Le Xiaotui Foot Spa | Triple Major (青莲上街5-8号) / 乐小腿功夫推拿 | Day 2 (18:00–19:30) |

### `/itinerary/images/chengdu-jinli-3.jpg` — 2 spots (1280×853)
- **Relationship:** Cross-spot reuse (distinct venues)
- **Cities:** chengdu | **Groups:** Itinerary, Swaps

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Itinerary | `d3-s5` | Shufengya Yun Sichuan Opera | 蜀风雅韵(琴台路文化公园) | Day 3 (19:30–21:30) |
| chengdu | Swaps | `d2-s6-swap-jah` | Jah Bar Live Indie Rock | 家吧 (老南门大桥宏门街36-118号) | Day 2 swap for d2-s6 (Junky's Garage, Jazz Kissa & 21:00 Alarm) |

### `/itinerary/images/chengdu-kuanzhai-3.jpg` — 2 spots (1280×1024)
- **Relationship:** Cross-spot reuse (distinct venues)
- **Cities:** chengdu | **Groups:** Itinerary, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Itinerary | `d3-s1` | Heming Teahouse, Citang St & Kuanzhai | 鹤鸣茶社 / 祠堂街艺术社区 / 宽窄巷子 | Day 3 (08:45–11:45) |
| chengdu | Saved | `cd-master-maden` | Maden Workwear (Qingyang Wanda) | 马登工装 | Saved (West / Qingyang Wanda) [seeded] |

### `/itinerary/images/chongqing-liziba-2.jpg` — 2 spots (1280×957)
- **Relationship:** Cross-spot reuse (distinct venues)
- **Cities:** chongqing | **Groups:** Itinerary, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Itinerary | `d5-s4` | Ride Metro Line 2 Through Liziba Station | 李子坝轻轨站 | Day 5 (15:40–16:15) |
| chongqing | Saved | `cq-spot-testbed2` | TESTBED 2 Creative Park (Eling) | 鹅岭二厂文创公园 | Saved (Eling Hill / Yuzhong) [seeded] |

### `/itinerary/images/chongqing-luohan-2.jpg` — 2 spots (1280×720)
- **Relationship:** Adjacent venues (Luohan Temple ↔ Cafe Wadingding overlooking its roof)
- **Cities:** chongqing | **Groups:** Itinerary

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Itinerary | `d4-s3` | Luohan Temple | 罗汉寺 | Day 4 (13:15–14:15) |
| chongqing | Itinerary | `d4-s4` | Cafe Wadingding (S95 5F Temple Roof Mist) | S95超次元中心5楼 瓦丁丁咖啡 | Day 4 (14:20–15:35) |

### `/itinerary/images/chongqing-wulong-bridges.jpg` — 2 spots (900×596 | Also used outside CD/CQ: 1 ref(s))
- **Relationship:** Same attraction / transfer combo (Wulong Three Natural Bridges ↔ Wulong van backup)
- **Cities:** chongqing | **Groups:** Backups, Itinerary

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chongqing | Backups | `d6-b2` | Trip.com Private Car / Small-Group Van | 解放碑武隆直通车 | Day 6 backup |
| chongqing | Itinerary | `d6-s3` | Wulong Three Natural Bridges | 武隆天生三桥 | Day 6 (10:00–13:00) |

### `/itinerary/images/gen-hongdingyan.jpg` — 2 spots (1248×832 | Also used outside CD/CQ: 1 ref(s))
- **Relationship:** Same venue / shared hub (Saved ↔ Swap/Nearby/Backup: ding, hong, 红鼎艳)
- **Cities:** chengdu | **Groups:** Backups, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Backups | `d2-b1` | Swap A: South Modern, Hong Ding Yan & SKP | 源野 / 红鼎艳 / 天府双塔 / 成都SKP | Day 2 backup |
| chengdu | Saved | `cd-master-hongdingyan` | Hong Ding Yan Dinner Show | 红鼎艳 | Saved (South / Tianfu Ave North) [seeded] |

### `/itinerary/images/spot-chengdu-skp-1.jpg` — 2 spots (1280×1707)
- **Relationship:** Same venue / shared hub (Saved ↔ Swap/Nearby/Backup: 成都SKP)
- **Cities:** chengdu | **Groups:** Backups, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Backups | `d2-b1` | Swap A: South Modern, Hong Ding Yan & SKP | 源野 / 红鼎艳 / 天府双塔 / 成都SKP | Day 2 backup |
| chengdu | Saved | `reel-1796071876761-2-jqre` | Chengdu SKP | 成都SKP | Saved (South Chengdu (SKP)) [seeded] |

### `/itinerary/images/spot-chuan-na-2.jpg` — 2 spots (1280×1920)
- **Relationship:** Cross-spot reuse (distinct venues)
- **Cities:** chengdu | **Groups:** Nearby, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Nearby | `d2-s1-n1` | The Burrow Co Coffee | 陋屋咖啡 (中道街159-38号) | Day 2 nearby d2-s1 (Daci Temple Tea & Tangba St Coffee) |
| chengdu | Saved | `reel-1796071788424-0-umg3` | Chuan Na Fang Hai | 川纳方海 | Saved (Jinjiang / Chengdu) [seeded] |

### `/itinerary/images/spot-regular-2.jpg` — 2 spots (1280×830)
- **Relationship:** Cross-spot reuse (distinct venues)
- **Cities:** chengdu | **Groups:** Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Saved | `cd-master-dachuan` | Dachuan Lane & Shuijingtang | 大川巷 / 水锦塘 | Saved (Core / Dongmen Bridge) [seeded] |
| chengdu | Saved | `reel-1796071875943-0-361e` | REGULAR | 源野 | Saved (Dayuan / South Chengdu) [seeded] |

### `/itinerary/images/spot-sanyang-noodles-1.jpg` — 2 spots (1280×882)
- **Relationship:** Same venue (Saved ↔ Swap/Nearby/Backup)
- **Cities:** chengdu | **Groups:** Saved, Swaps

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Saved | `reel-1796071734351-0-2d2s` | Laochengdu Sanyang Noodles | 老成都三样面 | Saved (Qingyang / Guojielou St) [seeded] |
| chengdu | Swaps | `d3-s2-swap-sanyang` | Laochengdu Sanyang Noodles (Beef/Veg) | 老成都三样面 | Day 3 swap for d3-s2 (Qingyang Halal: Tianfanglou or Huangchengba) |

### `/itinerary/images/spot-yulin-potatoes-1.jpg` — 2 spots (1280×1250)
- **Relationship:** Same venue / shared hub (Itinerary ↔ Saved: yulin)
- **Cities:** chengdu | **Groups:** Itinerary, Saved

| City | Group | ID | EN Name | ZH Name | Context |
|---|---|---|---|---|---|
| chengdu | Itinerary | `d3-s3` | Yulin Vintage, Market & Fanghua St | 玉林北巷 / 玉林综合市场 / 芳华街 | Day 3 (13:35–16:45) |
| chengdu | Saved | `reel-1796071636461-0-tebf` | Yulin Scissors Potatoes | 玉林剪刀土豆 | Saved (Yulin / Chengdu) [seeded] |

### Additional Cross-Region / Bookings Reuse (1 CD/CQ spot, also referenced in Yunnan or `bookByDeadlines`)

These files are NOT counted in the 55 reused-across-CD/CQ-spots total above because each appears on only 1 Chengdu/Chongqing spot, but they are also referenced by Yunnan days/hotels or `bookByDeadlines`:

- `/itinerary/images/chengdu-dujiangyan-2.jpg` → `booking:bk-trn-1:Optional Train 1: Xipu <-> Dujiangyan Station (RT)`
- `/itinerary/images/chongqing-gorge-1.jpg` → `booking:bk-tkt-4:Wulong Three Natural Bridges + Longshuixia Combo`
- `/itinerary/images/chongqing-liziba.jpg` → `booking:bk-trn-2:Train 2: Chengdu East to Chongqing North/West`
- `/itinerary/images/gen-1949-theatre.jpg` → `booking:bk-tkt-3:Chongqing 1949 Rotating Theatre (Sat 14:00 matinee)`
- `/itinerary/images/yunnan-hero.jpg` → `region-hero:yunnan`, `backup:d8-b1:Black Dragon Pool Park (Snow Reflection)`, `step:d9-s4:Blue Moon Valley`, `step:d11-s3:Bullet Train: Lijiang Station to Kunming Station`, `step:d12-s2:DiDi Transfer to Kunming Changshui Airport (KMG)`, `booking:bk-flt-3:Chongqing (CKG T3) to Lijiang (LJG): Sichuan Airlines 3U8011 (20:30–22:00)`
- `/itinerary/images/yunnan-shuhe-3.jpg` → `step:d8-s1:Slow Morning & Altitude Acclimatization in Shuhe Ancient Town`, `step:d8-s3:Shuhe Streams & Snow-Peak Rooftop Coffee (or Baisha Village)`, `backup:d9-b1:Wind Closure Backup: Blue Moon Valley + Baisha Ancient Town`
- `/itinerary/images/yunnan-shuhe.jpg` → `hotel:yunnan:Yunmiao | Yijing Nebula Retreat Snow Mountain View Homestay`, `step:d8-s1:Slow Morning & Altitude Acclimatization in Shuhe Ancient Town`, `step:d9-s7:Afternoon Recovery & Confirm TLG Private Driver`, `booking:bk-htl-3:China 3: Yunmiao | Yijing Nebula Retreat (Shuhe Ancient Town, 3n)`

## Section 2: Spots With Fewer Than 4 Unique Images

All **168** Chengdu and Chongqing spots have fewer than 4 unique images (range: 1–3; **0** spots have 4+). Grouped by **City → Group** (`Itinerary`, `Swaps`, `Nearby`, `Backups`, `Hotels`, `Saved`).

### Chengdu (79 spots `< 4`, 188 missing image slots)

#### Chengdu — Itinerary (16 spots, 31 missing)

| ID | Day | EN Name | ZH Name | Category (`stepType` / `visualMode`) | Have | Missing | Unique Images |
|---|---:|---|---|---|---:|---:|---|
| `d1-s1` | D1 | Land TFU & 30-Day Visa-Free Arrival | 成都天府国际机场 | `transit` | 1 | 3 | `/itinerary/images/chengdu-hero.jpg` |
| `d1-s2` | D1 | Check-In & Reset at Kaiman 51F | 凯缦·顶层高空酒店公寓(大慈寺路3号) | `hotel` | 2 | 2 | `/itinerary/images/gen-kaiman-51f.jpg`<br>`/itinerary/images/chengdu-hotel-1.jpg` |
| `d1-s3` | D1 | Ciniao Optical & Chunxi Outdoor | 刺鸟眼镜(第一城B座2505) / 春熙路户外 | `free-time` | 2 | 2 | `/itinerary/images/chengdu-taikooli-2.jpg`<br>`/itinerary/images/chengdu-taikooli.jpg` |
| `d1-s4` | D1 | Kaojiang Grilled Fish & Climbing Panda | 烤匠麻辣烤鱼 (IFS 7楼 L707) | `food` | 2 | 2 | `/itinerary/images/chengdu-mapo-tofu.jpg`<br>`/itinerary/images/chengdu-taikooli.jpg` |
| `d1-s5` | D1 | Anshun Covered Bridge & Jin River | 安顺廊桥 / 锦江夜游 | `sight` | 2 | 2 | `/itinerary/images/chengdu-jinli.jpg`<br>`/itinerary/images/chengdu-jinli-2.jpg` |
| `d2-s1` | D2 | Daci Temple Tea & Tangba St Coffee | 大慈寺茶舍 (大慈寺路23号) / 镗钯街 | `free-time` | 2 | 2 | `/itinerary/images/spot-chuan-na-1.jpg`<br>`/itinerary/images/chengdu-heming-tea.jpg` |
| `d2-s2` | D2 | The Atrium, Hidden Vintage & Dachuan Lane | 晶融汇 / 太古里vintage / 大川巷 | `free-time` | 2 | 2 | `/itinerary/images/chengdu-taikooli-3.jpg`<br>`/itinerary/images/chengdu-taikooli-2.jpg` |
| `d2-s3` | D2 | Ma Wang Zi Michelin Sichuan Lunch | 马旺子(东糠市街1号) | `food` | 2 | 2 | `/itinerary/images/chengdu-sichuan-food-3.jpg`<br>`/itinerary/images/chengdu-mapo-tofu.jpg` |
| `d2-s4` | D2 | Dongjiao Memory & The MixC Gear Loop | 东郊记忆 / 成都万象城 | `free-time` | 2 | 2 | `/itinerary/images/chengdu-taikooli.jpg`<br>`/itinerary/images/chengdu-taikooli-2.jpg` |
| `d2-s5` | D2 | Triple Major & Le Xiaotui Foot Spa | Triple Major (青莲上街5-8号) / 乐小腿功夫推拿 | `free-time` | 2 | 2 | `/itinerary/images/chengdu-hero.jpg`<br>`/itinerary/images/chengdu-taikooli-3.jpg` |
| `d2-s6` | D2 | Junky's Garage, Jazz Kissa & 21:00 Alarm | 破烂车库 / 爵士酒吧 / 玉龙雪山抢票 | `sight` | 2 | 2 | `/itinerary/images/chengdu-jinli-2.jpg`<br>`/itinerary/images/chengdu-taikooli.jpg` |
| `d3-s1` | D3 | Heming Teahouse, Citang St & Kuanzhai | 鹤鸣茶社 / 祠堂街艺术社区 / 宽窄巷子 | `sight` | 3 | 1 | `/itinerary/images/chengdu-heming-tea.jpg`<br>`/itinerary/images/chengdu-kuanzhai-2.jpg`<br>`/itinerary/images/chengdu-kuanzhai-3.jpg` |
| `d3-s2` | D3 | Qingyang Halal: Tianfanglou or Huangchengba | 天方楼(西御街6-8号) / 皇城坝牛肉馆 | `food` | 2 | 2 | `/itinerary/images/chengdu-halal-lamb.jpg`<br>`/itinerary/images/chengdu-sichuan-food-2.jpg` |
| `d3-s3` | D3 | Yulin Vintage, Market & Fanghua St | 玉林北巷 / 玉林综合市场 / 芳华街 | `free-time` | 3 | 1 | `/itinerary/images/spot-nautilus-1.jpg`<br>`/itinerary/images/spot-yulin-market-1.jpg`<br>`/itinerary/images/spot-yulin-potatoes-1.jpg` |
| `d3-s4` | D3 | Optical Pickup, Parcels & Early Dinner | 刺鸟眼镜取镜 / 凯缦51楼取包裹 | `free-time` | 2 | 2 | `/itinerary/images/gen-kaiman-51f.jpg`<br>`/itinerary/images/chengdu-taikooli-2.jpg` |
| `d3-s5` | D3 | Shufengya Yun Sichuan Opera | 蜀风雅韵(琴台路文化公园) | `sight` | 2 | 2 | `/itinerary/images/chengdu-jinli-2.jpg`<br>`/itinerary/images/chengdu-jinli-3.jpg` |

#### Chengdu — Swaps (11 spots, 33 missing)

| ID | EN Name | ZH Name | Category | Have | Missing | Unique Images |
|---|---|---|---|---:|---:|---|
| `d1-s3-swap-jins` | JINS (30m clear lenses / clip-ons only) | 睛姿 JINS (太古里M015) | `shopping` | 1 | 3 | `/itinerary/images/chengdu-taikooli.jpg` |
| `d1-s3-swap-baodao` | Baodao & Jingyi Optical | 宝岛眼镜 / 精益眼镜 | `shopping` | 1 | 3 | `/itinerary/images/chengdu-taikooli-3.jpg` |
| `d1-s4-swap-sultan` | The Sultan Halal Turkish | 苏坦土耳其餐吧 (太古里) | `food` | 1 | 3 | `/itinerary/images/chengdu-halal-lamb.jpg` |
| `d1-s4-swap-lanzhou` | Lanzhou Halal Beef Lamian | 兰州拉面 (清真) | `food` | 1 | 3 | `/itinerary/images/saved-noodles-1.jpg` |
| `d2-s1-swap-mixun` | Mi Xun Teahouse (Plant-Based) | 谧寻茶室 (太古里博舍) | `cafe` | 1 | 3 | `/itinerary/images/chengdu-heming-2.jpg` |
| `d2-s5-swap-dacheng` | Dacheng Jiangnan 8K Cinema Foot Spa | 大诚江南 (春熙路青石桥北街51号2楼) | `activity` | 1 | 3 | `/itinerary/images/chengdu-hotel-1.jpg` |
| `d2-s6-swap-jah` | Jah Bar Live Indie Rock | 家吧 (老南门大桥宏门街36-118号) | `activity` | 1 | 3 | `/itinerary/images/chengdu-jinli-3.jpg` |
| `d3-s1-swap-wenshu` | Wenshu Monastery & Guangshenggong Tea | 文殊院 / 广生宫茶社 | `sight` | 1 | 3 | `/itinerary/images/chengdu-heming-2.jpg` |
| `d3-s1-swap-museum` | Chengdu Museum (Rain Backup) | 成都博物馆 (天府广场) | `sight` | 1 | 3 | `/itinerary/images/chengdu-zhongshuge-2.jpg` |
| `d3-s2-swap-sanyang` | Laochengdu Sanyang Noodles (Beef/Veg) | 老成都三样面 | `food` | 1 | 3 | `/itinerary/images/spot-sanyang-noodles-1.jpg` |
| `d3-s5-swap-fufu` | FuFu Tang 24-Hour All-Inclusive Spa | FuFu汤 (一环路北二段9号7栋B1) | `activity` | 1 | 3 | `/itinerary/images/chengdu-hotel-1.jpg` |

#### Chengdu — Nearby (16 spots, 48 missing)

| ID | EN Name | ZH Name | Category | Have | Missing | Unique Images |
|---|---|---|---|---:|---:|---|
| `d1-s3-n1` | Anta ARENA & Pelliot Outdoor | 安踏冠军 / 伯希和 (金开百货) | `shopping` | 1 | 3 | `/itinerary/images/chengdu-taikooli-2.jpg` |
| `d1-s3-n2` | Kowloon Plaza (4F–5F Menswear) | 九龙广场4-5楼 | `shopping` | 1 | 3 | `/itinerary/images/chengdu-taikooli-3.jpg` |
| `d1-s3-n3` | Fang Suo Commune Bookstore | 方所书店 (太古里B1) | `shopping` | 1 | 3 | `/itinerary/images/chengdu-zhongshuge.jpg` |
| `d1-s4-n1` | Taikoo Li 3D Naked-Eye Screen | 太古里3D大屏 | `sight` | 1 | 3 | `/itinerary/images/chengdu-taikooli-3.jpg` |
| `d1-s5-n1` | Wangping Riverside Night Stroll | 望平街滨河步道 | `sight` | 1 | 3 | `/itinerary/images/spot-iirice-1.jpg` |
| `d2-s1-n1` | The Burrow Co Coffee | 陋屋咖啡 (中道街159-38号) | `cafe` | 1 | 3 | `/itinerary/images/spot-chuan-na-2.jpg` |
| `d2-s1-n2` | Mondoli Cafe (Butter Dirty) | Mondoli (天仙桥南路8号附10号) | `cafe` | 1 | 3 | `/itinerary/images/saved-cafe-1.jpg` |
| `d2-s2-n1` | Wangping Bakery Strip (IIRice / Chunfeng) | 望平街面包街 (IIRice / 春风) | `cafe` | 1 | 3 | `/itinerary/images/spot-iirice-1.jpg` |
| `d2-s2-n2` | BUTTERFUL & CREAMOROUS / CHAGEE | 黄油与面包 / 霸王茶姬 | `cafe` | 1 | 3 | `/itinerary/images/saved-bakery-1.jpg` |
| `d2-s4-n1` | Soarin Cafe (Dongjiao Memory) | Soarin 咖啡 (东郊记忆) | `cafe` | 1 | 3 | `/itinerary/images/saved-cafe-2.jpg` |
| `d3-s1-n1` | Charger Tea 2F Rooftop & Daqi Teahouse | Charger茶电 / 大旗茶馆 | `cafe` | 1 | 3 | `/itinerary/images/chengdu-kuanzhai-2.jpg` |
| `d3-s1-n2` | Huanhua Xi Park Bamboo Walk | 浣花溪公园 | `sight` | 1 | 3 | `/itinerary/images/saved-park-1.jpg` |
| `d3-s1-n3` | Maden Workwear (Raw Denim) | 马登工装 (青羊万达) | `shopping` | 1 | 3 | `/itinerary/images/chengdu-taikooli-3.jpg` |
| `d3-s3-n1` | Wuhou Shrine Red-Wall Bamboo | 武侯祠 | `sight` | 1 | 3 | `/itinerary/images/chengdu-jinli-2.jpg` |
| `d3-s3-n2` | Qingcheng Footprint 4K Cinema Spa | 青橙足印 (玉林北路3号2楼) | `activity` | 1 | 3 | `/itinerary/images/chengdu-hotel-1.jpg` |
| `d3-s3-n3` | Luke & Leia Egg Tarts / Polar Hub | 零零挞 / Polar Hub | `cafe` | 1 | 3 | `/itinerary/images/saved-bakery-1.jpg` |

#### Chengdu — Backups (4 spots, 8 missing)

| ID | EN Name | ZH Name | Category | Have | Missing | Unique Images |
|---|---|---|---|---:|---:|---|
| `d1-b1` | Wangping Riverside Evening Walk | 望平街夜景 | `sight` | 1 | 3 | `/itinerary/images/spot-iirice-1.jpg` |
| `d2-b1` | Swap A: South Modern, Hong Ding Yan & SKP | 源野 / 红鼎艳 / 天府双塔 / 成都SKP | `sight` | 3 | 1 | `/itinerary/images/gen-hongdingyan.jpg`<br>`/itinerary/images/spot-chengdu-skp-1.jpg`<br>`/itinerary/images/spot-regular-1.jpg` |
| `d2-b2` | Swap B: Dujiangyan Afternoon & Blue Tears | 都江堰 / 南桥蓝眼泪 | `sight` | 2 | 2 | `/itinerary/images/chengdu-dujiangyan-bridge.jpg`<br>`/itinerary/images/chengdu-dujiangyan-2.jpg` |
| `d3-b1` | Early Swap: Dujiangyan Panda Valley | 熊猫谷 (都江堰) | `sight` | 2 | 2 | `/itinerary/images/chengdu-panda-valley.jpg`<br>`/itinerary/images/chengdu-red-panda.jpg` |

#### Chengdu — Hotels (2 spots, 2 missing)

| ID | EN Name | ZH Name | Category | Have | Missing | Unique Images |
|---|---|---|---|---:|---:|---|
| `hotel-chengdu-1` | Kaiman Top Floor High Altitude Hotel (Taikoo Li Branch) | 凯缦·顶层高空酒店公寓(成都太古里春熙路店) | `hotel` | 3 | 1 | `/itinerary/images/gen-kaiman-51f.jpg`<br>`/itinerary/images/chengdu-taikooli.jpg`<br>`/itinerary/images/chengdu-taikooli-2.jpg` |
| `hotel-chengdu-2` | Tianfu Square / People's Park Area (Backup Zone) | 天府广场 / 人民公园 | `hotel` | 3 | 1 | `/itinerary/images/chengdu-kuanzhai.jpg`<br>`/itinerary/images/chengdu-kuanzhai-2.jpg`<br>`/itinerary/images/chengdu-heming-tea.jpg` |

#### Chengdu — Saved (30 spots, 66 missing)

| ID | EN Name | ZH Name | Category | Have | Missing | Unique Images |
|---|---|---|---|---:|---:|---|
| `reel-1796071875943-0-361e` | REGULAR | 源野 | `shopping` | 3 | 1 | `/itinerary/images/gen-regular-courtyard.jpg`<br>`/itinerary/images/spot-regular-2.jpg`<br>`/itinerary/images/spot-regular-1.jpg` |
| `reel-1796071876249-1-4xin` | Dayuan Central Park | 大源中央公园 | `sight` | 2 | 2 | `/itinerary/images/spot-dayuan-park-1.jpg`<br>`/itinerary/images/spot-dayuan-park-2.jpg` |
| `reel-1796071876761-2-jqre` | Chengdu SKP | 成都SKP | `shopping` | 2 | 2 | `/itinerary/images/spot-chengdu-skp-1.jpg`<br>`/itinerary/images/spot-chengdu-skp-2.jpg` |
| `reel-1796071788424-0-umg3` | Chuan Na Fang Hai | 川纳方海 | `cafe` | 2 | 2 | `/itinerary/images/spot-chuan-na-1.jpg`<br>`/itinerary/images/spot-chuan-na-2.jpg` |
| `reel-1796071788615-1-bgpe` | IIRice | IIRice | `cafe` | 2 | 2 | `/itinerary/images/spot-iirice-1.jpg`<br>`/itinerary/images/spot-iirice-2.jpg` |
| `reel-1796071790971-3-vd8w` | Nautilus Co. | nautilus co. | `cafe` | 2 | 2 | `/itinerary/images/spot-nautilus-1.jpg`<br>`/itinerary/images/spot-nautilus-2.jpg` |
| `reel-1796071734351-0-2d2s` | Laochengdu Sanyang Noodles | 老成都三样面 | `food` | 2 | 2 | `/itinerary/images/spot-sanyang-noodles-1.jpg`<br>`/itinerary/images/spot-sanyang-noodles-2.jpg` |
| `reel-1796071636461-0-tebf` | Yulin Scissors Potatoes | 玉林剪刀土豆 | `food` | 2 | 2 | `/itinerary/images/spot-yulin-potatoes-1.jpg`<br>`/itinerary/images/spot-yulin-potatoes-2.jpg` |
| `reel-1796071638449-1-2whx` | Yulin Market | 玉林菜市场 | `shopping` | 2 | 2 | `/itinerary/images/spot-yulin-market-1.jpg`<br>`/itinerary/images/spot-yulin-market-2.jpg` |
| `cd-master-atrium` | The Atrium (晶融汇) | 晶融汇 | `shopping` | 2 | 2 | `/itinerary/images/chengdu-taikooli.jpg`<br>`/itinerary/images/chengdu-taikooli-3.jpg` |
| `cd-master-dongjiao` | Dongjiao Memory (东郊记忆) | 东郊记忆 | `shopping` | 2 | 2 | `/itinerary/images/chengdu-global-centre.jpg`<br>`/itinerary/images/spot-regular-1.jpg` |
| `cd-master-mixc` | The MixC Chengdu (Outdoor Gear) | 成都万象城 | `shopping` | 2 | 2 | `/itinerary/images/chengdu-taikooli-3.jpg`<br>`/itinerary/images/chengdu-taikooli-2.jpg` |
| `cd-master-dachuan` | Dachuan Lane & Shuijingtang | 大川巷 / 水锦塘 | `shopping` | 2 | 2 | `/itinerary/images/spot-regular-2.jpg`<br>`/itinerary/images/chengdu-taikooli.jpg` |
| `cd-master-chunxi-outdoor` | Chunxi Outdoor & Kowloon Plaza (4F–5F) | 春熙路户外 / 九龙广场4-5楼 | `shopping` | 2 | 2 | `/itinerary/images/chengdu-taikooli-2.jpg`<br>`/itinerary/images/chengdu-taikooli.jpg` |
| `cd-master-optical-core` | Ciniao Optical & JINS (Photochromic) | 刺鸟眼镜 / 睛姿 JINS | `shopping` | 1 | 3 | `/itinerary/images/chengdu-hotel-1.jpg` |
| `cd-master-maden` | Maden Workwear (Qingyang Wanda) | 马登工装 | `shopping` | 1 | 3 | `/itinerary/images/chengdu-kuanzhai-3.jpg` |
| `cd-master-yulin-vintage` | Yulin North/4th Lane & Fanghua St | 玉林北巷 / 玉林四巷 / 芳华街 | `shopping` | 2 | 2 | `/itinerary/images/spot-nautilus-1.jpg`<br>`/itinerary/images/spot-yulin-market-1.jpg` |
| `cd-master-mixun` | Mi Xun Teahouse & Taikoo Li Cafes | 谧寻茶室 / BUTTERFUL / % Arabica | `cafe` | 2 | 2 | `/itinerary/images/saved-bakery-1.jpg`<br>`/itinerary/images/chengdu-heming-tea.jpg` |
| `cd-master-tangba` | Tangba Street (Coffee & Bakeries) | 镗钯街 | `cafe` | 1 | 3 | `/itinerary/images/spot-chuan-na-1.jpg` |
| `cd-master-wangping` | Wangping Street Bakery Strip | 望平街 (春风面包 / ANEEE BREAD) | `cafe` | 2 | 2 | `/itinerary/images/spot-iirice-1.jpg`<br>`/itinerary/images/saved-cafe-1.jpg` |
| `cd-master-charger-tea` | Charger Tea & Daqi Teahouse | Charger茶电 / 大旗茶馆 | `cafe` | 2 | 2 | `/itinerary/images/chengdu-kuanzhai-2.jpg`<br>`/itinerary/images/chengdu-heming-2.jpg` |
| `cd-master-shufeng` | Shufengya Yun Sichuan Opera | 蜀风雅韵 | `activity` | 1 | 3 | `/itinerary/images/chengdu-jinli-2.jpg` |
| `cd-master-anshun` | Anshun Covered Bridge | 安顺廊桥 | `sight` | 1 | 3 | `/itinerary/images/chengdu-taikooli-2.jpg` |
| `cd-master-hongdingyan` | Hong Ding Yan Dinner Show | 红鼎艳 | `food` | 2 | 2 | `/itinerary/images/gen-hongdingyan.jpg`<br>`/itinerary/images/chengdu-jinli-2.jpg` |
| `cd-master-kaojiang` | Kaojiang Spicy Grilled Fish (IFS 7F) | 烤匠麻辣烤鱼 (IFS店) | `food` | 2 | 2 | `/itinerary/images/chengdu-sichuan-food-2.jpg`<br>`/itinerary/images/chengdu-taikooli.jpg` |
| `cd-master-mawangzi` | Ma Wang Zi (Michelin 1-Star) | 马旺子 | `food` | 2 | 2 | `/itinerary/images/chengdu-sichuan-food-3.jpg`<br>`/itinerary/images/chengdu-sichuan-food-2.jpg` |
| `cd-master-sultan` | The Sultan Turkish | 苏坦土耳其餐吧 | `food` | 1 | 3 | `/itinerary/images/chengdu-halal-lamb.jpg` |
| `cd-master-tianfanglou` | Tianfanglou Halal | 天方楼 | `food` | 2 | 2 | `/itinerary/images/chengdu-halal-lamb.jpg`<br>`/itinerary/images/chengdu-sichuan-food-3.jpg` |
| `cd-master-huangchengba` | Huangchengba Beef | 皇城坝牛肉馆 | `food` | 2 | 2 | `/itinerary/images/chengdu-mapo-tofu.jpg`<br>`/itinerary/images/chengdu-halal-lamb.jpg` |
| `cd-master-taimei` | Tai Mei Yuan Zi Li | 太美院子里 | `cafe` | 1 | 3 | `/itinerary/images/chengdu-heming-tea.jpg` |

### Chongqing (89 spots `< 4`, 209 missing image slots)

#### Chongqing — Itinerary (28 spots, 42 missing)

| ID | Day | EN Name | ZH Name | Category (`stepType` / `visualMode`) | Have | Missing | Unique Images |
|---|---:|---|---|---|---:|---:|---|
| `d4-s1` | D4 | Bullet Train: Chengdu East to Chongqing North/West | 成都东站 -> 重庆北站 / 重庆西站 | `transit` | 2 | 2 | `/itinerary/images/chongqing-skyline-view.jpg`<br>`/itinerary/images/chongqing-skyline-2.jpg` |
| `d4-s2` | D4 | Check-In S·island 43F & Yu Xiao Mu Halal Xiaomian | S·island高空江景酒店 / 渝小穆重庆清真小面 | `hotel` | 3 | 1 | `/itinerary/images/gen-sisland-43f.jpg`<br>`/itinerary/images/chongqing-hotpot-3.jpg`<br>`/itinerary/images/chongqing-jiefangbei.jpg` |
| `d4-s3` | D4 | Luohan Temple | 罗汉寺 | `sight` | 3 | 1 | `/itinerary/images/chongqing-luohan.jpg`<br>`/itinerary/images/chongqing-luohan-2.jpg`<br>`/itinerary/images/chongqing-jiefangbei.jpg` |
| `d4-s4` | D4 | Cafe Wadingding (S95 5F Temple Roof Mist) | S95超次元中心5楼 瓦丁丁咖啡 | `free-time` | 3 | 1 | `/itinerary/images/gen-wadingding-cafe.jpg`<br>`/itinerary/images/chongqing-luohan-2.jpg`<br>`/itinerary/images/chongqing-luohan.jpg` |
| `d4-s5` | D4 | Chopsticks Museum, Daijia Alley Cliff Vintage & SND | 重庆美术馆 / 戴家巷古着(3RE CLOSET) / SND | `free-time` | 3 | 1 | `/itinerary/images/chongqing-chopsticks.jpg`<br>`/itinerary/images/chongqing-jiefangbei-2.jpg`<br>`/itinerary/images/chongqing-jiefangbei.jpg` |
| `d4-s6` | D4 | Hongyadong & Qiansimen Bridge from Grand Theatre Riverside | 大剧院江滩公园 / 千厮门大桥 / 洪崖洞 | `sight` | 3 | 1 | `/itinerary/images/chongqing-hongyadong.jpg`<br>`/itinerary/images/chongqing-hongyadong-2.jpg`<br>`/itinerary/images/chongqing-hongyadong-3.jpg` |
| `d4-s7` | D4 | Nanshan Skyline BBQ: Zhang San De Kao Rou (or Cliff Hotpot) | 张三的烤肉 / 南山琵琶园 | `food` | 3 | 1 | `/itinerary/images/chongqing-hotpot.jpg`<br>`/itinerary/images/chongqing-hotpot-2.jpg`<br>`/itinerary/images/chongqing-skyline-4.jpg` |
| `d5-s1` | D5 | Shancheng Lane Downhill Cliff Walk into Shibati | 山城巷 -> 十八梯 | `sight` | 2 | 2 | `/itinerary/images/chongqing-shibati.jpg`<br>`/itinerary/images/chongqing-shibati-2.jpg` |
| `d5-s2` | D5 | Quick Ciqikou Stroll & Early Pork-Free Lunch | 磁器口古镇 | `food` | 3 | 1 | `/itinerary/images/fix-ciqikou-oldtown.jpg`<br>`/itinerary/images/chongqing-shibati-2.jpg`<br>`/itinerary/images/chongqing-hotpot-3.jpg` |
| `d5-s3` | D5 | Chongqing 1949 Rotating Theatre (14:00 Matinee) | 重庆1949大剧院 | `sight` | 2 | 2 | `/itinerary/images/gen-1949-theatre.jpg`<br>`/itinerary/images/chongqing-shibati-2.jpg` |
| `d5-s4` | D5 | Ride Metro Line 2 Through Liziba Station | 李子坝轻轨站 | `transit` / `photo` | 3 | 1 | `/itinerary/images/chongqing-liziba.jpg`<br>`/itinerary/images/chongqing-liziba-2.jpg`<br>`/itinerary/images/chongqing-skyline-3.jpg` |
| `d5-s5` | D5 | Kuixinglou Square (22F Optical Illusion) | 魁星楼 | `sight` | 3 | 1 | `/itinerary/images/fix-kuixinglou.jpg`<br>`/itinerary/images/chongqing-jiefangbei.jpg`<br>`/itinerary/images/chongqing-jiefangbei-2.jpg` |
| `d5-s6` | D5 | Cloud Eye Observatory (67F Sunset & Blue Hour) | 云端之眼 (联合国际67楼) | `sight` | 3 | 1 | `/itinerary/images/chongqing-skyline-view.jpg`<br>`/itinerary/images/chongqing-skyline-2.jpg`<br>`/itinerary/images/chongqing-skyline-3.jpg` |
| `d5-s7` | D5 | Deyi World Neon Cyberpunk Alley | 得意世界 | `sight` | 3 | 1 | `/itinerary/images/gen-deyi-world.jpg`<br>`/itinerary/images/chongqing-hero.jpg`<br>`/itinerary/images/chongqing-hongyadong-3.jpg` |
| `d5-s8` | D5 | Xiahaoli Lantern Archway & 20:30 Changjiahui Drone Show | 下浩里老街 / 长嘉汇无人机表演 | `sight` | 3 | 1 | `/itinerary/images/chongqing-skyline-4.jpg`<br>`/itinerary/images/chongqing-skyline-2.jpg`<br>`/itinerary/images/chongqing-hongyadong-2.jpg` |
| `d5-s9` | D5 | Jiaochangkou Halal Hotpot Dinner | 真伊顺重庆火锅 (中兴路5号) | `food` | 3 | 1 | `/itinerary/images/chongqing-hotpot-2.jpg`<br>`/itinerary/images/chongqing-hotpot.jpg`<br>`/itinerary/images/chengdu-halal-lamb.jpg` |
| `d6-s1` | D6 | Jiefangbei to Chongqing East Railway Station | 解放碑 -> 重庆东站 | `transit` | 1 | 3 | `/itinerary/images/chongqing-wulong-2.jpg` |
| `d6-s2` | D6 | Bullet Train to Wulong South + Scenic Shuttle | 重庆东站 -> 武隆南站 -> 仙女山游客中心 | `transit` | 1 | 3 | `/itinerary/images/chongqing-wulong-3.jpg` |
| `d6-s3` | D6 | Wulong Three Natural Bridges | 武隆天生三桥 | `sight` | 3 | 1 | `/itinerary/images/chongqing-wulong-bridges.jpg`<br>`/itinerary/images/chongqing-wulong-2.jpg`<br>`/itinerary/images/chongqing-wulong-3.jpg` |
| `d6-s4` | D6 | Trail Lunch / Hot Coffee Break | 仙女山游客中心简餐 | `free-time` | 1 | 3 | `/itinerary/images/chongqing-wulong-2.jpg` |
| `d6-s5` | D6 | Longshuixia Fissure Gorge | 龙水峡地缝 | `sight` | 3 | 1 | `/itinerary/images/chongqing-gorge-1.jpg`<br>`/itinerary/images/chongqing-wulong-3.jpg`<br>`/itinerary/images/chongqing-wulong-2.jpg` |
| `d6-s6` | D6 | Return Buffer: Visitor Center to Wulong South to Chongqing East | 武隆南站 -> 重庆东站 -> 解放碑 | `transit` | 1 | 3 | `/itinerary/images/chongqing-skyline-3.jpg` |
| `d6-s7` | D6 | Bayi Haochi Street Snacks & Optional Pride of Times | 八一好吃街 / 时代天骄 | `food` | 3 | 1 | `/itinerary/images/fix-bayi-street.jpg`<br>`/itinerary/images/chongqing-hotpot-3.jpg`<br>`/itinerary/images/chongqing-hotpot.jpg` |
| `d7-s1` | D7 | Chongqing Zoo Giant & Red Pandas (East Gate 2) | 重庆动物园 (东二门) | `sight` | 2 | 2 | `/itinerary/images/chengdu-panda-valley.jpg`<br>`/itinerary/images/chengdu-red-panda.jpg` |
| `d7-s2` | D7 | Huangjueping Graffiti St, Jiaotong Teahouse & Jun Ge | 黄桷坪涂鸦艺术街 / 交通茶馆 / 军哥书屋 | `sight` | 3 | 1 | `/itinerary/images/saved-park-1.jpg`<br>`/itinerary/images/chengdu-heming-tea.jpg`<br>`/itinerary/images/chengdu-zhongshuge.jpg` |
| `d7-s3` | D7 | Shancheng Lamb Lunch, Baixiangju & Bag Pickup (43F) | 山城羊肉馆 / 白象居 / S·island取行李 | `food` | 3 | 1 | `/itinerary/images/saved-noodles-1.jpg`<br>`/itinerary/images/gen-sisland-43f.jpg`<br>`/itinerary/images/chongqing-jiefangbei-2.jpg` |
| `d7-s4` | D7 | En-Route North: Capybara House & The Ring Indoor Forest | 卡皮巴拉之家(汇星路2号) / 重庆光环购物公园 | `free-time` | 2 | 2 | `/itinerary/images/saved-cafe-2.jpg`<br>`/itinerary/images/chengdu-taikooli-3.jpg` |
| `d7-s5` | D7 | Flight 3U8011 (CKG T3 to LJG) & Shuhe Late Check-In | 四川航空 3U8011 -> 云渺·逸境雪山观景民宿 | `transit` | 2 | 2 | `/itinerary/images/yunnan-hero.jpg`<br>`/itinerary/images/yunnan-shuhe.jpg` |

#### Chongqing — Swaps (22 spots, 63 missing)

| ID | EN Name | ZH Name | Category | Have | Missing | Unique Images |
|---|---|---|---|---:|---:|---|
| `d4-s2-swap-lamb` | Shancheng Lamb Restaurant | 山城羊肉馆 (民生路9号阳光星座2楼) | `food` | 2 | 2 | `/itinerary/images/saved-noodles-1.jpg`<br>`/itinerary/images/chengdu-halal-lamb.jpg` |
| `d4-s2-swap-kaya` | Kaya Turkish Halal Restaurant | 卡亚土耳其餐厅 (英利大融城6楼) | `food` | 1 | 3 | `/itinerary/images/chengdu-halal-lamb.jpg` |
| `d4-s4-swap-dede` | DeDe Cafe (S95 4F) | S95超次元中心4楼 DeDe咖啡 | `cafe` | 2 | 2 | `/itinerary/images/saved-cafe-1.jpg`<br>`/itinerary/images/chongqing-luohan.jpg` |
| `d4-s5-swap-huguang` | Huguang Guild Hall | 湖广会馆 | `sight` | 1 | 3 | `/itinerary/images/chongqing-shibati.jpg` |
| `d4-s6-swap-pride` | Pride of Times 32F Cyberpunk Rooftop | 时代天骄 (新华路4号附1号 RT32) | `sight` | 2 | 2 | `/itinerary/images/chongqing-skyline-4.jpg`<br>`/itinerary/images/chongqing-skyline-2.jpg` |
| `d4-s7-swap-kaya` | Kaya Turkish Halal Restaurant | 卡亚土耳其餐厅 (英利大融城6楼) | `food` | 1 | 3 | `/itinerary/images/chengdu-halal-lamb.jpg` |
| `d4-s7-swap-pride` | Quick Halal Noodles + Pride of Times 32F | 时代天骄 (19:00–23:00) | `sight` | 1 | 3 | `/itinerary/images/chongqing-skyline-2.jpg` |
| `d5-s1-swap-beicang` | Beicang Cultural Park & Fangyuan LIVE Streetwear | 北仓文创街区 / 观音桥方圆LIVE | `shopping` | 1 | 3 | `/itinerary/images/chengdu-taikooli-2.jpg` |
| `d5-s6-swap-pride` | Pride of Times 32F Rooftop | 时代天骄 (新华路4号附1号) | `sight` | 1 | 3 | `/itinerary/images/chongqing-skyline-4.jpg` |
| `d5-s6-swap-cableway` | Yangtze River Cableway | 长江索道 | `sight` | 1 | 3 | `/itinerary/images/chongqing-skyline-3.jpg` |
| `d5-s8-swap-commune` | COMMUNE 2F Changjiahui (Top Pick) | COMMUNE幻师 (长嘉汇店2楼) | `food` | 1 | 3 | `/itinerary/images/chongqing-skyline-2.jpg` |
| `d5-s8-swap-sparkling` | Sparkling Sky Bar (Changjiahui L6) | 北纬30°重庆之眼 (长嘉汇L6) | `sight` | 1 | 3 | `/itinerary/images/chongqing-skyline-view.jpg` |
| `d5-s8-swap-yinghuadu` | Ying Hua Du Hotpot (3F) or Qingshu Chinese | 莺花渡火锅(3楼) / 情书·中餐厅 | `food` | 1 | 3 | `/itinerary/images/chongqing-hotpot-2.jpg` |
| `d5-s8-swap-nodrone` | No-Drone Backup: Xiahaoli + Pride of Times 32F | 下浩里老街 + 时代天骄 | `sight` | 1 | 3 | `/itinerary/images/chongqing-hongyadong-2.jpg` |
| `d5-s9-swap-bunker` | Underground City Bunker Hotpot | 地下之城老火锅 (吉安路临5号4号洞) | `food` | 1 | 3 | `/itinerary/images/chongqing-hotpot-3.jpg` |
| `d6-s7-swap-lamb` | Shancheng Lamb Restaurant | 山城羊肉馆 (民生路9号) | `food` | 1 | 3 | `/itinerary/images/saved-noodles-1.jpg` |
| `d6-s7-swap-kaya` | Kaya Turkish Halal | 卡亚土耳其餐厅 (英利大融城6楼) | `food` | 1 | 3 | `/itinerary/images/chengdu-halal-lamb.jpg` |
| `d7-s1-swap-sleepin` | Sleep-In: Huguang Guild Hall & Baixiangju | 湖广会馆 / 白象居 | `sight` | 1 | 3 | `/itinerary/images/chongqing-shibati.jpg` |
| `d7-s2-swap-liyan` | Liyan Baguo Palace Lunch Banquet | 华礼宴·礼宴巴国 (九龙坡红狮大道6号巴国城) | `food` | 1 | 3 | `/itinerary/images/chongqing-hotpot-2.jpg` |
| `d7-s2-swap-beicang` | Guanyinqiao Fangyuan LIVE & Beicang Streetwear | 观音桥方圆LIVE / 北仓文创街区 | `shopping` | 1 | 3 | `/itinerary/images/chengdu-taikooli-2.jpg` |
| `d7-s3-swap-skywalk` | Raffles City Crystal Skywalk | 重庆来福士探索舱 | `sight` | 1 | 3 | `/itinerary/images/chongqing-skyline-3.jpg` |
| `d7-s4-swap-bunker` | Underground City Bunker Hotpot (Early Dinner) | 地下之城老火锅 (吉安路临5号4号洞) | `food` | 1 | 3 | `/itinerary/images/chongqing-hotpot-3.jpg` |

#### Chongqing — Nearby (9 spots, 23 missing)

| ID | EN Name | ZH Name | Category | Have | Missing | Unique Images |
|---|---|---|---|---:|---:|---|
| `d4-s2-n1` | SND Concept Store (WFC) | SND (环球金融中心WFC 1-2楼) | `shopping` | 2 | 2 | `/itinerary/images/chengdu-taikooli-3.jpg`<br>`/itinerary/images/chongqing-jiefangbei.jpg` |
| `d4-s3-n1` | Baixiangju (24F No-Elevator Block) | 白象居 (白象街) | `sight` | 2 | 2 | `/itinerary/images/chongqing-jiefangbei-2.jpg`<br>`/itinerary/images/chongqing-skyline-3.jpg` |
| `d4-s5-n1` | Raffles City Crystal Skywalk | 重庆来福士探索舱 | `sight` | 2 | 2 | `/itinerary/images/chongqing-skyline-3.jpg`<br>`/itinerary/images/chongqing-skyline-2.jpg` |
| `d5-s1-n1` | Shancheng Lamb Restaurant | 山城羊肉馆 (民生路9号阳光星座2楼) | `food` | 1 | 3 | `/itinerary/images/saved-noodles-1.jpg` |
| `d5-s4-n1` | TESTBED 2 Creative Park (Eling) | 鹅岭二厂文创公园 | `shopping` | 2 | 2 | `/itinerary/images/chengdu-taikooli-3.jpg`<br>`/itinerary/images/saved-cafe-2.jpg` |
| `d5-s8-n1` | Free Viewpoints: Changjiahui 4F/6F & Clock Tower Sq | 长嘉汇4/6楼观景台 / 南滨路钟楼广场 | `sight` | 1 | 3 | `/itinerary/images/chongqing-skyline-4.jpg` |
| `d5-s8-n2` | Xiahaoli Indie Shops & Hillside Cafes | 下浩里老街买手杂货与江景咖啡 | `shopping` | 1 | 3 | `/itinerary/images/chongqing-shibati-2.jpg` |
| `d6-s7-n1` | Pride of Times 32F Rooftop Nightcap | 时代天骄 (新华路4号附1号 RT32) | `sight` | 1 | 3 | `/itinerary/images/chongqing-skyline-4.jpg` |
| `d7-s3-n1` | Huguang Guild Hall | 湖广会馆 | `sight` | 1 | 3 | `/itinerary/images/chongqing-shibati.jpg` |

#### Chongqing — Backups (7 spots, 20 missing)

| ID | EN Name | ZH Name | Category | Have | Missing | Unique Images |
|---|---|---|---|---:|---:|---|
| `d4-b1` | Beicang Cultural Park & Guanyinqiao Fangyuan LIVE | 北仓文创街区 / 观音桥方圆LIVE | `shopping` | 2 | 2 | `/itinerary/images/chengdu-taikooli-2.jpg`<br>`/itinerary/images/saved-cafe-2.jpg` |
| `d4-b2` | Kaya Turkish Restaurant (Halal Backup) | 卡亚土耳其餐厅 (英利大融城6楼) | `food` | 1 | 3 | `/itinerary/images/chengdu-halal-lamb.jpg` |
| `d5-b1` | No-Drone Plan: Pride of Times 32F + Xiahaoli Old Street | 时代天骄 / 下浩里老街 | `sight` | 1 | 3 | `/itinerary/images/chongqing-hongyadong-2.jpg` |
| `d5-b2` | Yangtze River Cableway | 长江索道 | `sight` | 1 | 3 | `/itinerary/images/chongqing-skyline-3.jpg` |
| `d6-b1` | Skip Longshuixia: Early CRH + Xiahaoli Dusk | 下浩里老街 / 十八梯 | `sight` | 1 | 3 | `/itinerary/images/chongqing-shibati.jpg` |
| `d6-b2` | Trip.com Private Car / Small-Group Van | 解放碑武隆直通车 | `activity` | 1 | 3 | `/itinerary/images/chongqing-wulong-bridges.jpg` |
| `d7-b1` | Private Airport Pickup via Shuhe Host | 束河客栈接机 | `activity` | 1 | 3 | `/itinerary/images/yunnan-shuhe-3.jpg` |

#### Chongqing — Hotels (1 spots, 1 missing)

| ID | EN Name | ZH Name | Category | Have | Missing | Unique Images |
|---|---|---|---|---:|---:|---|
| `hotel-chongqing-1` | S·island High Altitude River View Hotel | S·island高空江景酒店(重庆解放碑洪崖洞店) | `hotel` | 3 | 1 | `/itinerary/images/gen-sisland-43f.jpg`<br>`/itinerary/images/chongqing-skyline-view.jpg`<br>`/itinerary/images/chongqing-skyline-2.jpg` |

#### Chongqing — Saved (22 spots, 60 missing)

| ID | EN Name | ZH Name | Category | Have | Missing | Unique Images |
|---|---|---|---|---:|---:|---|
| `cq-spot-pride-of-times` | Pride of Times 32F Rooftop | 时代天骄 (新华路4号附1号 RT32) | `sight` | 2 | 2 | `/itinerary/images/chongqing-skyline-4.jpg`<br>`/itinerary/images/chongqing-skyline-2.jpg` |
| `cq-spot-xiahaoli` | Xiahaoli Old Street | 下浩里老街 | `sight` | 2 | 2 | `/itinerary/images/chongqing-shibati-2.jpg`<br>`/itinerary/images/chongqing-hongyadong-2.jpg` |
| `cq-spot-commune-changjiahui` | COMMUNE 2F Changjiahui | COMMUNE幻师 (长嘉汇店2楼) | `food` | 1 | 3 | `/itinerary/images/chongqing-skyline-2.jpg` |
| `cq-spot-sparkling-sky-bar` | Sparkling Sky Bar L6 | 北纬30°重庆之眼 (长嘉汇L6) | `sight` | 1 | 3 | `/itinerary/images/chongqing-skyline-view.jpg` |
| `cq-spot-yinghuadu` | Ying Hua Du Hotpot 3F | 莺花渡火锅 (长嘉汇店3楼) | `food` | 1 | 3 | `/itinerary/images/chongqing-hotpot-2.jpg` |
| `cq-spot-chongqing-zoo` | Chongqing Zoo Pandas (East Gate 2) | 重庆动物园 (东二门) | `sight` | 2 | 2 | `/itinerary/images/chengdu-panda-valley.jpg`<br>`/itinerary/images/chengdu-red-panda.jpg` |
| `cq-spot-huangjueping` | Huangjueping Graffiti Street | 黄桷坪涂鸦艺术街 | `sight` | 1 | 3 | `/itinerary/images/saved-park-1.jpg` |
| `cq-spot-jiaotong-tea` | Jiaotong Teahouse | 交通茶馆 | `cafe` | 1 | 3 | `/itinerary/images/chengdu-heming-tea.jpg` |
| `cq-spot-junge-bookstore` | Jun Ge Bunker Bookstore | 军哥书屋 | `shopping` | 1 | 3 | `/itinerary/images/chengdu-zhongshuge.jpg` |
| `cq-spot-huguang` | Huguang Guild Hall | 湖广会馆 | `sight` | 1 | 3 | `/itinerary/images/chongqing-shibati.jpg` |
| `cq-spot-shancheng-lane` | Shancheng Lane Cliff Walk | 山城巷 | `sight` | 2 | 2 | `/itinerary/images/chongqing-shibati-2.jpg`<br>`/itinerary/images/chongqing-shibati.jpg` |
| `cq-spot-baixiangju` | Baixiangju 24F Skybridge Building | 白象居 | `sight` | 1 | 3 | `/itinerary/images/chongqing-jiefangbei-2.jpg` |
| `cq-spot-capybara-house` | Capybara House (Huixing Rd) | 卡皮巴拉之家 (汇星路2号) | `cafe` | 1 | 3 | `/itinerary/images/saved-cafe-2.jpg` |
| `cq-spot-the-ring` | The Ring Indoor Forest Mall | 重庆光环购物公园 | `shopping` | 1 | 3 | `/itinerary/images/chengdu-taikooli-3.jpg` |
| `cq-spot-raffles-skywalk` | Raffles City Crystal Skywalk | 重庆来福士探索舱 | `sight` | 1 | 3 | `/itinerary/images/chongqing-skyline-3.jpg` |
| `cq-spot-liyan-baguo` | Liyan Baguo Palace Banquet | 华礼宴·礼宴巴国 | `food` | 1 | 3 | `/itinerary/images/chongqing-hotpot-2.jpg` |
| `cq-spot-shancheng-lamb` | Shancheng Lamb Restaurant | 山城羊肉馆 (民生路9号阳光星座2楼) | `food` | 1 | 3 | `/itinerary/images/saved-noodles-1.jpg` |
| `cq-spot-bunker-hotpot` | Underground City Bunker Hotpot | 地下之城老火锅 (吉安路临5号4号洞) | `food` | 1 | 3 | `/itinerary/images/chongqing-hotpot-3.jpg` |
| `cq-spot-snd-wfc` | SND Concept Store (WFC) | SND (重庆环球金融中心1-2楼) | `shopping` | 2 | 2 | `/itinerary/images/chongqing-jiefangbei.jpg`<br>`/itinerary/images/chengdu-taikooli-3.jpg` |
| `cq-spot-daijia-vintage` | Daijia Alley & 3RE CLOSET Vintage | 戴家巷 / 3RE CLOSET古着 | `shopping` | 1 | 3 | `/itinerary/images/chongqing-hongyadong-3.jpg` |
| `cq-spot-beicang-fangyuan` | Beicang Cultural Park & Fangyuan LIVE | 北仓文创街区 / 观音桥方圆LIVE | `shopping` | 2 | 2 | `/itinerary/images/chengdu-taikooli-2.jpg`<br>`/itinerary/images/saved-cafe-2.jpg` |
| `cq-spot-testbed2` | TESTBED 2 Creative Park (Eling) | 鹅岭二厂文创公园 | `shopping` | 1 | 3 | `/itinerary/images/chongqing-liziba-2.jpg` |

## Section 3: External URLs, Broken/Missing Paths & Resolution Check

### 3.1 External Hotlinked Image URLs

- **Count:** **0**
- Every image referenced across all 168 Chengdu/Chongqing spots (and region hero galleries) is a local path under `/itinerary/images/`.
- Confirmed zero non-YouTube/TikTok HTTP URLs in `src/data/chinaItineraryData.ts`, and zero non-social HTTP URLs in `src/data/savedReelsPlaces.json` (only `sourceUrl` links to Instagram/TikTok/YouTube/Xiaohongshu and `videoPreviews` links).

### 3.2 Missing / Broken Files & Case Sensitivity

- **Count:** **0**
- All **84** distinct referenced local files exist under `c:\xampp\htdocs\portfolio-dashboard\public\itinerary\images\`, match exact filename casing, and decode cleanly as JPEG via Pillow.

### 3.3 Images Under 600px Wide

- **Count:** **0**
- Every referenced file has width ≥ `771px` (and up to `1280px`).
- **Smallest widths (for reference, all pass `>= 600px` wide):**

| Path | Dimensions (W × H) | File Size | Format |
|---|---|---:|---|
| `/itinerary/images/fix-ciqikou-oldtown.jpg` | 771 × 755 | 113.5 KB | JPEG |
| `/itinerary/images/saved-bakery-1.jpg` | 800 × 600 | 53.0 KB | JPEG |
| `/itinerary/images/chengdu-dujiangyan-bridge.jpg` | 800 × 600 | 54.7 KB | JPEG |
| `/itinerary/images/chongqing-wulong-bridges.jpg` | 900 × 596 | 422.4 KB | JPEG |
| `/itinerary/images/spot-chuan-na-1.jpg` | 900 × 995 | 137.6 KB | JPEG |

- **Notable secondary quality observations (do NOT count as `< 600px` wide):**
  - **3 images under 600px *tall* (ultra-wide aspect ratios):**
    - `/itinerary/images/chengdu-global-centre.jpg` — **1280 × 512** (176.8 KB, ratio 2.50:1)
    - `/itinerary/images/chengdu-dujiangyan-2.jpg` — **1280 × 539** (182.7 KB, ratio 2.37:1)
    - `/itinerary/images/chongqing-wulong-bridges.jpg` — **900 × 596** (422.4 KB, ratio 1.51:1)
  - **Heavy JPEG payloads (convert to WebP in Step 2):** All 84 referenced files total **32.29 MiB**; largest is `/itinerary/images/chengdu-zhongshuge-2.jpg` (`1179 × 1559`, **2,656.9 KiB** / 2.59 MiB). All **7** `gen-*.jpg` files referenced by CD/CQ are `1248 × 832` (656.7–873.7 KiB each): `gen-1949-theatre.jpg`, `gen-deyi-world.jpg`, `gen-hongdingyan.jpg`, `gen-kaiman-51f.jpg`, `gen-regular-courtyard.jpg`, `gen-sisland-43f.jpg`, `gen-wadingding-cafe.jpg`.
  - **Unreferenced files inside `public/itinerary/images/`:** 124 total `.jpg` files live in `public/itinerary/images/` (flat directory, no subfolders). **16** are not referenced by `chinaItineraryData.ts` or `savedReelsPlaces.json` (10 of those are still referenced by legacy `src/data/itineraryData.ts` or `src/data/savedReelsPlaces.ts`; 6 appear unreferenced in `src/`: `fix-chengdu-global.jpg`, `spot-bake-no-title-1.jpg`, `spot-bake-no-title-2.jpg`, `yunnan-dali-erhai.jpg`, `yunnan-dali-erhai-2.jpg`, `yunnan-dali-oldtown.jpg`).

## Section 4: Recommended Target Folder Layout & Step 2 Scope

Target convention (replacing the current flat `public/itinerary/images/*.jpg` folder gradually without breaking Yunnan/legacy references in `src/data/itineraryData.ts` or `bookByDeadlines`):

```text
public/images/itinerary/
  chengdu/
    {slug}/
      01.webp   # Hero shot (landscape ~1280×853 preferred, ≥ 800px wide)
      02.webp
      03.webp
      04.webp
  chongqing/
    {slug}/
      01.webp
      02.webp
      03.webp
      04.webp
```

Example slug paths (one canonical folder per physical venue so duplicate entries share the same venue's 4 real photos cleanly instead of fetching duplicates):

- `public/images/itinerary/chengdu/kaiman-top-floor-hotel/01.webp .. 04.webp`
- `public/images/itinerary/chengdu/laochengdu-sanyang-noodles/01.webp .. 04.webp`
- `public/images/itinerary/chengdu/regular-dayuan/01.webp .. 04.webp`
- `public/images/itinerary/chongqing/s-island-high-altitude-hotel/01.webp .. 04.webp`
- `public/images/itinerary/chongqing/chongqing-zoo-pandas/01.webp .. 04.webp`
- `public/images/itinerary/chongqing/raffles-city-crystal-skywalk/01.webp .. 04.webp`
- `public/images/itinerary/chongqing/underground-city-bunker-hotpot/01.webp .. 04.webp`

### Rough Count of Spots & Images Needed for Step 2

| Scope | Chengdu | Chongqing | Total | Images @ 4/spot |
|---|---:|---:|---:|---:|
| **Raw entry slots (all audited entries)** | 79 | 89 | 168 | 672 slots (397 missing beyond current 275; 55 of 84 current files are reused across spots) |
| **Excluding 6 pure transit utility steps** (`d1-s1`, `d4-s1`, `d6-s1`, `d6-s2`, `d6-s6`, `d7-s5`) | 78 | 84 | 162 | 648 slots |
| **Rough canonical physical venues** *(deduped by base Chinese name within city, excl. 6 pure transit steps; manual review recommended for combined multi-stop titles like `A / B / C`)* | ~70 | ~58 | ~128 | **~512** unique WebP files |

### Practical Notes Before Step 2 Sourcing

- **Keep existing `public/itinerary/images/` intact until all references are migrated** — Yunnan days (D8–D12) and `bookByDeadlines` in `chinaItineraryData.ts` still point to 15 of the 84 CD/CQ files, and legacy `src/data/itineraryData.ts` / `src/data/savedReelsPlaces.ts` also reference files in this folder (including 10 of the 16 files unused by `chinaItineraryData.ts` / `savedReelsPlaces.json`).
- **Separate combined multi-venue steps before fetching:** several Itinerary steps combine 2–3 distinct places in one card (e.g., `d4-s2` hotel + xiaomian, `d4-s5` art museum + Daijia Alley + SND, `d5-s8` Xiaohaoli + drone show, `d7-s3` Shancheng Lamb + Baixiangju + luggage pickup). Decide whether each combo card pulls 1–2 shots per sub-venue into the 4-image carousel.
- **Same-venue deduplication avoids redundant fetches:** 14 exact Chinese-name groups (and additional near-matches like `Kaiman`, `S·island`, `Shancheng Lamb`, `Liziba`, `Bunker Hotpot`, `Beicang / Fangyuan LIVE`, `Pride of Times`, `Huguang Guild Hall`, `Raffles Skywalk`, `TESTBED 2`, `Chongqing Zoo`) appear in both Itinerary/Swaps/Nearby/Backups and `savedReelsPlaces.json`. Fetch **1 canonical folder (`01.webp .. 04.webp`)** per venue and point all matching entries to it.
- **Audit existing 84 `.jpg` files for reuse vs replacement:** the 7 `gen-*.jpg` assets are synthetic/generated placeholder visuals (not real venue photography), and `chengdu-taikooli-2.jpg` / `-3.jpg` / `chengdu-halal-lamb.jpg` are reused 11–13× each across unrelated shops and restaurants. Budget Step 2 to replace all generic/reused slots with venue-specific WebP photos.
- **Licencing / `docs/ASSETS.md`:** remember to record licence/source metadata for every new image added in Step 2 per repository rules (`GEMINI.md` §3).
