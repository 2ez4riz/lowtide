# LOWTIDE — the sea only gives at low tide: fish the pools it leaves behind, never the open water — 36 species × 4 tide zones × 5 baits, 12 named pools

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/2ez4riz/lowtide/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/2ez4riz/lowtide/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

A complete, original fishing game in one static HTML file — offline, desktop
browser, keyboard + mouse, no assets, no network requests. Built for the
make.fun bounty **"Make the best fishing game"** ($100).

## The rule

**The sea only gives at low tide.** The open sea at the top of the screen is
forbidden water — it gives nothing. What the tide leaves behind is a mudflat
of shrinking pools, and the fish trapped in them panic as the water drops:
**the drier the pool, the more its fish are worth** (up to ×6 panic). So the
whole game is routing — read the pool clock, run to the driest, richest pool
before it dries out, cast, and stop the reel needle in the gold. Wait too
long and the pool is mud; fish the safe wet pools and the market pays pennies.

- **36 species** — 12 families × 3 tiers (Glass Eel → Greater Glass Eel →
  Elder Glass Eel…), generated from one table; each species lives in one
  zone, wants one bait, and has its own value. Elder tier is ★ rare.
- **4 tide zones** — Mudshelf, Crackbed, Saltpan, Deep Pocket; 9 species each.
- **5 baits** — Crab Bit, Shrimp, Mudworm, Silver Lure, Rotten Bait
  (keys 1–5); the right bait pays ×1.8.
- **12 named pools** — Widow Pool, Crackmouth, Salt Mirror, Eel Throat,
  Amber Sink, Last Water, Crab Court, Widow's Pocket, Tin Pan, Sorrow Drain,
  Pearl Hollow, The Sump. **Each tide leaves 7 of the 12 behind** (the
  window rotates every tide), each with a drying clock, a risk ring
  (green → yellow → red), a $–$$$$$ yield readout and a panic multiplier.
- **The day is priced:** every catch is counted (CAUGHT, chain, dex) and
  sold into the **Day's Worth / Market** board — total coins plus the last
  price paid per species. Par is 250,000 before the tide returns (180s).
- **Shown in the screenshots:** open sea vs. mudflat pools, the dashed route
  to the driest pool with NEXT cue, a ★ rare Elder Moon Snapper on the line
  with splash and reel bar, the market stall sell-up board, and the
  36-species dex grid.

## Play

Open `game/index.html` in desktop Chrome. WASD/arrows or click to route,
**Space** to cast and again to reel (gold ×3, blue ×2), **1–5** bait,
**M** market board, **X** species dex, **R** next tide after sell-up.
Screenshot states: `?shot=main|catch|shop|dex`.

## Hand-in

`main.ts` (Node 22, stdlib only) copies `game/` and `screenshots/` to the
output directory and writes `dossier.json` with the vendored make.fun library:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed. Original idea, names and art; no commercial game copied.
