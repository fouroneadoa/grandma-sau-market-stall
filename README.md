# Grandma Sau's Market Stall

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/fouroneadoa/grandma-sau-market-stall/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/fouroneadoa/grandma-sau-market-stall/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Bounty: [best-spot-the-difference-game-20261215-0400 on make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

**30 changes, 3 mornings, every find tells a story.**

A spot-the-difference game at one little market stall, seen at three moments
of the same morning: 05:00 lanterns before dawn, 07:00 first sun and first
customer, 09:00 rain on the green tarp. Grandma Sau, little Mit and Mun the
cat are in every scene - but ten big things change in each panel pair.

## The one rule

**FIND +200 | HINT -150 | WRONG GUESS -30s - call it, or pay for the hint.**

Every difference is large and readable at a glance: things vanish, change
colour, move across the stall, or turn into something else. Each find rings
red on both panels and adds its little story to the strip below
("Mun the cat slipped away", "The oil lamp went out", ...).

## How to play

- Click a change on **either** panel. Right: +200 and the story. Wrong: -30 seconds.
- `H` or the hint rule: a pulsing yellow ring shows one unfound change for 3s, for -150.
- `P` pause, `R` restart the morning, `M` mute (WebAudio blips, no audio files).
- 3:00 per scene. Find all 10 to open the next morning; 30/30 earns the trophy,
  with a time bonus of +2 per second left in each scene.

## Run it

Open `game/index.html` in any browser - one self-contained file, inline
Canvas 2D art drawn entirely in code, no network, no libraries.
Screenshot presets: `game/index.html?shot=0` .. `?shot=3`.

Build the make.fun entry (Node 22+, stdlib only):

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts   # or OUT_DIR=out
```

This copies `game/` and `screenshots/` into the output directory and writes
`dossier.json` via the vendored `vendor/makefun-game.ts`.
