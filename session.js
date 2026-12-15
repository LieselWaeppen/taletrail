// Sitzung = Spielstand (Domäne) plus Ablauf-Zustand der Oberfläche (Prolog gesehen?).
// Die Intro gehört nicht in den Spielstand; sie ist Inhalt und wird nur gezeigt.
// Rein, ohne DOM.
export const SESSION_VERSION = 2;

export const newSession = (game) => ({ version: SESSION_VERSION, game, prologDone: false });

// Version 1 speicherte nur den Spielstand, mit der Intro als erste Zeilen im Verlauf.
function fromV1(raw) {
  const firstChapterLine = raw.log.findIndex((m) => m.who === 'kapitel');
  const { introLen, stage, ...rest } = raw;
  const game = { ...rest, log: firstChapterLine >= 0 ? raw.log.slice(firstChapterLine) : raw.log };
  const played = raw.log.some((m) => m.who === 'du');
  return { version: SESSION_VERSION, game, prologDone: (stage ?? (played ? 2 : 0)) >= 2 };
}

export function migrate(raw) {
  if (!raw || typeof raw !== 'object') return null;
  if (raw.version === SESSION_VERSION && raw.game) return raw;
  if (Array.isArray(raw.log) && Array.isArray(raw.order)) return fromV1(raw);
  return null;
}

// Ein gespeicherter Stand kann zu einer älteren Textfassung gehören oder in sich nicht stimmen
// (zum Beispiel ein Kapitel jenseits des letzten): Dann wird er verworfen statt einen leeren Bildschirm zu zeigen.
export function isCompatible(content, session) {
  const g = session?.game;
  if (!g || !Array.isArray(g.order) || !Array.isArray(g.results)) return false;
  const resting = Boolean(g.pause || g.over);
  const consistent = g.chapter >= 0 && g.chapter < g.order.length && g.order.includes(g.tale)
    && g.results.length === g.chapter + (resting ? 1 : 0);
  return consistent && (resting || content.scenes.some((s) => s.id === g.sceneId));
}
