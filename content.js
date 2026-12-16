// Alle Spieltexte. Wer spielen will, sollte hier nicht lesen (Spoiler!).
export const items = {
  gutachten: 'ein Gefälligkeitsgutachten',
  ticket: 'ein Märchenticket',
  sonder: 'ein Sondervermögen (also Schulden)',
};

export const things = ['meinen Kochlöffel', 'meine Schürze', 'meinen Salzstreuer'];

// Die Intro hat zwei Seiten: Geschichte (bis introSplit), dann Regeln.
export const introSplit = 3;
export const intro = [
  'Hallo. Hier Pim, Küchenjunge der Suppenkönigin. Ich habe Suppe auf das Märchenbuch geschüttet, Seite 394. Der Lektor hat den Fleck gestrichen und mich gleich mit, als Fehlerquelle. Ohne Anhörung.',
  'Weg ist auch {ding}. Ohne das erkennt mich daheim niemand an.',
  'Die Suppe klebt Seiten zusammen. Ich bin im Sammelband der Märchenwelt gelandet, wo Grimm, Edda und alles andere, was Seiten hat, Tür an Tür stehen. Unten läuft Herold 24, der Sender, der alles meldet und nichts überprüft.',
  'Du wählst, was ich antworte. Jede Antwort verbraucht eine Seite, manche gleich zwei. Sind alle Seiten verklebt, klappt das Buch zu und das Kapitel endet.',
  'Vier Spuren brauche ich je Kapitel: Suppenflecken, die zu meiner Seite führen. Gute Antworten bringen eine, manchmal zwei.',
  'Für Besonderes bekomme ich Orden. Die sammle ich in meiner Akte. Du findest sie im Menü oben rechts, dort kannst du auch diese Regeln noch einmal lesen.',
];

// Austauschbare Eilmeldungen: Hier lässt sich Tagesaktuelles nachlegen.
// Eilmeldungen von Herold 24. tale: Welt, zu der sie gehören, oder 'all'. Hier lässt sich Tagesaktuelles nachlegen.
export const tickers = [
  { tale: 'schloss', text: 'Rentenstreit im Dornröschenschloss: Koalition will noch einmal hundert Jahre darüber schlafen.' },
  { tale: 'schloss', text: 'Regierung beklagt: Unsere Erfolge kommen beim Volk nicht an. Volk bittet um Angabe, wann sie losgeschickt wurden.' },
  { tale: 'wald', text: 'Sondervermögen entdeckt: Zwerge graben neue Schulden aus und nennen es Schatz.' },
  { tale: 'all', text: 'Märchenbahn: Siebenmeilenstiefel heute in umgekehrter Schuhreihung.' },
  { tale: 'all', text: 'Amt für Märchenwesen digitalisiert: Anträge können jetzt persönlich gefaxt werden.' },
  { tale: 'wald', text: 'Kanzler der Zwerge kündigt Doppelwumms an. Zwei Zwerge leicht verletzt.' },
  { tale: 'schloss', text: 'Brandmauer um das Königreich steht. Katzenklappe laut Sprecher rein handwerklich.' },
  { tale: 'wald', text: 'Heizungshammer: Hexe muss Ofen bis Jahresende auf Wärmepumpe umrüsten. Hänsel begrüßt das.' },
  { tale: 'wald', text: 'Pflegekasse leer. Großmütter gebeten, sich gegenseitig zu fressen. Wolf prüft Klage.' },
  { tale: 'schloss', text: 'Untersuchungsausschuss: Zeuge Rumpelstilzchen kann sich an seinen Namen nicht erinnern.' },
  { tale: 'schloss', text: 'Maskenaffäre: König bestellt bei Vetter sechs Milliarden Tarnkappen. Keine auffindbar. Das sei der Sinn.' },
  { tale: 'wald', text: 'Studie: Sieben von sieben Zwergen halten sich für die schweigende Mehrheit.' },
  { tale: 'berg', text: 'Flughafen der Elben eröffnet. Eröffnungstermin: neun Jahre nach dem Eröffnungstermin.' },
  { tale: 'all', text: 'Fachkräftemangel: Zauberlehrlinge dürfen jetzt auch ohne Meister alles fluten.' },
  { tale: 'wald', text: 'Wolf weist Vorwürfe zurück: Er habe die Großmutter lediglich im Rahmen der Nachverdichtung bezogen.' },
  { tale: 'asgard', text: 'Walhall meldet Vollbelegung. Neue Helden werden gebeten, erst nach dem Weltuntergang zu fallen.' },
  { tale: 'asgard', text: 'Thor bestreitet, den Hammer verloren zu haben. Er habe ihn strategisch abgelegt.' },
  { tale: 'asgard', text: 'Loki dementiert, Loki zu sein. Das Beweisfoto sei bearbeitet.' },
  { tale: 'berg', text: 'Mordor führt Tempolimit ein: Schicksalsberg nur noch mit 30. Orks sprechen von Bevormundung.' },
  { tale: 'berg', text: 'Gefährten melden: Zweites Frühstück verzögert sich. Laut Sprecher nicht verhandelbar.' },
  { tale: 'berg', text: 'Adler weiterhin im Streik. Zauberer sagt, er habe nie davon gehört.' },
  { tale: 'asgard', text: 'Fenriswolf frei: Götter verweisen auf ein laufendes Verfahren. Das Band sei bestellt, die Lieferung verzögere sich.' },
  { tale: 'asgard', text: 'Bifröst wegen Wartungsarbeiten gesperrt. Ersatzverkehr: Raben, begrenzte Plätze.' },
  { tale: 'berg', text: 'Elben verlassen Mittelerde in Rekordzahl. Sprecher: Wir kommen wieder, sobald es sich lohnt.' },
  { tale: 'wunderland', text: 'Teeparty vertagt Sitzung auf gestern. Ergebnis liegt vor, Beschluss steht aus.' },
  { tale: 'wunderland', text: 'Herzkönigin bestätigt: Urteil bleibt, Verhandlung wird nachgereicht. Torten gelten als befangen.' },
  { tale: 'wunderland', text: 'Uhr beleidigt: Es ist weiterhin sechs. Wer Nacht sagt, zahlt Gebühr.' },
  { tale: 'berg', text: 'Ring weiter unauffindbar. Besitzer meldet sich nicht, habe aber nichts zu verbergen.' },
];

export const wins = [
  [
    'Da liegt {ding}, mitten auf Seite 394, in einer Akte mit dem Vermerk „Kenntnis genommen“. Der Fleck ist getrocknet, der Lektor erklärt ihn nachträglich zum Stilmittel.',
    'Ich bin daheim. Die Königin fragt, wo ich war. Ich sage, im Lektorat, daran habe ich keine Erinnerung. Sie befördert mich.',
  ],
  [
    'Die Spur endet hinter einer Brandmauer. Durch die Katzenklappe sehe ich Seite 394, meine Küche und {ding}.',
    'Daheim. Die Suppe ist angebrannt. Ich habe bereits einen Schuldigen benannt: den Lektor. Er sagt, es sei die Vorgängersuppe.',
  ],
];

export const tales = {
  wald: {
    arrive: 'Finsterwald. Hier hat jeder Baum eine Meinung und keiner ein Gutachten.',
    endings: [
      ['Das Buch ist zu. Ich bin jetzt Pressesprecher des Wolfs.', 'Mein erster Satz: „Die Großmutter hat unser Haus aus freien Stücken von innen besichtigt.“', 'Der Lektor lässt ausrichten: Seite 394 bleibe gestrichen, der Fleck sei stilprägend.'],
      ['Schluss. Ich sitze im Wald und mache einen Podcast über Männer, die allein im Wald sitzen.', 'Der Jäger ist jede Folge zu Gast. Unaufgefordert.', 'Die Suppenkönigin schreibt, sie koche jetzt ohne mich. Es schmecke nach Aufbruch.'],
    ],
  },
  schloss: {
    arrive: 'Königsschloss. Der Hof sucht für den Prinzen eine Frau mit innerer Schönheit in Schuhgröße 36.',
    endings: [
      ['Das Buch ist zu. Der Schuh hat mir gepasst, ich bin jetzt Prinzessin.', 'Erste Amtshandlung: Arbeitsgruppe Schuhwerk. Sie tagt noch.', 'Auf Seite 394 steht inzwischen eine Fußnote über mich. Ich habe sie nicht gelesen.'],
      ['Schluss. Ich wurde Hofberater. Niemand weiß wofür.', 'Mein Tagessatz ist höher als das Königreich.', 'Der Lektor hat mich unter „Sonstiges“ eingetragen, auf Seite 394, in meiner Küche.'],
    ],
  },
  asgard: {
    arrive: 'Asgard. Das Ende der Welt ist seit Längerem angekündigt, die Götter prüfen noch die Zuständigkeit.',
    endings: [
      ['Das Buch ist zu. Ragnarök wurde auf 2045 verschoben, technologieoffen.', 'Ich koche in Walhall. Die Gäste sind alle tot und trotzdem unzufrieden.', 'Seite 394 bleibt leer. Die Götter prüfen noch, wer dafür zuständig ist.'],
      ['Schluss. Loki hat mir ein Ehrenamt vermittelt.', 'Ich bin jetzt Desinformationsbeauftragter. Also dafür, nicht dagegen.', 'Der Lektor meldet sich: Mein Fleck sei jetzt Fehlinformation. Eine Quelle nennt er nicht.'],
    ],
  },
  wunderland: {
    arrive: 'Wunderland. Hier bedeutet ein Wort, was die Königin meint, und sie meint es nie zweimal.',
    endings: [
      ['Das Buch ist zu. Ich bin Schriftführer der Teeparty geworden. Die Sitzung tagt, ich schreibe mit.', 'Es ist weiter sechs. Ich habe das Protokoll um einen Beschluss ergänzt, den niemand gefasst hat. Er wurde einstimmig angenommen.', 'Der Lektor meldet sich: Seite 394 liege jetzt im Protokoll. Mehr will er dazu nicht sagen.'],
      ['Schluss. Die Katze hat mir einen Weg gezeigt, und ich bin ihm gefolgt, bis nur noch das Lächeln übrig war.', 'Ich sitze im Ast und zeige jedem den Weg, der fragt. Es fragt niemand, es ist erholsam.', 'Die Suppenkönigin schreibt, sie habe mich vermisst. Ihre Suppe sei jetzt ohne Ergebnis, aber mit Beilage.'],
    ],
  },
  berg: {
    arrive: 'Die lange Wanderung. Neun Gefährten, ein Ring, ein Berg und keinerlei Schienenersatzverkehr.',
    endings: [
      ['Das Buch ist zu. Wir laufen noch. Band drei, Anhang F.', 'Gegessen haben wir sieben Mal am Tag. Gelöst haben wir nichts.', 'Seite 394 liegt irgendwo hinter Anhang F. Wir laufen weiter.'],
      ['Schluss. Ich habe den Ring behalten und eine Partei gegründet.', 'Programm: Er ist meins. Umfragewerte besorgniserregend gut.', 'Der Lektor schreibt, mein Ring sei ein Tippfehler. Er hat recht und gibt es nicht zu.'],
    ],
  },
};

export const scenes = [
  // Finsterwald (Grimm)
  { id: 'g-jaeger', tale: 'wald',
    tafel: 'Pim steht auf einer Lichtung. Die Lichtung bestreitet, gelichtet worden zu sein.',
    msg: ['Ein Jäger möchte mich retten. Ich sage, ich bin nicht in Gefahr. Er sagt, das könne er leider nicht berücksichtigen, ihm fehle bis Quartalsende eine Jungfrau in Not.'],
    choices: [
      { say: 'Sei kurz in Not, gegen Wegbeschreibung.', spur: 1, reply: ['Ich rufe dreimal „Huch“. Er trägt es in seine Liste ein und zeigt mir gerührt den Weg.'] },
      { say: 'Biete an, stattdessen ihn zu retten.', give: 'gutachten', reply: ['Er weint. Das habe ihn noch nie jemand gefragt. Zum Dank bescheinigt er mir schriftlich alles, was ich will.'] },
      { say: 'Erklär ihm, dass du Küchenjunge bist.', pages: 2, reply: ['Er hält einen Vortrag darüber, dass man das ja wohl noch „Jungfrau“ nennen dürfe.'] },
    ] },
  // Folgeszene zu g-jaeger: Der Jäger kommt wieder, je nach gewählter Antwort mit einem anderen Anliegen (Antwort 1: Huch, 2: Gutachten, 3: Küchenjunge).
  { id: 'g-jaeger-2', tale: 'wald',
    folge: { nach: 'g-jaeger', zeilen: [
      'Der Jäger ist zurück und legt mir eine Rechnung vor: dreimal „Huch“, abgerechnet als Rettungseinsatz, zuzüglich Anfahrt.',
      'Der Jäger ist zurück, gerührt und gerettet, und hat meine Bescheinigung vervielfältigt. Er verteilt sie als Flugblatt.',
      'Der Jäger ist zurück. Er hat über Nacht eine Petition gegen das Wort „Küchenjunge“ gestartet und sucht Unterschriften.',
    ] },
    tafel: 'Dieselbe Lichtung, nur mit mehr Papier. Jemand hat gelernt, wie man Mehrforderungen stellt.',
    msg: ['Er fragt, ob ich jetzt Zeit habe. Hinter ihm wartet ein Stuhlkreis.'],
    choices: [
      { say: 'Unterschreib.', spur: 1, reply: ['Er trägt mich als Zeugen ein. Zeugen dürfen als Erste durch die Schonung, und die führt an meiner Küche vorbei.'] },
      { say: 'Frag, wer das bezahlt.', give: 'sonder', reply: ['Er verweist auf ein Sondervermögen im Wald. Ich bekomme einen Schuldschein, der größer ist als der Wald.'] },
      { say: 'Lauf weg.', pages: 2, reply: ['Er läuft mit, aus Pflichtgefühl. Wir drehen dreimal dieselbe Runde um denselben Baum.'] },
    ] },
  { id: 'g-hexe', tale: 'wald',
    tafel: 'Pim steht vor einem Haus aus Gebäck. Das Bauamt prüft. Das Dach wird vorsorglich angeknabbert.',
    msg: ['Die Knusperhexe verkauft Pferde-Entwurmung gegen alles. Ich frage, ob das wirkt. Sie sagt, sie habe selbst recherchiert.'],
    choices: [
      { say: 'Kauf eine Tube.', pages: 2, reply: ['Ich habe jetzt keine Würmer und auch sonst nichts mehr, vor allem keine Zeit. Das Pferd möchte sein Medikament zurück.'] },
      { say: 'Frag nach der Studie.', spur: 1, reply: ['Die Studie ist ein Zettel. Auf der Rückseite: mein Suppenrezept und ein Pfeil.'] },
      { say: 'Frag, wer für das Lebkuchendach haftet.', give: 'sonder', reply: ['Sie verbucht den Schaden als Sondervermögen und drückt mir die Urkunde in die Hand. Ich glaube, ich hafte jetzt.'] },
    ] },
  { id: 'g-wolf', tale: 'wald',
    tafel: 'Pim ist in eine Hütte gerutscht. Im Bett liegt ein Besucher, der seine Rolle für überholt hält.',
    msg: ['Der Wolf trägt Nachthemd und sagt, er sei Opfer einer Kampagne. Man dürfe ja nicht mal mehr Großmütter essen.'],
    choices: [
      { say: 'Stimm ihm zu, ganz laut.', pages: 2, reply: ['Er bucht mich für seine Vortragsreihe „Canceln Sie mich“. Zwölf Städte, alle ausverkauft.'] },
      { say: 'Leg ihm das Gutachten hin.', need: 'gutachten', spur: 2, reply: ['„Wolf vollumfänglich vegan.“ Er ist so erleichtert, dass er mich persönlich bis fast vor die Küchentür trägt.'] },
      { say: 'Frag, wo die Großmutter jetzt ist.', spur: 1, reply: ['Er sagt „kein Kommentar“ und schaut auffällig nach links. Links riecht es nach Zwiebeln.'] },
    ] },
  { id: 'g-zwerge', tale: 'wald',
    tafel: 'Ein Häuschen im Wald, voll belegt. Pim ist neu und wird sofort verdächtigt.',
    msg: ['Sieben Zwerge streiten, wer in ihrem Bettchen gelegen hat. Sechs sind sicher: Zugezogene aus dem Nachbarmärchen. Der siebte fragt, ob jemand nachgesehen hat.'],
    choices: [
      { say: 'Hilf dem siebten nachsehen.', spur: 1, reply: ['Es war der Zwergenchef selbst. Unter dem Kissen liegt außerdem ein Löffel aus meiner Küche.'] },
      { say: 'Gründet einen Arbeitskreis.', pages: 2, reply: ['Wir einigen uns auf eine Tagesordnung. Für nächste Woche.'] },
      { say: 'Frag, wer die Betten bezahlt hat.', give: 'sonder', reply: ['Alle verstummen. Dann schenken sie mir ein Sondervermögen, damit ich aufhöre zu fragen.'] },
    ] },
  { id: 'g-rumpel', tale: 'wald',
    tafel: 'Ein Dachboden. Hier wird aus Heu ein Vorhaben, und jemand fragt nach Pfändern.',
    msg: ['Rumpelstilzchen bietet Stroh-zu-Gold als Geschäftsmodell an und sucht Anleger. Sicherheit: das erstgeborene Kind.'],
    choices: [
      { say: 'Verlang die Bilanz.', spur: 1, reply: ['Er reißt sich vor Wut entzwei. In der linken Hälfte steckt ein Wegweiser zu meiner Küche.'] },
      { say: 'Investiere, das Gold ist digital.', pages: 2, reply: ['Das Stroh ist weg, das Gold auch. Er lebt jetzt auf einer Insel ohne Auslieferungsabkommen.'] },
      { say: 'Sag seinen Namen und geh.', reply: ['Er bestreitet, so zu heißen, und verweist auf seine Anwälte. Ich gehe weiter.'] },
    ] },
  // Königsschloss (Grimm)
  { id: 's-ferse', tale: 'schloss',
    tafel: 'Die Schlosstreppe. Ein Pantoffel liegt dort, und jemand hinkt auffallend.',
    msg: ['Die Stiefschwester hat sich die Ferse abgeschnitten, damit der Schuh passt. Wem er passt, wird verheiratet. Der Prinz hat nichts gemerkt, er achtet nur auf innere Werte.'],
    choices: [
      { say: 'Hol einen Verband und hör ihr zu.', spur: 1, reply: ['Sie sagt, sie wollte nie heiraten, das war Mutters Lebenslauf. Zum Dank verrät sie mir den Dienstbotengang.'] },
      { say: 'Probier selbst den Schuh.', pages: 2, reply: ['Er passt. Ich bin verlobt und brauche eine Stunde und einen Anwalt, um da rauszukommen.'] },
      { say: 'Stell dem Schuh ein Gutachten aus.', need: 'gutachten', spur: 2, reply: ['„Schuh befangen.“ Alle Verlobungen mit diesem Schuh sind ungültig, und der Hof öffnet mir aus Versehen den Küchenausgang.'] },
    ] },
  { id: 's-frosch', tale: 'schloss',
    tafel: 'Ein Teich am Schloss. Das Ufer ist gesperrt, es wird gerade getraut und gestritten.',
    msg: ['Die Prinzessin hat den Frosch an die Wand geworfen. Danach haben sie geheiratet. Die Paartherapie läuft.'],
    choices: [
      { say: 'Schlag getrennte Brunnen vor.', spur: 1, reply: ['Beide atmen auf. Am Grund seines Brunnens, sagt er, riecht es seit Tagen nach Brühe.'] },
      { say: 'Ergreif Partei.', pages: 2, reply: ['Egal welche. Sie sind sich sofort einig, gegen mich.'] },
      { say: 'Frag, wer von beiden den ersten Schritt gemacht hat.', give: 'ticket', reply: ['Langes Schweigen. Der Frosch schenkt mir sein Märchenticket, er komme aus dieser Ehe ja eh nicht mehr weg.'] },
    ] },
  { id: 's-spiegel', tale: 'schloss',
    tafel: 'Ein Saal voller Glasflächen. Alle sehen sich selbst als Beste, eine Fläche widerspricht.',
    msg: ['Der Zauberspiegel sagt, Schneewittchen sei die Schönste. Die Königin nennt ihn Lügenspiegel und gründet einen eigenen, der nur sie kennt.'],
    choices: [
      { say: 'Frag den alten Spiegel nach deiner Küche.', spur: 1, reply: ['„Hinter den sieben Bergen, zweite Tür links.“ Endlich mal jemand mit Quellen.'] },
      { say: 'Abonniere den neuen.', pages: 2, reply: ['Er findet mich auch sehr schön. Ich bleibe deutlich zu lange.'] },
      { say: 'Lass dir bestätigen, dass du Gutachter bist.', give: 'gutachten', reply: ['Der neue Spiegel bestätigt alles. Er stellt mir sogar die Urkunde aus.'] },
    ] },
  { id: 's-dorn', tale: 'schloss',
    folge: { nach: 's-ferse', zeilen: [
      'Die Stiefschwester hinkt jetzt mit Verband und verrät mir noch einen Gang. Er führt hinter eine Hecke, und die ist dornig.',
      'Mit dem Anwalt am Hacken biege ich in einen Gang, der zugewachsen ist. Dahinter ist es erstaunlich ruhig.',
      'Der Hof hat mir aus Versehen den Küchenausgang geöffnet, und der führt in einen Garten mit hohen Hecken. Ein Prinz steht ratlos davor.',
    ] },
    tafel: 'Ein stilles Gemach, in dem lange niemand gelüftet hat.',
    msg: ['Dornröschen ist nach hundert Jahren wach und fragt, ob sie jetzt in Rente kann. Ein Prinz steht daneben und erwartet Dankbarkeit für den Kuss.'],
    choices: [
      { say: 'Frag sie, ob sie geküsst werden wollte.', spur: 1, reply: ['Wollte sie nicht. Der Prinz muss zum Seminar, sie zeigt mir aus Dank die Küchentreppe.'] },
      { say: 'Rechne ihre Rentenpunkte aus.', pages: 2, reply: ['Hundert Jahre Schlaf zählen nicht. Die Spindel auch nicht. Wir rechnen sehr lange.'] },
      { say: 'Stopf das Loch in der Rentenkasse.', need: 'sonder', spur: 2, reply: ['Sie nennt mich Generationengerechtigkeit und lässt mich in der Staatskutsche heimfahren, fast bis vor die Tür.'] },
    ] },
  { id: 's-kaiser', tale: 'schloss',
    tafel: 'Der Innenhof. Eine Feier ohne Gegenstand, die Gäste klatschen vorsichtshalber.',
    msg: ['Der König eröffnet in neuen Kleidern den Schlossflughafen. Beides ist nicht vorhanden. Alle applaudieren.'],
    choices: [
      { say: 'Applaudiere und lauf unauffällig weiter.', reply: ['Funktioniert. Ich komme bis zum Gate, das es nicht gibt.'] },
      { say: 'Sag, dass er nackt ist.', pages: 2, reply: ['Er nennt das eine Hetzkampagne. Ich sitze im Turm, Terminal 2, Eröffnung offen.'] },
      { say: 'Frag nach dem Brandschutzplan.', spur: 1, reply: ['Panik. Im Durcheinander fällt ein Bauplan herunter, mit meiner Küche darauf.'] },
    ] },
  // Asgard (Edda)
  { id: 'a-odin', tale: 'asgard',
    tafel: 'Eine Halle in Asgard, ein hoher Stuhl, ein Gott mit Redebedarf.',
    msg: ['Odin hat ein Auge für Weisheit geopfert. Seitdem erklärt er Dinge, um die niemand gebeten hat, und das ohne räumliches Sehen.'],
    choices: [
      { say: 'Unterbrich ihn mit einer konkreten Frage.', spur: 1, reply: ['Das ist ihm seit Jahrhunderten nicht passiert. Vor Schreck antwortet er: Meine Küche liegt unter der dritten Wurzel.'] },
      { say: 'Hör dir alles an.', pages: 2, reply: ['Neun Welten, neun Kapitel, eine Meinung zum Gendern bei Walküren.'] },
      { say: 'Lob seine Runen.', give: 'gutachten', reply: ['Geschmeichelt ritzt er mir eine Expertise. Inhalt: Der Überbringer hat recht.'] },
    ] },
  { id: 'a-thor', tale: 'asgard',
    tafel: 'Eine Wiese in Asgard. Über ihr zieht ein weißer Strich entlang, und es gibt bereits eine Theorie.',
    msg: ['Thor zeigt auf die Streifen am Himmel und sagt, die Götter sprühten uns heimlich etwas ein. Die Walküren sagen, das seien ihre Flugbahnen. Er sagt, genau das würde jemand sagen, der es ist.'],
    choices: [
      { say: 'Behaupte, auch sein Hammer sei ferngesteuert.', pages: 2, reply: ['Er ist begeistert. Wir brauchen jetzt Aluhelme und einen Telegramkanal.'] },
      { say: 'Frag ihn nach seinen Quellen.', reply: ['Er sagt: „Ein Video.“ Ich gehe, während er es sucht.'] },
      { say: 'Biete an, die Streifen wegzuwischen.', spur: 1, reply: ['Von der Leiter aus sehe ich ganz Asgard und hinten, sehr klein, unseren Schornstein.'] },
    ] },
  { id: 'a-loki', tale: 'asgard',
    tafel: 'Ein Besprechungsraum mit zwei Delegationen. Beide sitzen beim selben Berater.',
    msg: ['Loki berät alle Seiten gleichzeitig. Er hat einen Plan geschrieben, in dem der Überfall auf die Götter „offene Feldschlacht“ heißt, und bestreitet, ihn je gelesen zu haben.'],
    choices: [
      { say: 'Veröffentliche das Papier vor ihm.', spur: 1, reply: ['Er stellt es hektisch selbst online. Im Anhang, versehentlich: die Route zu meiner Küche.'] },
      { say: 'Lass dich von ihm beraten.', pages: 2, reply: ['Er rät zum Koalitionsbruch. Ich habe nicht mal eine Koalition.'] },
      { say: 'Verkauf ihm dein Gutachten.', need: 'gutachten', give: 'ticket', spur: 1, reply: ['Er zahlt mit Fahrkarte und Geheimnis. Beides möglicherweise echt.'] },
    ] },
  { id: 'a-walhall', tale: 'asgard',
    tafel: 'Ein Tor mit Schalter. Wer hinein will, braucht Referenzen, am besten blutige.',
    msg: ['Walhall nimmt nur Helden mit Kampferfahrung. Am Einlass steht eine Walküre und fragt, ob ich schon mal in einem Kommentarbereich war.'],
    choices: [
      { say: 'Ja, unter einem Artikel zum Tempolimit.', spur: 1, reply: ['Sie salutiert. Ehrengäste dürfen durch die Küche, und jede Küche führt zu meiner.'] },
      { say: 'Nein, ich habe ein Leben.', reply: ['„Zivilist“, sagt sie und winkt mich außen herum.'] },
      { say: 'Verlang den Geschäftsführer.', pages: 2, reply: ['Der Geschäftsführer ist ein Gott mit einem Auge. Er erklärt gleich etwas, worum niemand gebeten hat.'] },
    ] },
  { id: 'a-ragnarok', tale: 'asgard',
    tafel: 'Ein Sitzungssaal in Asgard. Das Ende der Welt steht auf der Tagesordnung, Punkt sieben.',
    msg: ['Krisengipfel: Der Wolf Sköll frisst gleich die Sonne. Beschlossen wird eine Kommission, die bis nach dem Weltuntergang Vorschläge macht.'],
    choices: [
      { say: 'Schlag vor, den Wolf anzuleinen.', reply: ['Als Verbotspolitik abgelehnt. Der Wolf ist dankbar und frisst die Sonne trotzdem.'] },
      { say: 'Finanziere eine Sonne auf Pump.', need: 'sonder', spur: 2, reply: ['Alle jubeln, keiner fragt nach. Ich darf den Sonnenwagen nehmen und bin fast daheim.'] },
      { say: 'Schreib das Protokoll.', spur: 1, pages: 2, reply: ['Es dauert ewig. Aber wer Protokoll führt, hat den Lageplan.'] },
    ] },
  // Die lange Wanderung (Motive)
  { id: 'b-adler', tale: 'berg',
    tafel: 'Ein Bergpfad mit neun Wanderern und einem Thema, das niemand anfasst.',
    msg: ['Ich frage, warum die neun nicht einfach zum Berg fliegen. Alle schauen auf den Boden. Der Zauberer sagt, über die Adler werde hier nicht gesprochen.'],
    choices: [
      { say: 'Frag, wer die Adler-Lobby bezahlt.', spur: 1, reply: ['Der Zauberer wird blass und zeigt mir eine Abkürzung, wenn ich das nie wieder sage.'] },
      { say: 'Bestell die Adler selbst.', pages: 2, reply: ['Warteschleife. „Ihr Anruf ist uns wichtig.“ Drei Kapitel lang.'] },
      { say: 'Lauf halt mit.', reply: ['Landschaftsbeschreibung. Schöne. Sehr viele.'] },
    ] },
  { id: 'b-elben', tale: 'berg',
    tafel: 'Ein Hafen mit Koffern. Wer ewig lebt, hat es nie eilig, nur heute.',
    msg: ['Die Elben sind unsterblich, wunderschön und verlassen das Land, sobald es anstrengend wird. Gerade packen sie.'],
    choices: [
      { say: 'Halt eine Rede über Verantwortung.', pages: 2, reply: ['Sie antworten mit einem Lied. Vierzig Strophen. Auf Elbisch.'] },
      { say: 'Frag, ob noch Platz auf dem Schiff ist.', give: 'ticket', reply: ['Nein. Aber sie überlassen mir ihre Fahrkarte für den Nahverkehr. Den werden sie nie brauchen.'] },
      { say: 'Hilf tragen und lies die Umzugskartons.', spur: 1, reply: ['„Küche, fremd, nicht unsere.“ Mit Absenderadresse!'] },
    ] },
  { id: 'b-zug', tale: 'berg',
    tafel: 'Ein Bahnsteig. Wer hier wartet, wartet sehr lange und meist vergebens.',
    msg: ['Die Gefährten stehen am Gleis. Der Zug zum Schicksalsberg hat 3000 Jahre Verspätung wegen Personen im Gebirge.'],
    choices: [
      { say: 'Zeig das Märchenticket.', need: 'ticket', spur: 2, reply: ['Es gilt in keinem Zug, der kommt. Der Schaffner ist so verwirrt, dass er mich im Dienstabteil fast bis heim fährt.'] },
      { say: 'Nimm den Schienenersatzverkehr.', pages: 2, reply: ['Ein Esel. Ohne Klimaanlage, ohne Ziel.'] },
      { say: 'Geh zu Fuß am Gleis entlang.', spur: 1, reply: ['An Kilometer 4 liegt eine Lauchstange. Das ist kein Zufall, das ist eine Spur.'] },
    ] },
  { id: 'b-ring', tale: 'berg',
    tafel: 'Ein Lagerfeuer. Einer erzählt von Pflicht, seine Hände erzählen etwas anderes.',
    msg: ['Der Ringträger erklärt, der Ring verderbe jeden, außer ihn, er trage ihn nur aus Verantwortung. Dabei streichelt er ihn und sagt „mein Schatz“.'],
    choices: [
      { say: 'Lenk ihn mit dem Sondervermögen ab.', need: 'sonder', spur: 2, reply: ['Er lässt alles fallen und greift zu. Im Ring ist eingraviert, wo meine Küche liegt.'] },
      { say: 'Sprich sanft über Therapie.', spur: 1, reply: ['Er weint und erzählt, dass er früher am Fluss gern Suppe roch. Flussabwärts also.'] },
      { say: 'Nimm ihm den Ring weg.', pages: 2, reply: ['Er beißt. Danach reden wir lange über Haftung.'] },
    ] },
  { id: 'b-zauberer', tale: 'berg',
    folge: { nach: 'b-adler', zeilen: [
      'Der Zauberer geht schweigend voraus, seit ich nach der Adler-Lobby gefragt habe. An der Abkürzung wartet er wieder auf mich.',
      'Ich hänge noch in der Warteschleife, da steht der Zauberer neben mir und hält mir sein Handy hin. Der Adler habe seine Nummer.',
      'Nach sehr viel Landschaft taucht der Zauberer am Wegrand auf. Er wirkt ausgeruht und ist offenbar geflogen.',
    ] },
    tafel: 'Ein Mann im Mantel erscheint pünktlich, sobald alles vorbei ist.',
    msg: ['Der Zauberer kommt nie zu spät, sagt er. Er sei genau dann da, wenn die Arbeit getan ist, für das Foto.'],
    choices: [
      { say: 'Mach das Foto, gegen Auskunft.', spur: 1, reply: ['Er posiert mit Schwert und Gummistiefeln und flüstert mir den Weg zu.'] },
      { say: 'Bitte ihn um Hilfe.', pages: 2, reply: ['„Du sollst nicht vorbei“, sagt er und meint den Antrag, Zimmer 12, dienstags.'] },
      { say: 'Lass dir seine Wunder bescheinigen.', give: 'gutachten', reply: ['Er unterschreibt ein leeres Blatt: „Trag ein, was gut aussieht.“'] },
    ] },
  // Weitere Szenen
  { id: 'g-cookies', tale: 'wald',
    tafel: 'Tiefer im Wald, wo jeder Weg eine Einwilligung verlangt.',
    msg: ['Hänsel streut Brotkrumen und fragt, ob ich alle Cookies akzeptiere. Es gibt nur den Knopf „Ja“ und einen sehr kleinen, sehr grauen.'],
    choices: [
      { say: 'Such den grauen Knopf und folge den Krumen.', spur: 1, reply: ['Nach 214 Partnern, denen Hänsel wichtig ist, führt die Spur erstaunlich sauber Richtung Küche.'] },
      { say: 'Alles akzeptieren.', pages: 2, reply: ['Seitdem folgen mir drei Lebkuchenhändler und ein Anbieter für Ofenzubehör.'] },
      { say: 'Iss die Krumen selbst.', reply: ['Datensparsamkeit. Schmeckt trocken.'] },
    ] },
  { id: 'g-bremen', tale: 'wald',
    tafel: 'Ein Rastplatz. Vier Tiere im Ruhestand streiten über Beitragsjahre.',
    msg: ['Esel, Hund, Katze und Hahn wollen mit 63 in Rente und Musik machen. Ein Sprecher der Müller nennt das spätrömische Dekadenz.'],
    choices: [
      { say: 'Rechne dem Müller die Berufsjahre vor.', spur: 1, reply: ['Der Esel ist so dankbar, dass er mich ein Stück trägt. Er kennt den Weg, er hat früher Lauch geliefert.'] },
      { say: 'Sing mit.', pages: 2, reply: ['Die Räuber fliehen. Die Nachbarn klagen. Ich bin jetzt Zeuge.'] },
      { say: 'Schlag Umschulung zum Influencer vor.', give: 'ticket', reply: ['Der Hahn ist beleidigt und wirft mir seine Fahrkarte hin.'] },
    ] },
  { id: 's-rapunzel', tale: 'schloss',
    tafel: 'Am Fuß eines Turms. Der Aufgang fehlt, die Kündigung ist schon geschrieben.',
    msg: ['Die Hexe vermietet Rapunzel den Turm möbliert, ohne Treppe, und meldet jetzt Eigenbedarf an.'],
    choices: [
      { say: 'Prüf den Mietvertrag.', spur: 1, reply: ['Unwirksam, schon wegen der Haarklausel. Rapunzel zeigt mir vom Fenster aus, wo es nach Brühe raucht.'] },
      { say: 'Kletter am Haar hoch.', pages: 2, reply: ['Sie verlangt Kaltmiete für den Aufstieg und warm für oben.'] },
      { say: 'Biete an, den Turm zu kaufen.', need: 'sonder', spur: 2, reply: ['Die Hexe nimmt Schulden gern. Im Grundbuch steht als Nachbargrundstück: meine Küche.'] },
    ] },
  { id: 's-tisch', tale: 'schloss',
    tafel: 'Im Hof wartet ein Möbel mit Appetit. Ein Beamter prüft, ob das erlaubt ist.',
    msg: ['Ein Tischlein-deck-dich steht im Hof. Der Kämmerer nennt es leistungslose Mahlzeit und will es sanktionieren.'],
    choices: [
      { say: 'Frag, was der Kämmerer selbst gekocht hat.', spur: 1, reply: ['Nichts. Er flüchtet und verliert sein Haushaltsbuch. Posten 12: „Küchenjunge, verlegt nach“.'] },
      { say: 'Iss dich erst mal satt.', pages: 2, reply: ['Sieben Gänge. Gegen den achten hat das Tischlein selbst Bedenken.'] },
      { say: 'Verlang ein Gutachten zur Bedürftigkeit.', give: 'gutachten', reply: ['Der Kämmerer liefert sofort eins. Das Ergebnis lässt er offen, zum Selbsteintragen.'] },
    ] },
  { id: 'a-braut', tale: 'asgard',
    folge: { nach: 'a-thor', zeilen: [
      'Thor hat meine Theorie sehr ernst genommen und trägt seitdem einen Aluhelm. Für den Hammer hat er gleich einen zweiten gebastelt.',
      'Thor hat sein Video gefunden und läuft mir hinterher. Es hat viele Aufrufe und zeigt, wie jemand etwas Schweres wegträgt.',
      'Ich steige von der Leiter, und Thor steht schon unten. Von oben sah er sehr klein aus, jetzt wirkt er größer als der Himmel.',
    ] },
    tafel: 'Eine Halle voller Stoffbahnen und Spitze. Ein Werkzeug ist verschwunden, ein Gott wird anprobiert.',
    msg: ['Thors Hammer ist weg. Ein Riese gibt ihn nur zurück, wenn Thor im Brautkleid erscheint. Thor sagt, er sei nicht so einer, und fragt, ob es das auch in Flecktarn gibt.'],
    choices: [
      { say: 'Hilf ihm mit dem Schleier.', spur: 1, reply: ['Er sieht gut aus und weiß es. Gerührt wirft er den Hammer und schlägt mir eine Schneise Richtung Küche.'] },
      { say: 'Halt einen Vortrag über traditionelle Männlichkeit.', pages: 2, reply: ['Er stimmt jedem Satz zu, im Kleid, stundenlang.'] },
      { say: 'Biete dich als Brautjungfer an.', give: 'ticket', reply: ['Der Riese erstattet die Anreise. Behalte die Fahrkarte, sagt Thor, er fahre sowieso nur mit eigenem Gespann.'] },
    ] },
  { id: 'a-mistel', tale: 'asgard',
    folge: { nach: 'a-loki', zeilen: [
      'Loki steht in der Nähe und tut, als habe er mit dem Plan nichts zu tun. Dabei pflückt er etwas von einem Baum.',
      'Loki hat mir einen weiteren Rat nachgeschickt, schriftlich und mit Rechnung. Er sitzt unter einem Baum und flicht etwas.',
      'Loki hat mein Gutachten gut verkauft und einen Teil des Geheimnisses verraten: Es hat mit einem Baum zu tun, unter dem gerade alle schwören.',
    ] },
    tafel: 'Ein Schattenplatz. Es ging um Schutzversprechen, und ein Gewächs fehlte bei der Runde.',
    msg: ['Alle Dinge haben geschworen, Baldur nicht zu verletzen. Nur die Mistel wurde nicht gefragt. Die IT von Asgard nennt das ein theoretisches Risiko.'],
    choices: [
      { say: 'Melde die Lücke schriftlich.', spur: 1, reply: ['Man zeigt mich zunächst an. Die Vorladung enthält meine vollständige Heimatadresse.'] },
      { say: 'Probier die Mistel selbst aus.', pages: 2, reply: ['Jetzt ist es ein praktisches Risiko. Es folgt eine lange Anhörung.'] },
      { say: 'Schließ eine Versicherung gegen theoretische Risiken ab, auf Pump.', need: 'sonder', spur: 2, reply: ['Die Götter sind begeistert und schicken mich auf einem schnellen Pferd los. Acht Beine, erstaunlich schnell.'] },
    ] },
  { id: 'b-bruecke', tale: 'berg',
    tafel: 'Ein Abgrund mit Absperrband. Unten glüht jemand, der es kommen sah.',
    msg: ['Die Brücke in der Tiefe ist wegen Sanierung gesperrt bis zum Vierten Zeitalter. Darunter brennt ein Dämon, der sagt, er habe das seit Jahren gemeldet.'],
    choices: [
      { say: 'Hör dem Dämon zu.', spur: 1, reply: ['Endlich fragt jemand. Er kennt einen Versorgungstunnel, der unter einer Küche endet.'] },
      { say: 'Ruf: „Du kommst hier nicht durch!“', pages: 2, reply: ['Er will gar nicht durch. Er will einen Termin. Wir stehen sehr dumm da.'] },
      { say: 'Finanziere die Sanierung.', need: 'sonder', spur: 2, reply: ['Spatenstich sofort, mit Helm und Foto. Der Bauzug nimmt mich fast bis heim mit.'] },
    ] },
  { id: 'b-drache', tale: 'berg',
    tafel: 'Eine Höhle, die nach Vermögen riecht. Der Bewohner hält Besitz für eine Tugend.',
    msg: ['Ein Drache liegt auf allem Gold des Reiches und nennt das Sparsamkeit. Die Brücken ringsum fallen ein.'],
    choices: [
      { say: 'Frag, wovon er eigentlich träumt.', spur: 1, reply: ['Von Suppe. Er beschreibt den Duft so genau, dass ich die Richtung weiß.'] },
      { say: 'Klau einen Becher.', pages: 2, reply: ['Er merkt alles. Es folgen 40 Jahre Steuerfahndung, komprimiert.'] },
      { say: 'Bescheinige ihm, dass Ausgeben Stärke zeigt.', need: 'gutachten', spur: 2, reply: ['Er investiert sofort, zuerst in eine Straße. Sie führt an meiner Küche vorbei.'] },
    ] },
  // Wunderland (Carroll, gemeinfrei). Satire auf Gremien, Willkür und Zuschreibung, nie auf Gruppen.
  { id: 'w-tee', tale: 'wunderland',
    tafel: 'Ein langer Tisch unter einem Baldachin. Die Uhr daneben geht richtig, nur nie weiter.',
    msg: ['Hutmacher und Hase sitzen seit sechs Uhr beim Tee. Sie tagen. Beschlossen ist nichts, aber es wird sorgfältig protokolliert.'],
    choices: [
      { say: 'Frag, wann die Sitzung endet.', spur: 1, reply: ['Sobald das Ergebnis feststeht, sagen sie. Es steht nicht fest, weil sie nicht beendet ist. Der Hase reicht mir die Tür dazu.'] },
      { say: 'Nimm ein Stück Kuchen.', pages: 2, reply: ['Er ist Teil der Tagesordnung. Ich bleibe zur nächsten Runde und zur übernächsten.'] },
      { say: 'Stell die Uhr.', need: 'gutachten', spur: 2, reply: ['„Uhr befangen.“ Es ist plötzlich sieben, der Hase kündigt vor Schreck, und ich gehe durch den Seiteneingang.'] },
    ] },
  { id: 'w-tee-2', tale: 'wunderland',
    folge: { nach: 'w-tee', zeilen: [
      'Der Hase zeigt auf die Tür, die er mir gereicht hat. Sie steht inzwischen auf der Tagesordnung.',
      'Vom Kuchen ist nichts mehr da. Im Protokoll steht, er sei noch nicht gereicht worden.',
      'Es ist sieben, steht im Protokoll, aber nur in Klammern.',
    ] },
    tafel: 'Derselbe Tisch, eine Sitzung später. Auf dem Teller liegt ein Stapel Papier.',
    msg: ['Der Hutmacher bittet mich, vorzulesen, damit es genehmigt werden kann. Ich stehe darin, mit einer Wortmeldung, die ich nie gemacht habe.'],
    choices: [
      { say: 'Lies vor, was drinsteht.', pages: 2, reply: ['Es steht viel darin, und ich stimme zu, bis es mich zum Schriftführer ernennt.'] },
      { say: 'Widersprich der Wortmeldung.', spur: 1, reply: ['Widerspruch ist ein eigener Tagesordnungspunkt, sagt der Hase. Er wird heute zuerst behandelt und morgen vertagt, ich gehe ihm durch die Tür voraus.'] },
      { say: 'Genehmige es ungelesen.', give: 'gutachten', reply: ['Alle nicken. Es hat noch nie jemand ungelesen genehmigt, deshalb gibt es dafür ein Formular.'] },
    ] },
  { id: 'w-prozess', tale: 'wunderland',
    tafel: 'Ein Saal mit Zuschauerrängen. Die Strafe hängt schon an der Wand, die Anklage wird noch geschrieben.',
    msg: ['Die Herzkönigin ruft: „Erst das Urteil, dann die Verhandlung!“ Es geht um Torten. Ich bin Zeuge, weil ich gerade da bin.'],
    choices: [
      { say: 'Fordere Beweise.', spur: 1, reply: ['Die Königin lässt sie nachträglich beschaffen. Es dauert, und in der Pause finde ich eine Tür.'] },
      { say: 'Plädiere auf schuldig, das geht schneller.', pages: 2, reply: ['Es geht nicht schneller. Das Urteil muss erst begründet werden, und zwar von mir.'] },
      { say: 'Zeig dein Märchenticket.', need: 'ticket', spur: 2, reply: ['Das Ticket gilt als Alibi. Alle Zeugen sind plötzlich zu spät und gehen.'] },
    ] },
  { id: 'w-prozess-2', tale: 'wunderland',
    folge: { nach: 'w-prozess', zeilen: [
      'Die Beweise sind nachträglich eingetroffen, und sie belasten den, der sie bestellt hat.',
      'Schuldig bin ich rechtskräftig, nur die Tat fehlt noch.',
      'Das Alibi ist anerkannt und wird gleich zur Anklage erhoben.',
    ] },
    tafel: 'Eine Bank mit Kissen. Auf dem Zettel darüber steht ein Name, der erst noch gefunden werden muss.',
    msg: ['Auf der Bank sitzt der Herzbube, der die Torten gestohlen haben soll. Er hat sie nicht, nur den Teller. Die Königin fragt, ob ich ihn erkenne. Ich erkenne ihn: Es ist der, von dem ich in der Küche esse.'],
    choices: [
      { say: 'Sag die Wahrheit über den Teller.', spur: 1, reply: ['Die Königin lässt den Teller freisprechen. Der Bube darf gehen, sie nennt es Gnade, und der Hof klatscht.'] },
      { say: 'Erkenne den Teller nicht.', pages: 2, reply: ['Dann erkenne ich ihn eben später. Der Prozess wartet, und ich warte neben ihm.'] },
      { say: 'Frag, wer die Torten gebacken hat.', need: 'ticket', spur: 2, reply: ['Es war die Küche, also ich. Ich habe ein Alibi, das Ticket, und der Saal leert sich.'] },
    ] },
  { id: 'w-raupe', tale: 'wunderland',
    tafel: 'Ein Pilzhang im Dunst. Wer hier steht, wird zuerst gefragt, dann bewertet.',
    msg: ['Auf einem Pilz sitzt eine Raupe, groß wie ein Sessel, und pafft an einer Wasserpfeife. Sie mustert mich und fragt: „Wer bist du?“ Ich sage Küchenjunge. „Das ist eine Stelle, keine Person“, sagt sie. „Und wer bist du, wenn die Stelle wegfällt?“'],
    choices: [
      { say: 'Sag, was dir daran wichtig ist.', spur: 1, reply: ['Die Raupe hört zu. Es ist das erste Mal an diesem Tag, und sie zeigt mir den Weg über den Hang.'] },
      { say: 'Antworte mit einem Lebenslauf.', pages: 2, reply: ['Sie hat dazu Anmerkungen, ausführliche. Ich bin größer, kleiner, größer, und die Pilze auch.'] },
      { say: 'Frag zurück, wer sie ist.', give: 'gutachten', reply: ['„Das muss ich noch beschließen.“ Aus Verlegenheit schreibt sie mir ein Gutachten über mich.'] },
    ] },
  { id: 'w-raupe-2', tale: 'wunderland',
    folge: { nach: 'w-raupe', zeilen: [
      'Die Raupe hat zugehört und gibt mir einen Pilz mit auf den Weg.',
      'Mein Lebenslauf liegt auf dem Hang, die Raupe hat ihn mit Randnotizen versehen.',
      'Das Gutachten über mich ist fertig, und die Raupe unterschreibt es ungern.',
    ] },
    tafel: 'Zwei Schirmhüte am Wegrand, ein riesiger und ein winziger. An beiden klebt ein Zettel mit dem Nutzen.',
    msg: ['Vom linken Pilz wird man größer, vom rechten kleiner. Ich muss durch eine Tür, die für eine bestimmte Größe gebaut ist. Die Raupe sagt, die Größe wähle ich selbst, aber nicht die Tür.'],
    choices: [
      { say: 'Iss vom linken Pilz.', pages: 2, reply: ['Ich passe nicht mehr durch, dafür sehe ich über die Tür hinweg. Das ist auch eine Aussicht.'] },
      { say: 'Iss vom rechten Pilz.', spur: 1, reply: ['Die Tür ist riesig geworden. Dahinter steht jemand und fragt, ob ich angemeldet bin.'] },
      { say: 'Frag, wer die Tür gebaut hat.', spur: 2, reply: ['Die Raupe weiß es nicht. Ich bekomme ein Formular, das die Tür beschreibt, und sie öffnet sich vor Verlegenheit.'] },
    ] },
  { id: 'w-katze', tale: 'wunderland',
    tafel: 'Ein Astwerk mit Pfeilen in alle Richtungen. Vom Tier dazu sieht man nur das Lächeln.',
    msg: ['Die Katze zeigt jedem den Weg, der fragt. Es fragt niemand, weil alle glauben, sie wüssten ihn.'],
    choices: [
      { say: 'Frag nach dem Weg zur Küche.', spur: 1, reply: ['„Das hängt davon ab, wohin du willst.“ Ich will in die Küche. „Dann bist du fast da.“ Sie hat nicht gelogen.'] },
      { say: 'Frag, was alle anderen hier machen.', pages: 2, reply: ['Sie erzählt es genau. Es sind viele, und ich lerne ihre Namen, die Katze gibt keine Zusammenfassung.'] },
      { say: 'Frag, ob sie nicht auch mal gefragt werden will.', give: 'ticket', reply: ['Das Lächeln bleibt länger als die Katze. Zum Dank hinterlässt sie mir das Ticket des letzten Fragenden.'] },
    ] },
  { id: 'w-katze-2', tale: 'wunderland',
    folge: { nach: 'w-katze', zeilen: [
      'Die Küche ist fast da, und das Fast ist größer geworden.',
      'Ich weiß jetzt, wer alles hier ist, und keiner von ihnen weiß es von sich.',
      'Das Ticket des letzten Fragenden steckt in meiner Tasche, mit seiner Frage drauf.',
    ] },
    tafel: 'Eine Weggabelung ohne Schilder. Hier hing gerade noch einer.',
    msg: ['Die Katze ist weg, nur das Lächeln hängt noch im Ast. Darunter steht eine Schlange: Alle wollen die Katze fragen, wo sie ist.'],
    choices: [
      { say: 'Reihe dich ein und frage mit.', pages: 2, reply: ['Wir fragen im Chor. Das Lächeln antwortet, keiner versteht es, aber alle nicken.'] },
      { say: 'Frag das Lächeln.', spur: 1, reply: ['„Du stehst richtig, die anderen nicht.“ Ich drehe mich um, aber die anderen stehen nicht mehr, und da ist ein Weg.'] },
      { say: 'Häng einen Zettel auf: „Selbst fragen.“', spur: 2, reply: ['Der Zettel macht die Runde. Am Ende hängt er woanders, und alle gehen ohne Schild los, mit der Frage im Gepäck.'] },
    ] },
  // Gast in drei Stufen: verwirrt, Verstoß ohne Absicht, Blödsinn mit Absicht
  { id: 'w-scheherazade', tale: 'wunderland',
    tafel: 'Ein Gang mit schweren Türflügeln und Hellebarden. Drinnen wurde soeben etwas entschieden.',
    msg: ['Auf dem Flur sitzt Scheherazade und weiß nicht, wo sie ist. Sie erzählt jeden Abend eine Geschichte nur zur Hälfte, damit der Herrscher sie am Leben lässt, und gibt der Wache gerade die erste Hälfte. Wo der Sultan bleibt, fragt sie. Hinter der Tür sitzt die Herzkönigin, die jeden Morgen „Kopf ab“ sagt und bis zum Abend vergisst, warum.'],
    choices: [
      { say: 'Sag ihr, wo sie ist.', spur: 1, reply: ['„Dann ist das hier ein anderer Hof“, sagt sie und nimmt es hin wie ein Wetter. Sie zeigt mir die Hintertür.'] },
      { say: 'Hör der Geschichte zu.', pages: 2, reply: ['Sie ist wirklich gut, ich bleibe bis zur Hälfte, und die andere Hälfte kommt erst morgen.'] },
      { say: 'Frag, wer hier wen am Leben hält.', spur: 2, reply: ['„Die Geschichte uns beide“, sagt sie, und die Wache nickt, ohne zu wissen warum.'] },
    ] },
  { id: 'w-scheherazade-2', tale: 'wunderland',
    folge: { nach: 'w-scheherazade', zeilen: [
      'Scheherazade hat sich gemerkt, wo sie ist, und es nirgends aufgeschrieben.',
      'Die andere Hälfte steht noch aus, sie erzählt sie jetzt im Saal.',
      'Die Wache hat die Antwort gehört und vergessen, die Geschichte hat sie behalten.',
    ] },
    tafel: 'Ein Saal, in dem die Uhr keine Zeiger hat. Am Eingang hängt eine Liste dessen, was hier zu unterlassen ist.',
    msg: ['Scheherazade steht vor der Herzkönigin und beendet ihre Geschichte mit „Und gute Nacht“. Hier ist es immer sechs, und wer Nacht sagt, beleidigt die Uhr. Die Königin ruft „Kopf ab“. Scheherazade versteht es als Beifall und verneigt sich.'],
    choices: [
      { say: 'Erklär der Königin die Regel der Uhr.', spur: 1, reply: ['Die Königin hört zu und entscheidet, dass die Regel von heute an gestern gilt. Scheherazade war schon vorher da und darf bleiben.'] },
      { say: 'Flüstere ihr zu, was sie falsch gemacht hat.', pages: 2, reply: ['Sie sagt es laut weiter, aus Höflichkeit. Jetzt sind wir zu zweit schuldig.'] },
      { say: 'Applaudiere mit.', spur: 2, reply: ['Der Saal klatscht, die Königin weiß nicht mehr wofür, und Scheherazade geht verbeugend hinaus.'] },
    ] },
  { id: 'w-scheherazade-3', tale: 'wunderland',
    folge: { nach: 'w-scheherazade-2', zeilen: [
      'Die Regel gilt von gestern an, und Scheherazade hat sie für heute ausgenutzt.',
      'Sie erzählt jetzt beide Hälften auf einmal, aber verkehrt herum.',
      'Den Beifall hat sie behalten und nimmt ihn bei jedem Auftritt mit.',
    ] },
    tafel: 'Derselbe Saal, derselbe Abend. Die Uhr zeigt eine Zeit an, die kein Mensch je festgelegt hat.',
    msg: ['Scheherazade hat die Regeln durchschaut. Sie beantragt bei der Königin eine Genehmigung, die Geschichte zu erzählen, und sofort danach eine für die Genehmigung. Die Königin unterschreibt beides, weil beides nach Beschluss aussieht. Dann sagt Scheherazade so oft „gute Nacht“, bis die Uhr aufgibt, und fragt mich, ob ich mitspiele.'],
    choices: [
      { say: 'Spiel mit und beantrage Folgeanträge.', spur: 2, reply: ['Es wird ein ganzer Stapel. Die Königin unterschreibt, bis sie vor Unterschriften nicht mehr urteilt, und wir gehen leise durch die Tür.'] },
      { say: 'Sag „gute Nacht“ im Chor.', pages: 2, reply: ['Die Uhr schlägt zum ersten Mal in diesem Saal sieben und stellt sich dann tot. Alle schauen verlegen weg, und es dauert.'] },
      { say: 'Lass sie allein weitermachen.', spur: 1, reply: ['Sie braucht mich nicht. Sie erzählt der Königin eine Geschichte, in der die Königin die Wache ist, und die Königin lauscht und gibt ihr Amt zurück.'] },
    ] },
  // Überall
  { id: 'x-lektor', tale: 'any',
    tafel: 'Eine Randnotiz in roter Tinte. Sie ist unaufgefordert und unbezahlt.',
    msg: ['Der Lektor beugt sich über den Seitenrand und erklärt, er berichte völlig neutral. Im selben Satz nennt er mich „den sogenannten Küchenjungen“.'],
    choices: [
      { say: 'Verlang eine Gegendarstellung.', spur: 1, reply: ['Er druckt sie klein auf Seite 87, direkt neben die Wegbeschreibung zu meiner Küche.'] },
      { say: 'Diskutier mit ihm.', pages: 2, reply: ['Er lädt mich in seine Talkrunde. Fünf Gäste, ein Thema, kein Ende.'] },
      { say: 'Ignorier ihn.', reply: ['Er nennt das ein beredtes Schweigen. Sei’s drum.'] },
    ] },
  { id: 'x-amt', tale: 'any',
    tafel: 'Ein Flur mit Wartenummern. Wer eine Nummer hat, hat noch lange keinen Termin.',
    msg: ['Amt für Märchenwesen. Für die Heimkehr brauche ich Formular H, das man nur zu Hause bekommt.'],
    choices: [
      { say: 'Fax ihnen etwas.', spur: 1, reply: ['Das Fax versteht hier niemand zu bedienen. Aus Ehrfurcht stempeln sie mir die nächste Etappe.'] },
      { say: 'Zieh eine Nummer.', pages: 2, reply: ['Ich habe die 4000. Aufgerufen wird die 3.'] },
      { say: 'Lass dir ein Sondervermögen auszahlen.', give: 'sonder', reply: ['Das geht sofort und ohne Formular. Ich bin beunruhigt.'] },
    ] },
  { id: 'x-influencer', tale: 'any',
    tafel: 'Eine Gasse mit Kameras. Pim wird aufgenommen, ohne Vertrag und ohne Anteil.',
    msg: ['Der gestiefelte Kater filmt mich für seinen Kanal und verspricht Reichweite. Sein Herr sei inzwischen Graf, „nur durch Mindset“.'],
    choices: [
      { say: 'Buch sein Coaching.', pages: 2, reply: ['Lektion eins: früh aufstehen. Lektion zwei: eine Mühle erben.'] },
      { say: 'Frag, ob jemand meine Küche gepostet hat.', spur: 1, reply: ['Ja, als „Geheimtipp“. Mit Standort. Danke, Internet.'] },
      { say: 'Tausch ein Interview gegen Reisegeld.', give: 'ticket', reply: ['Bezahlt wird in Sichtbarkeit und einer gebrauchten Fahrkarte.'] },
    ] },
  { id: 'x-ki', tale: 'any',
    tafel: 'Eine glatte Wand mit Mikrofon. Hier gibt es Auskunft, nur keine Belege.',
    msg: ['Ein sprechendes Orakel namens KI kennt den Weg. Es antwortet sofort, sehr freundlich und mit drei erfundenen Brücken.'],
    choices: [
      { say: 'Frag nach und prüf die Brücken.', spur: 1, reply: ['Es entschuldigt sich, du habest völlig recht. Die vierte Brücke gibt es wirklich.'] },
      { say: 'Lauf über die erste Brücke.', pages: 2, reply: ['Platsch. Die Brücke war erfunden, das Wasser nicht. Das Orakel ruft mir nach, das sei eine ausgezeichnete Frage, und bietet drei weitere Brücken an.'] },
      { say: 'Lass dir ein Gutachten schreiben.', give: 'gutachten', reply: ['Zwölf Seiten in vier Sekunden, mit Quellen, die es gern gäbe.'] },
    ] },
];

// Kapitelende je Welt: geschafft oder Buch zu.
export const chapters = {
  wald: { won: 'Raus aus dem Finsterwald. Der Wolf winkt und kündigt ein Comeback an.', lost: 'Das Buch klappt zu, fällt vom Tisch und schlägt woanders auf. Den Wald verbuchen wir als Lernerfahrung.' },
  schloss: { won: 'Raus aus dem Schloss. Zwei Ehen gerettet, eine beendet, Bilanz positiv.', lost: 'Das Buch klappt zu. Der Hof erklärt mein Scheitern zum Erfolg, und ich rutsche auf eine andere Seite.' },
  asgard: { won: 'Raus aus Asgard. Der Weltuntergang wurde in den Ausschuss verwiesen.', lost: 'Das Buch klappt zu. In Asgard merkt es keiner, sie haben Sitzung. Ich purzle weiter.' },
  wunderland: { won: 'Raus aus Wunderland. Die Sitzung wurde vertagt, mein Abgang protokolliert, die Tür war schon da.', lost: 'Das Buch klappt zu, mitten in einem Satz der Königin. Sie wird nachträglich verkünden, was sie gemeint hat.' },
  berg: { won: 'Wanderung überstanden. Der Anhang bleibt ungelesen.', lost: 'Das Buch klappt zu, mitten in einem Lied. Ich nutze die Gelegenheit und verschwinde.' },
};

// Pims Ausreden für die Pause zwischen zwei Kapiteln.
// Pims Pausen hängen vom Ausgang des Kapitels ab: Wer glatt durchkommt, wartet kurz.
export const pauses = {
  glatt: [
    'Ich gönne mir einen Tee und eine Pressemitteilung über meinen Erfolg. Fünf Minuten.',
    'Mittagspause. Ist tariflich, sagt der siebte Zwerg.',
  ],
  geschafft: [
    'Ich muss kurz einen Schrank aufräumen. Frag nicht. Melde mich.',
    'Ich brauche einen Moment. Bei mir läuft gerade ein Untersuchungsausschuss. Zum Glück nur als Zeuge.',
  ],
  verloren: [
    'Ich muss mich sammeln. Aus einer Geschichte zu fallen ist keine Kleinigkeit, sagt das Amt.',
    'Ich stehe in einer Warteschleife beim Amt für Märchenwesen. Bis gleich. Oder 2031.',
    'Der Akku meiner Feder ist leer. Ich suche eine Gans.',
  ],
};
// Wartezeit in Minuten je nach Verlauf.
export const pauseMinutes = { glatt: 5, geschafft: 10, verloren: 20 };
export const wake = [
  'Ich war fast eingeschlafen. Na gut.',
  'Wecken ist in meinem Vertrag nicht vorgesehen. Es gibt keinen Vertrag. Weiter.',
  'Ja! Ich bin wach. Was habe ich unterschrieben?',
];

export const detours = [
  ['Ich bin daheim, nur über Umwege und eine Außenstelle. Und da ist {ding}. Seite 394 klebt noch halb.', 'Die Königin fragt nach den fehlenden Kapiteln. Der Lektor nennt die Reise weitgehend erledigt. Ich verweise auf laufende Ermittlungen.'],
  ['Daheim, irgendwie. {ding} habe ich wieder, der Rest meiner Würde kommt nach.', 'Auf Seite 394 steht jetzt ein Fleck mit meinem Namen. Ich nenne die Reise einen vollen Erfolg. Niemand hat mitgezählt.'],
];

// Orden für die persönliche Akte.
export const medals = {
  'won:wald': 'Goldene Wolfsmarke für Nachverdichtung mit Augenmaß',
  'lost:wald': 'Ehrenmikrofon für Waldpodcasts',
  'won:schloss': 'Schuhlöffel am Bande',
  'lost:schloss': 'Teilnahmeurkunde der Arbeitsgruppe Schuhwerk',
  'won:asgard': 'Runenkreuz für vertagte Weltuntergänge',
  'lost:asgard': 'Sitzungsgeld in Walhall',
  'won:wunderland': 'Teelöffel mit Protokollvermerk',
  'lost:wunderland': 'Urkunde über eine vertagte Sitzung',
  'won:berg': 'Wandernadel ohne Adlerbeteiligung',
  'lost:berg': 'Anhang F in Kunstleder',
  'end:heim': 'Verdienstkreuz für folgenlose Kenntnisnahme (alle Kapitel geschafft)',
  'end:umweg': 'Orden der halben Sache',
  'end:geblieben': 'Ehrenbürgerschaft im falschen Märchen',
  'use:sonder': 'Großer Schuldenstern',
  'use:gutachten': 'Siegel „unabhängig geprüft“',
  'clean': 'Fleißbienchen: eine ganze Reise ohne Fehltritt',
};

// Erklärblätter zu den Chips unter dem Titel: was die Zahl bedeutet und was sie bewirkt.
export const chips = {
  kapitel: { title: 'Kapitel', text: 'Eine Märchenwelt pro Kapitel, fünf Kapitel je Reise.', hint: 'Dazwischen macht Pim Pause. Du kannst ihn jederzeit wecken.' },
  seiten: { title: 'Seiten', text: 'Das sind die noch nicht verklebten Seiten in diesem Kapitel.', hint: 'Jede Antwort verbraucht eine, manche zwei. Bei 0 klappt das Buch zu.' },
  spuren: { title: 'Spuren', text: 'Suppenflecken, die zu Pims Seite führen.', hint: 'Bei vier Spuren ist das Kapitel geschafft.' },
  tasche: { title: 'Tasche', text: 'Gegenstände, die du eingesammelt hast.', hint: 'Jeder schaltet später eine Extra-Antwort frei („Aus der Tasche: …“).' },
};

// Übergang beim Kapitelwechsel: transitions[alte Welt][neue Welt] = { won, lost }.
// Ein Gast aus der alten Welt klebt an Pim und rutscht mit; der Lektor und die Suppe sind der Rahmen.
export const transitions = {
  wald: {
    schloss: {
      won: 'Die Seite lässt mich los, nur der Jäger klebt noch am Ärmel. Er sagt, er sei dienstlich hier, und zeigt einen Ausweis aus Suppe.',
      lost: 'Das Buch klappt zu, und der Wolf klebt mit. Er behauptet, er habe nur die Seite gewechselt, nicht die Seiten.',
    },
    asgard: {
      won: 'Der Jäger klebt am Ärmel und sucht schon wieder eine Jungfrau in Not. Hier gibt es nur Walküren. Die rufen vorher an.',
      lost: 'Das Buch klappt zu, der Wolf rutscht mit und fragt nach der Kantine von Walhall. Er hat Hunger und eine Pressemappe.',
    },
    berg: {
      won: 'Ich bin glatt durch die Seite gerutscht, nur die Hexe klebt noch am Schuh und bietet jedem Wanderer eine Tube an.',
      lost: 'Das Buch klappt zu, und der Wolf klebt mit. Er sagt, er laufe nur bis zur nächsten Großmutter.',
    },
    wunderland: {
      won: 'Der Jäger klebt noch am Ärmel und fragt, ob hier jemand gerettet werden müsse. Eine Raupe auf einem Pilz sagt, das sei eine Stelle, keine Person. Er zückt sein Formular.',
      lost: 'Das Buch klappt zu, und der Wolf klebt mit. Eine Königin ruft „Erst das Urteil!“, und er meldet sich freiwillig als Zeuge. Er hat die Großmutter nie gesehen.',
    },
  },
  schloss: {
    wald: {
      won: 'Der Gestiefelte Kater ist am Stiefel hängen geblieben und filmt schon die ersten Bäume. Reichweite im Wald sei schwierig, sagt er.',
      lost: 'Das Buch klappt zu, und Dornröschen rutscht schlafend mit. Im Halbschlaf fragt sie, ob jetzt Rente ist.',
    },
    asgard: {
      won: 'Der Prinz klebt noch am Schuh und sucht jetzt eine Göttin mit innerer Schönheit. Die Götter wissen nicht, in welcher Größe.',
      lost: 'Das Buch klappt zu, und Dornröschen rutscht schlafend mit. Sie schläft jetzt hundert Jahre in der Lobby von Walhall.',
    },
    berg: {
      won: 'Der Kater klebt am Stiefel und bietet den Gefährten Wegbeschreibungen an. Er kenne die Abkürzung, sagt er, und läuft in die falsche Richtung.',
      lost: 'Das Buch klappt zu, der Prinz hängt an meinem Schuh und sucht schon wieder eine Frau mit innerer Schönheit. Unter Wanderern ist das Angebot dünn.',
    },
    wunderland: {
      won: 'Der Gestiefelte Kater ist am Stiefel hängen geblieben und fragt eine zweite Katze, wer hier den Kanal hat. Sie lächelt, und er filmt nur noch das Lächeln.',
      lost: 'Das Buch klappt zu, und Dornröschen rutscht schlafend mit. Am langen Tisch ist es sechs, und sie fragt, ob sie das Frühstück verpasst habe. Der Hase nickt, es sei bereits protokolliert.',
    },
  },
  asgard: {
    wald: {
      won: 'Loki klebt an meinem Ärmel und stellt sich dem Wolf als Pressesprecher vor. Die beiden haben sofort Themen.',
      lost: 'Das Buch klappt zu, und Thor rutscht mit. Er sucht den Hammer, den er strategisch abgelegt hat, und die Bäume machen Platz.',
    },
    schloss: {
      won: 'Loki ist mit auf die Seite gerutscht und berät schon den Hof. Er hat einen Plan, der Plan ist ein anderer Plan.',
      lost: 'Das Buch klappt zu, und Thor klebt mit. Der Hof hält den Hammer für ein Zepter und bittet um Rückgabe an die Krone.',
    },
    berg: {
      won: 'Loki klebt am Ärmel und fragt, wer hier den Ring führt. Er frage nur für einen Freund, sagt er.',
      lost: 'Das Buch klappt zu, und Thor rutscht mit. Er will den Berg mit dem Hammer einebnen, und die Gefährten bitten, ihn erst anzumelden.',
    },
    wunderland: {
      won: 'Loki klebt am Ärmel, wird zum Hutmacher erklärt und nimmt es sportlich. Es ist sechs, sagt er, und gibt zu, dass er das immer schon behauptet hat.',
      lost: 'Das Buch klappt zu, und Thor rutscht mit. Die Königin lässt den Hammer beschlagnahmen, weil er „Ergebnis“ heißt, und Thor sagt, er habe ihn strategisch abgelegt.',
    },
  },
  berg: {
    wald: {
      won: 'Der Zauberer klebt am Mantel und sagt, er habe nie von Adlern gehört. Im Wald glaubt ihm jeder Baum.',
      lost: 'Das Buch klappt zu, und der Ringträger rutscht mit. Er streichelt den Ring und flüstert „mein Schatz“. Der Wolf nickt, er kennt das.',
    },
    schloss: {
      won: 'Der Zauberer klebt am Mantel und bietet dem Hof an, jeden Streit zu beenden, indem er ihn für alle verlängert.',
      lost: 'Das Buch klappt zu, und der Ringträger rutscht mit. Er fragt, ob das Schloss einen Tresor hat. Da sei ein Schmuckstück, auf das er aufpassen müsse.',
    },
    asgard: {
      won: 'Der Adler hat mich ein Stück getragen und sagt, das sei kein Dienst. Er klebt jetzt an meinem Rücken und streikt trotzdem.',
      lost: 'Das Buch klappt zu, und der Ringträger rutscht mit. Er erklärt Loki, der Ring verderbe jeden außer ihn. Loki nickt. Loki nickt viel.',
    },
    wunderland: {
      won: 'Der Zauberer klebt am Mantel und bietet der Raupe an, jede Frage für alle zu beantworten, indem er sie vertagt. Sie pafft und notiert es als Lebenslauf.',
      lost: 'Das Buch klappt zu, und der Ringträger rutscht mit. Die Königin findet den Ring verdächtig, weil er klein ist und wertvoll, und erklärt ihn für schuldig, bevor er gelb wird.',
    },
  },
  wunderland: {
    wald: {
      won: 'Die Raupe klebt am Schuh und fragt Bäume, wer sie sind. Die Bäume bestehen auf ihrer Stelle im Wald, und die Raupe schreibt es als Gutachten auf.',
      lost: 'Das Buch klappt zu, und das Lächeln der Katze rutscht mit. Im Finsterwald hängt es im Ast und fragt, wer den Weg kennt. Keiner will ihn wissen.',
    },
    schloss: {
      won: 'Die Herzkönigin klebt am Ärmel und fragt den Hof, ob jemand zuerst das Urteil haben wolle. Der Hof sagt, er habe längst eines, und sie ist zum ersten Mal sprachlos.',
      lost: 'Das Buch klappt zu, und der Hutmacher rutscht mit, die Uhr unter dem Arm. Im Schloss tagt er sofort mit der Arbeitsgruppe Schuhwerk. Sie sind sich einig, dass es sechs ist.',
    },
    asgard: {
      won: 'Die Katze ist am Rücken hängen geblieben und lächelt Odin so lange an, bis er fragt, ob sie ihn kenne. Sie kennt ihn aus keiner Geschichte, nur von seinem Ruf.',
      lost: 'Das Buch klappt zu, und Scheherazade rutscht mit. Sie erzählt den Göttern die erste Hälfte vom Ende der Welt. Die Götter wollen die zweite hören, und sie lächelt.',
    },
    berg: {
      won: 'Die Raupe klebt am Schuh und fragt den Zauberer, ob er auch keine Person sei, nur ein Amt. Er sagt, das habe ihm noch nie jemand so freundlich gesagt.',
      lost: 'Das Buch klappt zu, und der Hase rutscht mit. Er zählt den Gefährten ihre Mahlzeiten vor und sagt, das sei ein Tagesordnungspunkt. Das zweite Frühstück tagt noch.',
    },
  },
};

export const tafelLabel = 'Ausrufer';

export default { tafelLabel, transitions, chips, items, things, intro, introSplit, tickers, wins, detours, tales, chapters, pauses, pauseMinutes, wake, medals, scenes };
