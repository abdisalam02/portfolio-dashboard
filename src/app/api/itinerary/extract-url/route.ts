import { NextRequest, NextResponse } from "next/server";
import {
  getFallbackImagesForSavedPlace,
  type SavedPlaceCategory,
  type SavedPlaceRegion,
  type SavedReelPlace,
  type SavedSourcePlatform,
} from "@/data/savedReelsPlaces";

interface ExtractRequestBody {
  url?: string;
  captionHint?: string;
  regionHint?: SavedPlaceRegion | "auto";
  deepScrape?: boolean;
}

interface ScrapedSocialContext {
  platform: SavedSourcePlatform;
  sourceUrl: string;
  text: string;
  author?: string;
  thumbnail?: string;
  scrapeSource: string;
}

interface GeminiPlaceDraft {
  name?: string;
  chineseName?: string;
  regionId?: string;
  category?: string;
  neighborhood?: string;
  note?: string;
  bestTime?: string;
  estCost?: string;
  transitTip?: string;
  halalHint?: boolean;
  approxLng?: number;
  approxLat?: number;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 20;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

const FREE_GEMINI_MODELS = [
  "gemini-flash-lite-latest",
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-flash-latest",
];

const REGION_BOUNDS: Record<
  SavedPlaceRegion,
  {
    lng: [number, number];
    lat: [number, number];
    fallback: [number, number];
    cityQuerySuffix: string;
  }
> = {
  chengdu: {
    lng: [103.3, 104.8],
    lat: [30.1, 31.4],
    fallback: [104.072, 30.658],
    cityQuerySuffix: "Chengdu Sichuan China",
  },
  chongqing: {
    lng: [106.1, 108.3],
    lat: [29.0, 30.1],
    fallback: [106.577, 29.558],
    cityQuerySuffix: "Chongqing China",
  },
  yunnan: {
    lng: [99.8, 103.3],
    lat: [24.7, 27.6],
    fallback: [100.22, 26.905],
    cityQuerySuffix: "Yunnan China",
  },
  thailand: {
    lng: [98.0, 101.0],
    lat: [7.5, 14.0],
    fallback: [98.91, 8.08],
    cityQuerySuffix: "Krabi Phuket Thailand",
  },
};

function checkRateLimit(req: NextRequest): boolean {
  const fwd = req.headers.get("x-forwarded-for") || "";
  const ip = fwd.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "local";
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || entry.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX) return false;
  entry.count += 1;
  return true;
}

function isSafePublicHttpUrl(raw: string): URL | null {
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "::1" ||
      host.endsWith(".local") ||
      host.startsWith("127.") ||
      host.startsWith("10.") ||
      host.startsWith("192.168.") ||
      host.startsWith("169.254.") ||
      host === "0.0.0.0" ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function detectPlatform(url: URL | null): SavedSourcePlatform {
  if (!url) return "manual";
  const h = url.hostname.toLowerCase();
  if (h.includes("tiktok.com")) return "tiktok";
  if (h.includes("instagram.com") || h.includes("instagr.am")) return "instagram";
  return "web";
}

function decodeHtml(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) =>
      String.fromCharCode(Number.parseInt(hex, 16))
    )
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number.parseInt(dec, 10)));
}

function extractMetaTag(html: string, names: string[]): string {
  for (const name of names) {
    const reA = new RegExp(
      `<meta[^>]+(?:property|name)=["']${name}["'][^>]+content=["']([^"']+)["']`,
      "i"
    );
    const reB = new RegExp(
      `<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${name}["']`,
      "i"
    );
    const m = html.match(reA) || html.match(reB);
    if (m?.[1]) return decodeHtml(m[1]).trim();
  }
  return "";
}

async function fetchWithTimeout(
  input: string,
  init: RequestInit,
  timeoutMs: number
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

const DESKTOP_CHROME_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36";

function isShortlinkUrl(u: URL): boolean {
  const h = u.hostname.toLowerCase();
  return (
    h === "vm.tiktok.com" ||
    h === "vt.tiktok.com" ||
    h === "t.tiktok.com" ||
    h === "m.tiktok.com" ||
    u.pathname.startsWith("/t/")
  );
}

async function resolveRedirectUrl(inputUrl: URL): Promise<URL> {
  if (!isShortlinkUrl(inputUrl)) return inputUrl;
  try {
    const res = await fetchWithTimeout(
      inputUrl.toString(),
      {
        headers: {
          "User-Agent": DESKTOP_CHROME_UA,
          "Accept-Language": "en-US,en;q=0.9",
        },
        redirect: "follow",
      },
      6000
    );
    if (res.url) {
      const checked = isSafePublicHttpUrl(res.url);
      if (checked) return checked;
    }
  } catch {
    // Keep original URL on redirect timeout
  }
  return inputUrl;
}

function normalizeTikTokOEmbedUrl(raw: string): string {
  return raw.replace(/\/photo\/(\d+)/i, "/video/$1");
}

function cleanWebVttText(vtt: string): string {
  const lines = vtt
    .replace(/\r/g, "")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => {
      if (!line) return false;
      if (line === "WEBVTT" || /^NOTE\b/i.test(line)) return false;
      if (/^\d+$/.test(line)) return false;
      if (/^\d{2}:\d{2}[:.]\d{2,3}\s*-->/.test(line)) return false;
      return true;
    })
    .map((line) => line.replace(/<[^>]+>/g, "").trim())
    .filter(Boolean);

  const unique: string[] = [];
  for (const line of lines) {
    if (unique[unique.length - 1] !== line) unique.push(line);
  }
  return unique.join(" ").slice(0, 1200);
}

interface TikTokItemStruct {
  desc?: string;
  locationCreated?: string;
  suggestedWords?: string[];
  author?: { uniqueId?: string; nickname?: string };
  poi?: { name?: string; address?: string; city?: string; country?: string };
  contents?: Array<{ desc?: string }>;
  imagePost?: { title?: string };
  stickersOnItem?: Array<{ stickerText?: string[] }>;
  video?: {
    subtitleInfos?: Array<{
      LanguageCodeName?: string;
      Format?: string;
      Url?: string;
    }>;
  };
}

async function scrapeTikTokOEmbed(
  targetUrl: string
): Promise<Partial<ScrapedSocialContext> | null> {
  try {
    const normalized = normalizeTikTokOEmbedUrl(targetUrl);
    const res = await fetchWithTimeout(
      `https://www.tiktok.com/oembed?url=${encodeURIComponent(normalized)}`,
      { headers: { Accept: "application/json" } },
      6000
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      title?: string;
      author_name?: string;
      thumbnail_url?: string;
    };
    if (!data?.title) return null;
    return {
      text: data.title.trim(),
      author: data.author_name?.trim(),
      thumbnail: data.thumbnail_url?.trim(),
      scrapeSource: "tiktok-oembed-free",
    };
  } catch {
    return null;
  }
}

async function scrapeTikTokUniversalData(
  targetUrl: string
): Promise<Partial<ScrapedSocialContext> | null> {
  try {
    const res = await fetchWithTimeout(
      targetUrl,
      {
        headers: {
          "User-Agent": DESKTOP_CHROME_UA,
          Accept: "text/html,application/xhtml+xml",
          "Accept-Language": "en-US,en;q=0.9",
        },
        redirect: "follow",
      },
      8000
    );
    if (!res.ok) return null;
    const html = await res.text();
    const match = html.match(
      /<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>([\s\S]*?)<\/script>/
    );
    if (!match?.[1]) return null;

    const parsed = JSON.parse(match[1]) as {
      __DEFAULT_SCOPE__?: Record<
        string,
        { itemInfo?: { itemStruct?: TikTokItemStruct } }
      >;
    };
    const scope = parsed.__DEFAULT_SCOPE__ || {};
    const detail =
      scope["webapp.video-detail"] || scope["webapp.reflow.video.detail"];
    const item = detail?.itemInfo?.itemStruct;
    if (!item) return null;

    const chunks: string[] = [];
    const seen = new Set<string>();
    const pushUnique = (val?: string, prefix = "") => {
      const cleaned = (val || "").trim();
      if (!cleaned || seen.has(cleaned)) return;
      seen.add(cleaned);
      chunks.push(prefix ? `${prefix}${cleaned}` : cleaned);
    };

    pushUnique(item.desc);
    pushUnique(item.imagePost?.title, "Carousel title: ");
    if (Array.isArray(item.contents)) {
      for (const c of item.contents) {
        pushUnique(c?.desc);
      }
    }

    if (item.poi?.name || item.poi?.address || item.poi?.city) {
      const poiParts = [
        item.poi.name,
        item.poi.address,
        item.poi.city,
        item.poi.country,
      ]
        .filter(Boolean)
        .join(", ");
      pushUnique(poiParts, "POI Location: ");
    }

    if (Array.isArray(item.stickersOnItem)) {
      const stickerLines: string[] = [];
      for (const st of item.stickersOnItem) {
        if (Array.isArray(st?.stickerText)) {
          for (const t of st.stickerText) {
            if (typeof t === "string" && t.trim()) stickerLines.push(t.trim());
          }
        }
      }
      if (stickerLines.length > 0) {
        pushUnique(stickerLines.join(" | "), "On-screen text: ");
      }
    }

    if (Array.isArray(item.suggestedWords) && item.suggestedWords.length > 0) {
      pushUnique(item.suggestedWords.slice(0, 8).join(", "), "Keywords: ");
    }

    const subs = Array.isArray(item.video?.subtitleInfos)
      ? item.video.subtitleInfos
      : [];
    const preferredSub =
      subs.find((s) => s.Url && /^en/i.test(s.LanguageCodeName || "")) ||
      subs.find((s) => s.Url && /cmn|zh/i.test(s.LanguageCodeName || "")) ||
      subs.find((s) => Boolean(s.Url));

    if (preferredSub?.Url && isSafePublicHttpUrl(preferredSub.Url)) {
      try {
        const subRes = await fetchWithTimeout(
          preferredSub.Url,
          { headers: { "User-Agent": DESKTOP_CHROME_UA } },
          4500
        );
        if (subRes.ok) {
          const vtt = await subRes.text();
          const transcript = cleanWebVttText(vtt);
          if (transcript) pushUnique(transcript, "Spoken transcript: ");
        }
      } catch {
        // Subtitle fetch is best-effort
      }
    }

    const combined = chunks.join("\n").trim();
    if (!combined) return null;

    return {
      text: combined.slice(0, 3500),
      author: item.author?.uniqueId?.trim() || item.author?.nickname?.trim(),
      scrapeSource: "tiktok-page-data-free",
    };
  } catch {
    return null;
  }
}

async function scrapeHtmlMeta(
  targetUrl: string
): Promise<Partial<ScrapedSocialContext> | null> {
  try {
    const isInstagram = /instagram\.com|instagr\.am/i.test(targetUrl);
    const res = await fetchWithTimeout(
      targetUrl,
      {
        headers: {
          "User-Agent": isInstagram
            ? "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)"
            : DESKTOP_CHROME_UA,
          Accept: "text/html,application/xhtml+xml",
        },
        redirect: "follow",
      },
      5500
    );
    if (!res.ok) return null;
    const html = await res.text();
    const ogTitle = extractMetaTag(html, ["og:title", "twitter:title"]);
    const ogDesc = extractMetaTag(html, [
      "og:description",
      "description",
      "twitter:description",
    ]);
    const ogImage = extractMetaTag(html, ["og:image", "twitter:image"]);
    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    const pageTitle = titleMatch?.[1] ? decodeHtml(titleMatch[1]).trim() : "";

    const combined = [ogTitle, ogDesc, pageTitle]
      .filter(Boolean)
      .filter((v, idx, arr) => arr.indexOf(v) === idx)
      .join(" | ");

    if (
      !combined ||
      /login|sign up|create an account|make your day|^tiktok\s*[-–—|]|^instagram$/i.test(
        combined
      )
    ) {
      return null;
    }

    return {
      text: combined.slice(0, 2500),
      thumbnail: ogImage || undefined,
      scrapeSource: "html-meta-free",
    };
  } catch {
    return null;
  }
}

async function scrapeViaApify(
  platform: SavedSourcePlatform,
  targetUrl: string
): Promise<Partial<ScrapedSocialContext> | null> {
  const token = process.env.APIFY_API_TOKEN;
  if (!token || (platform !== "tiktok" && platform !== "instagram")) {
    return null;
  }

  const actor =
    platform === "instagram"
      ? "apify~instagram-scraper"
      : "clockworks~free-tiktok-scraper";

  const payload =
    platform === "instagram"
      ? { directUrls: [targetUrl], resultsLimit: 1, resultsType: "posts" }
      : { postURLs: [targetUrl], resultsPerPage: 1 };

  try {
    const res = await fetchWithTimeout(
      `https://api.apify.com/v2/acts/${actor}/run-sync-get-dataset-items?token=${encodeURIComponent(
        token
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
      35000
    );
    if (!res.ok) return null;
    const items = (await res.json()) as Record<string, unknown>[];
    const item = Array.isArray(items) ? items[0] : null;
    if (!item) return null;

    const parts = [
      typeof item.caption === "string" ? item.caption : "",
      typeof item.text === "string" ? item.text : "",
      typeof item.title === "string" ? item.title : "",
      typeof item.locationName === "string" ? `Location: ${item.locationName}` : "",
      typeof item.subtitles === "string" ? item.subtitles : "",
      typeof item.transcript === "string" ? item.transcript : "",
    ].filter(Boolean);

    const joined = parts.join("\n").trim();
    if (!joined) return null;

    const author =
      typeof item.ownerUsername === "string"
        ? item.ownerUsername
        : typeof item.authorMeta === "object" &&
          item.authorMeta !== null &&
          typeof (item.authorMeta as { name?: unknown }).name === "string"
        ? ((item.authorMeta as { name: string }).name as string)
        : undefined;

    const thumb =
      typeof item.displayUrl === "string"
        ? item.displayUrl
        : typeof item.thumbnailUrl === "string"
        ? item.thumbnailUrl
        : undefined;

    return {
      text: joined.slice(0, 3500),
      author,
      thumbnail: thumb,
      scrapeSource: `apify-${platform}`,
    };
  } catch {
    return null;
  }
}

function normalizeRegion(
  raw: string | undefined,
  hint: SavedPlaceRegion | "auto",
  explicitContext = ""
): SavedPlaceRegion {
  const ctx = explicitContext.toLowerCase();
  if (ctx.includes("chengdu") || ctx.includes("成都")) return "chengdu";
  if (ctx.includes("chongqing") || ctx.includes("重庆")) return "chongqing";
  if (
    ctx.includes("yunnan") ||
    ctx.includes("lijiang") ||
    ctx.includes("kunming") ||
    ctx.includes("dali") ||
    ctx.includes("丽江") ||
    ctx.includes("昆明") ||
    ctx.includes("云南")
  ) {
    return "yunnan";
  }
  if (
    ctx.includes("thailand") ||
    ctx.includes("krabi") ||
    ctx.includes("phuket")
  ) {
    return "thailand";
  }

  if (hint !== "auto") return hint;
  const v = (raw || "").toLowerCase();
  if (v.includes("chengdu")) return "chengdu";
  if (v.includes("chongqing")) return "chongqing";
  if (
    v.includes("yunnan") ||
    v.includes("lijiang") ||
    v.includes("kunming") ||
    v.includes("dali")
  ) {
    return "yunnan";
  }
  if (v.includes("thailand") || v.includes("krabi") || v.includes("phuket")) {
    return "thailand";
  }
  return "chengdu";
}

function normalizeCategory(raw: string | undefined): SavedPlaceCategory {
  const v = (raw || "").toLowerCase();
  if (v.includes("cafe") || v.includes("coffee") || v.includes("tea")) return "cafe";
  if (
    v.includes("food") ||
    v.includes("restaurant") ||
    v.includes("hotpot") ||
    v.includes("noodle")
  ) {
    return "food";
  }
  if (
    v.includes("activity") ||
    v.includes("bar") ||
    v.includes("spa") ||
    v.includes("experience")
  ) {
    return "activity";
  }
  if (v.includes("shop") || v.includes("market") || v.includes("mall")) {
    return "shopping";
  }
  if (
    v.includes("sight") ||
    v.includes("view") ||
    v.includes("temple") ||
    v.includes("park")
  ) {
    return "sight";
  }
  return "other";
}

function isInRegionBounds(
  coords: [number, number],
  regionId: SavedPlaceRegion
): boolean {
  const b = REGION_BOUNDS[regionId];
  return (
    coords[0] >= b.lng[0] &&
    coords[0] <= b.lng[1] &&
    coords[1] >= b.lat[0] &&
    coords[1] <= b.lat[1]
  );
}

async function geocodePlace(
  name: string,
  chineseName: string,
  neighborhood: string,
  regionId: SavedPlaceRegion,
  approxLng?: number,
  approxLat?: number
): Promise<[number, number]> {
  const bounds = REGION_BOUNDS[regionId];
  const queries = [
    chineseName ? `${chineseName} ${bounds.cityQuerySuffix}` : "",
    `${name} ${neighborhood} ${bounds.cityQuerySuffix}`.trim(),
    `${name} ${bounds.cityQuerySuffix}`,
  ].filter(Boolean);

  const maptilerKey =
    process.env.NEXT_PUBLIC_MAPTILER_KEY || process.env.NEXT_PUBLIC_MAPLIBRE_KEY;

  // 1. MapTiler Geocoding if configured
  if (maptilerKey) {
    for (const q of queries) {
      try {
        const res = await fetchWithTimeout(
          `https://api.maptiler.com/geocoding/${encodeURIComponent(
            q
          )}.json?key=${encodeURIComponent(maptilerKey)}&limit=1`,
          {},
          4500
        );
        if (res.ok) {
          const data = (await res.json()) as {
            features?: { center?: [number, number] }[];
          };
          const center = data?.features?.[0]?.center;
          if (
            Array.isArray(center) &&
            center.length === 2 &&
            isInRegionBounds(center, regionId)
          ) {
            return center;
          }
        }
      } catch {
        // Try next query
      }
    }
  }

  // 2. Free OpenStreetMap Nominatim fallback
  for (const q of queries) {
    try {
      const res = await fetchWithTimeout(
        `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(
          q
        )}`,
        {
          headers: {
            "User-Agent": "agure-space-itinerary/1.0 (https://agure.space)",
          },
        },
        4500
      );
      if (res.ok) {
        const rows = (await res.json()) as { lon?: string; lat?: string }[];
        const row = rows?.[0];
        if (row?.lon && row?.lat) {
          const candidate: [number, number] = [
            Number.parseFloat(row.lon),
            Number.parseFloat(row.lat),
          ];
          if (
            Number.isFinite(candidate[0]) &&
            Number.isFinite(candidate[1]) &&
            isInRegionBounds(candidate, regionId)
          ) {
            return candidate;
          }
        }
      }
    } catch {
      // Try next query
    }
  }

  // 3. Optional Google Places Text Search if key exists
  const googlePlacesKey = process.env.GOOGLE_PLACES_API_KEY;
  if (googlePlacesKey && queries[0]) {
    try {
      const res = await fetchWithTimeout(
        "https://places.googleapis.com/v1/places:searchText",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": googlePlacesKey,
            "X-Goog-FieldMask": "places.location",
          },
          body: JSON.stringify({ textQuery: queries[0] }),
        },
        5000
      );
      if (res.ok) {
        const data = (await res.json()) as {
          places?: { location?: { longitude?: number; latitude?: number } }[];
        };
        const loc = data?.places?.[0]?.location;
        if (
          typeof loc?.longitude === "number" &&
          typeof loc?.latitude === "number"
        ) {
          const candidate: [number, number] = [loc.longitude, loc.latitude];
          if (isInRegionBounds(candidate, regionId)) {
            return candidate;
          }
        }
      }
    } catch {
      // Ignore fallback error
    }
  }

  // 4. Gemini estimate if in bounds, otherwise city center fallback
  if (
    typeof approxLng === "number" &&
    typeof approxLat === "number" &&
    isInRegionBounds([approxLng, approxLat], regionId)
  ) {
    return [approxLng, approxLat];
  }

  return bounds.fallback;
}

async function extractPlacesWithFreeGemini(
  combinedText: string,
  regionHint: SavedPlaceRegion | "auto"
): Promise<{ modelUsed: string; drafts: GeminiPlaceDraft[] }> {
  const apiKey =
    process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in environment variables.");
  }

  const prompt = `Extract specific travel places (cafes, restaurants, sights, activities, shops, neighborhoods) from this TikTok or Instagram Reel text.

Region hint: ${regionHint === "auto" ? "Detect automatically from text (chengdu, chongqing, yunnan, or thailand)" : regionHint}

Return JSON with this exact shape:
{
  "places": [
    {
      "name": "Short English place name",
      "chineseName": "Exact Chinese name if in China (or English name if Thailand)",
      "regionId": "chengdu | chongqing | yunnan | thailand",
      "category": "cafe | food | activity | sight | shopping | other",
      "neighborhood": "District or area name",
      "note": "One crisp practical sentence (max 22 words) on what makes it worth visiting",
      "bestTime": "Short suggested visit window e.g. 14:00-17:30",
      "estCost": "Rough estimate e.g. ~¥35-60 or Free",
      "transitTip": "Closest metro station or DiDi note",
      "halalHint": false,
      "approxLng": 104.07,
      "approxLat": 30.65
    }
  ]
}

Rules:
- Only output real named places or clear specific spots found in the text.
- Avoid generic filler words and keep notes direct and concise.
- Text to analyze:
${combinedText.slice(0, 3500)}`;

  let lastError = "Gemini request failed.";

  for (const model of FREE_GEMINI_MODELS) {
    try {
      const res = await fetchWithTimeout(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
          apiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseMimeType: "application/json",
              temperature: 0.2,
              maxOutputTokens: 2048,
            },
          }),
        },
        15000
      );

      if (!res.ok) {
        const errBody = await res.text().catch(() => "");
        lastError = `Gemini ${model} returned ${res.status} ${errBody.slice(0, 120)}`;
        continue;
      }

      const data = (await res.json()) as {
        candidates?: {
          content?: { parts?: { text?: string; thought?: boolean }[] };
        }[];
      };
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const rawText = parts
        .filter((p) => typeof p.text === "string" && !p.thought)
        .map((p) => p.text)
        .join("")
        .trim();
      if (!rawText) continue;

      const cleanedJson = rawText
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/i, "")
        .trim();
      const parsed = JSON.parse(cleanedJson) as { places?: GeminiPlaceDraft[] };
      if (Array.isArray(parsed?.places)) {
        return { modelUsed: model, drafts: parsed.places };
      }
    } catch (err) {
      lastError = err instanceof Error ? err.message : "Gemini timeout";
    }
  }

  throw new Error(lastError);
}

export async function POST(req: NextRequest) {
  if (!checkRateLimit(req)) {
    return NextResponse.json(
      { ok: false, error: "Rate limit exceeded. Wait a few minutes before extracting again." },
      { status: 429 }
    );
  }

  let body: ExtractRequestBody;
  try {
    body = (await req.json()) as ExtractRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const rawUrl = (body.url || "").trim();
  const captionHint = (body.captionHint || "").trim();
  const regionHint = body.regionHint || "auto";
  const deepScrape = Boolean(body.deepScrape);

  let validUrl: URL | null = null;
  if (rawUrl) {
    validUrl = isSafePublicHttpUrl(rawUrl);
    if (!validUrl) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid public http(s) TikTok or Instagram URL." },
        { status: 400 }
      );
    }
  }

  if (!validUrl && captionHint.length < 4) {
    return NextResponse.json(
      { ok: false, error: "Paste a TikTok / Reel URL or type a place caption." },
      { status: 400 }
    );
  }

  const workingUrl = validUrl ? await resolveRedirectUrl(validUrl) : null;
  const platform = detectPlatform(workingUrl || validUrl);
  const targetUrlStr = (workingUrl || validUrl)?.toString() || "";
  let scraped: Partial<ScrapedSocialContext> | null = null;

  if (targetUrlStr) {
    if (platform === "tiktok") {
      const [pageData, oembed] = await Promise.all([
        scrapeTikTokUniversalData(targetUrlStr),
        scrapeTikTokOEmbed(targetUrlStr),
      ]);
      if (pageData && oembed) {
        const mergedText = [pageData.text || "", oembed.text || ""]
          .filter(Boolean)
          .filter((v, idx, arr) => arr.indexOf(v) === idx)
          .join("\n")
          .slice(0, 3500);
        scraped = {
          ...oembed,
          ...pageData,
          text: mergedText,
          author: pageData.author || oembed.author,
          scrapeSource: "tiktok-page-data-free",
        };
      } else {
        scraped = pageData || oembed;
      }
    }

    if (!scraped || (scraped.text || "").length < 25) {
      const metaFallback = await scrapeHtmlMeta(targetUrlStr);
      if (
        metaFallback?.text &&
        (!scraped?.text || metaFallback.text.length > scraped.text.length)
      ) {
        scraped = { ...scraped, ...metaFallback };
      }
    }

    if (
      process.env.APIFY_API_TOKEN &&
      (deepScrape || !scraped?.text || scraped.text.length < 25)
    ) {
      const apifyResult = await scrapeViaApify(platform, targetUrlStr);
      if (apifyResult?.text) {
        scraped = apifyResult;
      }
    }
  }

  let combinedText = [scraped?.text || "", captionHint]
    .filter(Boolean)
    .join("\n")
    .trim();

  if (!combinedText) {
    return NextResponse.json(
      {
        ok: false,
        needsCaption: true,
        error:
          "Could not read text from this link directly. Paste the Reel or TikTok caption in the notes box and try again.",
      },
      { status: 422 }
    );
  }

  try {
    let { modelUsed, drafts } = await extractPlacesWithFreeGemini(
      combinedText,
      regionHint
    );

    if (
      drafts.length === 0 &&
      targetUrlStr &&
      process.env.APIFY_API_TOKEN &&
      !scraped?.scrapeSource?.startsWith("apify-")
    ) {
      const apifyRetry = await scrapeViaApify(platform, targetUrlStr);
      if (apifyRetry?.text) {
        scraped = apifyRetry;
        combinedText = [apifyRetry.text, captionHint]
          .filter(Boolean)
          .join("\n")
          .trim();
        const retryResult = await extractPlacesWithFreeGemini(
          combinedText,
          regionHint
        );
        modelUsed = retryResult.modelUsed;
        drafts = retryResult.drafts;
      }
    }

    if (drafts.length === 0) {
      const tikTokMsg =
        platform === "tiktok"
          ? "No concrete place names were found in the TikTok caption, POI tag, or auto-captions (this video may show place names only inside burned-in video frames). Paste the spot name in the optional caption box and retry."
          : "No concrete place names were found in the text. Add the spot name in the caption box and retry.";
      return NextResponse.json(
        {
          ok: false,
          needsCaption: true,
          error: tikTokMsg,
        },
        { status: 422 }
      );
    }

    const nowIso = new Date().toISOString();
    const places: SavedReelPlace[] = [];

    for (let i = 0; i < Math.min(8, drafts.length); i++) {
      const draft = drafts[i];
      const name = (draft.name || "").trim();
      if (!name) continue;
      const chineseName = (draft.chineseName || name).trim();
      const rawNeighborhood = (draft.neighborhood || "").trim();
      const resolvedRegion = normalizeRegion(
        draft.regionId,
        regionHint,
        `${name} ${chineseName} ${rawNeighborhood}`
      );
      const neighborhood = rawNeighborhood || resolvedRegion;
      const coords = await geocodePlace(
        name,
        chineseName,
        neighborhood,
        resolvedRegion,
        draft.approxLng,
        draft.approxLat
      );

      const resolvedCategory = normalizeCategory(draft.category);
      const localImages = getFallbackImagesForSavedPlace(
        resolvedRegion,
        resolvedCategory
      );

      places.push({
        id: `reel-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
        name,
        chineseName,
        regionId: resolvedRegion,
        category: resolvedCategory,
        neighborhood,
        note: (draft.note || "Saved from Reel / TikTok link.").trim(),
        bestTime: draft.bestTime?.trim() || undefined,
        estCost: draft.estCost?.trim() || undefined,
        transitTip: draft.transitTip?.trim() || undefined,
        halalHint: Boolean(draft.halalHint),
        coords,
        image: localImages[0],
        images: localImages,
        imageStatus: "placeholder",
        sourceUrl: targetUrlStr,
        sourcePlatform: platform,
        sourceAuthor: scraped?.author,
        thumbnail: undefined,
        createdAt: nowIso,
      });
    }

    return NextResponse.json({
      ok: true,
      modelUsed,
      scrapeSource: scraped?.scrapeSource || (captionHint ? "manual-caption" : "none"),
      places,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to extract places from link.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
