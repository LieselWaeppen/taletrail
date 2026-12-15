// Komponente "Statuszeile".
export function createStatus(el) {
  return {
    set(text) { el.textContent = text; },
    flash() {
      el.classList.remove('flash');
      void el.offsetWidth; // Animation neu starten
      el.classList.add('flash');
    },
  };
}
