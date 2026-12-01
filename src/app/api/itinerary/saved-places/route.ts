import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import {
  INITIAL_SAVED_PLACES,
  SavedImageStatus,
  SavedReelPlace,
} from "@/data/savedReelsPlaces";

const DATA_FILE_PATH = path.join(
  process.cwd(),
  "src",
  "data",
  "savedReelsPlaces.json"
);
const UPSTASH_KEY = "ag_itinerary:saved_places_v1";

function getSupabaseConfig(): { url: string; serviceKey: string } | null {
  const url = (
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    ""
  )
    .trim()
    .replace(/\/+$/, "");
  const serviceKey = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    ""
  ).trim();
  if (!url || !serviceKey || serviceKey === "replace-with-your-secret-key") {
    return null;
  }
  return { url, serviceKey };
}

function hasUpstash(): boolean {
  return Boolean(
    process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  );
}

function isLocalDev(): boolean {
  return process.env.NODE_ENV === "development";
}

function verifyStudioPinHeader(req: NextRequest): boolean {
  const expected = process.env.STUDIO_PIN;
  if (!expected) return true;
  if (isLocalDev()) return true;
  const provided = req.headers.get("x-studio-pin") || "";
  if (!provided) return false;

  const hA = crypto.createHash("sha256").update(expected).digest();
  const hB = crypto.createHash("sha256").update(provided).digest();
  return crypto.timingSafeEqual(hA, hB);
}

interface SupabaseRow {
  id: string;
  name: string;
  chinese_name: string;
  region_id: SavedReelPlace["regionId"];
  category: SavedReelPlace["category"];
  neighborhood: string;
  note: string;
  best_time?: string | null;
  est_cost?: string | null;
  transit_tip?: string | null;
  halal_hint?: boolean | null;
  coords?: [number, number] | null;
  image?: string | null;
  images?: string[] | null;
  image_status?: SavedImageStatus | null;
  source_url?: string | null;
  source_platform?: SavedReelPlace["sourcePlatform"] | null;
  source_author?: string | null;
  created_at?: string | null;
}

function rowToPlace(r: SupabaseRow): SavedReelPlace {
  return {
    id: r.id,
    name: r.name,
    chineseName: r.chinese_name || r.name,
    regionId: r.region_id,
    category: r.category,
    neighborhood: r.neighborhood || "",
    note: r.note || "",
    bestTime: r.best_time || undefined,
    estCost: r.est_cost || undefined,
    transitTip: r.transit_tip || undefined,
    halalHint: Boolean(r.halal_hint),
    coords: Array.isArray(r.coords) && r.coords.length === 2 ? r.coords : undefined,
    image: r.image || undefined,
    images: Array.isArray(r.images) ? r.images : undefined,
    imageStatus: r.image_status === "seeded" ? "seeded" : "placeholder",
    sourceUrl: r.source_url || "",
    sourcePlatform: r.source_platform || "manual",
    sourceAuthor: r.source_author || undefined,
    createdAt: r.created_at || new Date().toISOString(),
  };
}

function placeToRow(p: SavedReelPlace): SupabaseRow {
  return {
    id: p.id,
    name: p.name,
    chinese_name: p.chineseName || p.name,
    region_id: p.regionId,
    category: p.category,
    neighborhood: p.neighborhood || "",
    note: p.note || "",
    best_time: p.bestTime || null,
    est_cost: p.estCost || null,
    transit_tip: p.transitTip || null,
    halal_hint: Boolean(p.halalHint),
    coords: p.coords || null,
    image: p.image || null,
    images: p.images || null,
    image_status: p.imageStatus === "seeded" ? "seeded" : "placeholder",
    source_url: p.sourceUrl || "",
    source_platform: p.sourcePlatform || "manual",
    source_author: p.sourceAuthor || null,
    created_at: p.createdAt || new Date().toISOString(),
  };
}

async function readSupabasePlaces(cfg: {
  url: string;
  serviceKey: string;
}): Promise<SavedReelPlace[] | null> {
  try {
    const res = await fetch(
      `${cfg.url}/rest/v1/itinerary_saved_places?select=*&order=created_at.desc`,
      {
        headers: {
          apikey: cfg.serviceKey,
          Authorization: `Bearer ${cfg.serviceKey}`,
        },
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as SupabaseRow[];
    return Array.isArray(rows) ? rows.map(rowToPlace) : [];
  } catch {
    return null;
  }
}

async function upsertSupabasePlaces(
  cfg: { url: string; serviceKey: string },
  incoming: SavedReelPlace[]
): Promise<boolean> {
  try {
    const res = await fetch(
      `${cfg.url}/rest/v1/itinerary_saved_places?on_conflict=id`,
      {
        method: "POST",
        headers: {
          apikey: cfg.serviceKey,
          Authorization: `Bearer ${cfg.serviceKey}`,
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates",
        },
        body: JSON.stringify(incoming.map(placeToRow)),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

async function deleteSupabasePlace(
  cfg: { url: string; serviceKey: string },
  id: string
): Promise<boolean> {
  try {
    const res = await fetch(
      `${cfg.url}/rest/v1/itinerary_saved_places?id=eq.${encodeURIComponent(id)}`,
      {
        method: "DELETE",
        headers: {
          apikey: cfg.serviceKey,
          Authorization: `Bearer ${cfg.serviceKey}`,
        },
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

async function readUpstashPlaces(): Promise<SavedReelPlace[]> {
  const baseUrl = process.env.UPSTASH_REDIS_REST_URL!;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN!;
  const res = await fetch(`${baseUrl}/get/${encodeURIComponent(UPSTASH_KEY)}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) return INITIAL_SAVED_PLACES;
  const payload = (await res.json()) as { result?: string | null };
  if (!payload?.result) return INITIAL_SAVED_PLACES;
  try {
    const parsed = JSON.parse(payload.result);
    return Array.isArray(parsed)
      ? (parsed as SavedReelPlace[])
      : INITIAL_SAVED_PLACES;
  } catch {
    return INITIAL_SAVED_PLACES;
  }
}

async function writeUpstashPlaces(list: SavedReelPlace[]): Promise<void> {
  const baseUrl = process.env.UPSTASH_REDIS_REST_URL!;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN!;
  await fetch(`${baseUrl}/set/${encodeURIComponent(UPSTASH_KEY)}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(JSON.stringify(list)),
  });
}

async function readRepoJsonPlaces(): Promise<SavedReelPlace[]> {
  try {
    const raw = await fs.readFile(DATA_FILE_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedReelPlace[]) : [];
  } catch {
    return INITIAL_SAVED_PLACES;
  }
}

async function writeRepoJsonPlaces(list: SavedReelPlace[]): Promise<void> {
  await fs.writeFile(DATA_FILE_PATH, `${JSON.stringify(list, null, 2)}\n`, "utf8");
}

function mergeSort(
  existing: SavedReelPlace[],
  incoming: SavedReelPlace[]
): SavedReelPlace[] {
  const map = new Map(existing.map((p) => [p.id, p]));
  for (const p of incoming) {
    if (p?.id) map.set(p.id, p);
  }
  return Array.from(map.values()).sort((a, b) =>
    (b.createdAt || "").localeCompare(a.createdAt || "")
  );
}

export async function GET() {
  const sb = getSupabaseConfig();
  if (sb) {
    const places = await readSupabasePlaces(sb);
    if (places) {
      return NextResponse.json({
        ok: true,
        storageMode: "supabase",
        places: places.length > 0 ? places : INITIAL_SAVED_PLACES,
      });
    }
  }
  if (hasUpstash()) {
    const places = await readUpstashPlaces();
    return NextResponse.json({ ok: true, storageMode: "upstash", places });
  }
  if (isLocalDev()) {
    const places = await readRepoJsonPlaces();
    return NextResponse.json({ ok: true, storageMode: "local-repo", places });
  }
  return NextResponse.json({
    ok: true,
    storageMode: "browser-only",
    places: INITIAL_SAVED_PLACES,
  });
}

export async function POST(req: NextRequest) {
  let body: { places?: SavedReelPlace[] };
  try {
    body = (await req.json()) as { places?: SavedReelPlace[] };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const incoming = Array.isArray(body.places) ? body.places : [];
  if (incoming.length === 0) {
    return NextResponse.json(
      { ok: false, error: "No places provided." },
      { status: 400 }
    );
  }

  const sb = getSupabaseConfig();
  if (sb) {
    if (!verifyStudioPinHeader(req)) {
      return NextResponse.json(
        { ok: false, error: "Studio PIN required." },
        { status: 401 }
      );
    }
    const ok = await upsertSupabasePlaces(sb, incoming);
    if (ok) {
      const updated = (await readSupabasePlaces(sb)) || incoming;
      if (isLocalDev()) {
        const localExisting = await readRepoJsonPlaces();
        await writeRepoJsonPlaces(mergeSort(localExisting, incoming));
      }
      return NextResponse.json({
        ok: true,
        storageMode: "supabase",
        places: updated,
      });
    }
  }

  if (hasUpstash()) {
    if (!verifyStudioPinHeader(req)) {
      return NextResponse.json(
        { ok: false, error: "Studio PIN required to save to cloud sync." },
        { status: 401 }
      );
    }
    const existing = await readUpstashPlaces();
    const merged = mergeSort(existing, incoming);
    await writeUpstashPlaces(merged);
    return NextResponse.json({ ok: true, storageMode: "upstash", places: merged });
  }

  if (isLocalDev()) {
    const existing = await readRepoJsonPlaces();
    const merged = mergeSort(existing, incoming);
    await writeRepoJsonPlaces(merged);
    return NextResponse.json({ ok: true, storageMode: "local-repo", places: merged });
  }

  return NextResponse.json({
    ok: true,
    storageMode: "browser-only",
    places: incoming,
  });
}

export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json(
      { ok: false, error: "Missing place id." },
      { status: 400 }
    );
  }

  const sb = getSupabaseConfig();
  if (sb) {
    if (!verifyStudioPinHeader(req)) {
      return NextResponse.json(
        { ok: false, error: "Studio PIN required." },
        { status: 401 }
      );
    }
    const ok = await deleteSupabasePlace(sb, id);
    if (ok) {
      if (isLocalDev()) {
        const localExisting = await readRepoJsonPlaces();
        await writeRepoJsonPlaces(localExisting.filter((p) => p.id !== id));
      }
      const updated = (await readSupabasePlaces(sb)) || [];
      return NextResponse.json({
        ok: true,
        storageMode: "supabase",
        places: updated,
      });
    }
  }

  if (hasUpstash()) {
    if (!verifyStudioPinHeader(req)) {
      return NextResponse.json(
        { ok: false, error: "Studio PIN required to save to cloud sync." },
        { status: 401 }
      );
    }
    const existing = await readUpstashPlaces();
    const next = existing.filter((p) => p.id !== id);
    await writeUpstashPlaces(next);
    return NextResponse.json({ ok: true, storageMode: "upstash", places: next });
  }

  if (isLocalDev()) {
    const existing = await readRepoJsonPlaces();
    const next = existing.filter((p) => p.id !== id);
    await writeRepoJsonPlaces(next);
    return NextResponse.json({ ok: true, storageMode: "local-repo", places: next });
  }

  return NextResponse.json({
    ok: true,
    storageMode: "browser-only",
    deletedId: id,
  });
}
