// input.js — keyboard and mouse controls for the cauldron.
// Type a letter to drop its tile in, Backspace to take one out,
// Esc to empty the cauldron, Enter to brew. Clicking works too.
import { brew, clearCurrent, createGame, pickTile, unpickTile } from './state.js';

export function bindInput(state, root, rerender) {
  root.addEventListener('click', (event) => {
    const tile = event.target.closest('[data-tile]');
    if (tile) {
      const index = Number(tile.dataset.tile);
      if (state.current.includes(index)) unpickTile(state, index);
      else pickTile(state, index);
      rerender();
      return;
    }
    if (event.target.closest('#brew-btn')) {
      brew(state);
      rerender();
      return;
    }
    if (event.target.closest('#clear-btn')) {
      clearCurrent(state);
      rerender();
      return;
    }
    if (event.target.closest('#start-btn')) {
      state.screen = 'play';
      rerender();
      return;
    }
    if (event.target.closest('#again-btn')) {
      Object.assign(state, createGame(), { screen: 'play' });
      rerender();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (state.screen !== 'play') {
      if ((event.key === 'Enter' || event.key === ' ') && state.screen === 'start') {
        state.screen = 'play';
        rerender();
      }
      return;
    }
    const key = event.key.toUpperCase();
    if (key === 'ENTER') {
      brew(state);
      rerender();
    } else if (key === 'ESCAPE') {
      clearCurrent(state);
      rerender();
    } else if (key === 'BACKSPACE') {
      const last = state.current[state.current.length - 1];
      if (last !== undefined) unpickTile(state, last);
      rerender();
    } else if (/^[A-Z]$/.test(key)) {
      // Use the first unused tile carrying this letter.
      const index = state.tiles.findIndex(
        (letter, i) => letter === key && !state.current.includes(i),
      );
      if (index !== -1) {
        pickTile(state, index);
        rerender();
      }
    }
  });
}
