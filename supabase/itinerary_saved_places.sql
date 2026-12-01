-- Run this once in your CityPulse Supabase Dashboard -> SQL Editor
-- Creates the table used by /api/itinerary/saved-places

CREATE TABLE IF NOT EXISTS public.itinerary_saved_places (
  id text PRIMARY KEY,
  name text NOT NULL,
  chinese_name text NOT NULL DEFAULT '',
  region_id text NOT NULL CHECK (region_id IN ('chengdu', 'chongqing', 'yunnan', 'thailand')),
  category text NOT NULL CHECK (category IN ('cafe', 'food', 'activity', 'sight', 'shopping', 'other')),
  neighborhood text NOT NULL DEFAULT '',
  note text NOT NULL DEFAULT '',
  best_time text,
  est_cost text,
  transit_tip text,
  halal_hint boolean NOT NULL DEFAULT false,
  coords jsonb,
  image text,
  images jsonb,
  image_status text NOT NULL DEFAULT 'placeholder' CHECK (image_status IN ('placeholder', 'seeded')),
  source_url text NOT NULL DEFAULT '',
  source_platform text NOT NULL DEFAULT 'manual',
  source_author text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.itinerary_saved_places
  ADD COLUMN IF NOT EXISTS image_status text NOT NULL DEFAULT 'placeholder';

CREATE INDEX IF NOT EXISTS itinerary_saved_places_region_idx
  ON public.itinerary_saved_places (region_id, created_at DESC);

ALTER TABLE public.itinerary_saved_places ENABLE ROW LEVEL SECURITY;

-- Server routes use SUPABASE_SERVICE_ROLE_KEY (bypasses RLS).
-- Allow public read-only SELECT if ever queried with anon key:
DROP POLICY IF EXISTS "Allow public read of itinerary saved places" ON public.itinerary_saved_places;
CREATE POLICY "Allow public read of itinerary saved places"
  ON public.itinerary_saved_places
  FOR SELECT
  USING (true);
