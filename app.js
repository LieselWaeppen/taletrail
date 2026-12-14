import content from './content.js';
import { createGame, choose, choicesFor, GOAL } from './engine.js';

const STATE = 'taletrail.partie';
const SEEN = 'taletrail.gesehen';

const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const write = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* privater Modus: ohne Speichern */ }
};

const $ = (id) => document.getElementById(id);
const seen = read(SEEN, []);
let state = read(STATE, null);

// Ein gespeicherter Stand kann zu einer älteren Textfassung gehören.
const fits = (s) => s && (s.over || content.scenes.some((sc) => sc.id === s.sceneId));

function start() {
  state = createGame(content, { seen });
  render(0);
}

function render(from) {
  const log = $('log');
  if (from === 0) log.replaceChildren();
  let first = null;
  for (const m of state.log.slice(from)) {
    const p = document.createElement('p');
    p.className = `msg ${m.who}`;
    p.textContent = m.text;
    log.append(p);
    first ??= p;
  }

  // Alles vor der letzten eigenen Antwort tritt zurück.
  const lastReply = state.log.map((m) => m.who).lastIndexOf('du');
  [...log.children].forEach((p, i) => p.classList.toggle('old', i < lastReply));

  const bag = state.items.map((i) => content.items[i]).join(', ');
  $('status').textContent =
    `Seiten ${state.pages} · Spur ${state.spur}/${GOAL}${bag ? ` · Tasche: ${bag}` : ''}`;

  const nav = $('choices');
  nav.replaceChildren();
  const options = choicesFor(content, state).map((c, i) => [c.say, () => answer(i)]);
  if (state.over) options.push(['Noch eine Geschichte', start]);
  for (const [label, action] of options) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.addEventListener('click', action);
    nav.append(b);
  }

  write(STATE, state);
  write(SEEN, seen);
  // Zum Anfang des Neuen springen, damit nichts ungelesen vorbeirauscht.
  if (from === 0) log.scrollTop = lastReply < 0 ? 0 : log.scrollHeight;
  else if (first) log.scrollTop += first.getBoundingClientRect().top - log.getBoundingClientRect().top - 60;
}

function answer(index) {
  const from = state.log.length;
  choose(content, state, index, { seen });
  render(from);
}

$('new').addEventListener('click', () => {
  if (state.over || confirm('Laufende Partie verwerfen?')) start();
});

if (fits(state)) render(0);
else start();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
