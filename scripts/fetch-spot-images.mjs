#!/usr/bin/env node
/**
 * Fetch candidate venue images via Serper Images API (no Playwright).
 * Stages passing, deduplicated candidates into .image-staging/{city}/{slug}/.
 */

import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const VENUES_PATH = path.join(__dirname, "spot-venues.json");
const STAGING_ROOT = path.join(REPO_ROOT, ".image-staging");
const ENV_LOCAL_PATH = path.join(REPO_ROOT, ".env.local");

const SERPER_ENDPOINT = "https://google.serper.dev/images";
const DOWNLOAD_TIMEOUT_MS = 10000;
const SERPER_TIMEOUT_MS = 15000;
const MIN_BYTES = 6 * 1024;
const MAX_BYTES = 20 * 1024 * 1024;
const MIN_WIDTH = 600;
const MIN_HEIGHT = 350;
const MIN_ASPECT = 0.42;
const MAX_ASPECT = 2.6;
const AHASH_MAX_DIST = 6;
const DEFAULT_CONCURRENCY = 3;
const DEFAULT_PER_SPOT = 10;
const RESUME_MIN_CANDIDATES = 8;
const SERPER_GAP_MS = 220;

const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const BLOCKED_DOMAIN_SUBSTRINGS = [
  "shutterstock",
  "gettyimages",
  "alamy",
  "vcimg",
  "vcg.com",
  "58pic",
  "588ku",
  "699pic",
  "huitu",
  "nipic",
  "istockphoto",
  "dreamstime",
  "123rf",
  "depositphotos",
  "vecteezy",
  "bigstockphoto",
];

const PREFERRED_DOMAINS = [
  "dianping",
  "meituan",
  "dpfile",
  "xiaohongshu",
  "xhscdn",
  "mafengwo",
  "ctrip",
  "c-ctrip",
  "tripadvisor",
  "trip.com",
  "zhihu",
  "zhimg",
  "weibo",
  "sinaimg",
  "qpic",
  "michelin",
  "timeout",
  "sohu",
  "163.com",
];

const ALLOWED_SHARP_FORMATS = new Set(["jpeg", "png", "webp", "avif", "heif", "tiff"]);

const FORMAT_EXT = {
  jpeg: ".jpg",
  png: ".png",
  webp: ".webp",
  avif: ".avif",
};

function parseArgs(argv) {
  const args = {
    city: "chengdu",
    canary: false,
    slugs: null,
    concurrency: DEFAULT_CONCURRENCY,
    perSpot: DEFAULT_PER_SPOT,
    force: false,
    extraQuery: null,
  };

  for (const raw of argv) {
    if (raw === "--canary") {
      args.canary = true;
    } else if (raw === "--force") {
      args.force = true;
    } else if (raw.startsWith("--city=")) {
      args.city = raw.slice("--city=".length).trim().toLowerCase();
    } else if (raw.startsWith("--slugs=")) {
      args.slugs = raw
        .slice("--slugs=".length)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (raw.startsWith("--concurrency=")) {
      const n = Number.parseInt(raw.slice("--concurrency=".length), 10);
      if (!Number.isFinite(n) || n < 1 || n > 10) {
        throw new Error("--concurrency must be an integer between 1 and 10.");
      }
      args.concurrency = n;
    } else if (raw.startsWith("--per-spot=")) {
      const n = Number.parseInt(raw.slice("--per-spot=".length), 10);
      if (!Number.isFinite(n) || n < 4 || n > 20) {
        throw new Error("--per-spot must be an integer between 4 and 20.");
      }
      args.perSpot = n;
    } else if (raw.startsWith("--extra-query=")) {
      args.extraQuery = raw.slice("--extra-query=".length).trim() || null;
    } else {
      throw new Error(`Unknown CLI flag: ${raw}`);
    }
  }

  if (!["chengdu", "chongqing", "yunnan", "all"].includes(args.city)) {
    throw new Error(`Invalid --city=${args.city}. Expected chengdu, chongqing, yunnan, or all.`);
  }
  return args;
}

function loadSerperApiKey() {
  const fromEnv = process.env.SERPER_API_KEY?.trim();
  if (fromEnv) return fromEnv;

  if (!fs.existsSync(ENV_LOCAL_PATH)) return null;
  const lines = fs.readFileSync(ENV_LOCAL_PATH, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const match = trimmed.match(/^(?:export\s+)?SERPER_API_KEY\s*=\s*(.*)$/);
    if (!match) continue;
    let val = match[1].trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1).trim();
    }
    if (val) return val;
  }
  return null;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getHostname(urlStr) {
  try {
    return new URL(urlStr).hostname.toLowerCase();
  } catch {
    return "";
  }
}

function getOrigin(urlStr) {
  try {
    return new URL(urlStr).origin;
  } catch {
    return "";
  }
}

function isBlockedDomain(host) {
  if (!host) return true;
  return BLOCKED_DOMAIN_SUBSTRINGS.some((sub) => host.includes(sub));
}

function isClearlyNonPhotoUrl(urlStr) {
  try {
    const u = new URL(urlStr);
    if (u.protocol !== "http:" && u.protocol !== "https:") return true;
    const p = u.pathname.toLowerCase();
    if (p.endsWith(".svg") || p.endsWith(".gif") || p.endsWith(".ico") || p.endsWith(".bmp")) {
      return true;
    }
    return false;
  } catch {
    return true;
  }
}

function canonicalizeUrl(urlStr) {
  try {
    const u = new URL(urlStr);
    u.hash = "";
    u.hostname = u.hostname.toLowerCase();
    return u.toString();
  } catch {
    return urlStr.trim();
  }
}

function buildRefererCandidates(imageUrl, sourceLink) {
  const host = getHostname(imageUrl);
  const refs = [];
  const push = (r) => {
    if (r && !refs.includes(r)) refs.push(r);
  };

  if (sourceLink) {
    const linkOrigin = getOrigin(sourceLink);
    if (linkOrigin.startsWith("http")) push(`${linkOrigin}/`);
  }
  if (host.includes("sinaimg") || host.includes("weibo")) push("https://weibo.com/");
  if (host.includes("qpic") || host.includes("gtimg") || host.includes("qq.com")) {
    push("https://mp.weixin.qq.com/");
  }
  if (host.includes("meituan") || host.includes("dpfile") || host.includes("dianping")) {
    push("https://www.dianping.com/");
  }
  if (host.includes("xhscdn") || host.includes("xiaohongshu") || host.includes("xhs")) {
    push("https://www.xiaohongshu.com/");
  }
  if (host.includes("zhimg") || host.includes("zhihu")) push("https://www.zhihu.com/");
  if (host.includes("baidu") || host.includes("bdimg") || host.includes("bdstatic")) {
    push("https://www.baidu.com/");
  }
  if (host.includes("mafengwo")) push("https://www.mafengwo.cn/");
  if (host.includes("ctrip") || host.includes("c-ctrip")) push("https://you.ctrip.com/");
  if (host.includes("douban")) push("https://www.douban.com/");
  if (host.includes("alicdn") || host.includes("taobao")) push("https://www.taobao.com/");

  const imgOrigin = getOrigin(imageUrl);
  if (imgOrigin.startsWith("http")) push(`${imgOrigin}/`);
  push("https://www.baidu.com/");
  return refs.slice(0, 3);
}

let serperChain = Promise.resolve();
let lastSerperAt = 0;

async function serperSearchImages(apiKey, query, isChinese, stats) {
  let release;
  const gate = new Promise((resolve) => {
    release = resolve;
  });
  const prev = serperChain;
  serperChain = prev.then(() => gate);
  await prev;

  const waitMs = Math.max(0, lastSerperAt + SERPER_GAP_MS - Date.now());
  if (waitMs > 0) await sleep(waitMs);
  lastSerperAt = Date.now();
  release();

  const body = isChinese
    ? { q: query, gl: "cn", hl: "zh-cn", num: 10 }
    : { q: query, gl: "us", hl: "en", num: 10 };

  for (let attempt = 0; attempt < 2; attempt++) {
    stats.serperCalls += 1;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), SERPER_TIMEOUT_MS);
    try {
      const res = await fetch(SERPER_ENDPOINT, {
        method: "POST",
        headers: {
          "X-API-KEY": apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        signal: ctrl.signal,
      });
      if ((res.status === 429 || res.status >= 500) && attempt === 0) {
        await sleep(900);
        continue;
      }
      if (!res.ok) {
        throw new Error(`Serper HTTP ${res.status}`);
      }
      const data = await res.json();
      return Array.isArray(data?.images) ? data.images : [];
    } catch (err) {
      if (attempt === 0) {
        await sleep(700);
        continue;
      }
      throw new Error(`Serper request failed: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      clearTimeout(timer);
    }
  }
  return [];
}

const CITY_SELF_TOKENS = {
  chengdu: {
    ascii: /\b(?:chengdu|sichuan|taikoo\s*li|chunxi|kuanzhai|dujiangyan|dongjiao|wuhou|jinli|daci|yulin)\b/i,
    cjk: ["成都", "四川", "太古里", "春熙路", "宽窄", "都江堰", "东郊记忆", "武侯祠", "锦里", "大慈寺", "玉林", "望平街"],
  },
  chongqing: {
    ascii: /\b(?:chongqing|jiefangbei|hongyadong|ciqikou|liziba|guanyinqiao|shibati|shancheng|nanshan|eling|yuzhong|beicang|daijia|kuixinglou|xiahaoli|longmenhao|wulong|testbed)\b/i,
    cjk: ["重庆", "山城", "渝中", "南岸", "江北", "渝北", "沙坪坝", "解放碑", "洪崖洞", "磁器口", "李子坝", "观音桥", "十八梯", "南山", "鹅岭", "北仓", "戴家巷", "魁星楼", "下浩里", "龙门浩", "武隆", "大坪"],
  },
  yunnan: {
    ascii: /\b(?:yunnan|lijiang|shuhe|baisha|dayan|jade\s*dragon|yulong|spruce\s*meadow|blue\s*moon|gan\s*haizi|ganhaizi|impression\s*lijiang|black\s*dragon|tiger\s*leaping|tlg|hutiaoxia|halfway|tea\s*horse|shangri[\s-]*la|kunming|shuncheng|wuyi|green\s*lake|nanqiang|dounan|lijiang\s*old\s*town)\b/i,
    cjk: ["云南", "雲南", "丽江", "麗江", "束河", "白沙", "大研", "玉龙雪山", "玉龍雪山", "玉龙", "云杉坪", "雲杉坪", "蓝月谷", "藍月谷", "甘海子", "印象丽江", "印象麗江", "黑龙潭", "黑龍潭", "虎跳峡", "虎跳峽", "茶马", "茶馬", "中虎跳", "上虎跳", "香格里拉", "昆明", "顺城", "順城", "五一路", "翠湖", "南强", "南強", "斗南", "古城"],
  },
};

const CITY_CONFLICTS = {
  chengdu: {
    ascii: /\b(?:beijing|shanghai|panjiayuan|guangzhou|shenzhen|hangzhou|xi'?an|chongqing|suzhou|nanjing|wuhan|tianjin|changsha|kunming|lijiang|dali|hong\s*kong|taipei|hongyadong|jiefangbei|ciqikou)\b/i,
    cjk: ["北京", "上海", "广州", "深圳", "杭州", "西安", "重庆", "南京", "苏州", "武汉", "天津", "长沙", "昆明", "丽江", "大理", "香港", "台北", "潘家园", "洪崖洞", "解放碑", "磁器口", "李子坝", "十八梯"],
  },
  chongqing: {
    ascii: /\b(?:beijing|shanghai|panjiayuan|guangzhou|shenzhen|hangzhou|xi'?an|chengdu|suzhou|nanjing|wuhan|tianjin|changsha|kunming|lijiang|dali|hong\s*kong|taipei|tianfu|chunxi|kuanzhai|taikoo\s*li|jinli|dujiangyan|dongjiao)\b/i,
    cjk: ["北京", "上海", "广州", "深圳", "杭州", "西安", "成都", "南京", "苏州", "武汉", "天津", "长沙", "昆明", "丽江", "大理", "香港", "台北", "潘家园", "天府", "春熙路", "太古里", "宽窄", "锦里", "都江堰", "东郊记忆", "武侯祠", "大慈寺"],
  },
  yunnan: {
    ascii: /\b(?:chengdu|chongqing|beijing|panjiayuan|shanghai|guangzhou|shenzhen|hangzhou|xi'?an|wuhan|guilin|nanjing|dali)\b/i,
    cjk: ["成都", "重庆", "北京", "潘家园", "上海", "广州", "深圳", "杭州", "西安", "武汉", "桂林", "南京", "大理"],
  },
};

const GENERIC_EN_TOKENS = new Set([
  "chengdu", "chongqing", "yunnan", "street", "temple", "market", "park", "hotel", "house", "road", "lane",
  "store", "shop", "optical", "glasses", "beef", "noodle", "noodles", "coffee", "cafe", "tea",
  "garden", "bridge", "night", "vintage", "boutique", "restaurant", "roastery", "bakery", "museum",
  "tower", "square", "plaza", "mall", "center", "centre", "village", "alley", "town", "covered",
  "memory", "halal", "muslim", "local", "food", "view", "north", "south", "east", "west", "high",
  "altitude", "river", "ancient", "theatre", "theater", "rotating", "station", "monorail", "area",
  "zone", "loop", "club", "bars", "strip", "line", "cliff", "walk", "skyline", "hidden", "underground",
]);

function analyzeVenueRelevance(title, venue) {
  const safeTitle = title || "";
  const titleLower = safeTitle.toLowerCase();
  const self = CITY_SELF_TOKENS[venue.city];
  const conf = CITY_CONFLICTS[venue.city];

  const hasCity = Boolean(
    self && (self.ascii.test(safeTitle) || self.cjk.some((w) => safeTitle.includes(w)))
  );
  const zhKey = (venue.nameZh || "").replace(/[（()）\s·•・/->→]/g, "").trim();
  const hasZhMatch = Boolean(
    zhKey &&
      zhKey.length >= 2 &&
      (safeTitle.includes(zhKey.slice(0, 4)) ||
        (zhKey.length >= 2 && safeTitle.includes(zhKey.slice(0, 2)) && hasCity))
  );
  const enTokens = (venue.nameEn || "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 4 && !GENERIC_EN_TOKENS.has(t));
  const hasEnMatch = enTokens.some((t) => titleLower.includes(t));

  let hitsConflict = Boolean(
    conf && (conf.ascii.test(safeTitle) || conf.cjk.some((w) => safeTitle.includes(w)))
  );
  if (hitsConflict && venue.city === "yunnan") {
    const venueCtx = [venue.nameEn || "", venue.nameZh || "", ...(venue.queries || [])].join(" ");
    const venueMentionsDali = /\bdali\b|大理/i.test(venueCtx);
    if (venueMentionsDali) {
      const noDaliAscii = /\b(?:chengdu|chongqing|beijing|panjiayuan|shanghai|guangzhou|shenzhen|hangzhou|xi'?an|wuhan|guilin|nanjing)\b/i;
      const noDaliCjk = ["成都", "重庆", "北京", "潘家园", "上海", "广州", "深圳", "杭州", "西安", "武汉", "桂林", "南京"];
      hitsConflict = noDaliAscii.test(safeTitle) || noDaliCjk.some((w) => safeTitle.includes(w));
    }
  }
  const hasWrongCity = hitsConflict && !hasCity && !hasZhMatch;
  const cityVerified = !hasWrongCity && (hasCity || hasZhMatch || hasEnMatch);

  return { hasCity, hasWrongCity, hasZhMatch, hasEnMatch, cityVerified };
}

function interleaveAndDedupe(queryResults, queries, rejectCounter, venue) {
  const seen = new Set();
  const primary = [];
  const overflow = [];
  const pageCount = new Map();
  const q0 = queryResults[0] || [];
  const q1 = queryResults[1] || [];
  const q2 = queryResults[2] || [];
  const ordered = [];
  const zhMax = Math.max(q0.length, q1.length);

  // Bias pool toward Chinese queries (~2 ZH slots per EN slot) for niche local venues
  let i0 = 0;
  let i1 = 0;
  let i2 = 0;
  while (i0 < q0.length || i1 < q1.length || i2 < q2.length) {
    for (let k = 0; k < 2 && (i0 < q0.length || i1 < q1.length); k++) {
      if (i0 < q0.length) ordered.push({ item: q0[i0], qi: 0, rank: i0++ });
      if (i1 < q1.length) ordered.push({ item: q1[i1], qi: 1, rank: i1++ });
    }
    if (i2 < q2.length) ordered.push({ item: q2[i2], qi: 2, rank: i2++ });
  }

  for (const { item, qi, rank } of ordered) {
    if (!item || typeof item.imageUrl !== "string") continue;
    const rawUrl = item.imageUrl.trim();
    if (isClearlyNonPhotoUrl(rawUrl)) {
      bump(rejectCounter, "bad_url");
      continue;
    }
    const host = getHostname(rawUrl);
    const sourceDomain = (typeof item.domain === "string" && item.domain.toLowerCase()) || host;
    if (isBlockedDomain(host) || isBlockedDomain(sourceDomain)) {
      bump(rejectCounter, "blocked_domain");
      continue;
    }
    const title = typeof item.title === "string" ? item.title.trim() : "";
    const rel = analyzeVenueRelevance(title, venue);
    if (rel.hasWrongCity) {
      bump(rejectCounter, "wrong_city");
      continue;
    }
    const canon = canonicalizeUrl(rawUrl);
    if (seen.has(canon)) {
      bump(rejectCounter, "dup_url");
      continue;
    }
    seen.add(canon);
    const sourceUrl = typeof item.link === "string" && item.link.trim() ? item.link.trim() : rawUrl;
    const pageKey = canonicalizeUrl(sourceUrl);
    const entry = {
      imageUrl: rawUrl,
      sourceUrl,
      title,
      domain: host || sourceDomain || "unknown",
      queryIndex: qi,
      query: queries[qi] || "",
      rank,
    };
    const count = pageCount.get(pageKey) || 0;
    pageCount.set(pageKey, count + 1);
    if (count < 2) primary.push(entry);
    else overflow.push(entry);
  }
  return [...primary, ...overflow];
}

function bump(obj, key, delta = 1) {
  obj[key] = (obj[key] || 0) + delta;
}

async function fetchOnce(url, headers) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), DOWNLOAD_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: "GET",
      headers,
      redirect: "follow",
      signal: ctrl.signal,
    });
    if (!res.ok) {
      return { ok: false, status: res.status };
    }
    const contentType = (res.headers.get("content-type") || "").toLowerCase();
    const contentLength = Number.parseInt(res.headers.get("content-length") || "0", 10);
    if (contentLength > MAX_BYTES) {
      return { ok: false, status: 200, reason: "too_large" };
    }
    if (
      contentType.startsWith("text/") ||
      contentType.includes("json") ||
      contentType.includes("xml") ||
      contentType.includes("svg") ||
      contentType.includes("gif")
    ) {
      return { ok: false, status: 200, reason: "non_image_ctype" };
    }
    const ab = await res.arrayBuffer();
    if (ab.byteLength < MIN_BYTES) {
      return { ok: false, status: 200, reason: "too_small_bytes" };
    }
    if (ab.byteLength > MAX_BYTES) {
      return { ok: false, status: 200, reason: "too_large" };
    }
    return { ok: true, buffer: Buffer.from(ab), contentType };
  } catch (err) {
    const aborted = err && (err.name === "AbortError" || String(err).includes("abort"));
    return { ok: false, status: 0, reason: aborted ? "timeout" : "fetch_error" };
  } finally {
    clearTimeout(timer);
  }
}

async function downloadWithRetry(imageUrl, sourceUrl, stats) {
  const baseHeaders = {
    "User-Agent": BROWSER_UA,
    Accept: "image/avif,image/webp,image/*,*/*;q=0.8",
  };
  const first = await fetchOnce(imageUrl, baseHeaders);
  if (first.ok) return { ok: true, buffer: first.buffer, retried403: false };

  if (first.status === 403 || first.status === 401 || first.status === 405) {
    stats.retried403 += 1;
    const refs = buildRefererCandidates(imageUrl, sourceUrl);
    for (const referer of refs) {
      const retry = await fetchOnce(imageUrl, {
        ...baseHeaders,
        Referer: referer,
        "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
      });
      if (retry.ok) {
        stats.saved403 += 1;
        return { ok: true, buffer: retry.buffer, retried403: true };
      }
      if (retry.reason) {
        return { ok: false, reason: retry.reason };
      }
    }
    return { ok: false, reason: `http_${first.status}` };
  }

  return { ok: false, reason: first.reason || `http_${first.status || "err"}` };
}

async function computeAHash(buf) {
  const raw = await sharp(buf)
    .rotate()
    .resize(8, 8, { fit: "fill" })
    .grayscale()
    .raw()
    .toBuffer();
  let sum = 0;
  for (let i = 0; i < 64; i++) sum += raw[i];
  const avg = sum / 64;
  let hash = 0n;
  for (let i = 0; i < 64; i++) {
    hash = (hash << 1n) | (raw[i] >= avg ? 1n : 0n);
  }
  return hash;
}

function hammingDistance(a, b) {
  let x = a ^ b;
  let count = 0;
  while (x > 0n) {
    count += Number(x & 1n);
    x >>= 1n;
  }
  return count;
}

function scoreCandidate(cand, venue) {
  let score = 0;
  // Resolution score (0..35)
  const wScore = Math.min(cand.width / 1600, 1) * 20;
  const mpScore = Math.min((cand.width * cand.height) / (1200 * 900), 1) * 15;
  score += wScore + mpScore;

  // Aspect ratio score: favor clean 4:3 / 3:2 landscape, then square, then portrait
  const ar = cand.aspectRatio;
  if (ar >= 1.2 && ar <= 1.7) score += 30;
  else if (ar >= 0.95 && ar < 1.2) score += 24;
  else if (ar > 1.7 && ar <= 1.95) score += 20;
  else if (ar >= 0.65 && ar < 0.95) score += 16;
  else score += 6;

  // Serper search rank (0..20)
  score += Math.max(0, 20 - cand.rank * 2);

  // Mild penalty for smaller dimensions
  if (cand.width < 800 || cand.height < 500) score -= 6;

  // Venue & city relevance (prioritize Chinese query local photos + city-verified hits)
  const rel = analyzeVenueRelevance(cand.title, venue);
  if (rel.hasZhMatch) score += 14;
  else if (rel.hasEnMatch) score += 8;
  else if (rel.hasCity) score += 4;
  else score -= 10;

  if (rel.hasWrongCity) {
    score -= 65;
  }
  if (cand.queryIndex < 2) {
    score += 4;
  }

  // Known travel/review/editorial hosts
  if (PREFERRED_DOMAINS.some((d) => cand.domain.includes(d))) {
    score += 4;
  }

  return Math.max(1, Math.round(score));
}

function pickPreselected(candidates, venue) {
  const chosen = [];
  const usedIds = new Set();
  const usedPages = new Set();

  const zhCands = candidates.filter((c) => c.queryIndex < 2 && c.score >= 30);
  const enCands = candidates.filter((c) => {
    if (c.queryIndex !== 2 || c.score < 45) return false;
    return analyzeVenueRelevance(c.title, venue).cityVerified;
  });

  // Pass 1: pick up to 2 strong ZH candidates favoring one from q0 and one from q1 on distinct pages
  const usedZhQ = new Set();
  for (const c of zhCands) {
    if (chosen.length >= 2) break;
    const pk = canonicalizeUrl(c.sourceUrl);
    if (!usedZhQ.has(c.queryIndex) && !usedPages.has(pk)) {
      chosen.push(c);
      usedIds.add(c.id);
      usedZhQ.add(c.queryIndex);
      usedPages.add(pk);
    }
  }
  // Pass 2: ensure at least 3 ZH candidates when available (distinct pages first)
  for (const c of zhCands) {
    if (chosen.length >= 3) break;
    const pk = canonicalizeUrl(c.sourceUrl);
    if (!usedIds.has(c.id) && !usedPages.has(pk)) {
      chosen.push(c);
      usedIds.add(c.id);
      usedPages.add(pk);
    }
  }
  for (const c of zhCands) {
    if (chosen.length >= 3) break;
    if (!usedIds.has(c.id)) {
      chosen.push(c);
      usedIds.add(c.id);
    }
  }

  // Pass 3: 4th slot prefers city-verified EN only if >= best remaining ZH score; else next ZH
  const nextZh = zhCands.find((c) => !usedIds.has(c.id) && !usedPages.has(canonicalizeUrl(c.sourceUrl)))
    || zhCands.find((c) => !usedIds.has(c.id));
  const bestEn = enCands.find((c) => !usedIds.has(c.id) && !usedPages.has(canonicalizeUrl(c.sourceUrl)));
  if (chosen.length < 4) {
    if (bestEn && (!nextZh || bestEn.score >= nextZh.score)) {
      chosen.push(bestEn);
      usedIds.add(bestEn.id);
      usedPages.add(canonicalizeUrl(bestEn.sourceUrl));
    } else if (nextZh) {
      chosen.push(nextZh);
      usedIds.add(nextZh.id);
      usedPages.add(canonicalizeUrl(nextZh.sourceUrl));
    }
  }

  // Pass 4: fill any remaining slots cleanly (non-demoted ZH/verified EN first, then any leftover)
  const fallbackOrder = [...zhCands, ...enCands, ...candidates];
  for (const c of fallbackOrder) {
    if (chosen.length >= 4) break;
    if (!usedIds.has(c.id)) {
      chosen.push(c);
      usedIds.add(c.id);
    }
  }

  // Prefer a clean landscape shot as slot 01 when one is available
  const leadIdx = chosen.findIndex((c) => c.aspectRatio >= 1.1 && c.aspectRatio <= 1.85);
  if (leadIdx > 0) {
    const [lead] = chosen.splice(leadIdx, 1);
    chosen.unshift(lead);
  }
  return chosen.map((c) => c.id);
}

async function hasValidExistingStaging(venueDir) {
  const metaPath = path.join(venueDir, "candidates.json");
  if (!fs.existsSync(metaPath)) return null;
  try {
    const data = JSON.parse(await fsp.readFile(metaPath, "utf8"));
    const cands = Array.isArray(data?.candidates) ? data.candidates : [];
    if (cands.length < RESUME_MIN_CANDIDATES) return null;
    for (const c of cands) {
      if (!fs.existsSync(path.join(venueDir, c.filename))) return null;
    }
    return cands.length;
  } catch {
    return null;
  }
}

async function cleanOldCandidates(venueDir) {
  if (!fs.existsSync(venueDir)) return;
  const entries = await fsp.readdir(venueDir);
  for (const name of entries) {
    if (/^cand-\d+\.[a-z0-9]+$/i.test(name)) {
      await fsp.rm(path.join(venueDir, name), { force: true });
    }
  }
}

async function fetchVenue(venue, apiKey, args, globalStats) {
  const venueDir = path.join(STAGING_ROOT, venue.city, venue.slug);
  if (!args.force) {
    const existingCount = await hasValidExistingStaging(venueDir);
    if (existingCount !== null) {
      globalStats.skipped += 1;
      console.log(`[skip] ${venue.city}/${venue.slug} (${existingCount} already staged)`);
      return { slug: venue.slug, city: venue.city, skipped: true, count: existingCount };
    }
  }

  const queries = Array.isArray(venue.queries) ? venue.queries.slice(0, 3).map((q) => String(q).trim()) : [];
  if (queries.length < 3) {
    throw new Error(`Venue ${venue.city}/${venue.slug} must have 3 queries.`);
  }
  // Always guarantee the city/region name is present in the English query
  const cityLabel =
    venue.city === "chongqing" ? "Chongqing" : venue.city === "yunnan" ? "Yunnan" : "Chengdu";
  const enCityCheck =
    venue.city === "chongqing"
      ? /chongqing|重庆/i
      : venue.city === "yunnan"
        ? /yunnan|lijiang|shuhe|baisha|kunming|tiger\s*leaping|jade\s*dragon|shangri[\s-]*la|云南|丽江|束河|白沙|昆明|虎跳峡|玉龙|香格里拉/i
        : /chengdu|成都/i;
  if (!enCityCheck.test(queries[2])) {
    queries[2] = `${queries[2]} ${cityLabel}`.trim();
  }

  const localRejects = {};
  const localStats = { retried403: 0, saved403: 0 };

  const queryResults = [];
  for (let qi = 0; qi < queries.length; qi++) {
    const isChinese = qi < 2;
    try {
      const items = await serperSearchImages(apiKey, queries[qi], isChinese, globalStats);
      queryResults.push(items);
    } catch (err) {
      console.warn(
        `[warn] ${venue.city}/${venue.slug} q${qi} failed: ${err instanceof Error ? err.message : String(err)}`
      );
      queryResults.push([]);
    }
  }

  const pool = interleaveAndDedupe(queryResults, queries, localRejects, venue);
  const passing = [];
  const seenSha = new Set();
  const seenHashes = [];

  for (let i = 0; i < pool.length && passing.length < args.perSpot; i++) {
    const item = pool[i];
    const dl = await downloadWithRetry(item.imageUrl, item.sourceUrl, localStats);
    if (!dl.ok) {
      bump(localRejects, dl.reason);
      continue;
    }

    let buffer = dl.buffer;
    let meta;
    try {
      meta = await sharp(buffer).metadata();
    } catch {
      bump(localRejects, "decode_error");
      continue;
    }

    if (!meta.format || !ALLOWED_SHARP_FORMATS.has(meta.format)) {
      bump(localRejects, `bad_format_${meta.format || "unknown"}`);
      continue;
    }

    let ext = FORMAT_EXT[meta.format];
    if (!ext) {
      // Convert heif/tiff to jpg so Chromium preview renders every candidate reliably
      try {
        buffer = await sharp(buffer).rotate().jpeg({ quality: 88 }).toBuffer();
        meta = await sharp(buffer).metadata();
        ext = ".jpg";
      } catch {
        bump(localRejects, "transcode_error");
        continue;
      }
    }

    const swapDims = meta.orientation && meta.orientation >= 5 && meta.orientation <= 8;
    const width = swapDims ? meta.height : meta.width;
    const height = swapDims ? meta.width : meta.height;

    if (!width || !height) {
      bump(localRejects, "no_dims");
      continue;
    }
    if (width < MIN_WIDTH || height < MIN_HEIGHT) {
      bump(localRejects, "too_small_px");
      continue;
    }
    const aspectRatio = Number((width / height).toFixed(3));
    if (aspectRatio < MIN_ASPECT || aspectRatio > MAX_ASPECT) {
      bump(localRejects, "bad_aspect");
      continue;
    }

    const sha = crypto.createHash("sha256").update(buffer).digest("hex");
    if (seenSha.has(sha)) {
      bump(localRejects, "dup_sha256");
      continue;
    }

    let aHash;
    try {
      aHash = await computeAHash(buffer);
    } catch {
      bump(localRejects, "ahash_error");
      continue;
    }

    if (seenHashes.some((h) => hammingDistance(h, aHash) <= AHASH_MAX_DIST)) {
      bump(localRejects, "dup_ahash");
      continue;
    }

    seenSha.add(sha);
    seenHashes.push(aHash);

    passing.push({
      buffer,
      ext,
      width,
      height,
      bytes: buffer.byteLength,
      aspectRatio,
      domain: item.domain,
      queryIndex: item.queryIndex,
      query: item.query,
      title: item.title,
      sourceUrl: item.sourceUrl,
      rank: item.rank,
    });
  }

  if (passing.length < 6) {
    const fallbackQuery =
      args.extraQuery ||
      `${queries[0]} -site:instagram.com -site:threads.com -site:threads.net -site:facebook.com -site:tiktok.com`;
    try {
      const fbItems = await serperSearchImages(apiKey, fallbackQuery, true, globalStats);
      const fbPool = interleaveAndDedupe([fbItems], [fallbackQuery], localRejects, venue);
      const alreadyUrls = new Set(pool.map((p) => canonicalizeUrl(p.imageUrl)));
      for (let i = 0; i < fbPool.length && passing.length < args.perSpot; i++) {
        const item = fbPool[i];
        if (alreadyUrls.has(canonicalizeUrl(item.imageUrl))) continue;
        alreadyUrls.add(canonicalizeUrl(item.imageUrl));
        const dl = await downloadWithRetry(item.imageUrl, item.sourceUrl, localStats);
        if (!dl.ok) {
          bump(localRejects, dl.reason);
          continue;
        }
        let buffer = dl.buffer;
        let meta;
        try {
          meta = await sharp(buffer).metadata();
        } catch {
          bump(localRejects, "decode_error");
          continue;
        }
        if (!meta.format || !ALLOWED_SHARP_FORMATS.has(meta.format)) continue;
        let ext = FORMAT_EXT[meta.format];
        if (!ext) {
          try {
            buffer = await sharp(buffer).rotate().jpeg({ quality: 88 }).toBuffer();
            meta = await sharp(buffer).metadata();
            ext = ".jpg";
          } catch {
            continue;
          }
        }
        const swapDims = meta.orientation && meta.orientation >= 5 && meta.orientation <= 8;
        const width = swapDims ? meta.height : meta.width;
        const height = swapDims ? meta.width : meta.height;
        if (!width || !height || width < MIN_WIDTH || height < MIN_HEIGHT) {
          bump(localRejects, "too_small_px");
          continue;
        }
        const aspectRatio = Number((width / height).toFixed(3));
        if (aspectRatio < MIN_ASPECT || aspectRatio > MAX_ASPECT) {
          bump(localRejects, "bad_aspect");
          continue;
        }
        const sha = crypto.createHash("sha256").update(buffer).digest("hex");
        if (seenSha.has(sha)) {
          bump(localRejects, "dup_sha256");
          continue;
        }
        let aHash;
        try {
          aHash = await computeAHash(buffer);
        } catch {
          continue;
        }
        if (seenHashes.some((h) => hammingDistance(h, aHash) <= AHASH_MAX_DIST)) {
          bump(localRejects, "dup_ahash");
          continue;
        }
        seenSha.add(sha);
        seenHashes.push(aHash);
        passing.push({
          buffer,
          ext,
          width,
          height,
          bytes: buffer.byteLength,
          aspectRatio,
          domain: item.domain,
          queryIndex: 0,
          query: fallbackQuery,
          title: item.title,
          sourceUrl: item.sourceUrl,
          rank: item.rank,
        });
      }
    } catch (err) {
      console.warn(
        `[warn] ${venue.city}/${venue.slug} fallback failed: ${err instanceof Error ? err.message : String(err)}`
      );
    }
  }

  // Sort strongest candidates first before assigning cand-01 .. cand-N
  for (const p of passing) {
    p.score = scoreCandidate(p, venue);
  }
  passing.sort((a, b) => b.score - a.score || a.rank - b.rank);

  await fsp.mkdir(venueDir, { recursive: true });
  await cleanOldCandidates(venueDir);

  const candidates = [];
  for (let i = 0; i < passing.length; i++) {
    const p = passing[i];
    const num = String(i + 1).padStart(2, "0");
    const id = `cand-${num}`;
    const filename = `${id}${p.ext}`;
    await fsp.writeFile(path.join(venueDir, filename), p.buffer);
    candidates.push({
      id,
      filename,
      width: p.width,
      height: p.height,
      bytes: p.bytes,
      aspectRatio: p.aspectRatio,
      domain: p.domain,
      queryIndex: p.queryIndex,
      query: p.query,
      title: p.title,
      sourceUrl: p.sourceUrl,
      score: p.score,
    });
  }

  const preselected = pickPreselected(candidates, venue);

  const manifest = {
    city: venue.city,
    slug: venue.slug,
    nameEn: venue.nameEn,
    nameZh: venue.nameZh,
    category: venue.category,
    group: venue.group,
    dayRef: venue.dayRef,
    mandatoryReplace: Boolean(venue.mandatoryReplace),
    replaceReasons: Array.isArray(venue.replaceReasons) ? venue.replaceReasons : [],
    shotRoles: Array.isArray(venue.shotRoles) ? venue.shotRoles : [],
    fetchedAt: new Date().toISOString(),
    queries,
    candidates,
    preselected,
  };

  const tmpPath = path.join(venueDir, "candidates.json.tmp");
  await fsp.writeFile(tmpPath, JSON.stringify(manifest, null, 2), "utf8");
  await fsp.rename(tmpPath, path.join(venueDir, "candidates.json"));

  globalStats.fetched += 1;
  globalStats.totalCandidates += candidates.length;
  globalStats.retried403 += localStats.retried403;
  globalStats.saved403 += localStats.saved403;
  for (const [k, v] of Object.entries(localRejects)) {
    bump(globalStats.rejects, k, v);
  }
  if (candidates.length < 4) globalStats.under4.push(`${venue.city}/${venue.slug} (${candidates.length})`);
  if (candidates.length < 6) globalStats.under6.push(`${venue.city}/${venue.slug} (${candidates.length})`);

  const rejSummary = Object.entries(localRejects)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([k, v]) => `${k}:${v}`)
    .join(", ");
  console.log(
    `[ok] ${venue.city}/${venue.slug}: ${candidates.length} cands | 403 retry ${localStats.retried403}/${localStats.saved403} saved | pool ${pool.length}${rejSummary ? ` | rej: ${rejSummary}` : ""}`
  );
  return {
    slug: venue.slug,
    city: venue.city,
    skipped: false,
    count: candidates.length,
    retried403: localStats.retried403,
    saved403: localStats.saved403,
  };
}

async function writeCityIndex(city, allCityVenues) {
  const cityDir = path.join(STAGING_ROOT, city);
  await fsp.mkdir(cityDir, { recursive: true });
  const staged = [];

  for (const v of allCityVenues) {
    const metaPath = path.join(cityDir, v.slug, "candidates.json");
    if (!fs.existsSync(metaPath)) continue;
    try {
      const data = JSON.parse(await fsp.readFile(metaPath, "utf8"));
      const cands = Array.isArray(data.candidates) ? data.candidates : [];
      const minW = cands.length ? Math.min(...cands.map((c) => c.width)) : 0;
      const maxW = cands.length ? Math.max(...cands.map((c) => c.width)) : 0;
      staged.push({
        slug: v.slug,
        nameEn: v.nameEn,
        nameZh: v.nameZh,
        category: v.category,
        group: v.group,
        dayRef: v.dayRef,
        order: v.order,
        mandatoryReplace: Boolean(v.mandatoryReplace),
        replaceReasons: Array.isArray(v.replaceReasons) ? v.replaceReasons : [],
        candidateCount: cands.length,
        preselectedCount: Array.isArray(data.preselected) ? data.preselected.length : 0,
        minWidth: minW,
        maxWidth: maxW,
        fetchedAt: data.fetchedAt,
      });
    } catch {
      // ignore corrupt partial files
    }
  }

  staged.sort((a, b) => (a.order ?? 9999) - (b.order ?? 9999) || a.slug.localeCompare(b.slug));
  const indexObj = {
    city,
    updatedAt: new Date().toISOString(),
    totalCanonicalVenues: allCityVenues.length,
    stagedVenues: staged.length,
    venues: staged,
  };
  const tmp = path.join(cityDir, "index.json.tmp");
  await fsp.writeFile(tmp, JSON.stringify(indexObj, null, 2), "utf8");
  await fsp.rename(tmp, path.join(cityDir, "index.json"));
}

async function runPool(items, concurrency, fn) {
  let idx = 0;
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (idx < items.length) {
      const current = idx++;
      await fn(items[current]);
    }
  });
  await Promise.all(workers);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const apiKey = loadSerperApiKey();
  if (!apiKey) {
    console.error("ERROR: SERPER_API_KEY is missing. Set it in env or .env.local.");
    process.exit(1);
  }
  if (!fs.existsSync(VENUES_PATH)) {
    console.error(`ERROR: Venue registry not found at ${VENUES_PATH}`);
    process.exit(1);
  }

  const registry = JSON.parse(await fsp.readFile(VENUES_PATH, "utf8"));
  const allVenues = Array.isArray(registry.venues) ? registry.venues : [];
  const canarySet = new Set(Array.isArray(registry.canarySlugs) ? registry.canarySlugs : []);

  let target = allVenues.filter((v) => args.city === "all" || v.city === args.city);
  if (args.canary) {
    target = target.filter((v) => canarySet.has(v.slug));
  }
  if (args.slugs && args.slugs.length > 0) {
    const slugSet = new Set(args.slugs);
    target = target.filter((v) => slugSet.has(v.slug));
  }
  target.sort((a, b) => (a.order ?? 9999) - (b.order ?? 9999) || a.slug.localeCompare(b.slug));

  if (target.length === 0) {
    console.error("ERROR: No matching venues found for the provided flags.");
    process.exit(1);
  }

  console.log(
    `Fetching ${target.length} venue(s) for city=${args.city}${args.canary ? " [canary]" : ""}${args.force ? " [force]" : ""} | concurrency=${args.concurrency} perSpot=${args.perSpot}`
  );

  const globalStats = {
    fetched: 0,
    skipped: 0,
    totalCandidates: 0,
    serperCalls: 0,
    retried403: 0,
    saved403: 0,
    rejects: {},
    under4: [],
    under6: [],
  };

  const results = [];
  await runPool(target, args.concurrency, async (venue) => {
    const res = await fetchVenue(venue, apiKey, args, globalStats);
    results.push(res);
  });

  const touchedCities = [...new Set(target.map((v) => v.city))];
  for (const c of touchedCities) {
    const cityVenues = allVenues.filter((v) => v.city === c);
    await writeCityIndex(c, cityVenues);
  }

  const avg = globalStats.fetched
    ? (globalStats.totalCandidates / globalStats.fetched).toFixed(2)
    : "0.00";
  console.log("\n=== SUMMARY ===");
  console.log(`Fetched: ${globalStats.fetched} | Skipped (resumed): ${globalStats.skipped}`);
  console.log(`Total new candidates: ${globalStats.totalCandidates} | Avg per fetched venue: ${avg}`);
  console.log(`Serper calls used: ${globalStats.serperCalls}`);
  console.log(`403/401/405 retries: ${globalStats.retried403} | Saved by Referer retry: ${globalStats.saved403}`);
  console.log(`Rejections: ${JSON.stringify(globalStats.rejects)}`);
  console.log(`Spots < 6 candidates: ${globalStats.under6.length ? globalStats.under6.join(", ") : "none"}`);
  console.log(`Spots < 4 candidates: ${globalStats.under4.length ? globalStats.under4.join(", ") : "none"}`);
}

main().catch((err) => {
  console.error(`FATAL: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
