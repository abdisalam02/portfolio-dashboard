import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { INITIAL_SAVED_PLACES, SavedReelPlace } from "@/data/savedReelsPlaces";

const DATA_FILE_PATH = path.join(
  process.cwd(),
  "src",
  "data",
  "savedReelsPlaces.json"
);
const UPSTASH_KEY = "ag_itinerary:saved_places_v1";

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
    return Array.isArray(parsed) ? (parsed as SavedReelPlace[]) : INITIAL_SAVED_PLACES;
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

export async function GET() {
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

  if (hasUpstash()) {
    if (!verifyStudioPinHeader(req)) {
      return NextResponse.json(
        { ok: false, error: "Studio PIN required to save to cloud sync." },
        { status: 401 }
      );
    }
    const existing = await readUpstashPlaces();
    const map = new Map(existing.map((p) => [p.id, p]));
    for (const p of incoming) {
      if (p?.id) map.set(p.id, p);
    }
    const merged = Array.from(map.values()).sort((a, b) =>
      (b.createdAt || "").localeCompare(a.createdAt || "")
    );
    await writeUpstashPlaces(merged);
    return NextResponse.json({ ok: true, storageMode: "upstash", places: merged });
  }

  if (isLocalDev()) {
    const existing = await readRepoJsonPlaces();
    const map = new Map(existing.map((p) => [p.id, p]));
    for (const p of incoming) {
      if (p?.id) map.set(p.id, p);
    }
    const merged = Array.from(map.values()).sort((a, b) =>
      (b.createdAt || "").localeCompare(a.createdAt || "")
    );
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

  if (hasUpstash()) {
    if (!verifyStudioPinHeader(req)) {
      return NextResponse.json(
        { ok: false, error: "Studio PIN required." },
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
