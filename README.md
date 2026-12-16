# Twin Postcards — a spot-the-difference hunt

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/giber76/spot-the-difference-entry-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/giber76/spot-the-difference-entry-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

An entry for the [make.fun](https://make.fun) bounty
[best-spot-the-difference-game-20261216-0400](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400):
make the best spot-the-difference game.

Four hand-painted postcards — an aurora observatory, a caravan camp at
sunset, a sunken library read by fish, and a bakery chalet under the
gondola line — each printed twice, almost. 39 differences in all
(7 / 9 / 11 / 12), rising difficulty, three difficulty levels, streaks
that pay bonus points and seconds, limited gold-pulse hints, a keyboard
crosshair, and synthesised WebAudio sound. Every scene is painted in
procedural canvas code from a seeded generator, so the twins match
exactly except where a difference is planted. No network, no external
assets, no build step.

## Play

```sh
node serve.ts          # serves game/ on http://localhost:8080
```

Click (or tap) a difference on either postcard. Arrow keys move the
crosshair, Tab switches panel, Enter guesses, H spends a hint, P pauses,
R restarts, M mutes.

## Layout

- `game/index.html` + `game/css/style.css` — the desk, HUD and postcards
- `game/src/main.js` — boot, input, markers, overlays
- `game/src/engine.js` — rules: timer, scoring, streaks, hints
- `game/src/scenes.js` — the four postcards and all 39 differences as data
- `game/src/brush.js` — the shared paintbox (seeded, so twins match)
- `game/src/paint-*.js` — one painter per scene
- `game/src/sound.js` — synthesised WebAudio effects
- `game/src/shots.js` — staged moments for the screenshots
- `main.ts` — hands `game/` and `screenshots/` to the grader with a dossier

MIT licensed; see `LICENSE`.
