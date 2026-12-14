// Spiellogik ohne DOM, damit sie sich testen lässt.
export const START_PAGES = 9;
export const GOAL = 3;

const pick = (list, rng) => list[Math.floor(rng() * list.length)];

// Wählt eine Szene, die lange nicht (oder nie) zu sehen war.
function nextScene(content, state, seen, rng) {
  const free = (tale) =>
    content.scenes.filter(
      (s) => (s.tale === tale || s.tale === 'any') && !state.used.includes(s.id),
    );
  let pool = free(state.tale);
  if (!pool.some((s) => s.tale === state.tale)) {
    const other = Object.keys(content.tales).find((t) => t !== state.tale);
    state.tale = other;
    state.log.push({ who: 'buch', text: content.tales[other].arrive });
    pool = free(other);
  }
  if (!pool.length) pool = content.scenes.filter((s) => s.tale === state.tale);
  const rank = (s) => seen.lastIndexOf(s.id);
  const sorted = [...pool].sort((a, b) => rank(a) - rank(b));
  const limit = rank(sorted[Math.max(0, Math.ceil(sorted.length / 3) - 1)]);
  return pick(sorted.filter((s) => rank(s) <= limit), rng);
}

function enter(content, state, seen, rng) {
  const scene = nextScene(content, state, seen, rng);
  state.sceneId = scene.id;
  state.used.push(scene.id);
  const old = seen.indexOf(scene.id);
  if (old >= 0) seen.splice(old, 1);
  seen.push(scene.id);
  for (const text of scene.msg) state.log.push({ who: 'pim', text: fill(content, state, text) });
}

const fill = (content, state, text) => text.replaceAll('{ding}', content.things[state.thing]);

export function createGame(content, { seen = [], rng = Math.random } = {}) {
  const tale = pick(Object.keys(content.tales), rng);
  const state = {
    tale,
    pages: START_PAGES,
    spur: 0,
    items: [],
    thing: Math.floor(rng() * content.things.length),
    used: [],
    sceneId: null,
    over: null,
    log: [],
  };
  for (const text of content.intro) state.log.push({ who: 'pim', text: fill(content, state, text) });
  state.log.push({ who: 'buch', text: content.tales[tale].arrive });
  enter(content, state, seen, rng);
  return state;
}

export function choicesFor(content, state) {
  if (state.over) return [];
  const scene = content.scenes.find((s) => s.id === state.sceneId);
  return scene.choices.filter((c) => !c.need || state.items.includes(c.need));
}

export function choose(content, state, index, { seen = [], rng = Math.random } = {}) {
  const choice = choicesFor(content, state)[index];
  if (!choice) return state;
  state.log.push({ who: 'du', text: choice.say });
  for (const text of choice.reply) state.log.push({ who: 'pim', text: fill(content, state, text) });

  const cost = choice.pages ?? 1;
  const gain = choice.spur ?? 0;
  state.pages = Math.max(0, state.pages - cost);
  state.spur = Math.min(GOAL, state.spur + gain);

  const notes = [];
  if (gain) notes.push(`🐾 Spur +${gain}`);
  if (choice.need) {
    state.items = state.items.filter((i) => i !== choice.need);
    notes.push(`Eingesetzt: ${content.items[choice.need]}`);
  }
  if (choice.give && !state.items.includes(choice.give)) {
    state.items.push(choice.give);
    notes.push(`In der Tasche: ${content.items[choice.give]}`);
  }
  if (cost > 1) notes.push(`📖 ${cost} Seiten auf einmal!`);
  if (notes.length) state.log.push({ who: 'buch', text: notes.join(' · ') });

  if (state.spur >= GOAL) return finish(content, state, 'heim', pick(content.wins, rng), rng);
  if (choice.goto && choice.goto !== state.tale) {
    state.tale = choice.goto;
    state.log.push({ who: 'buch', text: content.tales[state.tale].arrive });
  }
  if (state.pages <= 0) {
    return finish(content, state, 'geblieben', pick(content.tales[state.tale].endings, rng), rng);
  }
  enter(content, state, seen, rng);
  return state;
}

function finish(content, state, result, ending) {
  state.over = result;
  state.sceneId = null;
  for (const text of ending) state.log.push({ who: 'pim', text: fill(content, state, text) });
  state.log.push({
    who: 'buch',
    text: result === 'heim' ? '✨ Pim ist daheim. Ende gut.' : '📕 Das Buch klappt zu. Pim bleibt, wo Pim ist.',
  });
  return state;
}
