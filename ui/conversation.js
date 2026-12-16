// Komponente "Gespräch": zeigt Nachrichten nacheinander oder sofort, kennt keine Spielregeln.
import { h } from './dom.js';

const WAIT_BASE_MS = 250;
const WAIT_PER_CHAR_MS = 10;
const WAIT_MIN_MS = 450;
const WAIT_MAX_MS = 1200;
const SCROLL_MARGIN_PX = 16;

// Zeit zum Lesen: kurze Zeilen kurz, lange etwas länger. Eigene Antworten erscheinen sofort.
export const readingDelay = (m) =>
  m.who === 'du' ? 0 : Math.min(WAIT_MAX_MS, Math.max(WAIT_MIN_MS, WAIT_BASE_MS + m.text.length * WAIT_PER_CHAR_MS));

export function createConversation(root, { reducedMotion = false } = {}) {
  let generation = 0; // wird bei clear() erhöht; laufende Wiedergaben erkennen daran, dass sie veraltet sind
  let skipping = false;
  let wake = null; // beendet das laufende Warten
  let queue = Promise.resolve();

  const bubble = (m) => {
    const p = h('p', `msg ${m.who}`);
    if (m.label) p.dataset.label = m.label; // Tafeln tragen den Namen des Absenders (CSS zeigt ihn davor)
    p.append(h('span', '', m.text));
    return p;
  };
  const typingDots = () => {
    const p = h('p', 'msg typing');
    p.append(h('i'), h('i'), h('i'));
    return p;
  };
  // Das Neueste bleibt sichtbar; ältere Zeilen rutschen bei Bedarf nach oben.
  const reveal = (node) => {
    const overflow = node.getBoundingClientRect().bottom - root.getBoundingClientRect().bottom + SCROLL_MARGIN_PX;
    if (overflow > 0) root.scrollTop += overflow;
  };
  const toEnd = () => { root.scrollTop = root.scrollHeight; };

  const wait = (ms) => new Promise((resolve) => {
    const timer = setTimeout(done, ms);
    function done() { clearTimeout(timer); wake = null; resolve(); }
    wake = done;
  });

  const skip = () => { skipping = true; wake?.(); };

  async function play(messages, animate, mine) {
    skipping = !animate;
    for (const m of messages) {
      if (mine !== generation) return;
      const pause = readingDelay(m);
      if (!skipping && pause > 0) {
        const dots = typingDots();
        root.append(dots);
        reveal(dots);
        await wait(pause);
        dots.remove();
        if (mine !== generation) return;
      }
      const node = bubble(m);
      root.append(node);
      if (!skipping) reveal(node);
    }
    toEnd();
  }

  // Ein Tipp aufs Gespräch zeigt sofort alles.
  root.addEventListener('click', skip);

  return {
    clear() {
      generation += 1;
      skip();
      root.replaceChildren();
    },
    // Erfüllt, sobald alle Nachrichten sichtbar sind.
    show(messages, { animate = true } = {}) {
      skip();
      const mine = generation;
      queue = queue.then(() => play(messages, animate && !reducedMotion, mine));
      return queue;
    },
    // Alles vor der letzten eigenen Antwort tritt zurück.
    dimBeforeLastReply() {
      const nodes = [...root.querySelectorAll('.msg:not(.typing)')];
      const last = nodes.map((n) => n.classList.contains('du')).lastIndexOf(true);
      nodes.forEach((n, i) => n.classList.toggle('old', i < last));
    },
    skip,
  };
}
