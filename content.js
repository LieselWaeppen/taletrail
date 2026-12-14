// Alle Spieltexte. Wer spielen will, sollte hier nicht lesen (Spoiler!).
export const items = {
  kuchen: '🍰 ein Stück Kuchen',
  kern: '🎃 ein Kürbiskern',
  feder: '🪶 eine Gänsefeder',
};

export const things = ['meinen Kochlöffel', 'meine Schürze', 'meinen Salzstreuer'];

export const intro = [
  'Hallo? Ist da wer? Ich bin Pim, Küchenjunge der Suppenkönigin.',
  'Eben rühre ich noch in der Suppe, da niest jemand ins Märchenbuch, und zack, bin ich weg. Und {ding} bin ich auch los!',
  'Ohne das Zeug erkennt mich meine eigene Geschichte nicht. Hilf mir, die Spur zu finden, bevor das Buch zuklappt.',
];

export const wins = [
  [
    'Da! Zwischen zwei Seiten klemmt {ding}! Und dahinter riecht es nach Lauch.',
    'Ich bin daheim. Die Suppe ist angebrannt, die Königin schimpft, es ist herrlich. Danke!',
  ],
  [
    'Die Spur endet an einem Eselsohr. Ich klappe es um und sehe {ding} auf meinem eigenen Küchentisch.',
    'Daheim! Du bekommst lebenslang Suppe. Frag nicht, welche.',
  ],
];

export const tales = {
  wald: {
    arrive: '🌲 Irgendwo im falschen Wald. Hier wohnen ein Wolf, eine Oma und sehr viel Gebüsch.',
    endings: [
      [
        'Zu spät. Der Wolf hat mich adoptiert. Ich trage jetzt auch ein Nachthemd.',
        'Dienstags koche ich für ihn und die Oma. Er ist auf Gemüse umgestiegen. Meistens.',
      ],
      [
        'Das war die letzte Seite. Ich habe im Wald eine Imbissbude aufgemacht: „Pims Pilzpfanne“.',
        'Der Jäger lässt anschreiben. Jeden. Einzelnen. Tag.',
      ],
    ],
  },
  ball: {
    arrive: '👠 Irgendwo im falschen Ballsaal. Es gibt eine Stiefmutter, einen Prinzen und viel zu viele Schuhe.',
    endings: [
      [
        'Zu spät. Die Stiefmutter hat mich als dritte Stiefschwester eingetragen.',
        'Ich heiße jetzt Pimberta. Mein Knicks ist inzwischen wirklich gut.',
      ],
      [
        'Das Buch ist zu. Der Prinz hat mir den Schuh angezogen, und er hat gepasst.',
        'Er ist sehr nett und sehr verwirrt. Die Hochzeitssuppe koche ich selbst.',
      ],
    ],
  },
};

export const scenes = [
  {
    id: 'wolf-nachthemd', tale: 'wald',
    msg: ['Ein Wolf liegt im Bett, trägt ein Nachthemd und fragt, ob ich seine Enkelin bin. Unter dem Bett sind Pfotenabdrücke aus Mehl. MEHL. So eins haben wir in der Küche!'],
    choices: [
      { say: 'Schau unters Bett und folge dem Mehl.', spur: 1, reply: ['Ich krieche drunter. Der Wolf hält es für ein Spiel. Aber die Abdrücke führen weiter, ich habe die Spur!'] },
      { say: 'Sag Ja und frag nach Kuchen.', give: 'kuchen', reply: ['„Natürlich, Opi-Wolf!“ Er ist so gerührt, dass er mir ein Stück Kuchen einpackt.'] },
      { say: 'Schrei und lauf.', pages: 2, reply: ['Ich renne. Im Kreis. Dreimal am selben Bett vorbei. Der Wolf zählt laut mit.'] },
    ],
  },
  {
    id: 'oma-strickt', tale: 'wald',
    msg: ['Die Oma sitzt auf einem Baum und strickt. Sie sagt, sie wartet seit drei Auflagen darauf, dass mal jemand höflich ist.'],
    choices: [
      { say: 'Grüß artig und halte ihr die Wolle.', spur: 1, reply: ['Sie strahlt. „Den Suppengeruch habe ich links vom dritten Pilz gerochen.“ Na also!'] },
      { say: 'Frag, ob sie fliegen kann.', give: 'feder', reply: ['Kann sie nicht. Aber sie schenkt mir eine Gänsefeder, „für Notfälle, die kitzlig sind“.'] },
      { say: 'Schüttel den Baum.', pages: 2, reply: ['Sie bleibt oben. Dafür kommt alles Strickzeug runter. Ich brauche ewig, um mich auszuwickeln.'] },
    ],
  },
  {
    id: 'wegweiser', tale: 'wald',
    msg: ['Ein Wegweiser mit drei Schildern: „Zur Oma“, „Abkürzung (ehrlich!)“ und eines, das nach Zwiebeln riecht.'],
    choices: [
      { say: 'Folge der Nase zu den Zwiebeln.', spur: 1, reply: ['Zwiebeln lügen nie. Auf dem Weg liegt ein Fetzen aus meinem Rezeptbuch.'] },
      { say: 'Nimm die Abkürzung.', pages: 2, reply: ['Die Abkürzung war eine Brombeerhecke mit Selbstbewusstsein. Ich sehe aus wie ein Nadelkissen.'] },
      { say: 'Geh zur Oma, vielleicht gibt es was zu essen.', give: 'kuchen', goto: 'ball', reply: ['Die Tür der Oma führt nicht zur Oma. Aber neben der Tür stand Kuchen, den habe ich noch erwischt.'] },
    ],
  },
  {
    id: 'jaeger', tale: 'wald',
    msg: ['Der Jäger hält mich für den Wolf. Er ist sehr kurzsichtig und sehr gründlich.'],
    choices: [
      { say: 'Bleib ruhig und lies ihm eine Suppe vor.', reply: ['Bei „Sellerie“ lässt er die Flinte sinken. Wölfe mögen keinen Sellerie. Glück gehabt.'] },
      { say: 'Kitzel ihn mit der Feder.', need: 'feder', spur: 1, pages: 1, reply: ['Er lacht, bis ihm die Karte aus der Tasche fällt. Darauf: ein Kreuz bei „komischer Küchengeruch“!'] },
      { say: 'Heul wie ein Wolf, um ihn zu verwirren.', pages: 2, reply: ['Das hat ihn nicht verwirrt. Das hat ihn bestätigt. Ich sitze lange in einem sehr kleinen Gebüsch.'] },
    ],
  },
  {
    id: 'wolf-hunger', tale: 'wald',
    msg: ['Der Wolf steht vor mir, Magen knurrend. Er sagt, laut Drehbuch müsse er jetzt jemanden fressen, und sonst sei keiner da.'],
    choices: [
      { say: 'Gib ihm den Kuchen.', need: 'kuchen', spur: 2, reply: ['Er weint vor Glück und trägt mich auf dem Rücken genau dorthin, wo es nach Lauch riecht. Riesensprung!'] },
      { say: 'Biete an, ihm etwas zu kochen.', reply: ['Eintopf aus dem, was so wächst. Er ist satt, ich bin ganz, aber das hat gedauert.'] },
      { say: 'Schlag ihm vor, erst die Gewerkschaft zu fragen.', goto: 'ball', reply: ['Während er telefoniert, schlüpfe ich durch eine Seitenecke. Tschüss, Wolf!'] },
    ],
  },
  {
    id: 'brunnen', tale: 'wald',
    msg: ['Aus einem Brunnen ruft ein Frosch, er habe etwas gesehen. Er will dafür geküsst werden. Er ist in der völlig falschen Geschichte und weiß das.'],
    choices: [
      { say: 'Handel ihn auf Händeschütteln runter.', spur: 1, reply: ['Deal. „Ein Junge aus Buchstaben ist Richtung Küche gestolpert, das warst du, rückwärts.“ Eine Spur!'] },
      { say: 'Küss ihn.', pages: 2, reply: ['Er wird ein Prinz. Ein sehr redseliger. Ich habe jetzt seine ganze Kindheit gehört.'] },
      { say: 'Kitzel ihn mit der Feder.', need: 'feder', spur: 2, reply: ['Er lacht so sehr, dass er alles verrät, den ganzen Weg, mit Skizze!'] },
    ],
  },
  {
    id: 'stiefmutter', tale: 'ball',
    msg: ['Die Stiefmutter drückt mir eine Schüssel Linsen in die Hand: „Sortieren, sofort!“ Zwischen den Linsen glitzert ein Suppenbuchstabe.'],
    choices: [
      { say: 'Sortiere, und achte auf die Buchstaben.', spur: 1, reply: ['Die Buchstaben ergeben „HIER LANG“. Meine Suppe spricht mit mir. Endlich!'] },
      { say: 'Ruf die Tauben.', give: 'feder', reply: ['Die Tauben erledigen alles in Sekunden und lassen eine Feder da. Eine Taube behauptet, sie sei eine Gans.'] },
      { say: 'Sag, du seist gegen Linsen allergisch.', pages: 2, reply: ['Sie holt Erbsen. Sehr viele Erbsen. Ich sortiere bis in die übernächste Seite.'] },
    ],
  },
  {
    id: 'kuerbis', tale: 'ball',
    msg: ['Die Fee hat meinen Kopf mit einem Kürbis verwechselt und will eine Kutsche aus mir machen.'],
    choices: [
      { say: 'Zeig ihr höflich den echten Kürbis.', give: 'kern', reply: ['Sie entschuldigt sich, verzaubert den richtigen und schenkt mir einen Kern. „Wächst schnell“, sagt sie.'] },
      { say: 'Lass dich verzaubern, Kutschen kommen rum.', pages: 2, goto: 'wald', reply: ['Ich bin eine Kutsche. Ich rolle weit. In die falsche Richtung. Um Mitternacht bin ich wieder ich, mit Muskelkater.'] },
      { say: 'Frag sie nach dem Weg zur Suppenküche.', spur: 1, pages: 2, reply: ['Sie weiß es, erzählt aber zuerst von jeder ihrer Patentöchter. Immerhin: eine Spur.'] },
    ],
  },
  {
    id: 'schuhprobe', tale: 'ball',
    msg: ['Der Prinz probiert allen einen Schuh an. Ich bin dran. Im Schuh steckt ein Zettel, der verdächtig nach Rezept aussieht.'],
    choices: [
      { say: 'Zieh den Zettel raus, bevor du den Fuß reinsteckst.', spur: 1, reply: ['Rezeptseite sieben! Die ist von mir. Hinten steht ein Pfeil.'] },
      { say: 'Probier den Schuh ehrlich an.', pages: 2, reply: ['Er passt nicht. Der Prinz will es trotzdem noch elfmal versuchen.'] },
      { say: 'Biete ihm Kuchen statt Fuß an.', need: 'kuchen', spur: 2, reply: ['Er hat seit dem Ball nichts gegessen. Aus Dank öffnet er mir die Küchentür des Schlosses: Von da ist es fast schon daheim!'] },
    ],
  },
  {
    id: 'uhr', tale: 'ball',
    msg: ['Die große Uhr steht auf kurz vor zwölf und beschwert sich, dass sie immer nur dieselbe Stunde schlagen darf.'],
    choices: [
      { say: 'Hör ihr zu und lobe ihr Ticken.', spur: 1, reply: ['Gerührt flüstert sie: „Hinter meinem Pendel zieht es, und es zieht nach Brühe.“'] },
      { say: 'Stell sie zurück, das gibt Zeit.', reply: ['Sie ist empört. Aber die Gäste tanzen alles noch mal, und ich komme ungesehen durch den Saal.'] },
      { say: 'Stopf den Kürbiskern ins Räderwerk.', need: 'kern', spur: 2, reply: ['Eine Ranke wächst durch drei Seiten. Ich klettere dran hoch und sehe schon unseren Schornstein!'] },
    ],
  },
  {
    id: 'stiefschwestern', tale: 'ball',
    msg: ['Die Stiefschwestern wollen wissen, wer ich bin. Wenn ich langweilig antworte, muss ich ihnen die Haare machen.'],
    choices: [
      { say: 'Sag: Hofkoch des Königs von Nirgendwo.', reply: ['Sie glauben es und lassen mich in Ruhe. Ich muss nur versprechen, mal Pudding vorbeizubringen.'] },
      { say: 'Sag die Wahrheit, mit allen Suppen.', give: 'kuchen', reply: ['Bei Suppe vier schieben sie mir Kuchen hin, damit ich aufhöre.'] },
      { say: 'Mach ihnen die Haare.', pages: 2, reply: ['Zwei Stunden Zöpfe. Ich finde darin eine Gabel, einen Ring und keine Spur.'] },
    ],
  },
  {
    id: 'garderobe', tale: 'ball',
    msg: ['In der Garderobe hängt ein Mantel, der leise meinen Namen sagt. Daneben steht eine Tür mit „Nur für Nebenfiguren“.'],
    choices: [
      { say: 'Ab durch die Tür, du bist eine Nebenfigur!', goto: 'wald', reply: ['Die Tür führt direkt in den Wald. Immerhin keine Stiefmutter.'] },
      { say: 'Durchsuch die Manteltaschen.', spur: 1, reply: ['Darin: eine Suppenmarke aus unserer Küche. Hier war jemand von daheim!'] },
      { say: 'Unterhalte dich mit dem Mantel.', pages: 2, reply: ['Er weiß nur meinen Namen, weil er am Etikett mitgelesen hat. Sonst weiß er viel über Motten.'] },
    ],
  },
  {
    id: 'erzaehler', tale: 'any',
    msg: ['Der Erzähler hat den Faden verloren und behauptet, ich sei eine sprechende Teekanne.'],
    choices: [
      { say: 'Widersprich höflich, aber bestimmt.', reply: ['Er streicht die Teekanne durch. Ich habe nur noch kurz einen Henkel.'] },
      { say: 'Spiel mit und pfeif.', pages: 2, reply: ['Er findet es so schön, dass er ein ganzes Teekapitel schreibt.'] },
      { say: 'Kitzel ihn mit der Feder.', need: 'feder', spur: 1, reply: ['Vor Lachen verliest er sich und verrät die Seitenzahl meiner Küche!'] },
    ],
  },
  {
    id: 'kaffeefleck', tale: 'any',
    msg: ['Ein Kaffeefleck! Riesig, braun, kommt näher. Darunter verschwinden ganze Sätze.'],
    choices: [
      { say: 'Spring von Wort zu Wort drüber.', reply: ['„Und“, „aber“, „plötzlich“. Geschafft. „Plötzlich“ war glitschig.'] },
      { say: 'Surf drauf.', goto: 'wald', reply: ['Wheee! Ich lande, wo die Bäume sind, und rieche nach Bohne.'] },
      { say: 'Warte, bis er trocknet.', pages: 2, reply: ['Kaffee trocknet im Märchen genau so langsam, wie du befürchtest.'] },
    ],
  },
  {
    id: 'lesezeichen', tale: 'any',
    msg: ['Ein Lesezeichen schwingt von oben herein. Eine Seite riecht nach Suppe, die andere nach Rosen.'],
    choices: [
      { say: 'Häng dich auf der Suppenseite dran.', spur: 1, reply: ['Ich segle ein gutes Stück und merke mir die Richtung. Spur!'] },
      { say: 'Häng dich auf der Rosenseite dran.', goto: 'ball', reply: ['Duftet herrlich. Führt aber zum Ball.'] },
      { say: 'Lass es vorbei, sicher ist sicher.', reply: ['Sicher. Und langweilig. Weiter zu Fuß.'] },
    ],
  },
  {
    id: 'zwerg', tale: 'any',
    msg: ['Ein achter Zwerg, den niemand bestellt hat, will mir unbedingt helfen. Er heißt Ungefähr.'],
    choices: [
      { say: 'Frag ihn nur nach der Richtung.', reply: ['„Da lang. Ungefähr.“ Es war wirklich nur ungefähr, aber geschadet hat es nicht.'] },
      { say: 'Lass ihn führen.', pages: 2, reply: ['Wir besuchen seine sieben Kollegen. Jeden. Mit Führung durchs Bergwerk.'] },
      { say: 'Back mit ihm: Gib ihm den Kürbiskern.', need: 'kern', spur: 2, reply: ['Er züchtet daraus sofort eine Kürbiskutsche mit Navigationssinn. Wir brettern fast bis daheim!'] },
    ],
  },
];

export default { items, things, intro, wins, tales, scenes };
