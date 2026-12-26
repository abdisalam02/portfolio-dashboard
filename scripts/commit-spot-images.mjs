import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("sharp");
const ts = require("typescript");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const DEFAULT_VENUES_PATH = path.join(__dirname, "spot-venues.json");
const DEFAULT_SELECTIONS_PATH = path.join(REPO_ROOT, "image-selections.json");
const STAGING_ROOT = path.join(REPO_ROOT, ".image-staging");
const PUBLIC_ROOT = path.join(REPO_ROOT, "public");
const PUBLIC_VENUES_PREFIX = "/itinerary/images/venues";
const ITINERARY_TS_PATH = path.join(REPO_ROOT, "src", "data", "chinaItineraryData.ts");
const SAVED_PLACES_PATH = path.join(REPO_ROOT, "src", "data", "savedReelsPlaces.json");

const VALID_CITIES = new Set(["chengdu", "chongqing", "yunnan"]);
const SLUG_RE = /^[a-z0-9-]+$/;
const SAFE_FILE_RE = /^[a-zA-Z0-9._-]+\.(jpe?g|png|webp|avif|gif)$/i;

function parseArgs(argv) {
  const opts = {
    input: DEFAULT_SELECTIONS_PATH,
    venues: DEFAULT_VENUES_PATH,
    city: "chengdu",
    dryRun: false,
    usePreselected: false,
    maxWidth: 1000,
    quality: 75,
  };
  for (const arg of argv) {
    if (arg === "--dry-run") opts.dryRun = true;
    else if (arg === "--use-preselected") opts.usePreselected = true;
    else if (arg.startsWith("--input=")) opts.input = path.resolve(REPO_ROOT, arg.slice("--input=".length));
    else if (arg.startsWith("--venues=")) opts.venues = path.resolve(REPO_ROOT, arg.slice("--venues=".length));
    else if (arg.startsWith("--city=")) opts.city = arg.slice("--city=".length).toLowerCase();
    else if (arg.startsWith("--max-width=")) opts.maxWidth = Number(arg.slice("--max-width=".length));
    else if (arg.startsWith("--quality=")) opts.quality = Number(arg.slice("--quality=".length));
  }
  if (!["chengdu", "chongqing", "yunnan", "all"].includes(opts.city)) {
    throw new Error(`Invalid --city=${opts.city} (use chengdu, chongqing, yunnan, or all)`);
  }
  if (!Number.isInteger(opts.maxWidth) || opts.maxWidth < 200 || opts.maxWidth > 4000) {
    throw new Error(`Invalid --max-width=${opts.maxWidth} (use integer 200..4000)`);
  }
  if (!Number.isInteger(opts.quality) || opts.quality < 1 || opts.quality > 100) {
    throw new Error(`Invalid --quality=${opts.quality} (use integer 1..100)`);
  }
  return opts;
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function loadVenues(venuesPath) {
  if (!fs.existsSync(venuesPath)) {
    throw new Error(`Venues registry not found: ${venuesPath}`);
  }
  const raw = readJson(venuesPath);
  const venues = Array.isArray(raw) ? raw : raw.venues;
  if (!Array.isArray(venues)) {
    throw new Error("Invalid spot-venues.json format: expected venues array");
  }
  return venues;
}

function loadSelectionMap(inputPath, usePreselected, venuesInScope) {
  const map = { chengdu: {}, chongqing: {}, yunnan: {} };
  if (fs.existsSync(inputPath)) {
    const raw = readJson(inputPath);
    const root = raw.selections && typeof raw.selections === "object" ? raw.selections : raw;
    for (const city of VALID_CITIES) {
      if (root[city] && typeof root[city] === "object" && !Array.isArray(root[city])) {
        map[city] = { ...root[city] };
      }
    }
    for (const [k, v] of Object.entries(root)) {
      if (!k.includes("/")) continue;
      const [city, slug] = k.split("/");
      if (VALID_CITIES.has(city) && SLUG_RE.test(slug) && !map[city][slug]) {
        map[city][slug] = v;
      }
    }
    return { map, source: path.relative(REPO_ROOT, inputPath) };
  }

  if (!usePreselected) {
    throw new Error(
      `Selections file not found: ${inputPath}. Save picks in the picker UI first, or pass --use-preselected for a dry-run preview.`
    );
  }

  for (const v of venuesInScope) {
    const candPath = path.join(STAGING_ROOT, v.city, v.slug, "candidates.json");
    if (!fs.existsSync(candPath)) continue;
    const candData = readJson(candPath);
    const pre = Array.isArray(candData.preselected) ? candData.preselected : [];
    if (pre.length > 0) {
      map[v.city][v.slug] = { selected: pre, manual: false };
    }
  }
  return { map, source: "staged preselected fallback (--use-preselected)" };
}

function resolveSelectedFiles(city, slug, entry) {
  if (!VALID_CITIES.has(city) || !SLUG_RE.test(slug)) {
    throw new Error(`Invalid venue key: ${city}/${slug}`);
  }
  const candPath = path.join(STAGING_ROOT, city, slug, "candidates.json");
  const candData = fs.existsSync(candPath) ? readJson(candPath) : null;
  const candidates = candData && Array.isArray(candData.candidates) ? candData.candidates : [];
  const idToFile = new Map(candidates.map((c) => [c.id, c.filename]));

  let rawTokens = [];
  if (Array.isArray(entry)) {
    rawTokens = entry;
  } else if (entry && typeof entry === "object") {
    if (Array.isArray(entry.files) && entry.files.length > 0) rawTokens = entry.files;
    else if (Array.isArray(entry.selected)) rawTokens = entry.selected;
  }

  const out = [];
  const seen = new Set();
  for (const token of rawTokens) {
    if (typeof token !== "string") continue;
    const filename = idToFile.has(token) ? idToFile.get(token) : token;
    if (!SAFE_FILE_RE.test(filename) || filename.includes("..")) {
      throw new Error(`Unsafe filename "${filename}" for ${city}/${slug}`);
    }
    if (seen.has(filename)) continue;
    seen.add(filename);
    out.push(filename);
  }
  return out;
}

function propNameText(prop) {
  if (!prop || !prop.name) return null;
  if (ts.isIdentifier(prop.name) || ts.isStringLiteral(prop.name)) return prop.name.text;
  return null;
}

function getProp(objLit, key) {
  for (const prop of objLit.properties) {
    if (ts.isPropertyAssignment(prop) && propNameText(prop) === key) {
      return prop;
    }
  }
  return null;
}

function getStringProp(objLit, key) {
  const p = getProp(objLit, key);
  if (p && ts.isStringLiteral(p.initializer)) return p.initializer.text;
  return null;
}

function getArrayElements(objLit, key) {
  const p = getProp(objLit, key);
  if (p && ts.isArrayLiteralExpression(p.initializer)) return p.initializer.elements;
  return [];
}

function getLineIndent(src, pos) {
  const lineStart = src.lastIndexOf("\n", pos - 1) + 1;
  const linePrefix = src.slice(lineStart, pos);
  const m = linePrefix.match(/^[\t ]*/);
  return m ? m[0] : "";
}

function formatImagesArray(paths, propIndent) {
  const innerIndent = propIndent + "  ";
  const items = paths.map((p) => `${innerIndent}${JSON.stringify(p)},`).join("\n");
  return `[\n${items}\n${propIndent}]`;
}

function collectItineraryTargets(src, sf) {
  let rootObj = null;
  function findRoot(node) {
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.name.text === "chinaItineraryData" &&
      node.initializer &&
      ts.isObjectLiteralExpression(node.initializer)
    ) {
      rootObj = node.initializer;
      return;
    }
    ts.forEachChild(node, findRoot);
  }
  findRoot(sf);
  if (!rootObj) {
    throw new Error("Could not find chinaItineraryData object literal in chinaItineraryData.ts");
  }

  const targets = {
    hotel: new Map(), // `${city}::${hotelName}` -> objLit[]
    step: new Map(), // `${city}::${id}` -> objLit[]
    swap: new Map(), // `${city}::${id}` -> objLit[]
    nearby: new Map(), // `${city}::${id}` -> objLit[]
    backup: new Map(), // `${city}::${id}` -> objLit[]
  };
  const allObjects = [];

  function pushTarget(bucket, key, objLit, meta) {
    if (!targets[bucket].has(key)) targets[bucket].set(key, []);
    targets[bucket].get(key).push({ objLit, ...meta });
  }

  for (const regEl of getArrayElements(rootObj, "regions")) {
    if (!ts.isObjectLiteralExpression(regEl)) continue;
    const regionId = getStringProp(regEl, "id");
    if (!regionId) continue;
    for (const hotelEl of getArrayElements(regEl, "hotels")) {
      if (!ts.isObjectLiteralExpression(hotelEl)) continue;
      const name = getStringProp(hotelEl, "name");
      if (name) {
        pushTarget("hotel", `${regionId}::${name}`, hotelEl, { regionId, label: name });
      }
      allObjects.push({ source: "hotel", regionId, id: name, objLit: hotelEl });
    }
  }

  for (const dayEl of getArrayElements(rootObj, "days")) {
    if (!ts.isObjectLiteralExpression(dayEl)) continue;
    const regionId = getStringProp(dayEl, "regionId");
    const dayNumProp = getProp(dayEl, "dayNumber");
    const dayNumber = dayNumProp && ts.isNumericLiteral(dayNumProp.initializer) ? Number(dayNumProp.initializer.text) : null;
    if (!regionId) continue;

    for (const stepEl of getArrayElements(dayEl, "steps")) {
      if (!ts.isObjectLiteralExpression(stepEl)) continue;
      const stepId = getStringProp(stepEl, "id");
      if (stepId) {
        pushTarget("step", `${regionId}::${stepId}`, stepEl, { regionId, dayNumber, label: stepId });
      }
      allObjects.push({ source: "step", regionId, id: stepId, objLit: stepEl });

      for (const swapEl of getArrayElements(stepEl, "swaps")) {
        if (!ts.isObjectLiteralExpression(swapEl)) continue;
        const swapId = getStringProp(swapEl, "id");
        if (swapId) {
          pushTarget("swap", `${regionId}::${swapId}`, swapEl, { regionId, dayNumber, parentStepId: stepId, label: swapId });
        }
        allObjects.push({ source: "swap", regionId, id: swapId, objLit: swapEl });
      }

      for (const nearEl of getArrayElements(stepEl, "nearbySpots")) {
        if (!ts.isObjectLiteralExpression(nearEl)) continue;
        const nearId = getStringProp(nearEl, "id");
        if (nearId) {
          pushTarget("nearby", `${regionId}::${nearId}`, nearEl, { regionId, dayNumber, parentStepId: stepId, label: nearId });
        }
        allObjects.push({ source: "nearby", regionId, id: nearId, objLit: nearEl });
      }
    }

    for (const backupEl of getArrayElements(dayEl, "dayBackups")) {
      if (!ts.isObjectLiteralExpression(backupEl)) continue;
      const backupId = getStringProp(backupEl, "id");
      if (backupId) {
        pushTarget("backup", `${regionId}::${backupId}`, backupEl, { regionId, dayNumber, label: backupId });
      }
      allObjects.push({ source: "backup", regionId, id: backupId, objLit: backupEl });
    }
  }

  return { rootObj, targets, allObjects };
}

function getAllObjectImages(objLit) {
  const paths = [];
  const img = getStringProp(objLit, "image");
  if (img) paths.push(img);
  for (const el of getArrayElements(objLit, "images")) {
    if (ts.isStringLiteral(el)) paths.push(el.text);
  }
  return paths;
}

function applyReplacements(src, edits) {
  const sorted = edits.slice().sort((a, b) => b.start - a.start);
  for (let i = 0; i < sorted.length - 1; i++) {
    if (sorted[i].start < sorted[i + 1].end) {
      throw new Error(`Overlapping AST replacement detected at offset ${sorted[i].start}`);
    }
  }
  let out = src;
  for (const e of sorted) {
    out = out.slice(0, e.start) + e.text + out.slice(e.end);
  }
  return out;
}

function publicPathToDisk(pubPath) {
  const clean = pubPath.replace(/^\/+/, "").split("/").join(path.sep);
  return path.resolve(PUBLIC_ROOT, clean);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const allVenues = loadVenues(opts.venues);
  const venuesInScope = allVenues.filter((v) =>
    opts.city === "all" ? VALID_CITIES.has(v.city) : v.city === opts.city
  );
  if (venuesInScope.length === 0) {
    throw new Error(`No venues found for --city=${opts.city}`);
  }

  const { map: selectionMap, source: selectionSource } = loadSelectionMap(
    opts.input,
    opts.usePreselected,
    venuesInScope
  );

  const plannedVenues = [];
  const underFour = [];
  const skippedNoPicks = [];
  const missingStageFiles = [];
  let totalSourceBytes = 0;
  let totalPlannedWebps = 0;

  for (const v of venuesInScope) {
    const entry = selectionMap[v.city]?.[v.slug];
    if (!entry) {
      skippedNoPicks.push(`${v.city}/${v.slug}`);
      continue;
    }
    const files = resolveSelectedFiles(v.city, v.slug, entry);
    if (files.length === 0) {
      skippedNoPicks.push(`${v.city}/${v.slug}`);
      continue;
    }
    if (files.length < 4) {
      underFour.push({ key: `${v.city}/${v.slug}`, count: files.length });
    }

    const slots = [];
    for (let i = 0; i < files.length; i++) {
      const filename = files[i];
      const srcPath = path.resolve(STAGING_ROOT, v.city, v.slug, filename);
      if (!srcPath.startsWith(path.resolve(STAGING_ROOT) + path.sep)) {
        throw new Error(`Staging path traversal blocked: ${srcPath}`);
      }
      if (!fs.existsSync(srcPath)) {
        missingStageFiles.push(`${v.city}/${v.slug}/${filename}`);
        continue;
      }
      const stat = fs.statSync(srcPath);
      const meta = await sharp(srcPath).metadata();
      const outName = `${String(i + 1).padStart(2, "0")}.webp`;
      const outPath = path.join(PUBLIC_ROOT, "itinerary", "images", "venues", v.city, v.slug, outName);
      const publicPath = `${PUBLIC_VENUES_PREFIX}/${v.city}/${v.slug}/${outName}`;
      const targetWidth = meta.width ? Math.min(opts.maxWidth, meta.width) : null;
      const targetHeight =
        meta.width && meta.height ? Math.round((targetWidth / meta.width) * meta.height) : null;
      totalSourceBytes += stat.size;
      totalPlannedWebps++;
      slots.push({
        index: i + 1,
        srcPath,
        outPath,
        publicPath,
        sourceDims: `${meta.width || "?"}x${meta.height || "?"}`,
        targetDims: `${targetWidth || "?"}x${targetHeight || "?"}`,
        sourceBytes: stat.size,
      });
    }

    if (slots.length > 0) {
      plannedVenues.push({
        venue: v,
        key: `${v.city}/${v.slug}`,
        slots,
        publicPaths: slots.map((s) => s.publicPath),
      });
    }
  }

  if (missingStageFiles.length > 0) {
    throw new Error(
      `Missing ${missingStageFiles.length} staged source file(s): ${missingStageFiles.slice(0, 10).join(", ")}`
    );
  }

  // Load & match chinaItineraryData.ts via TypeScript AST
  const tsSrc = fs.readFileSync(ITINERARY_TS_PATH, "utf8");
  const sf = ts.createSourceFile("chinaItineraryData.ts", tsSrc, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const { targets } = collectItineraryTargets(tsSrc, sf);

  // Load & match savedReelsPlaces.json
  const savedSrc = fs.readFileSync(SAVED_PLACES_PATH, "utf8");
  const savedArr = JSON.parse(savedSrc);
  const savedByKey = new Map();
  for (const item of savedArr) {
    if (item && item.regionId && item.id) {
      savedByKey.set(`${item.regionId}::${item.id}`, item);
    }
  }

  const tsEdits = [];
  const editedObjKeys = new Set();
  const aliasCounts = { hotel: 0, step: 0, swap: 0, nearby: 0, backup: 0, saved: 0 };
  const unmatchedAliases = [];
  const duplicateTargetClaims = [];
  const plannedPathOwners = new Map(); // publicPath -> Set<venueKey>
  const updatedAliasDetails = [];
  const plannedPublicPathSet = new Set();

  for (const pv of plannedVenues) {
    for (const p of pv.publicPaths) {
      plannedPublicPathSet.add(p);
      if (!plannedPathOwners.has(p)) plannedPathOwners.set(p, new Set());
      plannedPathOwners.get(p).add(pv.key);
    }

    const aliases = Array.isArray(pv.venue.aliases) ? pv.venue.aliases : [];
    for (const alias of aliases) {
      const srcType = alias.source;
      if (srcType === "saved") {
        const key = `${pv.venue.city}::${alias.id}`;
        const item = savedByKey.get(key);
        if (!item) {
          unmatchedAliases.push({ venue: pv.key, alias });
          continue;
        }
        const claimKey = `saved::${key}`;
        if (editedObjKeys.has(claimKey)) {
          duplicateTargetClaims.push({ claimKey, venue: pv.key });
          continue;
        }
        editedObjKeys.add(claimKey);
        item.image = pv.publicPaths[0];
        item.images = pv.publicPaths;
        aliasCounts.saved++;
        updatedAliasDetails.push({
          venue: pv.key,
          source: "saved",
          id: alias.id,
          image: pv.publicPaths[0],
          count: pv.publicPaths.length,
        });
        continue;
      }

      if (!targets[srcType]) {
        unmatchedAliases.push({ venue: pv.key, alias, reason: `Unknown source "${srcType}"` });
        continue;
      }

      const matchId = srcType === "hotel" ? (alias.hotelName || alias.title || alias.id) : alias.id;
      const lookupKey = `${pv.venue.city}::${matchId}`;
      const matches = targets[srcType].get(lookupKey) || [];
      if (matches.length === 0) {
        unmatchedAliases.push({ venue: pv.key, alias, reason: `No AST match for ${lookupKey}` });
        continue;
      }
      if (matches.length > 1) {
        throw new Error(`Ambiguous AST match (${matches.length}) for ${srcType} ${lookupKey}`);
      }
      const match = matches[0];
      const claimKey = `${srcType}::${lookupKey}`;
      if (editedObjKeys.has(claimKey)) {
        duplicateTargetClaims.push({ claimKey, venue: pv.key });
        continue;
      }
      editedObjKeys.add(claimKey);

      const imgProp = getProp(match.objLit, "image");
      const imgsProp = getProp(match.objLit, "images");
      if (!imgProp || !imgsProp) {
        throw new Error(`Missing image or images property on ${srcType} ${lookupKey}`);
      }

      tsEdits.push({
        start: imgProp.initializer.getStart(sf),
        end: imgProp.initializer.getEnd(),
        text: JSON.stringify(pv.publicPaths[0]),
      });

      const propIndent = getLineIndent(tsSrc, imgsProp.getStart(sf));
      tsEdits.push({
        start: imgsProp.initializer.getStart(sf),
        end: imgsProp.initializer.getEnd(),
        text: formatImagesArray(pv.publicPaths, propIndent),
      });

      aliasCounts[srcType]++;
      updatedAliasDetails.push({
        venue: pv.key,
        source: srcType,
        id: matchId,
        image: pv.publicPaths[0],
        count: pv.publicPaths.length,
      });
    }
  }

  // Produce patched TS & JSON in memory first
  const patchedTs = applyReplacements(tsSrc, tsEdits);
  const patchedSavedJson = JSON.stringify(savedArr, null, 2) + "\n";

  // Write WebPs only if not --dry-run
  if (!opts.dryRun) {
    for (const pv of plannedVenues) {
      const outDir = path.join(PUBLIC_ROOT, "itinerary", "images", "venues", pv.venue.city, pv.venue.slug);
      fs.mkdirSync(outDir, { recursive: true });
      for (const slot of pv.slots) {
        await sharp(slot.srcPath)
          .rotate()
          .resize({ width: opts.maxWidth, withoutEnlargement: true })
          .webp({ quality: opts.quality })
          .toFile(slot.outPath);
      }
    }
  }

  // Verify patched state in memory (syntax, 0 broken paths, 0 cross-venue collisions on canonical venue paths)
  const checkSf = ts.createSourceFile("chinaItineraryData.ts", patchedTs, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  if (Array.isArray(checkSf.parseDiagnostics) && checkSf.parseDiagnostics.length > 0) {
    throw new Error(`Patched chinaItineraryData.ts has ${checkSf.parseDiagnostics.length} TS parse error(s)`);
  }
  const { rootObj: checkRoot, allObjects } = collectItineraryTargets(patchedTs, checkSf);

  const missingPaths = [];
  const venuePathUsers = new Map(); // "/itinerary/images/venues/{city}/{slug}/xx.webp" -> Set<canonicalKey>

  function recordPathCheck(imgPath, ownerLabel) {
    if (typeof imgPath !== "string" || !imgPath.startsWith("/")) return;
    if (imgPath.startsWith(PUBLIC_VENUES_PREFIX + "/")) {
      const rest = imgPath.slice((PUBLIC_VENUES_PREFIX + "/").length).split("/");
      if (rest.length >= 2) {
        const canonicalKey = `${rest[0]}/${rest[1]}`;
        if (!venuePathUsers.has(imgPath)) venuePathUsers.set(imgPath, new Set());
        venuePathUsers.get(imgPath).add(canonicalKey);
      }
      if (opts.dryRun) {
        if (!plannedPublicPathSet.has(imgPath) && !fs.existsSync(publicPathToDisk(imgPath))) {
          missingPaths.push({ owner: ownerLabel, path: imgPath });
        }
      } else {
        const diskPath = publicPathToDisk(imgPath);
        if (!fs.existsSync(diskPath) || fs.statSync(diskPath).size === 0) {
          missingPaths.push({ owner: ownerLabel, path: imgPath });
        }
      }
      return;
    }
    const diskPath = publicPathToDisk(imgPath);
    if (!fs.existsSync(diskPath)) {
      missingPaths.push({ owner: ownerLabel, path: imgPath });
    }
  }

  for (const obj of allObjects) {
    for (const p of getAllObjectImages(obj.objLit)) {
      recordPathCheck(p, `${obj.source}:${obj.regionId}:${obj.id}`);
    }
  }

  // Also check region heroes and booking deadline covers
  for (const regEl of getArrayElements(checkRoot, "regions")) {
    if (!ts.isObjectLiteralExpression(regEl)) continue;
    const rid = getStringProp(regEl, "id");
    const h = getStringProp(regEl, "heroImage");
    if (h) recordPathCheck(h, `region-hero:${rid}`);
    for (const el of getArrayElements(regEl, "heroImages")) {
      if (ts.isStringLiteral(el)) recordPathCheck(el.text, `region-heroes:${rid}`);
    }
  }
  for (const bEl of getArrayElements(checkRoot, "bookByDeadlines")) {
    if (!ts.isObjectLiteralExpression(bEl)) continue;
    const c = getStringProp(bEl, "coverImage");
    if (c) recordPathCheck(c, `deadline:${getStringProp(bEl, "id")}`);
  }
  for (const sItem of savedArr) {
    if (sItem.image) recordPathCheck(sItem.image, `saved:${sItem.id}`);
    if (Array.isArray(sItem.images)) {
      for (const p of sItem.images) recordPathCheck(p, `saved:${sItem.id}`);
    }
  }

  // Check cross-venue collisions across canonical venues
  const crossVenueCollisions = [];
  for (const [pubPath, owners] of plannedPathOwners.entries()) {
    if (owners.size > 1) {
      crossVenueCollisions.push({ path: pubPath, owners: [...owners] });
    }
  }
  // Check whether two different aliases claimed the same object target or distinct canonical slugs share a path
  const objectToVenues = new Map();
  for (const d of updatedAliasDetails) {
    const objKey = `${d.source}::${d.id}`;
    if (!objectToVenues.has(objKey)) objectToVenues.set(objKey, new Set());
    objectToVenues.get(objKey).add(d.venue);
  }
  for (const [objKey, set] of objectToVenues.entries()) {
    if (set.size > 1) {
      crossVenueCollisions.push({ object: objKey, owners: [...set] });
    }
  }

  // Write data files only if NOT dry-run and all hard checks pass
  const hasHardFailure =
    missingPaths.length > 0 ||
    crossVenueCollisions.length > 0 ||
    duplicateTargetClaims.length > 0;

  if (!opts.dryRun && hasHardFailure) {
    throw new Error(
      `Verification failed — aborting data file writes (missing=${missingPaths.length}, collisions=${crossVenueCollisions.length}, dupClaims=${duplicateTargetClaims.length})`
    );
  }

  if (!opts.dryRun) {
    fs.writeFileSync(ITINERARY_TS_PATH, patchedTs, "utf8");
    fs.writeFileSync(SAVED_PLACES_PATH, patchedSavedJson, "utf8");
  }

  // Print concise report
  const totalAliasesUpdated = Object.values(aliasCounts).reduce((a, b) => a + b, 0);
  console.log(opts.dryRun ? "=== DRY RUN (no files written) ===" : "=== COMMITTED ===");
  console.log(`Scope: --city=${opts.city}`);
  console.log(`Selections source: ${selectionSource}`);
  console.log(`Canonical venues in scope: ${venuesInScope.length}`);
  console.log(`Venues planned/committed: ${plannedVenues.length}`);
  console.log(`Venues skipped (no picks): ${skippedNoPicks.length}`);
  console.log(`Venues < 4 picks: ${underFour.length}`);
  if (underFour.length > 0) {
    console.log("  Under-4 list:", underFour.map((u) => `${u.key}(${u.count})`).join(", "));
  }
  console.log(
    `WebP outputs: ${totalPlannedWebps} (max ${opts.maxWidth}w, q${opts.quality}, withoutEnlargement; source total ${(totalSourceBytes / (1024 * 1024)).toFixed(2)} MiB)`
  );
  console.log(
    `Alias updates: ${totalAliasesUpdated} (hotel=${aliasCounts.hotel}, step=${aliasCounts.step}, swap=${aliasCounts.swap}, nearby=${aliasCounts.nearby}, backup=${aliasCounts.backup}, saved=${aliasCounts.saved})`
  );
  console.log(`Unmatched aliases: ${unmatchedAliases.length}`);
  if (unmatchedAliases.length > 0) {
    for (const u of unmatchedAliases.slice(0, 20)) {
      console.log(`  UNMATCHED: ${u.venue} -> ${u.alias.source}:${u.alias.hotelName || u.alias.id} (${u.reason || ""})`);
    }
  }
  console.log(`Duplicate target claims: ${duplicateTargetClaims.length}`);
  console.log(`Broken/missing paths: ${missingPaths.length}`);
  if (missingPaths.length > 0) {
    for (const m of missingPaths.slice(0, 20)) {
      console.log(`  MISSING: ${m.owner} -> ${m.path}`);
    }
  }
  console.log(`Cross-venue path collisions: ${crossVenueCollisions.length}`);
  if (crossVenueCollisions.length > 0) {
    for (const c of crossVenueCollisions.slice(0, 10)) {
      console.log("  COLLISION:", JSON.stringify(c));
    }
  }

  console.log("\nSample planned WebP outputs (first 12):");
  for (const pv of plannedVenues.slice(0, 4)) {
    for (const s of pv.slots.slice(0, 3)) {
      console.log(
        `  ${path.relative(REPO_ROOT, s.outPath).replace(/\\/g, "/")} <- ${pv.key}/${path.basename(s.srcPath)} (${s.sourceDims} -> ${s.targetDims})`
      );
    }
  }
  console.log(`Sample alias updates (first 10):`);
  for (const d of updatedAliasDetails.slice(0, 10)) {
    console.log(`  [${d.source}] ${d.id} -> ${d.image} (${d.count} imgs, venue=${d.venue})`);
  }

  if (hasHardFailure) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error("ERROR:", err.message);
  process.exit(1);
});
