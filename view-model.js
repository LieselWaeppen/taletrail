// Aufbereitung des Spielstands für die Anzeige. Rein, ohne DOM: alles hier ist ohne Browser testbar.
import { GOAL, choicesFor } from './engine.js';
import { fillThing } from './text.js';

const NEWS_MIN_SECONDS = 14;
const NEWS_SECONDS_PER_CHAR = 0.28;

export function statusLine(content, game) {
  const chapter = `Kapitel ${game.chapter + 1} von ${game.order.length}`;
  if (game.pause) return `${chapter} beendet · Pause`;
  const bag = game.items.map((i) => content.items[i]).join(', ');
  return `${chapter} · Noch ${game.pages} Seiten · Spuren: ${game.spur} von ${GOAL}${bag ? ` · Tasche: ${bag}` : ''}`;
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
