// Verlauf und Orden des Spielstands. Rein, ohne DOM.
import { fillThing } from './text.js';

export const say = (content, state, who, text, label) => {
  state.log.push({ who, text: fillThing(content, state.thing, text), ...(label && { label }) });
};

export const award = (state, id) => {
  if (!state.medals.includes(id)) state.medals.push(id);
};

export function medal(content, state, id) {
  award(state, id);
  say(content, state, 'buch', `Orden verliehen: ${content.medals[id]}`);
}
