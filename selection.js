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

// Wählt eine Szene der laufenden Welt, die lange nicht zu sehen war.
export function nextScene(content, state, seen, rng) {
  const here = content.scenes.filter((s) => s.tale === state.tale || s.tale === 'any');
  let pool = here.filter((s) => !state.used.includes(s.id));
  if (!pool.length) pool = here.filter((s) => s.id !== state.sceneId);
  const rank = (s) => seen.lastIndexOf(s.id);
  const sorted = [...pool].sort((a, b) => rank(a) - rank(b));
  const limit = rank(sorted[Math.max(0, Math.ceil(sorted.length / 3) - 1)]);
  return pick(sorted.filter((s) => rank(s) <= limit), rng);
}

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
