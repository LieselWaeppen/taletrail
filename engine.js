// Spiellogik ohne DOM, damit sie sich testen lässt.
export const START_PAGES = 9;
export const GOAL = 4;

const pick = (list, rng) => list[Math.floor(rng() * list.length)];

const shuffle = (list, rng) => {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
};

const fill = (content, state, text) => text.replaceAll('{ding}', content.things[state.thing]);
const say = (content, state, who, text) => {
  const entry = { who, text: fill(content, state, text) };
  state.log.push(entry);
};
const award = (state, id) => {
  if (!state.medals.includes(id)) state.medals.push(id);
};

// Wählt eine Szene, die lange nicht (oder nie) zu sehen war.
function nextScene(content, state, seen, rng) {
  const here = content.scenes.filter((s) => s.tale === state.tale || s.tale === 'any');
  let pool = here.filter((s) => !state.used.includes(s.id));
  if (!pool.length) pool = here.filter((s) => s.id !== state.sceneId);
  const rank = (s) => seen.lastIndexOf(s.id);
  const sorted = [...pool].sort((a, b) => rank(a) - rank(b));
  const limit = rank(sorted[Math.max(0, Math.ceil(sorted.length / 3) - 1)]);
  return pick(sorted.filter((s) => rank(s) <= limit), rng);
}

// Etwa jede dritte Szene bringt eine Eilmeldung, bevorzugt eine lange nicht gesehene.
function ticker(content, state, seen, rng) {
  if (state.used.length % 2 !== 0) return; // am Kapitelanfang und dann jede zweite Szene
  const rank = (i) => seen.lastIndexOf(`t:${i}`);
  const all = content.tickers.map((_, i) => i).filter((i) => ['all', state.tale].includes(content.tickers[i].tale) && !(state.news ?? []).includes(content.tickers[i].text));
  if (!all.length) return;
  const lowest = Math.min(...all.map(rank));
  const i = pick(all.filter((n) => rank(n) === lowest), rng);
  if (rank(i) >= 0) seen.splice(rank(i), 1);
  seen.push(`t:${i}`);
  state.ticker = content.tickers[i].text;
  (state.news ??= []).push(state.ticker);
}

function enter(content, state, seen, rng) {
  ticker(content, state, seen, rng);
  const scene = nextScene(content, state, seen, rng);
  state.sceneId = scene.id;
  state.used.push(scene.id);
  const old = seen.indexOf(scene.id);
  if (old >= 0) seen.splice(old, 1);
  seen.push(scene.id);
  scene.msg.forEach((text, i) => say(content, state, 'szene', text));
}

function startChapter(content, state, seen, rng) {
  state.tale = state.order[state.chapter];
  // Rückenwind: Wer das letzte Kapitel geschafft hat, bekommt eine Seite mehr.
  const before = state.results[state.chapter - 1];
  state.pages = START_PAGES + (before === true ? 1 : 0);
  state.spur = 0;
  const bonus = before === true ? ' Rückenwind: eine Seite mehr.' : '';
  say(content, state, 'kapitel', `Kapitel ${state.chapter + 1} von ${state.order.length}. ${content.tales[state.tale].arrive}${bonus}`);
  enter(content, state, seen, rng);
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
  content.intro.forEach((text, i) => say(content, state, 'pim', text));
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

function medal(content, state, id) {
  award(state, id);
  say(content, state, 'buch', `Orden verliehen: ${content.medals[id]}`);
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
