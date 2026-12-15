// Komponenten "Menü", "Spielregeln" und "Orden": drei kleine Fenster ohne Spielwissen.
import { h } from './dom.js';
import { createConversation } from './conversation.js';

// Das Menü ruft über data-action beschriftete Knöpfe auf und schließt sich dabei selbst.
export function createMenu(dialog, handlers) {
  dialog.addEventListener('click', (e) => {
    const action = e.target.closest('[data-action]')?.dataset.action;
    if (!action || !handlers[action]) return;
    dialog.close();
    handlers[action]();
  });
  const medals = dialog.querySelector('[data-action="medals"]');
  return {
    open: () => dialog.showModal(),
    setMedalLabel: (text) => { medals.textContent = text; },
  };
}

// Die Regeln zeigt dieselbe Gespräch-Komponente wie der Prolog, nur sofort und ohne Knöpfe.
export function createRulesDialog(dialog) {
  const conversation = createConversation(dialog.querySelector('[data-slot="text"]'), { reducedMotion: true });
  return {
    open(paragraphs) {
      conversation.clear();
      conversation.show(paragraphs.map((text) => ({ who: 'pim', text })), { animate: false });
      dialog.showModal();
    },
  };
}

// Erklärblatt zu einem Chip: Name, Bedeutung, aktueller Stand, Folge.
export function createChipSheet(dialog) {
  const slot = (name) => dialog.querySelector(`[data-slot="${name}"]`);
  return {
    open({ title, text, value, hint }) {
      slot('title').textContent = title;
      slot('text').textContent = text;
      slot('value').textContent = value;
      slot('hint').textContent = hint;
      dialog.showModal();
    },
  };
}

export function createMedalsDialog(dialog) {
  const summary = dialog.querySelector('[data-slot="summary"]');
  const list = dialog.querySelector('[data-slot="list"]');
  return {
    open({ summary: text, slots }) {
      summary.textContent = text;
      list.replaceChildren(...slots.map((s) => h('li', s.got ? 'got' : 'locked', s.text)));
      dialog.showModal();
      dialog.scrollTop = 0;
    },
  };
}
