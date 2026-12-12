# Moonpost — test notes

## Logic simulation (headless, state.js only)

A greedy bot (plays every affordable card at the weakest enemy, takes the
first reward card, never shops or upgrades) played 60 seeded full runs:
12 wins / 48 losses / 0 stuck. A human reading enemy intents, choosing
rewards, resting and shopping does considerably better; the run is
completable and never soft-locks.

## Browser test (headless Chrome via playwright-core, 1280×800)

- First screen contains ROOM MAP, DECK, ENERGY, YOUR HAND and ENEMY INTENT.
- Clicking cards (including targeted attacks) and END TURN advances to
  TURN 2 with a fresh hand and rolled intents.
- No console errors, no page errors, no external network requests
  (all requests are the game's own static files).

## Screenshots (real renders, `?shot=` scenes in game/src/main.js)

1. `1-cover.jpg` — turn-2 battle vs two enemies: room map with progress,
   deck/draw/hand/discard piles, energy 3/3, 5-card hand, two labeled
   ENEMY INTENT bubbles (Weaken 2 / Attack 9).
2. `2-reward.jpg` — pick-1-of-3 card reward growing the deck.
3. `3-map.jpg` — choosing the next room (battle / elite / shop) on the map.
4. `4-boss.jpg` — the Drowned Postmaster charging a 26-damage intent.

## Hand-in

`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` writes game/,
screenshots/ and dossier.json without refusal; two runs are byte-identical.
