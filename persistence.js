// Laden und Speichern der ganzen Sitzung samt Merklisten. Rein, ohne DOM (Speicher ist austauschbar).
import { KEYS, load, save } from './storage.js';
import { migrate, isCompatible } from './session.js';

export function loadAll(content, storage) {
  const raw = migrate(load(KEYS.session, null, storage));
  return {
    session: raw && isCompatible(content, raw) ? raw : null,
    seen: load(KEYS.seen, [], storage),
    earned: load(KEYS.akte, [], storage),
  };
}

// Orden bleiben über alle Reisen erhalten, deshalb werden sie getrennt gesammelt.
export function saveAll({ session, seen, earned }, storage) {
  for (const id of session.game.medals) if (!earned.includes(id)) earned.push(id);
  save(KEYS.session, session, storage);
  save(KEYS.seen, seen, storage);
  save(KEYS.akte, earned, storage);
}
