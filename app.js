import content from './content.js';
import { createGame, choose, choicesFor, resume, GOAL } from './engine.js';

const STATE = 'taletrail.reise';
const SEEN = 'taletrail.gesehen';
const AKTE = 'taletrail.akte';
const PAUSE_MINUTES = 20;

const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const write = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* privater Modus: ohne Speichern */ }
};

const $ = (id) => document.getElementById(id);
const seen = read(SEEN, []);
const akte = read(AKTE, []);
let state = read(STATE, null);

// Ein gespeicherter Stand kann zu einer älteren Textfassung gehören.
const fits = (s) => s && (s.over || s.pause || content.scenes.some((sc) => sc.id === s.sceneId));

function start() {
  state = createGame(content, { seen });
  render(0);
}

const button = (label, action) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = label;
  b.addEventListener('click', action);
  return b;
};

const minutesLeft = () => Math.max(0, Math.ceil((state.until - Date.now()) / 60000));

function actions() {
  if (state.over) return [button('Neue Reise', start)];
  if (state.pause) {
    const note = document.createElement('p');
    note.id = 'away';
    note.textContent = `Pim ist nicht erreichbar. Zurück in etwa ${minutesLeft()} Min.`;
    return [note, button('Pim wecken', () => wakeUp(true))];
  }
  return choicesFor(content, state).map((c, i) => button(c.say, () => answer(i)));
}

function render(from) {
  if (state.pause) state.until ??= Date.now() + PAUSE_MINUTES * 60000;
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
    `Kapitel ${state.chapter + 1}/${state.order.length} · Seiten ${state.pages} · Spur ${state.spur}/${GOAL}${bag ? ` · Tasche: ${bag}` : ''}`;

  $('choices').replaceChildren(...actions());

  for (const id of state.medals) if (!akte.includes(id)) akte.push(id);
  write(STATE, state);
  write(SEEN, seen);
  write(AKTE, akte);
  // Zum Anfang des Neuen springen, damit nichts ungelesen vorbeirauscht.
  if (from === 0) log.scrollTop = lastReply < 0 ? 0 : log.scrollHeight;
  else if (first) log.scrollTop += first.getBoundingClientRect().top - log.getBoundingClientRect().top - 60;
}

function answer(index) {
  const from = state.log.length;
  choose(content, state, index, { seen });
  render(from);
}

function wakeUp(woken) {
  const from = state.log.length;
  delete state.until;
  resume(content, state, { seen, woken });
  render(from);
}

// Läuft die Pause ab, meldet sich Pim von selbst.
function tick() {
  if (!state.pause) return;
  if (Date.now() >= state.until) wakeUp(false);
  else $('away').textContent = `Pim ist nicht erreichbar. Zurück in etwa ${minutesLeft()} Min.`;
}

function openAkte() {
  const ids = Object.keys(content.medals);
  $('akte-count').textContent = `${ids.filter((id) => akte.includes(id)).length} von ${ids.length} Orden`;
  $('akte-list').replaceChildren(...ids.map((id) => {
    const li = document.createElement('li');
    const got = akte.includes(id);
    li.textContent = got ? content.medals[id] : 'Unter Verschluss';
    li.className = got ? 'got' : 'locked';
    return li;
  }));
  $('akte').showModal();
  $('akte').scrollTop = 0;
}

$('new').addEventListener('click', () => {
  if (state.over || confirm('Laufende Reise verwerfen?')) start();
});
$('akte-open').addEventListener('click', openAkte);
setInterval(tick, 5000);
document.addEventListener('visibilitychange', tick);

if (fits(state)) { render(0); tick(); }
else start();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
