// Dünne Schicht über localStorage. Der Speicher ist austauschbar, damit sich alles ohne Browser testen lässt.
export const KEYS = Object.freeze({
  session: 'taletrail.reise',
  seen: 'taletrail.gesehen',
  akte: 'taletrail.akte',
});

export function load(key, fallback, storage = globalThis.localStorage) {
  try {
    return JSON.parse(storage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export function save(key, value, storage = globalThis.localStorage) {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // Privater Modus oder voller Speicher: weiterspielen ohne Speichern.
  }
}
