// Wurzel der Anwendung: verdrahtet Spiellogik, Speicher und Komponenten. Enthält selbst keine Darstellung.
import content from './content.js';
import { createGame, choose, resume } from './engine.js';
import { loadAll, saveAll } from './persistence.js';
import { newSession } from './session.js';
import * as vm from './view-model.js';
import { createConversation } from './ui/conversation.js';
import { createChoices } from './ui/choices.js';
import { createStatus } from './ui/status.js';
import { createTicker } from './ui/ticker.js';
import { createMenu, createRulesDialog, createMedalsDialog, createChipSheet } from './ui/dialogs.js';
import { runProlog } from './ui/prolog.js';
import { createBackdrop } from './ui/backdrop.js';
import { scenes } from './scenes.js';

const PAUSE_DEFAULT_MINUTES = 20;
const TICK_MS = 5000;
const PROLOG_LABELS = { next: 'Weiter', start: 'Los geht’s' };

const $ = (id) => document.getElementById(id);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const ui = {
  conversation: createConversation($('log'), { reducedMotion }),
  choices: createChoices($('choices')),
  chip: createChipSheet($('chip')),
  status: createStatus($('status'), (key) => ui.chip.open(vm.chipInfo(content, session.game, key))),
  ticker: createTicker($('ticker')),
  backdrop: createBackdrop(document.body, document.querySelector('#atmo .slot'), scenes),
  rules: createRulesDialog($('rules')),
  medals: createMedalsDialog($('medals')),
  menu: createMenu($('menu'), {
    rules: () => ui.rules.open(vm.introPages(content, session.game).flat()),
    medals: () => ui.medals.open(vm.medalList(content, earned)),
    restart: () => { if (canDiscard() || confirm('Laufende Reise verwerfen?')) newJourney(); },
  }),
};

const { seen, earned, session: restored } = loadAll(content);
let session = restored;
let flow = new AbortController(); // gehört zur gerade laufenden Reise; Abbruch bei neuer Reise
let shownSpur = 0;

const forcedBg = new URLSearchParams(location.search).get('bg'); // ?bg=name: Hintergrund-Vorschau im echten Spiel, auch im Prolog
const canDiscard = () => !session.prologDone || session.game.over;
const setPhase = (phase) => { document.body.dataset.phase = phase; }; // CSS blendet Status und Laufband im Prolog aus

const persist = () => saveAll({ session, seen, earned });

function updateChrome() {
  const { game } = session;
  ui.status.set(vm.statusChips(content, game));
  ui.backdrop.set(forcedBg ?? vm.backdropFor(game, session.prologDone));
  if (game.spur > shownSpur) ui.status.flash('spuren');
  shownSpur = game.spur;
  if (game.ticker) ui.ticker.show(vm.tickerRun(game.ticker)); else ui.ticker.hide();
  ui.menu.setMedalLabel(vm.medalLabel(content, earned));
}

function showActions() {
  const { game } = session;
  if (game.over) return ui.choices.set([{ label: 'Neue Reise', onSelect: newJourney }]);
  if (game.pause) {
    game.until ??= Date.now() + (game.pauseMinutes ?? PAUSE_DEFAULT_MINUTES) * 60000;
    persist();
    return ui.choices.set(
      [{ label: 'Sofort weiter: Pim wecken', onSelect: () => wakeUp(true) }],
      { note: vm.awayText(game, Date.now()) },
    );
  }
  return ui.choices.set(vm.choiceItems(content, game).map((c) => ({ label: c.label, onSelect: () => answer(c.index) })));
}

async function showGame(from, animate) {
  const { signal } = flow;
  persist();
  updateChrome();
  ui.choices.clear();
  await ui.conversation.show(session.game.log.slice(from), { animate });
  if (signal.aborted) return; // inzwischen läuft eine andere Reise
  ui.conversation.dimBeforeLastReply();
  showActions();
}

function answer(index) {
  const from = session.game.log.length;
  choose(content, session.game, index, { seen });
  return showGame(from, true);
}

function wakeUp(woken) {
  const from = session.game.log.length;
  delete session.game.until;
  resume(content, session.game, { seen, woken });
  ui.conversation.clear(); // das neue Kapitel beginnt auf leerem Bildschirm
  return showGame(from, true);
}

// Prolog (falls noch nicht gesehen), dann das Spiel.
async function run() {
  flow.abort();
  flow = new AbortController();
  const { signal } = flow;
  const fromProlog = !session.prologDone;
  if (fromProlog) {
    setPhase('prolog');
    ui.backdrop.set(forcedBg ?? 'prolog');
    const done = await runProlog({
      pages: vm.introPages(content, session.game),
      conversation: ui.conversation,
      choices: ui.choices,
      signal,
      labels: PROLOG_LABELS,
    });
    if (!done) return;
    session.prologDone = true;
  }
  setPhase('game');
  ui.conversation.clear();
  await showGame(vm.chapterStart(session.game.log), fromProlog);
}

function newJourney() {
  session = newSession(createGame(content, { seen }));
  shownSpur = 0;
  persist();
  return run();
}

// Läuft die Pause ab, meldet sich Pim von selbst.
function tick() {
  const { game } = session;
  if (!session.prologDone || !game.pause || game.until == null) return;
  if (Date.now() >= game.until) wakeUp(false);
  else ui.choices.setNote(vm.awayText(game, Date.now()));
}

$('menu-open').addEventListener('click', () => ui.menu.open());
setInterval(tick, TICK_MS);
document.addEventListener('visibilitychange', tick);

if (session) {
  shownSpur = session.game.spur;
  run().then(tick);
} else {
  newJourney();
}

// Auf dem eigenen Rechner kein Service Worker: Änderungen sollen sofort sichtbar sein.
if ('serviceWorker' in navigator && location.hostname !== 'localhost') navigator.serviceWorker.register('sw.js');
