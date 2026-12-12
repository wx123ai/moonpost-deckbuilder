// Run and combat rules for Moonpost. Pure state transitions, no DOM:
// render.js draws whatever this module decides, main.js feeds it input.

import { CARDS, CARD_BY_ID, ENEMIES, ENEMY_BY_ID, RELICS, EVENTS, STARTER_DECK, cardDef } from './data.js';

let uid = 1;
export const inst = (id, upgraded = false) => ({ uid: uid++, id, upgraded });

export function newRun(rng, seed) {
  return {
    seed, rng,
    mode: 'battle', // battle | choose | reward | shop | rest | event | over | win
    hp: 84, maxHp: 84, gold: 60,
    deck: STARTER_DECK.map((id) => inst(id)),
    relics: [],
    map: buildMap(rng),
    at: null, // current room {row,col}
    visited: new Set(),
    combat: null,
    reward: null, shop: null, event: null,
    log: ['The moon is up. The satchel is heavy. Deliver every letter.'],
    banner: 'Click a card to play it. Read the enemy INTENT, then END TURN.',
    fx: [], shake: 0, turn: 0, kills: 0, roomsDone: 0,
    muted: false, showDeck: false, showHelp: false, selected: null,
  };
}

// Twelve rows of rooftops. Row 0 is the first doorstep, row 11 the boss:
// every path through the map ends the run one way or another.
export function buildMap(rng) {
  const rows = [];
  for (let row = 0; row < 12; row++) {
    const cols = row === 11 ? 1 : row === 0 ? 3 : rng.int(3, 4);
    const nodes = [];
    for (let col = 0; col < cols; col++) {
      let type = 'battle';
      if (row === 11) type = 'boss';
      else if (row === 10) type = 'rest';
      else if (row === 5) type = col === 0 ? 'shop' : rng.pick(['battle', 'event', 'rest']);
      else if (row >= 3) type = rng.pick(['battle', 'battle', 'battle', 'elite', 'event', 'shop', 'rest']);
      if (row < 3) type = rng.chance(0.85) ? 'battle' : 'event';
      nodes.push({ row, col, type, next: [] });
    }
    rows.push(nodes);
  }
  for (let row = 0; row < 11; row++) {
    for (const node of rows[row]) {
      const above = rows[row + 1];
      const near = above
        .map((n) => ({ n, d: Math.abs(n.col / Math.max(1, above.length - 1) - node.col / Math.max(1, rows[row].length - 1)) }))
        .sort((a, b) => a.d - b.d);
      node.next = near.slice(0, row === 10 ? 1 : rng.int(1, 2)).map((x) => x.n.col);
    }
    // No orphan rooftops: every room above has a way up to it.
    for (const n of rows[row + 1]) {
      if (!rows[row].some((p) => p.next.includes(n.col))) {
        rng.pick(rows[row]).next.push(n.col);
      }
    }
  }
  return rows;
}

export function reachable(run) {
  if (!run.at) return run.map[0];
  const here = run.map[run.at.row][run.at.col];
  return here.next.map((col) => run.map[run.at.row + 1][col]);
}

const has = (run, id) => run.relics.some((r) => r.id === id);

function encounterFor(run, type) {
  const rng = run.rng, row = run.at ? run.at.row : 0;
  if (type === 'boss') return ['postmaster'];
  if (type === 'elite') return [rng.pick(ENEMIES.filter((e) => e.elite)).id];
  const pool = ENEMIES.filter((e) => !e.elite && !e.boss).map((e) => e.id);
  if (row <= 1) return [rng.pick(pool)];
  if (row <= 4) return rng.chance(0.4) ? rng.sample(pool, 2) : [rng.pick(pool)];
  return rng.chance(0.6) ? rng.sample(pool, 2) : [rng.pick(pool)];
}

export function startCombat(run, type) {
  const rng = run.rng;
  const scale = 1 + (run.at ? run.at.row : 0) * 0.028;
  const enemies = encounterFor(run, type).map((id, i) => {
    const def = ENEMY_BY_ID[id];
    const hp = Math.round(rng.int(def.hp[0], def.hp[1]) * (def.boss ? 1 : scale));
    return {
      uid: uid++, id, name: def.name, art: def.art, hp, maxHp: hp, block: 0,
      strength: 0, vuln: 0, weak: 0, ink: has(run, 'inkwell') ? 3 : 0,
      moveIdx: rng.int(0, def.moves.length - 1), intent: null, slot: i,
    };
  });
  run.combat = {
    type, enemies,
    drawPile: rng.shuffle(run.deck.slice()),
    hand: [], discard: [], exhaust: [],
    energy: 3, maxEnergy: 3, turn: 0,
    block: has(run, 'iron-umbrella') ? 9 : 0,
    strength: has(run, 'red-thread') ? 1 : 0,
    energyPerTurn: 0, over: false,
  };
  run.mode = 'battle';
  run.selected = null;
  beginPlayerTurn(run, true);
  run.banner = type === 'boss'
    ? 'The Drowned Postmaster rises. Deliver the last letter — or join the undelivered.'
    : 'Read each enemy INTENT above its head. Spend ENERGY, then END TURN.';
}

function drawCards(run, n) {
  const c = run.combat;
  for (let i = 0; i < n; i++) {
    if (c.drawPile.length === 0) {
      if (c.discard.length === 0) return;
      c.drawPile = run.rng.shuffle(c.discard);
      c.discard = [];
      say(run, 'Discard shuffled back into the deck.');
    }
    if (c.hand.length < 10) c.hand.push(c.drawPile.pop());
  }
}

export function say(run, line) {
  run.log.unshift(line);
  run.log = run.log.slice(0, 5);
}

function rollIntent(run, e) {
  const def = ENEMY_BY_ID[e.id];
  e.intent = def.moves[e.moveIdx % def.moves.length];
  e.moveIdx++;
}

export function intentText(e) {
  const m = e.intent;
  if (!m) return '';
  const atk = (amt) => Math.max(0, Math.floor((amt + e.strength) * (e.weak > 0 ? 0.75 : 1)));
  switch (m.kind) {
    case 'attack': return `⚔ Attack ${atk(m.amt)}`;
    case 'multi': return `⚔ Attack ${atk(m.amt)}×${m.hits}`;
    case 'charge': return `☠ Charging ${atk(m.amt)}!`;
    case 'defend': return `🛡 Defend ${m.amt}`;
    case 'buff': return `▲ Buff +${m.strength} Str`;
    case 'debuff': return m.weak ? `▼ Weaken ${m.weak}` : `▼ Vulnerable ${m.vuln}`;
    default: return m.label;
  }
}

function beginPlayerTurn(run, first = false) {
  const c = run.combat;
  c.turn++;
  run.turn = c.turn;
  if (!first) {
    c.block = 0;
    if (c.weak > 0) c.weak--;
    if (c.vuln > 0) c.vuln--;
  }
  c.energy = c.maxEnergy + c.energyPerTurn + (first && has(run, 'brass-lantern') ? 1 : 0);
  drawCards(run, 5 + (first && has(run, 'deep-satchel') ? 2 : 0));
  for (const e of c.enemies) if (e.hp > 0) rollIntent(run, e);
}

function damageEnemy(run, e, raw, source) {
  let dmg = raw;
  if (source === 'attack' && e.vuln > 0) dmg = Math.floor(dmg * 1.5);
  const blocked = Math.min(e.block, dmg);
  e.block -= blocked;
  const dealt = dmg - blocked;
  e.hp -= dealt;
  run.fx.push({ target: `enemy-${e.uid}`, text: dealt > 0 ? `-${dealt}` : 'Blocked', kind: dealt > 0 ? 'hit' : 'block' });
  if (e.hp <= 0 && !e.dead) {
    e.dead = true;
    run.kills++;
    say(run, `${e.name} is delivered into the dark.`);
  }
  return dealt;
}

function damagePlayer(run, rawIn) {
  const c = run.combat;
  const raw = c.vuln > 0 ? Math.floor(rawIn * 1.5) : rawIn;
  const blocked = Math.min(c.block, raw);
  c.block -= blocked;
  const dealt = raw - blocked;
  run.hp -= dealt;
  run.fx.push({ target: 'player', text: dealt > 0 ? `-${dealt}` : 'Blocked', kind: dealt > 0 ? 'hurt' : 'block' });
  if (dealt > 0) run.shake++;
  return dealt;
}

export function canPlay(run, card) {
  return run.mode === 'battle' && run.combat && !run.combat.over &&
    cardDef(card).cost <= run.combat.energy;
}

// Returns true when the card was played. Targeted cards need an enemy uid.
export function playCard(run, cardUid, targetUid = null) {
  const c = run.combat;
  const idx = c.hand.findIndex((x) => x.uid === cardUid);
  if (idx < 0) return false;
  const card = c.hand[idx];
  const def = cardDef(card);
  if (def.cost > c.energy) { say(run, `Not enough energy for ${def.name}.`); return false; }
  const alive = c.enemies.filter((e) => e.hp > 0);
  let target = alive.find((e) => e.uid === targetUid) || null;
  if (def.target === 'enemy' && !target) return false;

  c.energy -= def.cost;
  c.hand.splice(idx, 1);
  run.selected = null;

  const targets = def.aoe ? alive : target ? [target] : [];
  if (def.dmg) {
    for (const e of targets) {
      for (let h = 0; h < (def.hits || 1); h++) {
        const hit = Math.floor((def.dmg + c.strength) * (c.weak > 0 ? 0.75 : 1));
        if (e.hp > 0) damageEnemy(run, e, hit, 'attack');
      }
    }
  }
  for (const e of targets) {
    if (def.vuln) e.vuln += def.vuln;
    if (def.weak) e.weak += def.weak;
    if (def.ink) e.ink += def.ink;
  }
  if (def.block) c.block += def.block;
  if (def.strength) c.strength += def.strength;
  if (def.energyPerTurn) c.energyPerTurn += def.energyPerTurn;
  if (def.energy) c.energy += def.energy;
  if (def.heal) run.hp = Math.min(run.maxHp, run.hp + def.heal);
  if (def.gold) run.gold += def.gold;
  if (def.draw) drawCards(run, def.draw);

  (def.exhaust || def.type === 'power' ? c.exhaust : c.discard).push(card);
  say(run, `Played ${def.name}${target ? ` on ${target.name}` : ''}.`);
  checkCombatEnd(run);
  return true;
}

export function endTurn(run) {
  const c = run.combat;
  if (!c || c.over || run.mode !== 'battle') return;
  run.selected = null;
  c.discard.push(...c.hand);
  c.hand = [];

  for (const e of c.enemies) {
    if (e.hp <= 0) continue;
    if (e.ink > 0) {
      const inkDmg = e.ink;
      e.ink = Math.max(0, e.ink - 1);
      damageEnemy(run, e, inkDmg, 'ink');
      if (e.hp <= 0) continue;
    }
    const m = e.intent;
    e.block = 0;
    const atk = (amt) => Math.max(0, Math.floor((amt + e.strength) * (e.weak > 0 ? 0.75 : 1)));
    if (m.kind === 'attack' || m.kind === 'charge') damagePlayer(run, atk(m.amt));
    else if (m.kind === 'multi') for (let h = 0; h < m.hits; h++) damagePlayer(run, atk(m.amt));
    else if (m.kind === 'defend') e.block += m.amt;
    else if (m.kind === 'buff') e.strength += m.strength;
    else if (m.kind === 'debuff') {
      if (m.weak) c.weak = (c.weak || 0) + m.weak;
      if (m.vuln) c.vuln = (c.vuln || 0) + m.vuln;
      say(run, `${e.name} uses ${m.label}.`);
    }
    if (e.vuln > 0) e.vuln--;
    if (e.weak > 0) e.weak--;
    if (run.hp <= 0) break;
  }
  if (run.hp <= 0) { run.hp = 0; run.mode = 'over'; c.over = true; return; }
  if (checkCombatEnd(run)) return;
  beginPlayerTurn(run);
  say(run, `Turn ${c.turn}. The rooftops hold their breath.`);
}

function checkCombatEnd(run) {
  const c = run.combat;
  if (!c || c.over) return true;
  if (!c.enemies.every((e) => e.hp <= 0)) return false;
  c.over = true;
  run.roomsDone++;
  run.hp = Math.min(run.maxHp, run.hp + 4 + (has(run, 'kettle') ? 3 : 0)); // tea between rooftops
  if (c.type === 'boss') { run.mode = 'win'; return true; }
  const base = c.type === 'elite' ? run.rng.int(35, 55) : run.rng.int(14, 26);
  const gold = Math.round(base * (has(run, 'gold-stamp') ? 1.4 : 1));
  run.gold += gold;
  run.reward = {
    gold,
    cards: rollCardChoices(run, c.type === 'elite' ? 1 : 0),
    relic: c.type === 'elite' ? rollRelic(run) : null,
    takenRelic: false,
  };
  run.mode = 'reward';
  run.banner = 'The way is clear. Choose a card for your deck — or skip.';
  return true;
}

export function rollCardChoices(run, rareBonus = 0) {
  const rng = run.rng;
  const out = [];
  const seen = new Set();
  while (out.length < 3) {
    const roll = rng.next();
    const rarity = roll < 0.06 + rareBonus * 0.1 ? 'rare' : roll < 0.42 ? 'uncommon' : 'common';
    const pool = CARDS.filter((c) => c.rarity === rarity && !seen.has(c.id));
    const pick = rng.pick(pool);
    seen.add(pick.id);
    out.push(inst(pick.id));
  }
  return out;
}

export function rollRelic(run) {
  const pool = RELICS.filter((r) => !has(run, r.id));
  return pool.length ? run.rng.pick(pool) : null;
}

export function gainRelic(run, relic) {
  if (!relic || has(run, relic.id)) return;
  run.relics.push(relic);
  if (relic.id === 'moon-charm') { run.maxHp += 14; run.hp = Math.min(run.maxHp, run.hp + 14); }
  say(run, `Relic gained: ${relic.name}.`);
}

export function enterRoom(run, node) {
  run.at = { row: node.row, col: node.col };
  run.visited.add(`${node.row}:${node.col}`);
  run.selected = null;
  if (node.type === 'battle' || node.type === 'elite' || node.type === 'boss') {
    startCombat(run, node.type);
  } else if (node.type === 'rest') {
    run.mode = 'rest';
    run.banner = 'A quiet chimney top. Rest, or sharpen a card by lantern light.';
  } else if (node.type === 'shop') {
    run.shop = {
      cards: rollCardChoices(run).map((card) => ({
        card, price: { common: 45, uncommon: 75, rare: 130 }[CARD_BY_ID[card.id].rarity] + run.rng.int(-5, 10), sold: false,
      })),
      relic: rollRelic(run), relicPrice: 140, relicSold: false,
      removePrice: 60, removed: false,
    };
    run.mode = 'shop';
    run.banner = 'The Rooftop Exchange. Everything priced in gold, nothing priced fairly.';
  } else {
    run.event = run.rng.pick(EVENTS);
    run.mode = 'event';
    run.banner = run.event.title;
  }
}

export function afterRoom(run) {
  run.combat = null;
  run.reward = null;
  run.shop = null;
  run.event = null;
  if (run.at && run.at.row >= 11) return;
  run.mode = 'choose';
  run.banner = 'Choose the next room on the ROOM MAP (left). Every road ends at the Postmaster.';
}

export function applyEventChoice(run, choice) {
  const fx = choice.effect;
  if (fx.heal) run.hp = Math.min(run.maxHp, run.hp + fx.heal);
  if (fx.hp) run.hp += fx.hp;
  if (fx.gold) run.gold = Math.max(0, run.gold + fx.gold);
  if (fx.upgradeRandom) {
    const pool = run.deck.filter((c) => !c.upgraded);
    if (pool.length) { const c = run.rng.pick(pool); c.upgraded = true; say(run, `${CARD_BY_ID[c.id].name} upgraded.`); }
  }
  if (fx.removeRandom && run.deck.length > 5) {
    const i = run.rng.int(0, run.deck.length - 1);
    say(run, `Removed ${CARD_BY_ID[run.deck[i].id].name} from the deck.`);
    run.deck.splice(i, 1);
  }
  if (fx.rareCard) {
    const rare = run.rng.pick(CARDS.filter((c) => c.rarity === 'rare'));
    run.deck.push(inst(rare.id));
    say(run, `Gained ${rare.name}.`);
  }
  if (fx.relic) gainRelic(run, rollRelic(run));
  run.roomsDone++;
  if (run.hp <= 0) { run.hp = 0; run.mode = 'over'; return; }
  afterRoom(run);
}
