# STATE.md: resume point (read first, keep under 30 lines)

Updated: 2026-11-29

## Now
- Task: Upgraded `/itinerary` with taller mobile map + photo-thumbnail pins + in-map popup (`More` → `SpotDetailSheet`), dedicated `Places` page (`SavedPlacesPageView.tsx`), floating bottom-right Save/Waiter dock, 7 new Wikimedia `saved-*.jpg` photos, and `supabase/itinerary_saved_places.sql` + PostgREST sync.
- Uncommitted changes: `SavedPlacesPageView.tsx`, `CityMapView.tsx`, `SpotDetailSheet.tsx`, `ItineraryApp.tsx`, `savedReelsPlaces.*`, `extract-url/route.ts`, `saved-places/route.ts`, `supabase/`, `public/itinerary/images/saved-*.jpg`, `docs/*`. TODO-VERIFY: Fancy Components & Skiper UI in `docs/ASSETS.md`.

## Next (max 3)
1. Split `LuffyCakesView.tsx` (1,857 lines) into data, configurator, voucher
2. Split `StudioKloNailsView.tsx` (1,168 lines) into data, lookbook, booking
3. Split `registry.ts` (2,234 lines) into category modules + `INDEX.json`

## Decisions made (don't reopen)
- Demos: only Studio Klō (`/demo/nails`) and Luffy Cakes (`/demo/cakes`) active. Old demos moved to `archive/old-demos/`.
- Architecture map: generated via `npm run arch` -> `docs/ARCHITECTURE.md`.
- Global vs Workspace: `~/.gemini/GEMINI.md` is universal; repo `GEMINI.md` governs this project and wins on conflict.

## Open items
- CSP `style-src` blocks Fontshare (`api.fontshare.com`); headings fall back to sans. Needs self-host or allowlist.
- TODO-VERIFY: Sole proprietorship registration in `src/config/legal.ts`.
- TODO-VERIFY: Written client permissions for Gangina and MNO.CRM.
- TODO-VERIFY: Clear rights for Pinterest demo images in `docs/ASSETS.md`.

## Recent (max 5, one line each)
- 2026-11-29 — Built `/itinerary` China-first travel hub (`noindex`, Yunnan Plan A/B, Waiter Card, 33 local CC images).
- 2026-10-29 — Applied workspace harness; added pointer files and removed a dead doc reference.
- Audit phases 1-6 finished (legal, privacy, pricing, security headers, honeypot).
- Installed `check-design.mjs`, `gen-arch.mjs`, `verify.mjs` and updated `package.json`.
