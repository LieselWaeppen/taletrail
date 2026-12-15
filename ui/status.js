// Komponente "Chips": Kapitel, Seiten, Spuren, Tasche als Schaltflächen unter dem Titel. Antippen meldet den Schlüssel.
import { h } from './dom.js';

export function createStatus(el, onSelect) {
  return {
    // chips: [{ key, label, value, dim }]
    set(chips) {
      el.replaceChildren(...chips.map((c) => {
        const b = h('button', c.dim ? 'chip dim' : 'chip');
        b.type = 'button';
        b.dataset.chip = c.key;
        b.setAttribute('aria-label', `${c.label}: ${c.value}. Erklärung öffnen`);
        b.append(h('small', '', c.label), c.value);
        b.addEventListener('click', () => onSelect(c.key));
        return b;
      }));
    },
    flash(key) {
      const b = el.querySelector(`[data-chip="${key}"]`);
      if (!b) return;
      b.classList.remove('flash');
      void b.offsetWidth; // Animation neu starten
      b.classList.add('flash');
    },
  };
}
