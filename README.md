# Table-Top Racers

A mobile-first isometric racer: tiny cars racing around household tracks.

| # | Track | Room | Difficulty |
|---|-------|------|------------|
| 1 | Breakfast Run | Dining table | Beginner |
| 2 | Rug Rally | Living room floor | Intermediate |
| 3 | Duvet Dash | Bedroom | Advanced |
| 4 | Soap Slide | Bathroom tiles | Expert |

Finish in the top 3 to unlock the next track. Progress and best times are saved in the browser.

**Controls:** your car accelerates by itself. On phones, hold ◀ (bottom left) or ▶ (bottom right) to steer, and hold both to brake. On desktop, ← → or A / D to steer (both together to brake), P to pause.

## High scores

Fastest race time per player on each track. Where the scores are kept depends on where the game runs:

- **Cloudflare Worker** (`worker/index.js`): serves the game from `public/` and a small API backed by the D1 database `tabletopracers-scores`. Each race gets a one-time token from `POST /api/start`, and `POST /api/scores` rejects times faster than the time since that token was issued.
- **Claude artifact preview**: uses the artifact's shared database.
- **Anywhere else** (e.g. opening the file directly): saved on that device only.

## Run locally

Static game, no build step: open `public/index.html`, or run `npx wrangler dev` to get the Worker and a local scores database too.

## Deploy

Live at **https://tabletopracers.tiltrally.com** (a Worker custom domain on the tiltrally.com zone).


Every push to `main` deploys the Worker through GitHub Actions (`.github/workflows/deploy.yml`). The repo needs two secrets: `CLOUDFLARE_API_TOKEN` (Account: *Workers Scripts Edit* and *D1 Edit*; Zone tiltrally.com: *Workers Routes Edit*, *DNS Edit* and *Zone Read*) and `CLOUDFLARE_ACCOUNT_ID`.

## Tiny Truck Thunder (monster truck spin-off)

`public/trucks/` is a standalone variant served at `/trucks/`: tiny monster trucks on backyard tracks with kicker ramps, table-tops, hills and whoops. Rockets, oil slicks and mines from `?` crates, nitros, cash pickups, and a garage between races for engine, tyre, suspension and armour upgrades (saved in localStorage key `tiny-truck-thunder-v1`). Test hook: `window.__ttt`.
