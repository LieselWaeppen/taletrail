// Aufbereitung des Spielstands für die Anzeige. Rein, ohne DOM: alles hier ist ohne Browser testbar.
import { GOAL, choicesFor } from './engine.js';
import { fillThing } from './text.js';

const NEWS_MIN_SECONDS = 14;
const NEWS_SECONDS_PER_CHAR = 0.28;

// Die Chips unter dem Titel: je ein Wort und eine Zahl. In der Pause zählen Seiten und Spuren nicht.
export function statusChips(content, game) {
  const rest = Boolean(game.pause);
  return [
    { key: 'kapitel', label: 'Kapitel', value: `${game.chapter + 1} / ${game.order.length}` },
    { key: 'seiten', label: 'Seiten', value: rest ? '–' : String(game.pages), dim: rest },
    { key: 'spuren', label: 'Spuren', value: rest ? '–' : `${game.spur} / ${GOAL}`, dim: rest },
    ...(game.items.length ? [{ key: 'tasche', label: 'Tasche', value: String(game.items.length) }] : []),
  ];
}

// Das Erklärblatt zu einem Chip: Name, Bedeutung, aktueller Stand, Folge.
export function chipInfo(content, game, key) {
  const { title, text, hint } = content.chips[key];
  const values = {
    kapitel: `${game.chapter + 1} von ${game.order.length}`,
    seiten: String(game.pages),
    spuren: `${game.spur} von ${GOAL}`,
    tasche: game.items.map((i) => content.items[i]).join(', '),
  };
  return { title, text, value: values[key], hint };
}

// Eine Quelle für Prolog und Regel-Fenster: zwei Seiten, Geschichte und Regeln.
export function introPages(content, game) {
  const lines = content.intro.map((t) => fillThing(content, game.thing, t));
  return [lines.slice(0, content.introSplit), lines.slice(content.introSplit)];
}

export const choiceItems = (content, game) =>
  choicesFor(content, game).map((c, index) => ({ index, label: c.need ? `Aus der Tasche: ${c.say}` : c.say }));

export function awayText(game, now) {
  const minutes = Math.max(0, Math.ceil((game.until - now) / 60000));
  return `Pause bis zum nächsten Kapitel. Pim ist in etwa ${minutes} Min. zurück.`;
}

export function tickerRun(text) {
  return { text: `+++ ${text} +++`, seconds: Math.max(NEWS_MIN_SECONDS, Math.round(text.length * NEWS_SECONDS_PER_CHAR)) };
}

export const medalLabel = (content, earned) => `Orden ${earned.length}/${Object.keys(content.medals).length}`;

export function medalList(content, earned) {
  const ids = Object.keys(content.medals);
  const got = ids.filter((id) => earned.includes(id)).length;
  return {
    summary: `${got} von ${ids.length} Orden`,
    slots: ids.map((id) => ({ got: earned.includes(id), text: earned.includes(id) ? content.medals[id] : 'Unter Verschluss' })),
  };
}

// Welcher Hintergrund gehört zum Zustand: Prolog, Pause, Ende oder die Welt des Kapitels.
export function backdropFor(game, prologDone) {
  if (!prologDone) return 'prolog';
  if (game.over) return 'ende';
  if (game.pause) return 'pause';
  return game.tale;
}

// Mit welcher Zeile des Verlaufs beginnt das laufende Kapitel? Jedes Kapitel beginnt auf leerem Bildschirm.
export const chapterStart = (log) => Math.max(0, log.map((m) => m.who).lastIndexOf('kapitel'));
