# STATE.md: resume point (read first, keep under 30 lines)

Updated: 2026-12-25

## Now
- Task: Upgraded Chongqing Days 4–7 (`chinaItineraryData.ts`, moved Day 7 into `regionId: "chongqing"`) with user spots, SND/Daijia/Beicang/TESTBED 2 shopping, per-stop `swaps`/`nearbySpots`, live-verified YouTube `videoPreviews` + `shotList` + `lookForNote`, WGS-84 coords & map outlier chip (`CityMapView.tsx`, `SnakeDayTimeline.tsx`), 22 seeded Chongqing spots in `savedReelsPlaces.json` (52 total), and `docs/CHONGQING_CURRENT_SPLIT.csv` (107 rows).
- Verified: `MISSING_IMAGES=0`, `MISSING_CQ_COORDS=0`, `CSV_OK bad_rows=0`, `npm run verify` (`PASS tsc`, `PASS legal`, 0 design errors in touched files; 12 pre-existing errors untouched). Uncommitted locally on `main` above `2e33554`.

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
- 2026-12-23 — Pushed `/itinerary` editorial redesign, map fixes, Chengdu sync, PWA setup (`24644cb`), and Chengdu video previews (`2e33554`).
- 2026-12-18 — Added Shuhe hotel (9/9 hotels, 4/4 flights), legal/entry checklist, and 1-line `TripReadinessCard` + `ChecklistDetailSheet` (2-step confirm).
- 2026-11-29 — Built `/itinerary` China-first travel hub (`noindex`, Yunnan Plan A/B, Waiter Card, 33 local CC images).
- 2026-10-29 — Applied workspace harness; added pointer files and removed a dead doc reference.
- Audit phases 1-6 finished (legal, privacy, pricing, security headers, honeypot).
