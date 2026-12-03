// state.js — the cauldron's state: tiles, brews, customers, coins and levels.
// One game = 10 brews. Level up every 4 brews; each level brings fresh
// customers and a fresh rack of letter tiles (ingredients).
import { WORD_SET, isBrewable, randomWord } from './words.js';
import { brewCoins, brewScore } from './potions.js';
import { makeOrders } from './orders.js';

export const BREWS_PER_GAME = 10;
export const TILES_PER_RACK = 8;
export const BREWS_PER_LEVEL = 4;

const FILLER = 'AEIOURSTLNMPBCDGHFKWY';

// Deal 8 tiles: start from a real word (so a brew is always possible),
// then top up with common letters and shuffle.
export function dealTiles() {
  const seed = randomWord(4, 6);
  const letters = seed.split('');
  while (letters.length < TILES_PER_RACK) {
    letters.push(FILLER[Math.floor(Math.random() * FILLER.length)]);
  }
  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]];
  }
  return letters;
}

export function createGame() {
  return {
    screen: 'start', // start | play | end
    level: 1,
    score: 0,
    coins: 0,
    brewsDone: 0,
    brewsLeft: BREWS_PER_GAME,
    tiles: dealTiles(),
    current: [], // indices of tiles picked, in order
    brewed: [], // { word, tier, points, coins, tip, orderName }
    orders: makeOrders(1, 3),
    ordersDone: 0,
    feedback: '',
    feedbackKind: '', // '' | 'good' | 'bad' | 'tip'
    bestWord: '',
    bestPoints: 0,
    message: '',
  };
}

export function currentWord(state) {
  return state.current.map((i) => state.tiles[i]).join('');
}

export function canUseTile(state, index) {
  return !state.current.includes(index);
}

export function pickTile(state, index) {
  if (state.screen !== 'play') return;
  if (!canUseTile(state, index)) return;
  state.current.push(index);
  state.feedback = '';
  state.feedbackKind = '';
}

export function unpickTile(state, index) {
  const pos = state.current.indexOf(index);
  if (pos !== -1) state.current.splice(pos, 1);
}

export function clearCurrent(state) {
  state.current = [];
  state.feedback = '';
  state.feedbackKind = '';
}

// Brew the current word. Returns a result object the UI reads for feedback.
export function brew(state) {
  const word = currentWord(state);
  if (word.length < 3) {
    state.feedback = `“${word || '…'}” is too short — brew a word of 3+ letters.`;
    state.feedbackKind = 'bad';
    return { ok: false, reason: 'short' };
  }
  if (!isBrewable(word)) {
    state.feedback = `“${word}” is not in the recipe book. Try another mix!`;
    state.feedbackKind = 'bad';
    return { ok: false, reason: 'not-a-word' };
  }
  if (state.brewed.some((b) => b.word === word)) {
    state.feedback = `You already brewed “${word}” — find a fresh word!`;
    state.feedbackKind = 'bad';
    return { ok: false, reason: 'repeat' };
  }

  const { tier, points } = brewScore(word);
  const coins = brewCoins(word);
  const order = state.orders.find((o) => o.matches(word));
  const tip = order ? order.tip : 0;

  state.score += points;
  state.coins += coins + tip;
  state.brewsDone += 1;
  state.brewsLeft -= 1;
  if (points > state.bestPoints) {
    state.bestPoints = points;
    state.bestWord = word;
  }
  state.brewed.unshift({ word, tier, points, coins: coins + tip, tip, orderName: order ? order.name : '' });
  if (order) {
    state.orders = state.orders.filter((o) => o !== order);
    state.ordersDone += 1;
    state.feedback = `✦ ${tier.name}! “${word}” +${points} pts, +${coins + tip} coins — ${order.name} is delighted (+${tip} tip)!`;
  } else {
    state.feedback = `✦ ${tier.name}! “${word}” brewed: +${points} pts, +${coins} coins.`;
  }
  state.feedbackKind = 'good';
  state.current = [];

  // Fresh rack and customers as the game goes on.
  state.tiles = dealTiles();
  if (state.brewsDone % BREWS_PER_LEVEL === 0 && state.brewsLeft > 0) {
    state.level += 1;
    state.orders = makeOrders(state.level, 3);
    state.message = `Level ${state.level}! New customers arrive with fresh orders.`;
  } else if (order && state.brewsLeft > 0) {
    state.orders.push(...makeOrders(state.level, 1));
  }

  if (state.brewsLeft <= 0) {
    state.screen = 'end';
    state.message = '';
  }
  return { ok: true, word, tier, points, coins: coins + tip, order };
}

export function startGame(state) {
  const fresh = createGame();
  Object.assign(state, fresh, { screen: 'play' });
}

export function levelProgress(state) {
  return `${state.brewsDone} / ${BREWS_PER_GAME} brews`;
}
