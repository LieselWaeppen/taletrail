// Ablauf "Prolog": Seite für Seite zeigen, nach jeder Seite auf den Knopf warten.
// Nutzt nur die Komponenten Gespräch und Antworten, keine Spielregeln.
export async function runProlog({ pages, conversation, choices, signal, labels }) {
  for (let i = 0; i < pages.length; i += 1) {
    conversation.clear(); // jede Seite beginnt auf leerem Bildschirm
    await conversation.show(pages[i].map((text) => ({ who: 'pim', text })));
    if (signal?.aborted) return false;
    const last = i === pages.length - 1;
    const proceed = await choices.ask(last ? labels.start : labels.next, signal);
    if (!proceed) return false;
  }
  return true; // fertig: der Aufrufer räumt das Gespräch für das Spiel
}
