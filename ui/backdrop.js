// Komponente "Hintergrund": tauscht die Zeichnung hinter dem Spiel und meldet sie dem Stil (body[data-bg]).
// Kennt keine Spielregeln: Name und Zeichnungen kommen von außen. Ohne Zeichnung bleibt der Nachtwald stehen.
export function createBackdrop(root, slot, scenes) {
  return {
    set(name) {
      const key = name ?? 'wald';
      if (root.dataset.bg === key) return;
      root.dataset.bg = key;
      slot.innerHTML = scenes[key] ?? '';
    },
  };
}
