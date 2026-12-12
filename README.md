# Moonpost — a roguelike deckbuilder

[![make.fun](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/wx123ai/moonpost-deckbuilder/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/wx123ai/moonpost-deckbuilder/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)

You are the night postman. The moon's letters never arrived, and everything
on the rooftops wants them back. Cross a 12-row **room map** — battles,
elites, rest sites, a shop, mysteries, and the Drowned Postmaster at the top —
building your **deck** one reward at a time. The map ends the run, win or lose.

An original entry for the make.fun
["Make the best roguelike deckbuilder game"](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
bounty.

## How to play

- The first screen is a fight: your **hand** (5 cards), your **energy** orb
  (3 per turn), each enemy's **intent** bubble saying exactly what it will do
  after you end your turn, your **deck** piles, and the **room map** — all on
  one screen, all run long.
- **Click a card** to play it; attacks then ask you to click an enemy.
  Keys **1–9** play cards, **E**/Space ends the turn, **D** views the deck,
  **H** is help, **R** starts a new run.
- Win fights to add 1 of 3 cards to your deck (or skip and stay lean).
  Elites drop relics. Rest sites heal or upgrade a card. The shop sells
  cards, a relic, and card removal. Mystery rooms are a gamble.
- Statuses: **Ink** deals its number at the enemy's turn start then fades,
  **Vulnerable** takes +50% attack damage, **Weak** deals −25%.
- 30+ cards (attacks, skills, powers, exhausts, multi-hits, AoE), 9 enemy
  kinds with telegraphed move patterns, 8 relics, seeded runs (`?seed=`).

## Play it

```sh
node serve.ts
# open http://localhost:8080 in a desktop browser
```

No build step, no network: `game/` is plain static files
(`game/index.html`, `game/style.css`, ES modules under `game/src/`),
all art is hand-drawn inline SVG, all sound is synthesized with WebAudio.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to `/output` and writes
`/output/dossier.json` with the kit's `vendor/makefun-game.ts`.

## Files

- `game/index.html` — the page shell.
- `game/style.css` — moonlit layout: map/deck rail, arena, hand and energy.
- `game/src/data.js` — cards, enemies, relics, events, room metadata.
- `game/src/state.js` — run and combat rules (map, intents, statuses).
- `game/src/render.js` — DOM rendering of map, deck, intents, hand, energy.
- `game/src/art.js` — inline SVG postman and enemies.
- `game/src/audio.js` — synthesized sound, no audio files.
- `game/src/rng.js` — seeded randomness.
- `game/src/main.js` — input, screen flow, screenshot scenes (`?shot=`).
- `shots.json` — which scene each screenshot is.
- `serve.ts` — local static server for play-testing.
- `main.ts` — the hand-in program.
