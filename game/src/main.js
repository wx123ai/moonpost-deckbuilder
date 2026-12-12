// Moonpost entry point: input, screen flow and screenshot scenes.
// Click a card, click an enemy; the map, deck, energy and intents
// never leave the screen.

import { makeRng, seedFromQuery } from './rng.js';
import { CARD_BY_ID, cardDef } from './data.js';
import {
  newRun, enterRoom, playCard, endTurn, afterRoom, applyEventChoice,
  gainRelic, inst, say,
} from './state.js';
import { render } from './render.js';
import { sfx, setMuted } from './audio.js';

const root = document.getElementById('app');
const query = new URLSearchParams(location.search);
let run = freshRun();

function freshRun() {
  const seed = seedFromQuery();
  const r = newRun(makeRng(seed), seed);
  // Straight into the first doorstep fight: hand, energy, intents,
  // deck and room map are all on the first screen.
  enterRoom(r, r.map[0][1] || r.map[0][0]);
  if (r.mode !== 'battle') { r.at = null; enterRoom(r, r.map[0].find((n) => n.type === 'battle') || r.map[0][0]); }
  return r;
}

function draw() {
  render(run, root);
  run.fx = [];
  run.shake = 0;
}

function afterAction(sound) {
  if (sound) sound();
  if (run.mode === 'win') sfx.win();
  if (run.mode === 'over') sfx.lose();
  draw();
}

function clickCard(uid) {
  const c = run.combat;
  if (!c || run.mode !== 'battle') return;
  const card = c.hand.find((x) => x.uid === uid);
  if (!card) return;
  const def = cardDef(card);
  if (def.cost > c.energy) { say(run, `Need ${def.cost} energy for ${def.name} — you have ${c.energy}.`); draw(); return; }
  if (def.target === 'enemy') {
    if (run.selected === uid) { run.selected = null; draw(); return; }
    const alive = c.enemies.filter((e) => e.hp > 0);
    if (alive.length === 1) { playCard(run, uid, alive[0].uid); afterAction(sfx.hit); return; }
    run.selected = uid;
    run.banner = `${def.name}: now click an enemy to deliver it.`;
    sfx.card();
    draw();
    return;
  }
  playCard(run, uid);
  afterAction(def.block ? sfx.block : sfx.card);
}

const actions = {
  card: (el) => clickCard(Number(el.dataset.uid)),
  enemy: (el) => {
    if (run.selected === null) return;
    const uid = run.selected;
    if (playCard(run, uid, Number(el.dataset.uid))) afterAction(sfx.hit);
  },
  'end-turn': () => { endTurn(run); afterAction(run.hp > 0 ? sfx.turn : null); },
  room: (el) => {
    if (run.mode !== 'choose') return;
    const node = run.map[Number(el.dataset.row)][Number(el.dataset.col)];
    enterRoom(run, node);
    afterAction(sfx.bell);
  },
  'reward-card': (el) => {
    const card = run.reward.cards.find((x) => x.uid === Number(el.dataset.uid));
    if (card) { run.deck.push(card); say(run, `${CARD_BY_ID[card.id].name} added to your deck.`); }
    afterRoom(run);
    afterAction(sfx.card);
  },
  'skip-reward': () => { afterRoom(run); draw(); },
  'take-relic': () => {
    gainRelic(run, run.reward.relic);
    run.reward.takenRelic = true;
    afterAction(sfx.coin);
  },
  'buy-card': (el) => {
    const item = run.shop.cards.find((x) => x.card.uid === Number(el.dataset.uid));
    if (!item || item.sold || run.gold < item.price) return;
    run.gold -= item.price;
    item.sold = true;
    run.deck.push(item.card);
    say(run, `Bought ${CARD_BY_ID[item.card.id].name}.`);
    afterAction(sfx.coin);
  },
  'buy-relic': () => {
    if (run.gold < run.shop.relicPrice) return;
    run.gold -= run.shop.relicPrice;
    run.shop.relicSold = true;
    gainRelic(run, run.shop.relic);
    afterAction(sfx.coin);
  },
  'buy-remove': () => { run.pickCard = 'remove'; draw(); },
  leave: () => { run.roomsDone++; afterRoom(run); draw(); },
  'rest-heal': () => {
    const heal = Math.round(run.maxHp * 0.3);
    run.hp = Math.min(run.maxHp, run.hp + heal);
    say(run, `Rested. Healed ${heal} HP.`);
    run.roomsDone++;
    afterRoom(run);
    afterAction(sfx.bell);
  },
  'rest-upgrade': () => { run.pickCard = 'upgrade'; draw(); },
  'pick-card': (el) => {
    const card = run.deck.find((x) => x.uid === Number(el.dataset.uid));
    if (!card) return;
    if (run.pickCard === 'remove') {
      run.gold -= run.shop.removePrice;
      run.shop.removed = true;
      run.deck = run.deck.filter((x) => x.uid !== card.uid);
      say(run, `Threw ${CARD_BY_ID[card.id].name} off the roof.`);
      run.pickCard = null;
      afterAction(sfx.coin);
    } else if (run.pickCard === 'upgrade') {
      if (card.upgraded) { say(run, 'That card is already upgraded.'); draw(); return; }
      card.upgraded = true;
      say(run, `${CARD_BY_ID[card.id].name} upgraded.`);
      run.pickCard = null;
      run.roomsDone++;
      afterRoom(run);
      afterAction(sfx.bell);
    }
  },
  'event-choice': (el) => {
    applyEventChoice(run, run.event.choices[Number(el.dataset.index)]);
    afterAction(sfx.bell);
  },
  'view-deck': () => { run.showDeck = true; draw(); },
  'close-deck': () => { run.showDeck = false; run.pickCard = null; draw(); },
  help: () => { run.showHelp = true; draw(); },
  'close-help': () => { run.showHelp = false; draw(); },
  mute: () => { run.muted = !run.muted; setMuted(run.muted); draw(); },
  restart: () => { run = freshRun(); draw(); },
  noop: () => {},
};

root.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el || el.disabled) return;
  const fn = actions[el.dataset.action];
  if (fn) fn(el);
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'escape') {
    run.showDeck = false; run.showHelp = false; run.pickCard = null; run.selected = null;
    draw(); return;
  }
  if (run.showDeck || run.showHelp || run.pickCard) return;
  if (key >= '1' && key <= '9' && run.mode === 'battle') {
    const card = run.combat.hand[Number(key) - 1];
    if (card) clickCard(card.uid);
  } else if ((key === 'e' || key === ' ') && run.mode === 'battle') {
    event.preventDefault();
    actions['end-turn']();
  } else if (key === 'd') { run.showDeck = true; draw(); }
  else if (key === 'h') { run.showHelp = true; draw(); }
  else if (key === 'r') { run = freshRun(); draw(); }
});

// ---- screenshot scenes: real game states, staged deterministically ----
function stageShot(name) {
  const rng = makeRng(20261213);
  run = newRun(rng, 20261213);
  run.deck = [
    'stamp-strike', 'stamp-strike', 'stamp-strike', 'paper-shield', 'paper-shield',
    'paper-shield', 'lantern-swing', 'quick-post', 'ink-splash', 'red-string',
    'sealed-envelope', 'double-stamp', 'sorting-hands', 'heavy-parcel',
  ].map((id, i) => inst(id, i === 6));
  run.relics = [
    { id: 'brass-lantern', name: 'Brass Lantern', icon: '☾', text: '+1 Energy on the first turn of each fight.' },
    { id: 'kettle', name: "Watchman's Kettle", icon: '♨', text: 'Heal 3 HP after every fight.' },
  ];
  run.gold = 118;
  run.hp = 57;
  // Walk the map to row 4 so the ROOM MAP shows a run in progress.
  for (let row = 0; row <= 3; row++) {
    const node = run.map[row][Math.min(1, run.map[row].length - 1)];
    run.visited.add(`${row}:${node.col}`);
    run.at = { row, col: node.col };
  }
  const here = run.map[4][Math.min(1, run.map[4].length - 1)];
  here.type = 'battle';
  run.visited.add(`4:${here.col}`);
  run.at = { row: 4, col: here.col };

  if (name === 'cover' || name === 'boss') {
    if (name === 'boss') {
      run.at = { row: 11, col: 0 };
      run.visited.add('11:0');
      for (let row = 5; row <= 10; row++) run.visited.add(`${row}:0`);
      run.hp = 44;
      enterRoom(run, run.map[11][0]);
      run.combat.hand = ['the-last-letter', 'iron-postbox', 'flood-of-letters', 'wax-seal', 'second-wind'].map((id) => inst(id));
      run.combat.energy = 3;
      run.banner = 'BOSS: read the INTENT. Block the big hit, then deliver The Last Letter.';
    } else {
      enterRoom(run, here);
      // Two foes with different intents, a full readable hand, turn 2.
      run.combat.enemies = run.combat.enemies.slice(0, 2);
      while (run.combat.enemies.length < 2) {
        enterRoom(run, here);
        run.combat.enemies = run.combat.enemies.slice(0, 2);
        if (run.combat.enemies.length === 2) break;
        run.rng = makeRng(99 + run.combat.enemies.length);
      }
      run.combat.turn = 2;
      run.combat.hand = ['lantern-swing', 'ink-splash', 'paper-shield', 'double-stamp', 'sealed-envelope']
        .map((id, i) => inst(id, i === 0));
      run.combat.energy = 3;
      run.combat.block = 5;
      run.combat.enemies[0].hp = Math.max(9, run.combat.enemies[0].hp - 13);
      run.combat.enemies[0].ink = 3;
      run.banner = 'Turn 2: spend ENERGY from your HAND, mind each ENEMY INTENT, then END TURN.';
    }
  } else if (name === 'reward') {
    enterRoom(run, here);
    run.combat.enemies.forEach((e) => { e.hp = 0; });
    run.mode = 'reward';
    run.reward = {
      gold: 24, takenRelic: true, relic: null,
      cards: [inst('flood-of-letters'), inst('midnight-route'), inst('the-last-letter')],
    };
    run.banner = 'Every fight grows your DECK: pick 1 of 3 cards, or skip.';
  } else if (name === 'map') {
    run.mode = 'choose';
    run.combat = null;
    const nextRow = run.map[5];
    ['battle', 'elite', 'shop', 'rest'].forEach((t, i) => { if (nextRow[i]) nextRow[i].type = t; });
    here.next = nextRow.map((n) => n.col).slice(0, 3);
    run.banner = 'Choose the next room on the ROOM MAP — elites hold relics, rest sites heal.';
  }
  draw();
}

const shot = query.get('shot');
if (shot) stageShot(shot);
else draw();
