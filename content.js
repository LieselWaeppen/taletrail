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
  'Die Suppe klebt Seiten zusammen. Ich bin im Sammelband der Märchenwelt gelandet, wo Grimm, Edda und der Berg mit dem Ring Tür an Tür stehen. Unten läuft Hörensagen 24, der Sender, der alles meldet und nichts überprüft.',
  'Du wählst, was ich antworte. Jede Antwort verbraucht eine Seite, manche gleich zwei. Sind alle Seiten verklebt, klappt das Buch zu und das Kapitel endet.',
  'Vier Spuren brauche ich je Kapitel: Suppenflecken, die zu meiner Seite führen. Gute Antworten bringen eine, manchmal zwei.',
  'Für Besonderes bekomme ich Orden. Die sammle ich in meiner Akte. Du findest sie im Menü oben rechts, dort kannst du auch diese Regeln noch einmal lesen.',
];

// Austauschbare Eilmeldungen: Hier lässt sich Tagesaktuelles nachlegen.
// Eilmeldungen von Hörensagen 24. tale: Welt, zu der sie gehören, oder 'all'. Hier lässt sich Tagesaktuelles nachlegen.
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
    msg: ['Ein Jäger möchte mich retten. Ich sage, ich bin nicht in Gefahr. Er sagt, das könne er leider nicht berücksichtigen, ihm fehle bis Quartalsende eine Jungfrau in Not.'],
    choices: [
      { say: 'Sei kurz in Not, gegen Wegbeschreibung.', spur: 1, reply: ['Ich rufe dreimal „Huch“. Er trägt es in seine Liste ein und zeigt mir gerührt den Weg.'] },
      { say: 'Biete an, stattdessen ihn zu retten.', give: 'gutachten', reply: ['Er weint. Das habe ihn noch nie jemand gefragt. Zum Dank bescheinigt er mir schriftlich alles, was ich will.'] },
      { say: 'Erklär ihm, dass du Küchenjunge bist.', pages: 2, reply: ['Er hält einen Vortrag darüber, dass man das ja wohl noch „Jungfrau“ nennen dürfe.'] },
    ] },
  { id: 'g-hexe', tale: 'wald',
    msg: ['Die Knusperhexe verkauft Pferde-Entwurmung gegen alles. Ich frage, ob das wirkt. Sie sagt, sie habe selbst recherchiert.'],
    choices: [
      { say: 'Kauf eine Tube.', pages: 2, reply: ['Ich habe jetzt keine Würmer und auch sonst nichts mehr, vor allem keine Zeit. Das Pferd möchte sein Medikament zurück.'] },
      { say: 'Frag nach der Studie.', spur: 1, reply: ['Die Studie ist ein Zettel. Auf der Rückseite: mein Suppenrezept und ein Pfeil.'] },
      { say: 'Nimm das Lebkuchendach als Beweismittel.', give: 'sonder', reply: ['Sie verbucht den Schaden als Sondervermögen und drückt mir die Urkunde in die Hand. Ich glaube, ich hafte jetzt.'] },
    ] },
  { id: 'g-wolf', tale: 'wald',
    msg: ['Der Wolf trägt Nachthemd und sagt, er sei Opfer einer Kampagne. Man dürfe ja nicht mal mehr Großmütter essen.'],
    choices: [
      { say: 'Stimm ihm zu, ganz laut.', pages: 2, reply: ['Er bucht mich für seine Vortragsreihe „Canceln Sie mich“. Zwölf Städte, alle ausverkauft.'] },
      { say: 'Leg ihm das Gutachten hin.', need: 'gutachten', spur: 2, reply: ['„Wolf vollumfänglich vegan.“ Er ist so erleichtert, dass er mich persönlich bis fast vor die Küchentür trägt.'] },
      { say: 'Frag, wo die Großmutter jetzt ist.', spur: 1, reply: ['Er sagt „kein Kommentar“ und schaut auffällig nach links. Links riecht es nach Zwiebeln.'] },
    ] },
  { id: 'g-zwerge', tale: 'wald',
    msg: ['Sieben Zwerge streiten, wer in ihrem Bettchen gelegen hat. Sechs sind sicher: Zugezogene aus dem Nachbarmärchen. Der siebte fragt, ob jemand nachgesehen hat.'],
    choices: [
      { say: 'Hilf dem siebten nachsehen.', spur: 1, reply: ['Es war der Zwergenchef selbst. Unter dem Kissen liegt außerdem ein Löffel aus meiner Küche.'] },
      { say: 'Gründet einen Arbeitskreis.', pages: 2, reply: ['Wir einigen uns auf eine Tagesordnung. Für nächste Woche.'] },
      { say: 'Frag, wer den Bergbau subventioniert.', give: 'sonder', reply: ['Alle verstummen. Dann schenken sie mir ein Sondervermögen, damit ich aufhöre zu fragen.'] },
    ] },
  { id: 'g-rumpel', tale: 'wald',
    msg: ['Rumpelstilzchen bietet Stroh-zu-Gold als Geschäftsmodell an und sucht Anleger. Sicherheit: das erstgeborene Kind.'],
    choices: [
      { say: 'Verlang die Bilanz.', spur: 1, reply: ['Er reißt sich vor Wut entzwei. In der linken Hälfte steckt ein Wegweiser zu meiner Küche.'] },
      { say: 'Investiere, das Gold ist digital.', pages: 2, reply: ['Das Stroh ist weg, das Gold auch. Er lebt jetzt auf einer Insel ohne Auslieferungsabkommen.'] },
      { say: 'Sag seinen Namen und geh.', reply: ['Er bestreitet, so zu heißen, und verweist auf seine Anwälte. Ich gehe weiter.'] },
    ] },
  // Königsschloss (Grimm)
  { id: 's-ferse', tale: 'schloss',
    msg: ['Die Stiefschwester hat sich die Ferse abgeschnitten, damit der Schuh passt. Der Prinz hat nichts gemerkt, er achtet nur auf innere Werte.'],
    choices: [
      { say: 'Hol einen Verband und hör ihr zu.', spur: 1, reply: ['Sie sagt, sie wollte nie heiraten, das war Mutters Lebenslauf. Zum Dank verrät sie mir den Dienstbotengang.'] },
      { say: 'Probier selbst den Schuh.', pages: 2, reply: ['Er passt. Ich brauche eine Stunde und einen Scheidungsanwalt, um da rauszukommen.'] },
      { say: 'Stell dem Schuh ein Gutachten aus.', need: 'gutachten', spur: 2, reply: ['„Schuh befangen.“ Die Ehe wird annulliert, der Hof öffnet mir aus Versehen den Küchenausgang.'] },
    ] },
  { id: 's-frosch', tale: 'schloss',
    msg: ['Die Prinzessin hat den Frosch an die Wand geworfen. Danach haben sie geheiratet. Die Paartherapie läuft.'],
    choices: [
      { say: 'Schlag getrennte Brunnen vor.', spur: 1, reply: ['Beide atmen auf. Am Grund seines Brunnens, sagt er, riecht es seit Tagen nach Brühe.'] },
      { say: 'Ergreif Partei.', pages: 2, reply: ['Egal welche. Sie sind sich sofort einig, gegen mich.'] },
      { say: 'Frag, wer beim Küssen wen befördert hat.', give: 'ticket', reply: ['Langes Schweigen. Der Frosch schenkt mir sein Märchenticket, er komme ja eh nicht mehr weg.'] },
    ] },
  { id: 's-spiegel', tale: 'schloss',
    msg: ['Der Zauberspiegel sagt, Schneewittchen sei die Schönste. Die Königin nennt ihn Lügenspiegel und gründet einen eigenen, der nur sie kennt.'],
    choices: [
      { say: 'Frag den alten Spiegel nach deiner Küche.', spur: 1, reply: ['„Hinter den sieben Bergen, zweite Tür links.“ Endlich mal jemand mit Quellen.'] },
      { say: 'Abonniere den neuen.', pages: 2, reply: ['Er findet mich auch sehr schön. Ich bleibe deutlich zu lange.'] },
      { say: 'Lass dir bestätigen, dass du Gutachter bist.', give: 'gutachten', reply: ['Der neue Spiegel bestätigt alles. Er stellt mir sogar die Urkunde aus.'] },
    ] },
  { id: 's-dorn', tale: 'schloss',
    msg: ['Dornröschen ist nach hundert Jahren wach und fragt, ob sie jetzt in Rente kann. Ein Prinz steht daneben und erwartet Dankbarkeit für den Kuss.'],
    choices: [
      { say: 'Frag sie, ob sie geküsst werden wollte.', spur: 1, reply: ['Wollte sie nicht. Der Prinz muss zum Seminar, sie zeigt mir aus Dank die Küchentreppe.'] },
      { say: 'Rechne ihre Rentenpunkte aus.', pages: 2, reply: ['Hundert Jahre Schlaf zählen nicht. Die Spindel auch nicht. Wir rechnen sehr lange.'] },
      { say: 'Stopf das Loch in der Rentenkasse.', need: 'sonder', spur: 2, reply: ['Sie nennt mich Generationengerechtigkeit und lässt mich in der Staatskutsche heimfahren, fast bis vor die Tür.'] },
    ] },
  { id: 's-kaiser', tale: 'schloss',
    msg: ['Der König eröffnet in neuen Kleidern den Schlossflughafen. Beides ist nicht vorhanden. Alle applaudieren.'],
    choices: [
      { say: 'Applaudiere und lauf unauffällig weiter.', reply: ['Funktioniert. Ich komme bis zum Gate, das es nicht gibt.'] },
      { say: 'Sag, dass er nackt ist.', pages: 2, reply: ['Er nennt das eine Hetzkampagne. Ich sitze im Turm, Terminal 2, Eröffnung offen.'] },
      { say: 'Frag nach dem Brandschutzplan.', spur: 1, reply: ['Panik. Im Durcheinander fällt ein Bauplan herunter, mit meiner Küche darauf.'] },
    ] },
  // Asgard (Edda)
  { id: 'a-odin', tale: 'asgard',
    msg: ['Odin hat ein Auge für Weisheit geopfert. Seitdem erklärt er Dinge, um die niemand gebeten hat, und das ohne räumliches Sehen.'],
    choices: [
      { say: 'Unterbrich ihn mit einer konkreten Frage.', spur: 1, reply: ['Das ist ihm seit Jahrhunderten nicht passiert. Vor Schreck antwortet er: Meine Küche liegt unter der dritten Wurzel.'] },
      { say: 'Hör dir alles an.', pages: 2, reply: ['Neun Welten, neun Kapitel, eine Meinung zum Gendern bei Walküren.'] },
      { say: 'Lob seine Runen.', give: 'gutachten', reply: ['Geschmeichelt ritzt er mir eine Expertise. Inhalt: Der Überbringer hat recht.'] },
    ] },
  { id: 'a-thor', tale: 'asgard',
    msg: ['Thor zeigt auf die Streifen am Himmel und sagt, die Götter sprühten uns heimlich etwas ein. Die Walküren sagen, das seien ihre Flugbahnen. Er sagt, genau das würde jemand sagen, der es ist.'],
    choices: [
      { say: 'Behaupte, auch sein Hammer sei ferngesteuert.', pages: 2, reply: ['Er ist begeistert. Wir brauchen jetzt Aluhelme und einen Telegramkanal.'] },
      { say: 'Frag ihn nach seinen Quellen.', reply: ['Er sagt: „Ein Video.“ Ich gehe, während er es sucht.'] },
      { say: 'Biete an, die Streifen wegzuwischen.', spur: 1, reply: ['Von der Leiter aus sehe ich ganz Asgard und hinten, sehr klein, unseren Schornstein.'] },
    ] },
  { id: 'a-loki', tale: 'asgard',
    msg: ['Loki berät alle Seiten gleichzeitig. Er hat einen Plan geschrieben, in dem der Überfall auf die Götter „offene Feldschlacht“ heißt, und bestreitet, ihn je gelesen zu haben.'],
    choices: [
      { say: 'Veröffentliche das Papier vor ihm.', spur: 1, reply: ['Er stellt es hektisch selbst online. Im Anhang, versehentlich: die Route zu meiner Küche.'] },
      { say: 'Lass dich von ihm beraten.', pages: 2, reply: ['Er rät zum Koalitionsbruch. Ich habe nicht mal eine Koalition.'] },
      { say: 'Verkauf ihm dein Gutachten.', need: 'gutachten', give: 'ticket', spur: 1, reply: ['Er zahlt mit Fahrkarte und Geheimnis. Beides möglicherweise echt.'] },
    ] },
  { id: 'a-walhall', tale: 'asgard',
    msg: ['Walhall nimmt nur Helden mit Kampferfahrung. Am Einlass steht eine Walküre und fragt, ob ich schon mal in einem Kommentarbereich war.'],
    choices: [
      { say: 'Ja, unter einem Artikel zum Tempolimit.', spur: 1, reply: ['Sie salutiert. Ehrengäste dürfen durch die Küche, und jede Küche führt zu meiner.'] },
      { say: 'Nein, ich habe ein Leben.', reply: ['„Zivilist“, sagt sie und winkt mich außen herum.'] },
      { say: 'Verlang den Geschäftsführer.', pages: 2, reply: ['Der Geschäftsführer ist Odin. Siehe oben. Sehr viel oben.'] },
    ] },
  { id: 'a-ragnarok', tale: 'asgard',
    msg: ['Krisengipfel: Der Wolf Sköll frisst gleich die Sonne. Beschlossen wird eine Kommission, die bis nach dem Weltuntergang Vorschläge macht.'],
    choices: [
      { say: 'Schlag vor, den Wolf anzuleinen.', reply: ['Als Verbotspolitik abgelehnt. Immerhin werde ich dabei nicht gefressen.'] },
      { say: 'Finanziere eine Sonne auf Pump.', need: 'sonder', spur: 2, reply: ['Alle jubeln, keiner fragt nach. Ich darf den Sonnenwagen nehmen und bin fast daheim.'] },
      { say: 'Schreib das Protokoll.', spur: 1, pages: 2, reply: ['Es dauert ewig. Aber wer Protokoll führt, hat den Lageplan.'] },
    ] },
  // Die lange Wanderung (Motive)
  { id: 'b-adler', tale: 'berg',
    msg: ['Ich frage, warum die neun nicht einfach zum Berg fliegen. Alle schauen auf den Boden. Der Zauberer sagt, über die Adler werde hier nicht gesprochen.'],
    choices: [
      { say: 'Frag, wer die Adler-Lobby bezahlt.', spur: 1, reply: ['Der Zauberer wird blass und zeigt mir eine Abkürzung, wenn ich das nie wieder sage.'] },
      { say: 'Bestell die Adler selbst.', pages: 2, reply: ['Warteschleife. „Ihr Anruf ist uns wichtig.“ Drei Kapitel lang.'] },
      { say: 'Lauf halt mit.', reply: ['Landschaftsbeschreibung. Schöne. Sehr viele.'] },
    ] },
  { id: 'b-elben', tale: 'berg',
    msg: ['Die Elben sind unsterblich, wunderschön und verlassen das Land, sobald es anstrengend wird. Gerade packen sie.'],
    choices: [
      { say: 'Halt eine Rede über Verantwortung.', pages: 2, reply: ['Sie antworten mit einem Lied. Vierzig Strophen. Auf Elbisch.'] },
      { say: 'Frag, ob noch Platz auf dem Schiff ist.', give: 'ticket', reply: ['Nein. Aber sie überlassen mir ihre Fahrkarte für den Nahverkehr. Den werden sie nie brauchen.'] },
      { say: 'Hilf tragen und lies die Umzugskartons.', spur: 1, reply: ['„Küche, fremd, nicht unsere.“ Mit Absenderadresse!'] },
    ] },
  { id: 'b-zug', tale: 'berg',
    msg: ['Die Gefährten stehen am Gleis. Der Zug zum Schicksalsberg hat 3000 Jahre Verspätung wegen Personen im Gebirge.'],
    choices: [
      { say: 'Zeig das Märchenticket.', need: 'ticket', spur: 2, reply: ['Es gilt in keinem Zug, der kommt. Der Schaffner ist so verwirrt, dass er mich im Dienstabteil fast bis heim fährt.'] },
      { say: 'Nimm den Schienenersatzverkehr.', pages: 2, reply: ['Ein Esel. Ohne Klimaanlage, ohne Ziel.'] },
      { say: 'Geh zu Fuß am Gleis entlang.', spur: 1, reply: ['An Kilometer 4 liegt eine Lauchstange. Das ist kein Zufall, das ist eine Spur.'] },
    ] },
  { id: 'b-ring', tale: 'berg',
    msg: ['Der Ringträger erklärt, der Ring verderbe jeden, außer ihn, er trage ihn nur aus Verantwortung. Dabei streichelt er ihn und sagt „mein Schatz“.'],
    choices: [
      { say: 'Lenk ihn mit dem Sondervermögen ab.', need: 'sonder', spur: 2, reply: ['Er lässt alles fallen und greift zu. Im Ring ist eingraviert, wo meine Küche liegt.'] },
      { say: 'Sprich sanft über Therapie.', spur: 1, reply: ['Er weint und erzählt, dass er früher am Fluss gern Suppe roch. Flussabwärts also.'] },
      { say: 'Nimm ihm den Ring weg.', pages: 2, reply: ['Er beißt. Danach reden wir lange über Haftung.'] },
    ] },
  { id: 'b-zauberer', tale: 'berg',
    msg: ['Der Zauberer kommt nie zu spät, sagt er. Er sei genau dann da, wenn die Arbeit getan ist, für das Foto.'],
    choices: [
      { say: 'Mach das Foto, gegen Auskunft.', spur: 1, reply: ['Er posiert mit Schwert und Gummistiefeln und flüstert mir den Weg zu.'] },
      { say: 'Bitte ihn um Hilfe.', pages: 2, reply: ['„Du sollst nicht vorbei“, sagt er und meint den Antrag, Zimmer 12, dienstags.'] },
      { say: 'Lass dir seine Wunder bescheinigen.', give: 'gutachten', reply: ['Er unterschreibt ein leeres Blatt: „Trag ein, was gut aussieht.“'] },
    ] },
  // Weitere Szenen
  { id: 'g-cookies', tale: 'wald',
    msg: ['Hänsel streut Brotkrumen und fragt, ob ich alle Cookies akzeptiere. Es gibt nur den Knopf „Ja“ und einen sehr kleinen, sehr grauen.'],
    choices: [
      { say: 'Such den grauen Knopf und folge den Krumen.', spur: 1, reply: ['Nach 214 Partnern, denen Hänsel wichtig ist, führt die Spur erstaunlich sauber Richtung Küche.'] },
      { say: 'Alles akzeptieren.', pages: 2, reply: ['Seitdem folgen mir drei Lebkuchenhändler und ein Anbieter für Ofenzubehör.'] },
      { say: 'Iss die Krumen selbst.', reply: ['Datensparsamkeit. Schmeckt trocken.'] },
    ] },
  { id: 'g-bremen', tale: 'wald',
    msg: ['Esel, Hund, Katze und Hahn wollen mit 63 in Rente und Musik machen. Ein Sprecher der Müller nennt das spätrömische Dekadenz.'],
    choices: [
      { say: 'Rechne dem Müller die Berufsjahre vor.', spur: 1, reply: ['Der Esel ist so dankbar, dass er mich ein Stück trägt. Er kennt den Weg, er hat früher Lauch geliefert.'] },
      { say: 'Sing mit.', pages: 2, reply: ['Die Räuber fliehen. Die Nachbarn klagen. Ich bin jetzt Nebenkläger.'] },
      { say: 'Schlag Umschulung zum Influencer vor.', give: 'ticket', reply: ['Der Hahn ist beleidigt und wirft mir seine Fahrkarte hin.'] },
    ] },
  { id: 's-rapunzel', tale: 'schloss',
    msg: ['Die Hexe vermietet Rapunzel den Turm möbliert, ohne Treppe, und meldet jetzt Eigenbedarf an.'],
    choices: [
      { say: 'Prüf den Mietvertrag.', spur: 1, reply: ['Unwirksam, schon wegen der Haarklausel. Rapunzel zeigt mir vom Fenster aus, wo es nach Brühe raucht.'] },
      { say: 'Kletter am Haar hoch.', pages: 2, reply: ['Sie verlangt Kaltmiete für den Aufstieg und warm für oben.'] },
      { say: 'Biete an, den Turm zu kaufen.', need: 'sonder', spur: 2, reply: ['Die Hexe nimmt Schulden gern. Im Grundbuch steht als Nachbargrundstück: meine Küche.'] },
    ] },
  { id: 's-tisch', tale: 'schloss',
    msg: ['Ein Tischlein-deck-dich steht im Hof. Der Kämmerer nennt es leistungslose Mahlzeit und will es sanktionieren.'],
    choices: [
      { say: 'Frag, was der Kämmerer selbst gekocht hat.', spur: 1, reply: ['Nichts. Er flüchtet und verliert sein Haushaltsbuch. Posten 12: „Küchenjunge, verlegt nach“.'] },
      { say: 'Iss dich erst mal satt.', pages: 2, reply: ['Sieben Gänge. Gegen den achten hat das Tischlein selbst Bedenken.'] },
      { say: 'Verlang ein Gutachten zur Bedürftigkeit.', give: 'gutachten', reply: ['Der Kämmerer liefert sofort eins. Das Ergebnis lässt er offen, zum Selbsteintragen.'] },
    ] },
  { id: 'a-braut', tale: 'asgard',
    msg: ['Thors Hammer ist weg. Er bekommt ihn nur zurück, wenn er im Brautkleid erscheint. Er sagt, er sei nicht so einer, und fragt, ob es das auch in Flecktarn gibt.'],
    choices: [
      { say: 'Hilf ihm mit dem Schleier.', spur: 1, reply: ['Er sieht gut aus und weiß es. Gerührt wirft er den Hammer und schlägt mir eine Schneise Richtung Küche.'] },
      { say: 'Halt einen Vortrag über traditionelle Männlichkeit.', pages: 2, reply: ['Er stimmt jedem Satz zu, im Kleid, stundenlang.'] },
      { say: 'Biete dich als Brautjungfer an.', give: 'ticket', reply: ['Der Riese erstattet die Anreise. Behalte die Fahrkarte, sagt Thor, er fahre Bock.'] },
    ] },
  { id: 'a-mistel', tale: 'asgard',
    msg: ['Alle Dinge haben geschworen, Baldur nicht zu verletzen. Nur die Mistel wurde nicht gefragt. Die IT von Asgard nennt das ein theoretisches Risiko.'],
    choices: [
      { say: 'Melde die Lücke schriftlich.', spur: 1, reply: ['Man zeigt mich zunächst an. Die Vorladung enthält meine vollständige Heimatadresse.'] },
      { say: 'Probier die Mistel selbst aus.', pages: 2, reply: ['Jetzt ist es ein praktisches Risiko. Es folgt eine lange Anhörung.'] },
      { say: 'Kauf eine Cyberversicherung auf Pump.', need: 'sonder', spur: 2, reply: ['Die Götter sind begeistert und schicken mich mit Sleipnir los. Acht Beine, erstaunlich schnell.'] },
    ] },
  { id: 'b-bruecke', tale: 'berg',
    msg: ['Die Brücke in der Tiefe ist wegen Sanierung gesperrt bis zum Vierten Zeitalter. Darunter brennt ein Dämon, der sagt, er habe das seit Jahren gemeldet.'],
    choices: [
      { say: 'Hör dem Dämon zu.', spur: 1, reply: ['Endlich fragt jemand. Er kennt einen Versorgungstunnel, der unter einer Küche endet.'] },
      { say: 'Ruf: „Du kommst hier nicht durch!“', pages: 2, reply: ['Er will gar nicht durch. Er will einen Termin. Wir stehen sehr dumm da.'] },
      { say: 'Finanziere die Sanierung.', need: 'sonder', spur: 2, reply: ['Spatenstich sofort, mit Helm und Foto. Der Bauzug nimmt mich fast bis heim mit.'] },
    ] },
  { id: 'b-drache', tale: 'berg',
    msg: ['Ein Drache liegt auf allem Gold des Reiches und nennt das Sparsamkeit. Die Brücken ringsum fallen ein.'],
    choices: [
      { say: 'Frag, wovon er eigentlich träumt.', spur: 1, reply: ['Von Suppe. Er beschreibt den Duft so genau, dass ich die Richtung weiß.'] },
      { say: 'Klau einen Becher.', pages: 2, reply: ['Er merkt alles. Es folgen 40 Jahre Steuerfahndung, komprimiert.'] },
      { say: 'Bescheinige ihm, dass Ausgeben männlich ist.', need: 'gutachten', spur: 2, reply: ['Er investiert sofort, zuerst in eine Straße. Sie führt an meiner Küche vorbei.'] },
    ] },
  // Überall
  { id: 'x-lektor', tale: 'any',
    msg: ['Der Lektor beugt sich über den Seitenrand und erklärt, er berichte völlig neutral. Im selben Satz nennt er mich „den sogenannten Küchenjungen“.'],
    choices: [
      { say: 'Verlang eine Gegendarstellung.', spur: 1, reply: ['Er druckt sie klein auf Seite 87, direkt neben die Wegbeschreibung zu meiner Küche.'] },
      { say: 'Diskutier mit ihm.', pages: 2, reply: ['Er lädt mich in seine Talkrunde. Fünf Gäste, ein Thema, kein Ende.'] },
      { say: 'Ignorier ihn.', reply: ['Er nennt das ein beredtes Schweigen. Sei’s drum.'] },
    ] },
  { id: 'x-amt', tale: 'any',
    msg: ['Amt für Märchenwesen. Für die Heimkehr brauche ich Formular H, das man nur zu Hause bekommt.'],
    choices: [
      { say: 'Fax ihnen etwas.', spur: 1, reply: ['Das Fax versteht hier niemand zu bedienen. Aus Ehrfurcht stempeln sie mir die nächste Etappe.'] },
      { say: 'Zieh eine Nummer.', pages: 2, reply: ['Ich habe die 4000. Aufgerufen wird die 3.'] },
      { say: 'Lass dir ein Sondervermögen auszahlen.', give: 'sonder', reply: ['Das geht sofort und ohne Formular. Ich bin beunruhigt.'] },
    ] },
  { id: 'x-influencer', tale: 'any',
    msg: ['Der gestiefelte Kater filmt mich für seinen Kanal und verspricht Reichweite. Sein Herr sei inzwischen Graf, „nur durch Mindset“.'],
    choices: [
      { say: 'Buch sein Coaching.', pages: 2, reply: ['Lektion eins: früh aufstehen. Lektion zwei: eine Mühle erben.'] },
      { say: 'Frag, ob jemand meine Küche gepostet hat.', spur: 1, reply: ['Ja, als „Geheimtipp“. Mit Standort. Danke, Internet.'] },
      { say: 'Tausch ein Interview gegen Reisegeld.', give: 'ticket', reply: ['Bezahlt wird in Sichtbarkeit und einer gebrauchten Fahrkarte.'] },
    ] },
  { id: 'x-ki', tale: 'any',
    msg: ['Ein sprechendes Orakel namens KI kennt den Weg. Es antwortet sofort, sehr freundlich und mit drei erfundenen Brücken.'],
    choices: [
      { say: 'Frag nach und prüf die Brücken.', spur: 1, reply: ['Es entschuldigt sich, du habest völlig recht. Die vierte Brücke gibt es wirklich.'] },
      { say: 'Lauf über die erste Brücke.', pages: 2, reply: ['Platsch. Es nennt das eine tolle Frage.'] },
      { say: 'Lass dir ein Gutachten schreiben.', give: 'gutachten', reply: ['Zwölf Seiten in vier Sekunden, mit Quellen, die es gern gäbe.'] },
    ] },
];

// Kapitelende je Welt: geschafft oder Buch zu.
export const chapters = {
  wald: { won: 'Raus aus dem Finsterwald. Der Wolf winkt und kündigt ein Comeback an.', lost: 'Das Buch klappt zu, fällt vom Tisch und schlägt woanders auf. Den Wald verbuchen wir als Lernerfahrung.' },
  schloss: { won: 'Raus aus dem Schloss. Zwei Ehen gerettet, eine beendet, Bilanz positiv.', lost: 'Das Buch klappt zu. Der Hof erklärt mein Scheitern zum Erfolg, und ich rutsche auf eine andere Seite.' },
  asgard: { won: 'Raus aus Asgard. Der Weltuntergang wurde in den Ausschuss verwiesen.', lost: 'Das Buch klappt zu. In Asgard merkt es keiner, sie haben Sitzung. Ich purzle weiter.' },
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
  kapitel: { title: 'Kapitel', text: 'Eine Märchenwelt pro Kapitel, vier Kapitel je Reise.', hint: 'Dazwischen macht Pim Pause. Du kannst ihn jederzeit wecken.' },
  seiten: { title: 'Seiten', text: 'Das sind die noch nicht verklebten Seiten in diesem Kapitel.', hint: 'Jede Antwort verbraucht eine, manche zwei. Bei 0 klappt das Buch zu.' },
  spuren: { title: 'Spuren', text: 'Suppenflecken, die zu Pims Seite führen.', hint: 'Bei vier Spuren ist das Kapitel geschafft.' },
  tasche: { title: 'Tasche', text: 'Gegenstände, die du eingesammelt hast.', hint: 'Jeder schaltet später eine Extra-Antwort frei („Aus der Tasche: …“).' },
};

export default { chips, items, things, intro, introSplit, tickers, wins, detours, tales, chapters, pauses, pauseMinutes, wake, medals, scenes };
