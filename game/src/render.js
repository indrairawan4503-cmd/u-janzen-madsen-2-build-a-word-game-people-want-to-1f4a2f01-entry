// render.js — draws the whole game into #app from state, one screen at a time.
// Every screen is readable at a glance: big letter tiles, the cauldron word,
// the customers' orders, and feedback on every brew.
import { currentWord, levelProgress } from './state.js';
import { TIERS } from './potions.js';
import { WORD_COUNT } from './words.js';

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function header(state) {
  return `<header class="hud">
    <div class="hud-item"><span class="hud-label">SCORE</span><span class="hud-value">${state.score}</span></div>
    <div class="hud-item"><span class="hud-label">COINS</span><span class="hud-value">◉ ${state.coins}</span></div>
    <div class="hud-item"><span class="hud-label">LEVEL</span><span class="hud-value">${state.level}</span></div>
    <div class="hud-item"><span class="hud-label">BREWS LEFT</span><span class="hud-value">${state.brewsLeft}</span></div>
  </header>`;
}

function recipeBook() {
  const rows = TIERS.map(
    (t) => `<li><span class="potion-dot" style="background:${t.color}"></span>
      <strong>${t.name}</strong> — ${t.blurb} · base ${t.base} pts</li>`,
  ).join('');
  return `<section class="recipe-book">
    <h2>📖 Recipe Book — potion tiers</h2>
    <ul>${rows}</ul>
    <p class="hint">Rare letters (J Q X Z) add bonus points. Fulfilling a customer's order pays a tip!</p>
  </section>`;
}

function startScreen(state) {
  return `<main class="screen start-screen">
    <h1 class="title">⚗️ Anagram Alchemy</h1>
    <p class="subtitle">250+ words · 3 potion tiers · customers, coins &amp; levels · keyboard play</p>
    <section class="howto">
      <h2>How to play</h2>
      <ol>
        <li><strong>Letter tiles are ingredients.</strong> Click tiles or type letters to drop them in the cauldron.</li>
        <li><strong>Brew a real word</strong> (3+ letters, in the recipe book of ${WORD_COUNT} words) and press <kbd>Enter</kbd> or <strong>Brew!</strong></li>
        <li><strong>Longer, rarer words brew stronger potions:</strong> 3–4 letters = Fizzing Draught, 5 = Ember Elixir, 6+ = Golden Phoenix Brew.</li>
        <li><strong>Serve the customers</strong> — brew the word they ask for and earn a tip on top.</li>
        <li><strong>10 brews per game.</strong> Level up every 4 brews. Best word wins the day!</li>
      </ol>
      <p class="controls"><strong>Controls:</strong> type letters · <kbd>Backspace</kbd> remove last · <kbd>Esc</kbd> clear cauldron · <kbd>Enter</kbd> brew · mouse: click tiles</p>
    </section>
    ${recipeBook()}
    <button id="start-btn" class="big-btn">Start brewing →</button>
  </main>`;
}

function ordersPanel(state) {
  const cards = state.orders.map(
    (o) => `<div class="order-card">
      <div class="order-name">${esc(o.name)}</div>
      <div class="order-want">wants ${esc(o.text)}</div>
      <div class="order-tip">tip +${o.tip} coins</div>
    </div>`,
  ).join('');
  return `<section class="orders"><h2>Customers — ${state.ordersDone} served</h2><div class="order-row">${cards || '<p class="hint">No orders right now — brew anything!</p>'}</div></section>`;
}

function tileRack(state) {
  const tiles = state.tiles.map((letter, i) => {
    const used = state.current.includes(i);
    return `<button class="tile${used ? ' used' : ''}" data-tile="${i}" ${used ? 'disabled' : ''} aria-label="letter ${letter}">${letter}</button>`;
  }).join('');
  return `<div class="tile-rack" role="group" aria-label="letter tiles">${tiles}</div>`;
}

function playScreen(state) {
  const word = currentWord(state);
  const slots = Array.from({ length: 8 }, (_, i) => {
    const ch = word[i] || '';
    return `<span class="cauldron-slot${ch ? ' filled' : ''}">${ch}</span>`;
  }).join('');
  const brewed = state.brewed.slice(0, 6).map(
    (b) => `<li><span class="potion-dot" style="background:${b.tier.color}"></span>
      <strong>${esc(b.word)}</strong> — ${esc(b.tier.name)} · +${b.points} pts · +${b.coins} coins${b.tip ? ` · tip for ${esc(b.orderName)}` : ''}</li>`,
  ).join('');
  return `<main class="screen play-screen">
    ${header(state)}
    <p class="progress">${levelProgress(state)} · level ${state.level} · ${state.ordersDone} customer${state.ordersDone === 1 ? '' : 's'} served</p>
    ${ordersPanel(state)}
    <section class="cauldron">
      <h2>The Cauldron</h2>
      <div class="cauldron-slots">${slots}</div>
      ${tileRack(state)}
      <div class="brew-row">
        <button id="brew-btn" class="big-btn" ${word.length < 3 ? 'disabled' : ''}>⚗️ Brew “${esc(word) || '…'}”</button>
        <button id="clear-btn" class="small-btn">Clear (Esc)</button>
      </div>
      <p class="feedback ${state.feedbackKind}" role="status">${esc(state.feedback) || 'Pick letters, then brew a word!'}</p>
      ${state.message ? `<p class="level-msg">${esc(state.message)}</p>` : ''}
    </section>
    <section class="brewed">
      <h2>Potions brewed</h2>
      ${brewed ? `<ul>${brewed}</ul>` : '<p class="hint">No potions yet — your first brew starts the magic.</p>'}
    </section>
  </main>`;
}

function endScreen(state) {
  const best = state.bestWord
    ? `<p class="best-word">Best brew: <strong>“${esc(state.bestWord)}”</strong> — ${state.bestPoints} points</p>`
    : '';
  const list = state.brewed.map(
    (b) => `<li><span class="potion-dot" style="background:${b.tier.color}"></span>
      <strong>${esc(b.word)}</strong> — ${esc(b.tier.name)} · +${b.points} pts</li>`,
  ).join('');
  const verdict = state.score >= 400
    ? 'Master Alchemist! The guild is impressed.'
    : state.score >= 250
      ? 'Fine brewing! A solid day at the cauldron.'
      : 'A good first day — the cauldron still has secrets. Brew again!';
  return `<main class="screen end-screen">
    <h1 class="title">🏆 The Day Is Done!</h1>
    <p class="subtitle">${verdict}</p>
    <div class="final-stats">
      <div class="stat"><span class="stat-label">FINAL SCORE</span><span class="stat-value">${state.score}</span></div>
      <div class="stat"><span class="stat-label">COINS EARNED</span><span class="stat-value">◉ ${state.coins}</span></div>
      <div class="stat"><span class="stat-label">CUSTOMERS SERVED</span><span class="stat-value">${state.ordersDone}</span></div>
      <div class="stat"><span class="stat-label">LEVEL REACHED</span><span class="stat-value">${state.level}</span></div>
    </div>
    ${best}
    <section class="brewed"><h2>Your potions</h2><ul>${list}</ul></section>
    <button id="again-btn" class="big-btn">Brew again ↻</button>
    <p class="hint">Tip: 6-letter words brew Golden Phoenix Brews — worth 50+ points each.</p>
  </main>`;
}

export function render(state, root) {
  if (state.screen === 'start') root.innerHTML = startScreen(state);
  else if (state.screen === 'end') root.innerHTML = endScreen(state);
  else root.innerHTML = playScreen(state);
}
