// Spiellogik ohne DOM, damit sie sich testen lässt.
import { say, award, medal } from './log.js';
import { pick, shuffle, nextScene, nextNews, transitionLine, sceneLines } from './selection.js';

export const START_PAGES = 9;
export const GOAL = 4;

// Eilmeldung am Kapitelanfang und dann in jeder zweiten Szene.
function ticker(content, state, seen, rng) {
  if (state.used.length % 2 !== 0) return;
  const text = nextNews(content, state, seen, rng);
  if (!text) return;
  state.ticker = text;
  (state.news ??= []).push(text);
}

// Im laufenden Kapitel kündigt der Ausrufer den Wechsel auf einer Tafel an (Ort und Aufhänger); die erste Szene braucht keine.
function enter(content, state, seen, rng, arriving = true) {
  ticker(content, state, seen, rng);
  const scene = nextScene(content, state, seen, rng);
  state.sceneId = scene.id;
  state.used.push(scene.id);
  const old = seen.indexOf(scene.id);
  if (old >= 0) seen.splice(old, 1);
  seen.push(scene.id);
  if (arriving) say(content, state, 'tafel', scene.tafel, content.tafelLabel);
  sceneLines(scene, state.picked ?? {}).forEach((text) => say(content, state, 'szene', text));
}

function startChapter(content, state, seen, rng) {
  state.tale = state.order[state.chapter];
  // Rückenwind: Wer das letzte Kapitel geschafft hat, bekommt eine Seite mehr.
  const before = state.results[state.chapter - 1];
  state.pages = START_PAGES + (before === true ? 1 : 0);
  state.spur = 0;
  const bonus = before === true ? ' Rückenwind: eine Seite mehr.' : '';
  say(content, state, 'kapitel', `Kapitel ${state.chapter + 1} von ${state.order.length}. ${content.tales[state.tale].arrive}${bonus}`);
  if (state.chapter > 0) say(content, state, 'pim', transitionLine(content, state.order[state.chapter - 1], state.tale, before === true));
  enter(content, state, seen, rng, false);
}

export function createGame(content, { seen = [], rng = Math.random } = {}) {
  const state = {
    order: shuffle(Object.keys(content.tales), rng),
    chapter: 0,
    results: [],
    tale: null,
    pages: START_PAGES,
    spur: 0,
    items: [],
    thing: Math.floor(rng() * content.things.length),
    used: [],
    news: [],
    ticker: null,
    sceneId: null,
    pause: false,
    slips: 0,
    medals: [],
    over: null,
    log: [],
  };
  startChapter(content, state, seen, rng);
  return state;
}

export function choicesFor(content, state) {
  if (state.over || state.pause) return [];
  const scene = content.scenes.find((s) => s.id === state.sceneId);
  return scene.choices.filter((c) => !c.need || state.items.includes(c.need));
}

export function choose(content, state, index, { seen = [], rng = Math.random } = {}) {
  const choice = choicesFor(content, state)[index];
  if (!choice) return state;
  const scene = content.scenes.find((s) => s.id === state.sceneId);
  (state.picked ??= {})[scene.id] = scene.choices.indexOf(choice); // Folgeszenen knüpfen an diese Antwort an
  say(content, state, 'du', choice.say);
  for (const text of choice.reply) say(content, state, 'pim', text);

  const cost = choice.pages ?? 1;
  const gain = choice.spur ?? 0;
  state.pages = Math.max(0, state.pages - cost);
  state.spur = Math.min(GOAL, state.spur + gain);

  const notes = [];
  if (choice.need) {
    state.items = state.items.filter((i) => i !== choice.need);
    notes.push(`Aus der Tasche genommen: ${content.items[choice.need]}`);
    if (content.medals[`use:${choice.need}`]) award(state, `use:${choice.need}`);
  }
  if (choice.give && !state.items.includes(choice.give)) {
    state.items.push(choice.give);
    notes.push(`In der Tasche: ${content.items[choice.give]}. Später schaltet das eine Extra-Antwort frei`);
  }
  if (cost > 1) {
    state.slips++;
    notes.push(`Teurer Zug: ${cost} Seiten weg. Noch ${state.pages}, dann klappt das Buch zu`);
  }
  if (notes.length) say(content, state, 'buch', notes.join(' · '));

  if (state.spur >= GOAL) return endChapter(content, state, true, rng);
  if (state.pages <= 0) return endChapter(content, state, false, rng);
  enter(content, state, seen, rng);
  return state;
}

function endChapter(content, state, won, rng) {
  state.results.push(won);
  state.sceneId = null;
  say(content, state, 'pim', content.chapters[state.tale][won ? 'won' : 'lost']);
  medal(content, state, `${won ? 'won' : 'lost'}:${state.tale}`);

  if (state.results.length < state.order.length) {
    // Glatt durch (mindestens 4 Seiten übrig) = kurze Pause, knapp geschafft = mittel, verloren = lang.
    const verlauf = !won ? 'verloren' : state.pages >= 4 ? 'glatt' : 'geschafft';
    state.pause = true;
    state.pauseMinutes = content.pauseMinutes[verlauf];
    say(content, state, 'pim', pick(content.pauses[verlauf], rng));
    say(content, state, 'buch', `Kapitel ${state.results.length} von ${state.order.length} ist vorbei. Pim macht etwa ${state.pauseMinutes} Minuten Pause. Du kannst ihn auch gleich wecken.`);
    return state;
  }

  const solved = state.results.filter(Boolean).length;
  state.over = solved === state.order.length ? 'heim' : solved >= 2 ? 'umweg' : 'geblieben';
  const ending = { heim: content.wins, umweg: content.detours, geblieben: content.tales[state.tale].endings }[state.over];
  for (const text of pick(ending, rng)) say(content, state, 'pim', text);
  medal(content, state, `end:${state.over}`);
  if (!state.slips) medal(content, state, 'clean');
  say(content, state, 'buch', `${solved} von ${state.order.length} Kapiteln geschafft. Ende.`);
  return state;
}

// Beendet Pims Pause und beginnt das nächste Kapitel.
export function resume(content, state, { seen = [], rng = Math.random, woken = false } = {}) {
  if (!state.pause) return state;
  state.pause = false;
  state.chapter++;
  say(content, state, 'pim', woken ? pick(content.wake, rng) : 'Bin wieder da.');
  startChapter(content, state, seen, rng);
  return state;
}
