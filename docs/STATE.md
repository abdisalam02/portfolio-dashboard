# STATE.md: resume point (read first, keep under 30 lines)

Updated: 2026-12-23

## Now
- Task: Completed Phases 1–4 mobile editorial redesign of `/itinerary` (`Fraunces` + warm linen palette, bottom nav, hairline timeline + `StepOptionsSheet`, Spot Detail sheet, warm-paper MapLibre Positron + fixed pin offset and preview card overflow) and Chengdu Master Spot Plan sync (`savedReelsPlaces.json` 32 -> 30, `CHENGDU_CURRENT_SPLIT.csv` 85 rows).
- Verified: `npm run verify` (`PASS tsc`, `PASS legal`, 0 design errors in touched files; 12 pre-existing errors untouched), `npm run build` (28/28 routes). Uncommitted locally on `main` above `4e669ee`.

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
- 2026-12-18 — Added Shuhe hotel (9/9 hotels, 4/4 flights), legal/entry checklist, and 1-line `TripReadinessCard` + `ChecklistDetailSheet` (2-step confirm).
- 2026-11-29 — Built `/itinerary` China-first travel hub (`noindex`, Yunnan Plan A/B, Waiter Card, 33 local CC images).
- 2026-10-29 — Applied workspace harness; added pointer files and removed a dead doc reference.
- Audit phases 1-6 finished (legal, privacy, pricing, security headers, honeypot).
- Installed `check-design.mjs`, `gen-arch.mjs`, `verify.mjs` and updated `package.json`.
