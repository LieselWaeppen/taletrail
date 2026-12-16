// Auswahl: welche Szene und welche Meldung kommt als Nächstes? Rein, ohne DOM.
// Bevorzugt wird, was lange nicht (oder nie) zu sehen war; `seen` ist die Merkliste dafür.
export const pick = (list, rng) => list[Math.floor(rng() * list.length)];

export const shuffle = (list, rng) => {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
};

// Wählt die nächste Szene der laufenden Welt. Eine Folgeszene (`folge: { nach, zeilen }`) kommt sofort, wenn ihre Vorgängerszene in dieser
// Reise gespielt wurde (die Antwort steht in `state.picked`); alle anderen Szenen werden nach Alter der letzten Sicht gewählt.
export function nextScene(content, state, seen, rng) {
  const here = content.scenes.filter((s) => s.tale === state.tale || s.tale === 'any');
  const follow = here.find((s) => s.folge && state.picked?.[s.folge.nach] !== undefined && !state.used.includes(s.id));
  if (follow) return follow;
  const plain = here.filter((s) => !s.folge);
  let pool = plain.filter((s) => !state.used.includes(s.id));
  if (!pool.length) pool = plain.filter((s) => s.id !== state.sceneId);
  const rank = (s) => seen.lastIndexOf(s.id);
  const sorted = [...pool].sort((a, b) => rank(a) - rank(b));
  const limit = rank(sorted[Math.max(0, Math.ceil(sorted.length / 3) - 1)]);
  return pick(sorted.filter((s) => rank(s) <= limit), rng);
}

// Die Zeilen einer Szene: bei einer Folgeszene zuerst die Zeile zur gewählten Antwort der Vorgängerszene.
export const sceneLines = (scene, picked) => [...(scene.folge ? [scene.folge.zeilen[picked[scene.folge.nach]]] : []), ...scene.msg];

// Wählt eine Meldung der laufenden Welt (oder für alle), die in dieser Reise noch nicht lief.
export function nextNews(content, state, seen, rng) {
  const rank = (i) => seen.lastIndexOf(`t:${i}`);
  const used = state.news ?? [];
  const candidates = content.tickers
    .map((t, i) => ({ t, i }))
    .filter(({ t }) => ['all', state.tale].includes(t.tale) && !used.includes(t.text));
  if (!candidates.length) return null;
  const lowest = Math.min(...candidates.map(({ i }) => rank(i)));
  const { t, i } = pick(candidates.filter(({ i: n }) => rank(n) === lowest), rng);
  if (rank(i) >= 0) seen.splice(rank(i), 1);
  seen.push(`t:${i}`);
  return t.text;
}

// Übergang beim Kapitelwechsel: ein Gast der alten Welt rutscht mit, je nach Ausgang des letzten Kapitels.
export const transitionLine = (content, from, to, won) => content.transitions[from]?.[to]?.[won ? 'won' : 'lost'];
