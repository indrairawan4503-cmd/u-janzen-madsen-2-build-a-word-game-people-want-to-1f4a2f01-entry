// potions.js — potion tiers: what a brewed word becomes, and what it is worth.
// Longer and rarer words brew stronger potions. The tier is the game's core twist:
// letters are ingredients, and the word you brew decides the potion's strength.
import { wordValue } from './words.js';

export const TIERS = [
  {
    id: 'draught',
    name: 'Fizzing Draught',
    minLen: 3,
    maxLen: 4,
    color: '#7ec8e3',
    base: 10,
    blurb: '3–4 letters · a gentle fizz',
  },
  {
    id: 'elixir',
    name: 'Ember Elixir',
    minLen: 5,
    maxLen: 5,
    color: '#f4a259',
    base: 25,
    blurb: '5 letters · warm and glowing',
  },
  {
    id: 'phoenix',
    name: 'Golden Phoenix Brew',
    minLen: 6,
    maxLen: 8,
    color: '#e9c46a',
    base: 50,
    blurb: '6+ letters · rare and radiant',
  },
];

export function tierFor(word) {
  const len = word.length;
  for (const t of TIERS) {
    if (len >= t.minLen && len <= t.maxLen) return t;
  }
  return TIERS[0];
}

// Score = tier base + letter values + a length bonus. Rarity pays.
export function brewScore(word) {
  const tier = tierFor(word);
  const letters = wordValue(word);
  const lengthBonus = Math.max(0, word.length - 3) * 5;
  return { tier, points: tier.base + letters + lengthBonus, letters };
}

// Coins follow the same curve, so a Phoenix Brew is worth chasing.
export function brewCoins(word) {
  const { tier } = brewScore(word);
  if (tier.id === 'phoenix') return 12;
  if (tier.id === 'elixir') return 6;
  return 3;
}
