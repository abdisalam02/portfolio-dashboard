# STATE.md: resume point (read first, keep under 30 lines)

Updated: 2026-12-26

## Now
- Chengdu (`252` WebPs, `21.49 MiB`) and Chongqing (`212` WebPs, `21.83 MiB`) at max `1000px` q75 (`43.32 MiB` total, `-42.4%`); `162/162` non-excluded spots have `>= 4` unique local WebPs, `0` `gen-*` or `<600px`-tall spot refs, `0` collisions (124 legacy kept; 7 `bookByDeadlines` covers still legacy).
- Timeline/map category guards fixed (`optical illusion` -> Sight, `stepType === "food"` before shopping keywords). `verify`: `PASS tsc`, `PASS legal`, 0 new design errors (12 pre-existing untouched).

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
