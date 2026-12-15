// Komponente "Laufband": zeigt eine Meldung, die einmal durchläuft und dann wiederholt wird.
export function createTicker(bar) {
  const span = bar.querySelector('span');
  let current = null;
  return {
    show({ text, seconds }) {
      bar.hidden = false;
      if (text === current) return;
      current = text;
      span.textContent = text;
      span.style.setProperty('--dur', `${seconds}s`);
      span.style.animation = 'none';
      void span.offsetWidth; // Animation neu starten
      span.style.animation = '';
    },
    hide() { bar.hidden = true; },
  };
}
