// Textbausteine: Platzhalter im Spieltext ersetzen. Rein, ohne DOM.
export const fillThing = (content, thingIndex, text) => text.replaceAll('{ding}', content.things[thingIndex]);
