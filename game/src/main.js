// main.js — boots Anagram Alchemy: builds the state, draws the first screen,
// and wires keyboard + mouse input. ?shot=start|play|end picks a fixed state
// for screenshots; without it the player starts on the how-to screen.
import { createGame } from './state.js';
import { render } from './render.js';
import { bindInput } from './input.js';
import { applyShot } from './shots.js';

const root = document.getElementById('app');
const state = createGame();
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) applyShot(state, shot);

function rerender() {
  render(state, root);
}

bindInput(state, root, rerender);
rerender();
