// Komponente "Antworten": Knopfleiste unter dem Gespräch.
import { h, button } from './dom.js';

export function createChoices(nav) {
  const clear = () => nav.replaceChildren();
  // Die Knöpfe verkleinern den Leseraum; der Besitzer des Gesprächs scrollt danach nach.
  return {
    clear,
    // items: [{ label, onSelect }]; note: optionaler Hinweistext über den Knöpfen
    set(items, { note } = {}) {
      const nodes = items.map((i) => button(i.label, i.onSelect));
      nav.replaceChildren(...(note ? [h('p', 'note', note)] : []), ...nodes);
    },
    setNote(text) {
      const node = nav.querySelector('.note');
      if (node) node.textContent = text;
    },
    // Ein einzelner Knopf; erfüllt mit true bei Tipp, mit false bei Abbruch.
    ask(label, signal) {
      return new Promise((resolve) => {
        if (signal?.aborted) return resolve(false);
        const onAbort = () => { clear(); resolve(false); };
        signal?.addEventListener('abort', onAbort, { once: true });
        nav.replaceChildren(button(label, () => {
          signal?.removeEventListener('abort', onAbort);
          clear();
          resolve(true);
        }));
      });
    },
  };
}
