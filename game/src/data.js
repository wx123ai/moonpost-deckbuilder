// Moonpost content tables: cards, enemies, relics and rooftop events.
// The night post carries letters the moon never delivered; everything that
// hunts the satchel wants one of them back.

export const CARD_TYPES = { attack: 'Attack', skill: 'Skill', power: 'Power' };

// Effect fields the combat engine understands:
// dmg/hits, block, draw, energy, vuln, weak, ink (damage each turn start),
// strength, heal, gold, exhaust (card leaves the fight), aoe, target.
export const CARDS = [
  // Starter deck
  { id: 'stamp-strike', name: 'Stamp Strike', cost: 1, type: 'attack', rarity: 'starter', icon: '✉', dmg: 6, target: 'enemy', text: 'Deal 6 damage.', up: { dmg: 9, text: 'Deal 9 damage.' } },
  { id: 'paper-shield', name: 'Paper Shield', cost: 1, type: 'skill', rarity: 'starter', icon: '▣', block: 5, text: 'Gain 5 Block.', up: { block: 8, text: 'Gain 8 Block.' } },
  { id: 'lantern-swing', name: 'Lantern Swing', cost: 2, type: 'attack', rarity: 'starter', icon: '☾', dmg: 11, target: 'enemy', text: 'Deal 11 damage.', up: { dmg: 15, text: 'Deal 15 damage.' } },

  // Common
  { id: 'quick-post', name: 'Quick Post', cost: 0, type: 'attack', rarity: 'common', icon: '➤', dmg: 4, target: 'enemy', text: 'Deal 4 damage.', up: { dmg: 7, text: 'Deal 7 damage.' } },
  { id: 'double-stamp', name: 'Double Stamp', cost: 1, type: 'attack', rarity: 'common', icon: '✦', dmg: 4, hits: 2, target: 'enemy', text: 'Deal 4 damage twice.', up: { dmg: 6, text: 'Deal 6 damage twice.' } },
  { id: 'sealed-envelope', name: 'Sealed Envelope', cost: 1, type: 'skill', rarity: 'common', icon: '✉', block: 4, draw: 1, text: 'Gain 4 Block. Draw 1 card.', up: { block: 7, text: 'Gain 7 Block. Draw 1 card.' } },
  { id: 'rooftop-dash', name: 'Rooftop Dash', cost: 1, type: 'skill', rarity: 'common', icon: '≈', block: 8, text: 'Gain 8 Block.', up: { block: 11, text: 'Gain 11 Block.' } },
  { id: 'ink-splash', name: 'Ink Splash', cost: 1, type: 'attack', rarity: 'common', icon: '●', dmg: 3, ink: 3, target: 'enemy', text: 'Deal 3 damage. Apply 3 Ink.', up: { dmg: 5, ink: 4, text: 'Deal 5 damage. Apply 4 Ink.' } },
  { id: 'red-string', name: 'Red String', cost: 1, type: 'skill', rarity: 'common', icon: '∿', vuln: 2, target: 'enemy', text: 'Apply 2 Vulnerable. (Takes 50% more attack damage.)', up: { vuln: 3, text: 'Apply 3 Vulnerable. (Takes 50% more attack damage.)' } },
  { id: 'heavy-parcel', name: 'Heavy Parcel', cost: 2, type: 'attack', rarity: 'common', icon: '▤', dmg: 14, target: 'enemy', text: 'Deal 14 damage.', up: { dmg: 19, text: 'Deal 19 damage.' } },
  { id: 'sorting-hands', name: 'Sorting Hands', cost: 1, type: 'skill', rarity: 'common', icon: '✋', draw: 2, text: 'Draw 2 cards.', up: { draw: 3, text: 'Draw 3 cards.' } },
  { id: 'wax-seal', name: 'Wax Seal', cost: 1, type: 'skill', rarity: 'common', icon: '◎', block: 6, weak: 1, target: 'enemy', text: 'Gain 6 Block. Apply 1 Weak.', up: { block: 9, weak: 2, text: 'Gain 9 Block. Apply 2 Weak.' } },
  { id: 'paper-cranes', name: 'Paper Cranes', cost: 1, type: 'attack', rarity: 'common', icon: '🕊', dmg: 4, aoe: true, text: 'Deal 4 damage to ALL enemies.', up: { dmg: 7, text: 'Deal 7 damage to ALL enemies.' } },
  { id: 'second-wind', name: 'Second Wind', cost: 0, type: 'skill', rarity: 'common', icon: '↻', energy: 1, exhaust: true, text: 'Gain 1 Energy. Exhaust.', up: { energy: 2, text: 'Gain 2 Energy. Exhaust.' } },
  { id: 'chimney-leap', name: 'Chimney Leap', cost: 1, type: 'attack', rarity: 'common', icon: '⌂', dmg: 7, block: 4, target: 'enemy', text: 'Deal 7 damage. Gain 4 Block.', up: { dmg: 10, block: 6, text: 'Deal 10 damage. Gain 6 Block.' } },

  // Uncommon
  { id: 'registered-mail', name: 'Registered Mail', cost: 2, type: 'attack', rarity: 'uncommon', icon: '✚', dmg: 10, draw: 2, target: 'enemy', text: 'Deal 10 damage. Draw 2 cards.', up: { dmg: 14, text: 'Deal 14 damage. Draw 2 cards.' } },
  { id: 'brass-bell', name: 'Brass Bell', cost: 1, type: 'skill', rarity: 'uncommon', icon: '♪', block: 5, energy: 1, exhaust: true, text: 'Gain 5 Block and 1 Energy. Exhaust.', up: { block: 8, text: 'Gain 8 Block and 1 Energy. Exhaust.' } },
  { id: 'midnight-route', name: 'Midnight Route', cost: 2, type: 'power', rarity: 'uncommon', icon: '☾', strength: 2, text: 'Gain 2 Strength. (Attacks deal +2.)', up: { strength: 3, text: 'Gain 3 Strength. (Attacks deal +3.)' } },
  { id: 'flood-of-letters', name: 'Flood of Letters', cost: 2, type: 'attack', rarity: 'uncommon', icon: '≋', dmg: 3, hits: 3, target: 'enemy', text: 'Deal 3 damage 3 times.', up: { hits: 4, text: 'Deal 3 damage 4 times.' } },
  { id: 'iron-postbox', name: 'Iron Postbox', cost: 2, type: 'skill', rarity: 'uncommon', icon: '▦', block: 15, text: 'Gain 15 Block.', up: { block: 20, text: 'Gain 20 Block.' } },
  { id: 'dead-letter', name: 'Dead Letter', cost: 1, type: 'attack', rarity: 'uncommon', icon: '☠', ink: 6, target: 'enemy', text: 'Apply 6 Ink. (Ink deals its number at turn start, then fades by 1.)', up: { ink: 9, text: 'Apply 9 Ink. (Ink deals its number at turn start, then fades by 1.)' } },
  { id: 'return-to-sender', name: 'Return to Sender', cost: 1, type: 'skill', rarity: 'uncommon', icon: '↩', block: 7, draw: 1, energy: 1, exhaust: true, text: 'Gain 7 Block, draw 1, gain 1 Energy. Exhaust.', up: { block: 11, text: 'Gain 11 Block, draw 1, gain 1 Energy. Exhaust.' } },
  { id: 'gilded-stamp', name: 'Gilded Stamp', cost: 1, type: 'attack', rarity: 'uncommon', icon: '★', dmg: 8, gold: 12, target: 'enemy', exhaust: true, text: 'Deal 8 damage. Gain 12 gold. Exhaust.', up: { dmg: 12, gold: 18, text: 'Deal 12 damage. Gain 18 gold. Exhaust.' } },
  { id: 'watchmans-tea', name: "Watchman's Tea", cost: 1, type: 'skill', rarity: 'uncommon', icon: '♨', heal: 6, exhaust: true, text: 'Heal 6 HP. Exhaust.', up: { heal: 10, text: 'Heal 10 HP. Exhaust.' } },
  { id: 'torn-map', name: 'Torn Map', cost: 0, type: 'skill', rarity: 'uncommon', icon: '⌖', draw: 2, exhaust: true, text: 'Draw 2 cards. Exhaust.', up: { cost: 0, draw: 3, text: 'Draw 3 cards. Exhaust.' } },

  // Rare
  { id: 'the-last-letter', name: 'The Last Letter', cost: 3, type: 'attack', rarity: 'rare', icon: '✉', dmg: 26, target: 'enemy', exhaust: true, text: 'Deal 26 damage. Exhaust.', up: { dmg: 34, text: 'Deal 34 damage. Exhaust.' } },
  { id: 'moonrise', name: 'Moonrise', cost: 2, type: 'power', rarity: 'rare', icon: '◐', strength: 2, energyPerTurn: 1, text: 'Gain 2 Strength and +1 Energy every turn.', up: { strength: 3, text: 'Gain 3 Strength and +1 Energy every turn.' } },
  { id: 'avalanche-of-mail', name: 'Avalanche of Mail', cost: 3, type: 'attack', rarity: 'rare', icon: '▽', dmg: 13, aoe: true, text: 'Deal 13 damage to ALL enemies.', up: { dmg: 18, text: 'Deal 18 damage to ALL enemies.' } },
  { id: 'postmasters-key', name: "Postmaster's Key", cost: 1, type: 'skill', rarity: 'rare', icon: '⚿', block: 10, draw: 2, text: 'Gain 10 Block. Draw 2 cards.', up: { block: 14, draw: 3, text: 'Gain 14 Block. Draw 3 cards.' } },
  { id: 'starlight-ink', name: 'Starlight Ink', cost: 2, type: 'attack', rarity: 'rare', icon: '✧', dmg: 6, ink: 5, aoe: true, text: 'Deal 6 damage and apply 5 Ink to ALL enemies.', up: { dmg: 9, ink: 7, text: 'Deal 9 damage and apply 7 Ink to ALL enemies.' } },
];

export const CARD_BY_ID = Object.fromEntries(CARDS.map((c) => [c.id, c]));

export function cardDef(instance) {
  const base = CARD_BY_ID[instance.id];
  return instance.upgraded && base.up ? { ...base, ...base.up, upgraded: true } : base;
}

export const STARTER_DECK = [
  'stamp-strike', 'stamp-strike', 'stamp-strike', 'stamp-strike',
  'paper-shield', 'paper-shield', 'paper-shield', 'paper-shield',
  'lantern-swing', 'quick-post',
];

// Intent kinds: attack, multi, defend, buff, debuff, charge (telegraphed big hit)
export const ENEMIES = [
  { id: 'moth', name: 'Post Moth', art: 'moth', hp: [26, 32], moves: [
    { kind: 'attack', amt: 6, label: 'Nibble' }, { kind: 'attack', amt: 8, label: 'Dust Wing' },
    { kind: 'debuff', weak: 1, label: 'Dim the Lantern' }] },
  { id: 'gargoyle', name: 'Roof Gargoyle', art: 'gargoyle', hp: [38, 46], moves: [
    { kind: 'attack', amt: 9, label: 'Stone Claw' }, { kind: 'defend', amt: 10, label: 'Turn to Stone' },
    { kind: 'attack', amt: 12, label: 'Tile Drop' }] },
  { id: 'cat', name: 'Alley Postcat', art: 'cat', hp: [24, 30], moves: [
    { kind: 'multi', amt: 3, hits: 3, label: 'Triple Scratch' }, { kind: 'attack', amt: 7, label: 'Pounce' },
    { kind: 'buff', strength: 2, label: 'Sharpen Claws' }] },
  { id: 'owl', name: 'Undelivered Owl', art: 'owl', hp: [30, 36], moves: [
    { kind: 'attack', amt: 7, label: 'Talon Post' }, { kind: 'debuff', vuln: 2, label: 'Mark Prey' },
    { kind: 'attack', amt: 11, label: 'Silent Dive' }] },
  { id: 'postbox', name: 'Hungry Postbox', art: 'postbox', hp: [44, 54], moves: [
    { kind: 'attack', amt: 8, label: 'Snap Slot' }, { kind: 'defend', amt: 12, label: 'Iron Belly' },
    { kind: 'attack', amt: 14, label: 'Swallow Whole' }] },
  { id: 'chimney', name: 'Chimney Wraith', art: 'wraith', hp: [34, 42], moves: [
    { kind: 'attack', amt: 8, label: 'Soot Lash' }, { kind: 'debuff', weak: 2, label: 'Choking Smoke' },
    { kind: 'multi', amt: 4, hits: 2, label: 'Ember Gust' }] },
  { id: 'knight', name: 'Knight of Stamps', art: 'knight', hp: [58, 68], elite: true, moves: [
    { kind: 'attack', amt: 12, label: 'Seal of Ruin' }, { kind: 'defend', amt: 14, label: 'Raise Shield' },
    { kind: 'buff', strength: 2, label: 'Oath of Postage' }, { kind: 'multi', amt: 5, hits: 3, label: 'Triple Franking' }] },
  { id: 'collector', name: 'The Letter Collector', art: 'collector', hp: [64, 76], elite: true, moves: [
    { kind: 'attack', amt: 11, label: 'Claim What Is Mine' }, { kind: 'debuff', vuln: 2, label: 'Read Your Name' },
    { kind: 'attack', amt: 16, label: 'Final Notice' }, { kind: 'defend', amt: 12, label: 'Vault of Letters' }] },
  { id: 'postmaster', name: 'The Drowned Postmaster', art: 'postmaster', hp: [132, 132], boss: true, moves: [
    { kind: 'attack', amt: 13, label: 'Floodwater Hand' }, { kind: 'debuff', weak: 2, label: 'Sodden Letters' },
    { kind: 'multi', amt: 5, hits: 3, label: 'Rain of Parcels' }, { kind: 'defend', amt: 16, label: 'Sunken Office' },
    { kind: 'charge', amt: 26, label: 'THE LAST DELIVERY' }, { kind: 'buff', strength: 3, label: 'Tide Rising' }] },
];

export const ENEMY_BY_ID = Object.fromEntries(ENEMIES.map((e) => [e.id, e]));

export const RELICS = [
  { id: 'brass-lantern', name: 'Brass Lantern', icon: '☾', text: '+1 Energy on the first turn of each fight.' },
  { id: 'deep-satchel', name: 'Deep Satchel', icon: '▤', text: 'Draw 2 extra cards on the first turn.' },
  { id: 'kettle', name: "Watchman's Kettle", icon: '♨', text: 'Heal 3 HP after every fight.' },
  { id: 'iron-umbrella', name: 'Iron Umbrella', icon: '☂', text: 'Start each fight with 9 Block.' },
  { id: 'moon-charm', name: 'Moon Charm', icon: '◐', text: '+14 Max HP, and heal 14 now.' },
  { id: 'inkwell', name: 'Star Inkwell', icon: '●', text: 'Enemies start each fight with 3 Ink.' },
  { id: 'gold-stamp', name: 'Gold Stamp', icon: '★', text: 'Gain 40% more gold from fights.' },
  { id: 'red-thread', name: 'Red Thread', icon: '∿', text: 'Start each fight with 1 Strength.' },
];

export const EVENTS = [
  { id: 'fountain', title: 'A Fountain of Ink', body: 'Black water reflects a moon that is not in the sky. Your satchel feels lighter near it.',
    choices: [
      { label: 'Drink deep — heal 14 HP', effect: { heal: 14 } },
      { label: 'Dip a letter — upgrade a random card', effect: { upgradeRandom: true } },
    ] },
  { id: 'shrine', title: 'Shrine of Lost Addresses', body: 'Hundreds of names, none of them yours. An offering bowl holds old coins and older stamps.',
    choices: [
      { label: 'Leave 30 gold — gain a relic', effect: { gold: -30, relic: true }, needsGold: 30 },
      { label: 'Take the coins — gain 45 gold, lose 6 HP', effect: { gold: 45, hp: -6 } },
    ] },
  { id: 'cat', title: 'The Postcat Again', body: 'It sits on a parcel addressed to you, in your own handwriting. It will trade.',
    choices: [
      { label: 'Trade a card — remove a random card, gain a rare card', effect: { removeRandom: true, rareCard: true } },
      { label: 'Scratch its ears — heal 8 HP', effect: { heal: 8 } },
    ] },
  { id: 'tower', title: 'The Clock Tower Door', body: 'The door is open exactly one minute per night. Behind it, stairs go down into ticking dark.',
    choices: [
      { label: 'Descend — lose 8 HP, gain 70 gold', effect: { hp: -8, gold: 70 } },
      { label: 'Wait for dawn — heal 10 HP', effect: { heal: 10 } },
    ] },
];

export const ROOM_META = {
  battle: { icon: '⚔', label: 'Battle' },
  elite: { icon: '♛', label: 'Elite' },
  rest: { icon: '☾', label: 'Rest' },
  shop: { icon: '⚖', label: 'Shop' },
  event: { icon: '?', label: 'Mystery' },
  boss: { icon: '☠', label: 'Boss' },
};
