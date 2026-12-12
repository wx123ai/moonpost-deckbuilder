// DOM rendering for Moonpost. One screen, everything the run needs:
// ROOM MAP and DECK on the left rail, enemy INTENT over each foe,
// ENERGY and HAND along the bottom. Rebuilt from state on every change.

import { CARD_BY_ID, ROOM_META, cardDef } from './data.js';
import { intentText, reachable } from './state.js';
import { playerArt, enemyArt } from './art.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

function hpBar(hp, max, cls = '') {
  const pct = Math.max(0, Math.min(100, (hp / max) * 100));
  return `<div class="hpbar ${cls}"><div class="hpfill" style="width:${pct}%"></div>
    <span>${Math.max(0, hp)} / ${max} HP</span></div>`;
}

function statusPips(e) {
  const pips = [];
  if (e.block > 0) pips.push(`<span class="pip block">🛡 ${e.block}</span>`);
  if (e.strength) pips.push(`<span class="pip str">▲ ${e.strength} Str</span>`);
  if (e.vuln > 0) pips.push(`<span class="pip vuln">Vulnerable ${e.vuln}</span>`);
  if (e.weak > 0) pips.push(`<span class="pip weak">Weak ${e.weak}</span>`);
  if (e.ink > 0) pips.push(`<span class="pip ink">● Ink ${e.ink}</span>`);
  return pips.length ? `<div class="pips">${pips.join('')}</div>` : '';
}

export function cardHtml(card, opts = {}) {
  const def = cardDef(card);
  const classes = ['card', `type-${def.type}`, `rarity-${def.rarity}`];
  if (opts.selected) classes.push('selected');
  if (opts.unplayable) classes.push('unplayable');
  if (opts.big) classes.push('big');
  return `<button class="${classes.join(' ')}" data-action="${opts.action || 'card'}"
      data-uid="${card.uid}" ${opts.price !== undefined ? `data-price="${opts.price}"` : ''}
      aria-label="${esc(def.name)}, cost ${def.cost}, ${esc(def.text)}">
    <span class="cost" title="Energy cost">${def.cost}</span>
    <span class="card-name">${esc(def.name)}${card.upgraded ? ' +' : ''}</span>
    <span class="card-art">${def.icon}</span>
    <span class="card-type">${def.type.toUpperCase()} · ${def.rarity.toUpperCase()}</span>
    <span class="card-text">${esc(def.text)}</span>
    ${opts.price !== undefined ? `<span class="card-price">⚖ ${opts.price} gold</span>` : ''}
    ${opts.key ? `<span class="card-key">${opts.key}</span>` : ''}
  </button>`;
}

function mapHtml(run) {
  const canGo = run.mode === 'choose' ? reachable(run) : [];
  const canSet = new Set(canGo.map((n) => `${n.row}:${n.col}`));
  const rows = run.map.slice().reverse().map((nodes) => {
    const cells = nodes.map((node) => {
      const key = `${node.row}:${node.col}`;
      const here = run.at && run.at.row === node.row && run.at.col === node.col;
      const done = run.visited.has(key) && !here;
      const open = canSet.has(key);
      const meta = ROOM_META[node.type];
      return `<button class="room type-${node.type}${here ? ' here' : ''}${done ? ' done' : ''}${open ? ' open' : ''}"
        data-action="room" data-row="${node.row}" data-col="${node.col}" ${open ? '' : 'disabled'}
        title="${meta.label} room, row ${node.row + 1}">${meta.icon}</button>`;
    }).join('');
    return `<div class="map-row">${cells}</div>`;
  }).join('<div class="map-link">┆</div>');
  return `<section class="rail-box map-box">
    <h2>🗺 ROOM MAP</h2>
    <div class="map">${rows}</div>
    <div class="map-legend">⚔ battle · ♛ elite · ☾ rest · ⚖ shop · ? mystery · ☠ boss</div>
    <div class="map-note">${run.at ? `Room ${run.at.row + 1} of 12` : 'First doorstep'} — the map ends the run.</div>
  </section>`;
}

function deckBoxHtml(run) {
  const c = run.combat;
  const relics = run.relics.length
    ? run.relics.map((r) => `<span class="relic" title="${esc(r.name)}: ${esc(r.text)}">${r.icon} ${esc(r.name)}</span>`).join('')
    : '<span class="relic none">No relics yet — elites carry them.</span>';
  return `<section class="rail-box deck-box">
    <h2>✉ DECK <span class="deck-count">${run.deck.length} cards</span></h2>
    ${c ? `<div class="piles">
      <div class="pile"><b>${c.drawPile.length}</b><span>DRAW PILE</span></div>
      <div class="pile"><b>${c.hand.length}</b><span>HAND</span></div>
      <div class="pile"><b>${c.discard.length}</b><span>DISCARD</span></div>
      <div class="pile"><b>${c.exhaust.length}</b><span>EXHAUST</span></div>
    </div>` : '<div class="piles"><div class="pile wide"><b>' + run.deck.length + '</b><span>CARDS IN DECK</span></div></div>'}
    <button class="small-btn" data-action="view-deck">View deck (D)</button>
    <div class="relics">${relics}</div>
  </section>`;
}

function enemyHtml(run, e) {
  const targeting = run.selected !== null && e.hp > 0;
  const fx = run.fx.filter((f) => f.target === `enemy-${e.uid}`)
    .map((f) => `<span class="floaty ${f.kind}">${esc(f.text)}</span>`).join('');
  return `<div class="enemy${e.hp <= 0 ? ' dead' : ''}${targeting ? ' targetable' : ''}"
      data-action="enemy" data-uid="${e.uid}" role="button" aria-label="${esc(e.name)}">
    <div class="intent" title="What this enemy will do after you end your turn">
      <span class="intent-label">ENEMY INTENT</span>
      <span class="intent-move">${e.hp > 0 ? esc(intentText(e)) : 'Delivered'}</span>
      <span class="intent-name">${e.hp > 0 ? esc(e.intent.label) : ''}</span>
    </div>
    <div class="enemy-art">${enemyArt(e.art, e.name)}${fx}</div>
    <div class="enemy-name">${esc(e.name)}</div>
    ${hpBar(e.hp, e.maxHp, 'enemy-hp')}
    ${statusPips(e)}
  </div>`;
}

function playerHtml(run) {
  const c = run.combat;
  const fx = run.fx.filter((f) => f.target === 'player')
    .map((f) => `<span class="floaty ${f.kind}">${esc(f.text)}</span>`).join('');
  const pips = [];
  if (c && c.block > 0) pips.push(`<span class="pip block">🛡 Block ${c.block}</span>`);
  if (c && c.strength) pips.push(`<span class="pip str">▲ ${c.strength} Strength</span>`);
  if (c && c.weak > 0) pips.push(`<span class="pip weak">Weak ${c.weak}</span>`);
  if (c && c.vuln > 0) pips.push(`<span class="pip vuln">Vulnerable ${c.vuln}</span>`);
  return `<div class="player">
    <div class="player-art">${playerArt()}${fx}</div>
    <div class="enemy-name">You — the Night Postman</div>
    ${hpBar(run.hp, run.maxHp, 'player-hp')}
    ${pips.length ? `<div class="pips">${pips.join('')}</div>` : ''}
  </div>`;
}

function battleHtml(run) {
  const c = run.combat;
  const hand = c.hand.map((card, i) => cardHtml(card, {
    selected: run.selected === card.uid,
    unplayable: cardDef(card).cost > c.energy,
    key: i + 1,
  })).join('');
  const pips = Array.from({ length: Math.max(c.maxEnergy + c.energyPerTurn, c.energy) },
    (_, i) => `<span class="energy-pip${i < c.energy ? ' full' : ''}"></span>`).join('');
  return `
  <div class="arena">
    ${playerHtml(run)}
    <div class="versus">✉</div>
    <div class="enemies">${c.enemies.map((e) => enemyHtml(run, e)).join('')}</div>
  </div>
  <div class="hand-zone">
    <div class="energy" title="Energy: spend it on cards, refills every turn">
      <div class="energy-orb">${c.energy}<small>/${c.maxEnergy + c.energyPerTurn}</small></div>
      <div class="energy-label">ENERGY</div>
      <div class="energy-pips">${pips}</div>
    </div>
    <div class="hand-wrap">
      <div class="hand-label">YOUR HAND — click a card${run.selected !== null ? ', then click an enemy' : ''} · keys 1–${Math.min(9, c.hand.length)}</div>
      <div class="hand">${hand || '<div class="empty-hand">Hand empty. End the turn.</div>'}</div>
    </div>
    <div class="turn-box">
      <div class="turn-count">TURN ${c.turn}</div>
      <button class="end-turn" data-action="end-turn">END TURN ▸</button>
      <div class="turn-hint">E or Space</div>
    </div>
  </div>`;
}

function panelHtml(run) {
  if (run.mode === 'choose') {
    const opts = reachable(run).map((node) => {
      const meta = ROOM_META[node.type];
      return `<button class="choice" data-action="room" data-row="${node.row}" data-col="${node.col}">
        <span class="choice-icon">${meta.icon}</span><b>${meta.label} room</b>
        <small>${{ battle: 'Fight for gold and a new card.', elite: 'A harder fight. Win a relic.', rest: 'Heal, or upgrade a card.', shop: 'Buy cards, a relic, or remove a card.', event: 'Something strange on the roof.', boss: 'The Drowned Postmaster. End the run.' }[node.type]}</small>
      </button>`;
    }).join('');
    return `<div class="panel"><h2>Choose the next room</h2>
      <p>The lit rooms on the ROOM MAP are open. Row ${run.at.row + 2} of 12.</p>
      <div class="choices">${opts}</div>${playerHtml(run)}</div>`;
  }
  if (run.mode === 'reward') {
    const r = run.reward;
    return `<div class="panel"><h2>✉ Delivered! +${r.gold} gold</h2>
      ${r.relic && !r.takenRelic ? `<button class="choice relic-choice" data-action="take-relic">
        <span class="choice-icon">${r.relic.icon}</span><b>Take relic: ${esc(r.relic.name)}</b><small>${esc(r.relic.text)}</small></button>` : ''}
      <p>Add one card to your DECK, or skip and keep it lean:</p>
      <div class="card-row">${r.cards.map((card) => cardHtml(card, { action: 'reward-card', big: true })).join('')}</div>
      <button class="small-btn" data-action="skip-reward">Skip — take no card</button></div>`;
  }
  if (run.mode === 'shop') {
    const s = run.shop;
    return `<div class="panel"><h2>⚖ The Rooftop Exchange</h2>
      <p>You have <b class="gold">${run.gold} gold</b>. Click to buy.</p>
      <div class="card-row">${s.cards.map((item) => item.sold
        ? '<div class="card sold">SOLD</div>'
        : cardHtml(item.card, { action: 'buy-card', price: item.price, big: true, unplayable: run.gold < item.price })).join('')}</div>
      <div class="choices">
        ${s.relic && !s.relicSold ? `<button class="choice" data-action="buy-relic" ${run.gold < s.relicPrice ? 'disabled' : ''}>
          <span class="choice-icon">${s.relic.icon}</span><b>${esc(s.relic.name)} — ${s.relicPrice} gold</b><small>${esc(s.relic.text)}</small></button>` : ''}
        ${!s.removed ? `<button class="choice" data-action="buy-remove" ${run.gold < s.removePrice ? 'disabled' : ''}>
          <span class="choice-icon">✂</span><b>Remove a card — ${s.removePrice} gold</b><small>Pick a card from your deck to throw off the roof.</small></button>` : ''}
        <button class="choice" data-action="leave"> <span class="choice-icon">▸</span><b>Leave the shop</b><small>Back to the rooftops.</small></button>
      </div></div>`;
  }
  if (run.mode === 'rest') {
    const upgradable = run.deck.filter((c) => !c.upgraded);
    return `<div class="panel"><h2>☾ A quiet chimney top</h2>
      <div class="choices">
        <button class="choice" data-action="rest-heal"><span class="choice-icon">♨</span>
          <b>Rest — heal ${Math.round(run.maxHp * 0.3)} HP</b><small>Tea, moonlight, no letters for a while.</small></button>
        <button class="choice" data-action="rest-upgrade" ${upgradable.length ? '' : 'disabled'}><span class="choice-icon">✦</span>
          <b>Sharpen — upgrade a card</b><small>Choose one card to make permanently stronger.</small></button>
      </div>${playerHtml(run)}</div>`;
  }
  if (run.mode === 'event') {
    const ev = run.event;
    return `<div class="panel"><h2>? ${esc(ev.title)}</h2><p class="event-body">${esc(ev.body)}</p>
      <div class="choices">${ev.choices.map((choice, i) => `
        <button class="choice" data-action="event-choice" data-index="${i}"
          ${choice.needsGold && run.gold < choice.needsGold ? 'disabled' : ''}>
          <b>${esc(choice.label)}</b></button>`).join('')}</div>${playerHtml(run)}</div>`;
  }
  if (run.mode === 'over') {
    return `<div class="panel end"><h2>☠ Undelivered</h2>
      <p>The satchel sinks into the dark, letters and all. You cleared ${run.roomsDone} rooms and delivered ${run.kills} foes.</p>
      <button class="end-turn" data-action="restart">NEW RUN ▸</button></div>`;
  }
  if (run.mode === 'win') {
    return `<div class="panel end"><h2>☾ Every letter delivered</h2>
      <p>The Drowned Postmaster takes the last envelope, reads it, and lets the tide go out.
      You finished with ${run.hp} HP, ${run.gold} gold and a deck of ${run.deck.length} cards.</p>
      <button class="end-turn" data-action="restart">NEW RUN ▸</button></div>`;
  }
  return '';
}

function deckModalHtml(run) {
  if (!run.showDeck && !run.pickCard) return '';
  const title = run.pickCard === 'remove' ? 'Choose a card to REMOVE from your deck'
    : run.pickCard === 'upgrade' ? 'Choose a card to UPGRADE' : `Your deck — ${run.deck.length} cards`;
  const cards = run.deck.slice()
    .sort((a, b) => CARD_BY_ID[a.id].name.localeCompare(CARD_BY_ID[b.id].name))
    .map((card) => cardHtml(card, { action: run.pickCard ? 'pick-card' : 'noop' })).join('');
  return `<div class="modal-backdrop"><div class="modal">
    <h2>${title}</h2><div class="deck-grid">${cards}</div>
    <button class="small-btn" data-action="close-deck">Close (Esc)</button></div></div>`;
}

function helpHtml(run) {
  if (!run.showHelp) return '';
  return `<div class="modal-backdrop"><div class="modal help">
    <h2>How to play Moonpost</h2>
    <p>You are the night postman. Cross 12 rows of rooftops on the <b>ROOM MAP</b> and deliver
    the last letter to the Drowned Postmaster — the map ends the run, win or lose.</p>
    <ul>
      <li><b>HAND:</b> you draw 5 cards a turn. Click a card to play it; attacks then ask for an enemy.</li>
      <li><b>ENERGY:</b> cards cost energy (top-left orb). It refills every turn.</li>
      <li><b>ENEMY INTENT:</b> the bubble over each foe says exactly what it will do after END TURN. Block it, weaken it, or kill it first.</li>
      <li><b>DECK:</b> wins add cards, shops and events reshape it. A lean deck draws its best cards more often.</li>
      <li><b>Ink</b> deals its number at the enemy's turn start, then fades by 1. <b>Vulnerable</b> takes +50% attack damage. <b>Weak</b> deals −25%.</li>
      <li>Keys: <b>1–9</b> play cards, <b>E</b>/Space end turn, <b>D</b> view deck, <b>H</b> help, <b>R</b> new run.</li>
    </ul>
    <button class="small-btn" data-action="close-help">Close (Esc)</button></div></div>`;
}

export function render(run, root) {
  const modeLabel = { battle: run.combat && run.combat.type === 'boss' ? 'BOSS FIGHT' : 'BATTLE',
    choose: 'CHOOSE A ROOM', reward: 'REWARD', shop: 'SHOP', rest: 'REST SITE',
    event: 'MYSTERY', over: 'RUN OVER', win: 'DELIVERED' }[run.mode];
  root.innerHTML = `
  <div class="layout${run.shake ? ' shake' : ''}">
    <aside class="rail">
      <div class="brand"><div class="brand-moon">☾</div>
        <div><h1>MOONPOST</h1><div class="brand-sub">a roguelike deckbuilder</div></div></div>
      ${mapHtml(run)}
      ${deckBoxHtml(run)}
      <div class="log">${run.log.map((line) => `<div>${esc(line)}</div>`).join('')}</div>
    </aside>
    <main class="stage">
      <header class="topbar">
        <span class="mode-chip">${modeLabel}</span>
        <span class="stat">♥ <b>${Math.max(0, run.hp)}/${run.maxHp}</b> HP</span>
        <span class="stat gold">⚖ <b>${run.gold}</b> gold</span>
        <span class="stat">✉ Deck <b>${run.deck.length}</b></span>
        <span class="spacer"></span>
        <button class="small-btn" data-action="help">? Help (H)</button>
        <button class="small-btn" data-action="mute">${run.muted ? '🔇 Sound off' : '🔊 Sound on'}</button>
        <button class="small-btn" data-action="restart">↻ New run (R)</button>
      </header>
      <div class="banner">${esc(run.banner)}</div>
      ${run.mode === 'battle' ? battleHtml(run) : panelHtml(run)}
    </main>
  </div>
  ${deckModalHtml(run)}
  ${helpHtml(run)}`;
  const status = document.getElementById('status');
  if (status) status.textContent = run.banner;
}
