import content from './content.js';
import { createGame, choose, choicesFor, resume, GOAL } from './engine.js';

const STATE = 'taletrail.reise';
const SEEN = 'taletrail.gesehen';
const AKTE = 'taletrail.akte';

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
let shownSpur = state?.spur ?? 0;

// Ein gespeicherter Stand kann zu einer älteren Textfassung gehören.
const fits = (s) => s && (s.over || s.pause || content.scenes.some((sc) => sc.id === s.sceneId));

function start() {
  state = createGame(content, { seen });
  shownSpur = 0;
  render(0, true);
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
    note.textContent = `Pause bis zum nächsten Kapitel. Pim ist in etwa ${minutesLeft()} Min. zurück.`;
    return [note, button('Sofort weiter: Pim wecken', () => wakeUp(true))];
  }
  return choicesFor(content, state).map((c, i) => button(c.need ? `Aus der Tasche: ${c.say}` : c.say, () => answer(i)));
}

const quick = matchMedia('(prefers-reduced-motion: reduce)').matches;
let flush = null; // beendet das laufende Einblenden sofort

function bubble(m) {
  const p = document.createElement('p');
  p.className = `msg ${m.who}`;
  const text = document.createElement('span');
  text.textContent = m.text;
  p.append(text);
  return p;
}

// Zeit zum Lesen: kurze Zeilen kurz, lange etwas länger.
const delay = (m) => (m.who === 'du' ? 0 : Math.min(1200, Math.max(450, 250 + m.text.length * 10)));

// Das Neueste bleibt immer sichtbar; ältere Zeilen rutschen bei Bedarf nach oben.
function scrollTo(log, last) {
  const overflow = last.getBoundingClientRect().bottom - log.getBoundingClientRect().bottom + 16;
  if (overflow > 0) log.scrollTop += overflow;
}

let shownNews = null;
function showTicker() {
  const bar = $('ticker');
  bar.hidden = !state.ticker;
  if (!state.ticker || state.ticker === shownNews) return;
  shownNews = state.ticker;
  const span = bar.querySelector('span');
  span.textContent = `+++ ${state.ticker} +++`;
  span.style.setProperty('--dur', `${Math.max(14, Math.round(state.ticker.length * 0.28))}s`);
  span.style.animation = 'none'; void span.offsetWidth; span.style.animation = '';
}

function render(from, animate = false) {
  flush?.();
  if (state.pause) state.until ??= Date.now() + (state.pauseMinutes ?? 20) * 60000;
  const log = $('log');
  if (from === 0) log.replaceChildren();
  const fresh = state.log.slice(from);

  // Alles vor der letzten eigenen Antwort tritt zurück.
  const lastReply = state.log.map((m) => m.who).lastIndexOf('du');
  [...log.children].forEach((p, i) => p.classList.toggle('old', i < lastReply));

  const bag = state.items.map((i) => content.items[i]).join(', ');
  const status = $('status');
  status.textContent = state.pause
    ? `Kapitel ${state.chapter + 1} von ${state.order.length} beendet · Pause`
    :
    `Kapitel ${state.chapter + 1} von ${state.order.length} · Noch ${state.pages} Seiten · Spuren: ${state.spur} von ${GOAL}${bag ? ` · Tasche: ${bag}` : ''}`;
  if (state.spur > shownSpur) { status.classList.remove('flash'); void status.offsetWidth; status.classList.add('flash'); }
  shownSpur = state.spur;

  for (const id of state.medals) if (!akte.includes(id)) akte.push(id);
  write(STATE, state);
  write(SEEN, seen);
  write(AKTE, akte);
  $('akte-open').textContent = `Orden ${akte.length}/${Object.keys(content.medals).length}`;

  const nav = $('choices');
  const finish = () => {
    flush = null;
    showTicker();
    nav.replaceChildren(...actions());
    // Die Knöpfe verkleinern den Leseraum: danach das Neueste wieder ins Bild holen.
    log.scrollTop = log.scrollHeight;
  };

  if (!animate || quick || !fresh.length) {
    fresh.forEach((m) => log.append(bubble(m)));
    finish();
    log.scrollTop = log.scrollHeight;
    return;
  }

  // Nacheinander einblenden; ein Tipp zeigt sofort alles.
  nav.replaceChildren();
  let i = 0;
  let timer;
  let typing = null;
  const step = () => {
    typing?.remove();
    typing = null;
    if (i >= fresh.length) return finish();
    const m = fresh[i];
    const show = () => {
      typing?.remove();
      typing = null;
      i++;
      const node = bubble(m);
      log.append(node);
      scrollTo(log, node);
      step();
    };
    if (!delay(m)) return show();
    typing = document.createElement('p');
    typing.className = 'msg typing';
    typing.innerHTML = '<i></i><i></i><i></i>';
    log.append(typing);
    scrollTo(log, typing);
    timer = setTimeout(show, delay(m));
  };
  flush = () => {
    clearTimeout(timer);
    typing?.remove();
    for (; i < fresh.length; i++) {
      log.append(bubble(fresh[i]));
    }
    scrollTo(log, log.lastElementChild);
    finish();
  };
  step();
}

function answer(index) {
  const from = state.log.length;
  choose(content, state, index, { seen });
  render(from, true);
}

function wakeUp(woken) {
  const from = state.log.length;
  delete state.until;
  resume(content, state, { seen, woken });
  render(from, true);
}

// Läuft die Pause ab, meldet sich Pim von selbst.
function tick() {
  if (!state.pause) return;
  if (Date.now() >= state.until) wakeUp(false);
  else $('away').textContent = `Pause bis zum nächsten Kapitel. Pim ist in etwa ${minutesLeft()} Min. zurück.`;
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

$('menu-open').addEventListener('click', () => $('menu').showModal());
$('regeln-open').addEventListener('click', () => {
  $('menu').close();
  $('regeln-text').replaceChildren(...content.intro.map((t) => {
    const p = document.createElement('p');
    p.textContent = t.replaceAll('{ding}', content.things[state.thing]);
    return p;
  }));
  $('regeln').showModal();
});
$('new').addEventListener('click', () => {
  $('menu').close();
  if (state.over || confirm('Laufende Reise verwerfen?')) start();
});
$('akte-open').addEventListener('click', () => { $('menu').close(); openAkte(); });
// Ein Tipp aufs Gespräch überspringt das Einblenden.
$('log').addEventListener('click', (e) => { if (!e.target.closest('.q')) flush?.(); });
setInterval(tick, 5000);
document.addEventListener('visibilitychange', tick);

if (fits(state)) { render(0); tick(); }
else start();

// Auf dem eigenen Rechner kein Service Worker: Änderungen sollen sofort sichtbar sein.
if ('serviceWorker' in navigator && location.hostname !== 'localhost') navigator.serviceWorker.register('sw.js');
