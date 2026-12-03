// shots.js — deterministic states for the maker's screenshots.
// ?shot=start shows the how-to screen, ?shot=play a round mid-brew with
// feedback, ?shot=end the finished day. No shot param = normal fresh game.
import { brewScore, tierFor } from './potions.js';
import { brew } from './state.js';

// A fixed rack that can brew STAR, MAGIC and GOLD — used by the play shot.
const PLAY_TILES = ['S', 'T', 'A', 'R', 'M', 'G', 'I', 'C'];

function applyPlayShot(state) {
  state.screen = 'play';
  state.tiles = [...PLAY_TILES];
  state.score = 85;
  state.coins = 22;
  state.level = 2;
  state.brewsDone = 4;
  state.brewsLeft = 6;
  state.ordersDone = 2;
  state.bestWord = 'MAGIC';
  state.bestPoints = 45;
  state.brewed = [
    { word: 'MAGIC', tier: tierFor('MAGIC'), points: 45, coins: 11, tip: 5, orderName: 'Mira the Herbalist' },
    { word: 'STAR', tier: tierFor('STAR'), points: 19, coins: 8, tip: 5, orderName: 'Old Bram' },
    { word: 'GOLD', tier: tierFor('GOLD'), points: 21, coins: 3, tip: 0, orderName: '' },
  ];
  state.orders = [
    { name: 'Pip the Pixie', kind: 'length', text: 'a 5-letter word', detail: '', tip: 9, matches: (w) => w.length === 5 },
    { name: 'Sister Wren', kind: 'letter', text: 'a word with “A”', detail: '', tip: 5, matches: (w) => w.includes('A') },
    { name: 'Captain Ash', kind: 'rare', text: 'a word with “G”', detail: '', tip: 8, matches: (w) => w.includes('G') },
  ];
  // Pre-pick S-T-A so the cauldron shows a word forming.
  state.current = [0, 1, 2];
  state.feedback = '“STA…” — keep going! Add letters, then press Brew.';
  state.feedbackKind = '';
  state.message = 'Level 2! New customers arrive with fresh orders.';
}

function applyEndShot(state) {
  state.screen = 'end';
  state.score = 218;
  state.coins = 53;
  state.level = 3;
  state.ordersDone = 5;
  state.brewsDone = 10;
  state.brewsLeft = 0;
  state.bestWord = 'PHOENIX';
  state.bestPoints = 89;
  state.brewed = [
    { word: 'PHOENIX', tier: tierFor('PHOENIX'), points: 89, coins: 20, tip: 8, orderName: 'Willa the Witch' },
    { word: 'MAGIC', tier: tierFor('MAGIC'), points: 45, coins: 11, tip: 5, orderName: 'Mira the Herbalist' },
    { word: 'EMBER', tier: tierFor('EMBER'), points: 44, coins: 11, tip: 5, orderName: 'Granny Moss' },
    { word: 'STAR', tier: tierFor('STAR'), points: 19, coins: 8, tip: 5, orderName: 'Old Bram' },
    { word: 'GOLD', tier: tierFor('GOLD'), points: 21, coins: 3, tip: 0, orderName: '' },
  ];
}

export function applyShot(state, shot) {
  if (shot === 'play') applyPlayShot(state);
  else if (shot === 'end') applyEndShot(state);
  else state.screen = 'start';
  return state;
}

// Re-exported so the play shot's pre-brewed words use the same scoring.
export { brewScore, brew };
