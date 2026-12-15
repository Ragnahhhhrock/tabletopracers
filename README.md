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

## Run locally

It's a static site with no build step: open `index.html`, or serve the folder (`npx serve .`).

## Deploy

Any static host works. For Cloudflare Pages, point it at this repo with no build command and `/` as the output directory.
