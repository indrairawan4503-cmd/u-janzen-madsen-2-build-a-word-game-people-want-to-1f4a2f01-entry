// orders.js — customer orders: the goals that give each round its shape.
// A customer asks for a word with a twist (a length, a starting letter, a
// rare letter). Fulfilling an order pays a tip on top of the brew's own coins.
const NAMES = [
  'Mira the Herbalist', 'Old Bram', 'Pip the Pixie', 'Sister Wren',
  'Captain Ash', 'Luna the Owl-Keeper', 'Granny Moss', 'Finn the Forager',
  'Lady Fern', 'Tomas the Tinker', 'Willa the Witch', 'Ned the Night Guard',
];

const RARE = ['J', 'Q', 'X', 'Z', 'K', 'V', 'F', 'Y'];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function makeOrder(level) {
  const kind = Math.random();
  const name = pick(NAMES);
  if (kind < 0.4) {
    // Length order: brew a word of exactly N letters.
    const len = level >= 3 ? pick([4, 5, 6]) : pick([3, 4, 5]);
    return {
      name,
      kind: 'length',
      text: `a ${len}-letter word`,
      detail: `Brew any word with exactly ${len} letters.`,
      tip: 4 + len,
      matches: (word) => word.length === len,
    };
  }
  if (kind < 0.7) {
    // Letter order: the word must contain this letter.
    const letter = pick('AEIOURSTLN'.split(''));
    return {
      name,
      kind: 'letter',
      text: `a word with “${letter}”`,
      detail: `Brew any word containing the letter ${letter}.`,
      tip: 5,
      matches: (word) => word.includes(letter),
    };
  }
  // Rare-letter order: brew a word with a rare, high-value letter.
  const letter = pick(RARE);
  return {
    name,
    kind: 'rare',
    text: `a word with “${letter}”`,
    detail: `Brew any word containing rare ${letter} — big points!`,
    tip: 8,
    matches: (word) => word.includes(letter),
  };
}

export function makeOrders(level, count) {
  const orders = [];
  const used = new Set();
  while (orders.length < count) {
    const o = makeOrder(level);
    const key = o.kind + ':' + o.text;
    if (used.has(key)) continue;
    used.add(key);
    orders.push(o);
  }
  return orders;
}
