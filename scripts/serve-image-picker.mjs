import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const HTML_PATH = path.join(__dirname, "image-picker.html");
const VENUES_PATH = path.join(__dirname, "spot-venues.json");
const STAGING_ROOT = path.join(REPO_ROOT, ".image-staging");
const SELECTIONS_PATH = path.join(REPO_ROOT, "image-selections.json");

const VALID_CITIES = new Set(["chengdu", "chongqing", "yunnan"]);
const SLUG_RE = /^[a-z0-9-]+$/;
const SAFE_FILE_RE = /^[a-zA-Z0-9._-]+\.(jpe?g|png|webp|avif|gif)$/i;
const MAX_BODY_BYTES = 10 * 1024 * 1024;

const MIME_MAP = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
};

function parsePort(argv) {
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg.startsWith("--port=")) {
      const p = Number(arg.slice("--port=".length));
      if (Number.isInteger(p) && p > 0 && p < 65536) return p;
    } else if (arg === "--port" && argv[i + 1]) {
      const p = Number(argv[i + 1]);
      if (Number.isInteger(p) && p > 0 && p < 65536) return p;
    }
  }
  const envPort = Number(process.env.PORT);
  if (Number.isInteger(envPort) && envPort > 0 && envPort < 65536) return envPort;
  return 3040;
}

function readJsonSafe(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return fallback;
  }
}

function loadVenueRegistry() {
  const raw = readJsonSafe(VENUES_PATH, null);
  if (!raw) {
    return { venues: [], canarySlugs: [], excludedTransitIds: [], ready: false };
  }
  if (Array.isArray(raw)) {
    return { venues: raw, canarySlugs: [], excludedTransitIds: [], ready: true };
  }
  return {
    venues: Array.isArray(raw.venues) ? raw.venues : [],
    canarySlugs: Array.isArray(raw.canarySlugs) ? raw.canarySlugs : [],
    excludedTransitIds: Array.isArray(raw.excludedTransitIds) ? raw.excludedTransitIds : [],
    ready: true,
  };
}

function loadSelectionsFile() {
  const raw = readJsonSafe(SELECTIONS_PATH, null);
  const empty = { version: 1, updatedAt: null, selections: { chengdu: {}, chongqing: {}, yunnan: {} } };
  if (!raw || typeof raw !== "object") return empty;
  const src = raw.selections && typeof raw.selections === "object" ? raw.selections : raw;
  const normalized = { chengdu: {}, chongqing: {}, yunnan: {} };
  for (const city of VALID_CITIES) {
    const cityObj = src[city];
    if (cityObj && typeof cityObj === "object" && !Array.isArray(cityObj)) {
      normalized[city] = { ...cityObj };
    }
  }
  // Support flat "city/slug" keys if edited externally.
  for (const [k, v] of Object.entries(src)) {
    if (!k.includes("/")) continue;
    const [city, slug] = k.split("/");
    if (VALID_CITIES.has(city) && SLUG_RE.test(slug) && !normalized[city][slug]) {
      normalized[city][slug] = v;
    }
  }
  return {
    version: typeof raw.version === "number" ? raw.version : 1,
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : null,
    selections: normalized,
  };
}

function extractSavedIds(entry, candidates) {
  if (!entry) return null;
  let rawList = null;
  if (Array.isArray(entry)) {
    rawList = entry;
  } else if (typeof entry === "object") {
    if (Array.isArray(entry.selected)) rawList = entry.selected;
    else if (Array.isArray(entry.files)) rawList = entry.files;
  }
  if (!rawList) return null;

  const byId = new Set(candidates.map((c) => c.id));
  const fileToId = new Map(candidates.map((c) => [c.filename, c.id]));
  const out = [];
  const seen = new Set();
  for (const item of rawList) {
    if (typeof item !== "string") continue;
    let id = null;
    if (byId.has(item)) id = item;
    else if (fileToId.has(item)) id = fileToId.get(item);
    if (id && !seen.has(id)) {
      seen.add(id);
      out.push(id);
    }
  }
  return out;
}

function loadStagedVenue(city, slug) {
  if (!VALID_CITIES.has(city) || !SLUG_RE.test(slug)) return null;
  const candPath = path.join(STAGING_ROOT, city, slug, "candidates.json");
  return readJsonSafe(candPath, null);
}

function buildCitySummary(venues, selectionsStore) {
  const summary = {
    chengdu: { total: 0, staged: 0, selected: 0, complete: 0, mandatory: 0 },
    chongqing: { total: 0, staged: 0, selected: 0, complete: 0, mandatory: 0 },
    yunnan: { total: 0, staged: 0, selected: 0, complete: 0, mandatory: 0 },
  };
  for (const v of venues) {
    if (!VALID_CITIES.has(v.city)) continue;
    const s = summary[v.city];
    s.total++;
    if (v.mandatoryReplace) s.mandatory++;
    const staged = loadStagedVenue(v.city, v.slug);
    const candidates = staged && Array.isArray(staged.candidates) ? staged.candidates : [];
    if (candidates.length > 0) s.staged++;
    const savedRaw = selectionsStore.selections[v.city]?.[v.slug];
    const savedIds = extractSavedIds(savedRaw, candidates);
    const preselected = staged && Array.isArray(staged.preselected) ? staged.preselected : [];
    const effective = savedIds !== null ? savedIds : preselected.filter((id) => candidates.some((c) => c.id === id));
    if (savedIds !== null) s.selected++;
    if (effective.length >= 4) s.complete++;
  }
  return summary;
}

function sendJson(res, status, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload, null, 2);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    ...extraHeaders,
  });
  res.end(body);
}

function sendError(res, status, message) {
  sendJson(res, status, { ok: false, error: message });
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        req.destroy();
        reject(new Error("Request body too large"));
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function serveStagedImage(res, pathname) {
  const rel = pathname.slice("/staging/".length);
  const parts = rel.split("/");
  if (parts.length !== 3) {
    sendError(res, 400, "Invalid staging image path");
    return;
  }

  let city, slug, filename;
  try {
    city = decodeURIComponent(parts[0]);
    slug = decodeURIComponent(parts[1]);
    filename = decodeURIComponent(parts[2]);
  } catch {
    sendError(res, 400, "Malformed path encoding");
    return;
  }

  if (
    !VALID_CITIES.has(city) ||
    !SLUG_RE.test(slug) ||
    !SAFE_FILE_RE.test(filename) ||
    filename.includes("..")
  ) {
    sendError(res, 400, "Blocked staging image path");
    return;
  }

  const rootResolved = path.resolve(STAGING_ROOT);
  const targetResolved = path.resolve(rootResolved, city, slug, filename);
  if (!targetResolved.startsWith(rootResolved + path.sep)) {
    sendError(res, 403, "Path traversal denied");
    return;
  }

  let realRoot, realTarget;
  try {
    realRoot = fs.realpathSync(rootResolved);
    realTarget = fs.realpathSync(targetResolved);
  } catch {
    sendError(res, 404, "Candidate image not found");
    return;
  }

  if (!realTarget.startsWith(realRoot + path.sep)) {
    sendError(res, 403, "Symlink traversal denied");
    return;
  }

  let stat;
  try {
    stat = fs.statSync(realTarget);
  } catch {
    sendError(res, 404, "Candidate image not found");
    return;
  }
  if (!stat.isFile()) {
    sendError(res, 404, "Not a file");
    return;
  }

  const ext = path.extname(filename).toLowerCase();
  const contentType = MIME_MAP[ext] || "application/octet-stream";
  res.writeHead(200, {
    "Content-Type": contentType,
    "Content-Length": stat.size,
    "Cache-Control": "private, max-age=3600",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
  });
  fs.createReadStream(realTarget).pipe(res);
}

function buildVenuesResponse(city) {
  const registry = loadVenueRegistry();
  const selectionsStore = loadSelectionsFile();
  const canarySet = new Set(registry.canarySlugs);
  const citySummary = buildCitySummary(registry.venues, selectionsStore);

  const venues = registry.venues
    .filter((v) => v.city === city)
    .map((v) => {
      const staged = loadStagedVenue(v.city, v.slug);
      const rawCandidates = staged && Array.isArray(staged.candidates) ? staged.candidates : [];
      const candidates = rawCandidates
        .filter((c) => c && typeof c.filename === "string" && SAFE_FILE_RE.test(c.filename))
        .map((c) => ({
          ...c,
          url: `/staging/${encodeURIComponent(v.city)}/${encodeURIComponent(v.slug)}/${encodeURIComponent(c.filename)}`,
        }));
      const validIds = new Set(candidates.map((c) => c.id));
      const preselected = (staged && Array.isArray(staged.preselected) ? staged.preselected : [])
        .filter((id) => validIds.has(id));
      const fallbackPre =
        preselected.length > 0 ? preselected : candidates.slice(0, 4).map((c) => c.id);

      const savedRaw = selectionsStore.selections[v.city]?.[v.slug] || null;
      const savedSelected = extractSavedIds(savedRaw, candidates);
      const effectiveSelected = savedSelected !== null ? savedSelected : fallbackPre;

      return {
        ...v,
        isCanary: canarySet.has(v.slug),
        staged: candidates.length > 0,
        fetchedAt: staged?.fetchedAt || null,
        shotRoles:
          Array.isArray(v.shotRoles) && v.shotRoles.length > 0
            ? v.shotRoles
            : Array.isArray(staged?.shotRoles) && staged.shotRoles.length > 0
              ? staged.shotRoles
              : ["Entrance / Exterior", "Interior / Vibe", "Signature Highlight", "Detail / Context"],
        queries:
          Array.isArray(v.queries) && v.queries.length > 0
            ? v.queries
            : Array.isArray(staged?.queries)
              ? staged.queries
              : [],
        candidates,
        preselected: fallbackPre,
        savedSelected,
        effectiveSelected,
        isManual: Boolean(savedRaw && (typeof savedRaw === "object" ? savedRaw.manual !== false : true)),
        savedAt: savedRaw && typeof savedRaw === "object" && savedRaw.updatedAt ? savedRaw.updatedAt : null,
      };
    })
    .sort((a, b) => {
      if (a.group !== b.group) return a.group === "core" ? -1 : 1;
      const ao = typeof a.order === "number" ? a.order : 9999;
      const bo = typeof b.order === "number" ? b.order : 9999;
      if (ao !== bo) return ao - bo;
      return String(a.slug).localeCompare(String(b.slug));
    });

  return {
    ok: true,
    city,
    registryReady: registry.ready,
    citySummary,
    canarySlugs: registry.canarySlugs,
    excludedTransitIds: registry.excludedTransitIds,
    selectionsMeta: {
      exists: fs.existsSync(SELECTIONS_PATH),
      updatedAt: selectionsStore.updatedAt,
      path: "image-selections.json",
    },
    venues,
  };
}

function sanitizeIncomingSelections(payload) {
  if (!payload || typeof payload !== "object") {
    throw new Error("Invalid JSON body");
  }
  const incoming =
    payload.selections && typeof payload.selections === "object" ? payload.selections : null;
  if (!incoming) {
    throw new Error("Missing selections object");
  }

  const now = new Date().toISOString();
  const current = loadSelectionsFile();
  const next = {
    version: 1,
    updatedAt: now,
    selections: {
      chengdu: payload.replaceCity === "chengdu" ? {} : { ...current.selections.chengdu },
      chongqing: payload.replaceCity === "chongqing" ? {} : { ...current.selections.chongqing },
      yunnan: payload.replaceCity === "yunnan" ? {} : { ...current.selections.yunnan },
    },
  };

  for (const [city, cityMap] of Object.entries(incoming)) {
    if (!VALID_CITIES.has(city)) {
      throw new Error(`Invalid city: ${city}`);
    }
    if (!cityMap || typeof cityMap !== "object" || Array.isArray(cityMap)) {
      throw new Error(`Invalid selections map for ${city}`);
    }

    for (const [slug, val] of Object.entries(cityMap)) {
      if (!SLUG_RE.test(slug)) {
        throw new Error(`Invalid venue slug: ${slug}`);
      }
      const staged = loadStagedVenue(city, slug);
      const candidates = staged && Array.isArray(staged.candidates) ? staged.candidates : [];
      const idToFile = new Map(candidates.map((c) => [c.id, c.filename]));
      const fileToId = new Map(candidates.map((c) => [c.filename, c.id]));

      let rawSelected = [];
      let rawFiles = [];
      let manual = true;
      if (Array.isArray(val)) {
        rawSelected = val;
      } else if (val && typeof val === "object") {
        if (Array.isArray(val.selected)) rawSelected = val.selected;
        if (Array.isArray(val.files)) rawFiles = val.files;
        if (typeof val.manual === "boolean") manual = val.manual;
      } else {
        throw new Error(`Invalid entry for ${city}/${slug}`);
      }

      const selected = [];
      const files = [];
      const seen = new Set();
      const sourceList = rawSelected.length > 0 ? rawSelected : rawFiles;
      for (let i = 0; i < sourceList.length; i++) {
        const token = sourceList[i];
        if (typeof token !== "string") continue;
        let id = null;
        let filename = null;
        if (idToFile.has(token)) {
          id = token;
          filename = idToFile.get(token);
        } else if (fileToId.has(token)) {
          id = fileToId.get(token);
          filename = token;
        } else if (SAFE_FILE_RE.test(token) && !token.includes("..")) {
          id = token;
          filename = rawFiles[i] && SAFE_FILE_RE.test(rawFiles[i]) ? rawFiles[i] : token;
        }
        if (!filename || !SAFE_FILE_RE.test(filename) || filename.includes("..")) continue;
        if (seen.has(filename)) continue;
        seen.add(filename);
        selected.push(id);
        files.push(filename);
      }

      next.selections[city][slug] = {
        selected,
        files,
        manual,
        updatedAt: now,
      };
    }
  }

  return next;
}

function writeSelectionsAtomic(data) {
  const tmpPath = `${SELECTIONS_PATH}.${process.pid}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2) + "\n", "utf8");
  fs.renameSync(tmpPath, SELECTIONS_PATH);
}

function buildExportPayload() {
  if (fs.existsSync(SELECTIONS_PATH)) {
    return fs.readFileSync(SELECTIONS_PATH, "utf8");
  }
  const registry = loadVenueRegistry();
  const now = new Date().toISOString();
  const out = { version: 1, updatedAt: now, selections: { chengdu: {}, chongqing: {}, yunnan: {} } };
  for (const v of registry.venues) {
    if (!VALID_CITIES.has(v.city)) continue;
    const staged = loadStagedVenue(v.city, v.slug);
    const candidates = staged && Array.isArray(staged.candidates) ? staged.candidates : [];
    if (candidates.length === 0) continue;
    const idToFile = new Map(candidates.map((c) => [c.id, c.filename]));
    const pre = (Array.isArray(staged.preselected) ? staged.preselected : [])
      .filter((id) => idToFile.has(id));
    out.selections[v.city][v.slug] = {
      selected: pre,
      files: pre.map((id) => idToFile.get(id)),
      manual: false,
      updatedAt: now,
    };
  }
  return JSON.stringify(out, null, 2) + "\n";
}

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || "/", `http://${req.headers.host || "127.0.0.1"}`);
    const pathname = reqUrl.pathname;

    if (req.method === "GET" && (pathname === "/" || pathname === "/image-picker.html")) {
      if (!fs.existsSync(HTML_PATH)) {
        sendError(res, 500, "image-picker.html not found");
        return;
      }
      const html = fs.readFileSync(HTML_PATH);
      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Length": html.length,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "no-referrer",
      });
      res.end(html);
      return;
    }

    if (req.method === "GET" && pathname.startsWith("/staging/")) {
      serveStagedImage(res, pathname);
      return;
    }

    if (req.method === "GET" && pathname === "/api/venues") {
      const city = (reqUrl.searchParams.get("city") || "chengdu").toLowerCase();
      if (!VALID_CITIES.has(city)) {
        sendError(res, 400, "Invalid city parameter (use chengdu, chongqing, or yunnan)");
        return;
      }
      sendJson(res, 200, buildVenuesResponse(city));
      return;
    }

    if (req.method === "POST" && pathname === "/api/selections") {
      const raw = await readRequestBody(req);
      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch {
        sendError(res, 400, "Invalid JSON payload");
        return;
      }
      let nextData;
      try {
        nextData = sanitizeIncomingSelections(parsed);
      } catch (err) {
        sendError(res, 400, err.message || "Validation error");
        return;
      }
      writeSelectionsAtomic(nextData);
      const registry = loadVenueRegistry();
      const citySummary = buildCitySummary(registry.venues, nextData);
      sendJson(res, 200, {
        ok: true,
        updatedAt: nextData.updatedAt,
        path: "image-selections.json",
        citySummary,
      });
      return;
    }

    if (req.method === "GET" && pathname === "/api/export") {
      const content = buildExportPayload();
      const buf = Buffer.from(content, "utf8");
      res.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition": 'attachment; filename="image-selections.json"',
        "Content-Length": buf.length,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      });
      res.end(buf);
      return;
    }

    sendError(res, 404, "Not found");
  } catch (err) {
    sendError(res, 500, err?.message || "Internal server error");
  }
});

const port = parsePort(process.argv.slice(2));
server.listen(port, "127.0.0.1", () => {
  process.stdout.write(`Spot Image Picker running at http://127.0.0.1:${port}\n`);
  process.stdout.write(`Staging root: ${STAGING_ROOT}\n`);
  process.stdout.write(`Selections file: ${SELECTIONS_PATH}\n`);
});

for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    server.close(() => process.exit(0));
  });
}
