// Hintergründe für Schloss, Asgard, Berg und die Bildschirme Prolog, Pause und Ende.
// Reine Grafik-Daten (SVG-Text), ohne Logik. Der Wald hat seine Zeichnung in atmo.js.
// Vorlage und Vorschau: docs/ux/bilder.html. „Wald (neu)“ ist dort vorgemerkt, hier nicht enthalten.
const INK = '#020a11';
const RIMF = 'filter="url(#rim)"';
const art = {
  schloss: `<svg class="scene" viewBox="0 0 375 812" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="hz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b6a7d" stop-opacity="0"/><stop offset=".55" stop-color="#2f7d90" stop-opacity=".48"/><stop offset="1" stop-color="#14495c" stop-opacity=".9"/></linearGradient></defs><rect y="260" width="375" height="552" fill="url(#hz)"/><g transform="translate(0 -70)"><defs><filter id="rim"><feDropShadow dx="0" dy="-1" stdDeviation="0" flood-color="#3f8f9a" flood-opacity=".6"/></filter></defs>
    <g fill="${INK}" ${RIMF}>
      <path d="M40 812V560h26V520l14-26 14 26v40h22V530l16-34 16 34v30h20V470l18-40 18 40v90h22V430l24-58 24 58v130h24V470l18-40 18 40v90h20V530l16-34 16 34v30h22V520l14-26 14 26v40h26V812z"/>
      <path d="M150 812V640a38 38 0 0176 0V812z" fill="#030b14"/>
      <rect x="0" y="770" width="375" height="42"/></g>
    <g stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round" ${RIMF}>
      <path d="M-5 812C40 700 10 640 60 580s20-90 70-120"/><path d="M380 812C330 710 365 650 315 590s-10-90-60-125"/>
      <path d="M60 580l-22-10M130 460l-18-4M315 590l24-8M255 465l16-6"/></g>
    <g fill="#4fb9b4" opacity=".18"><rect x="77" y="534" width="5" height="10"/><rect x="129" y="540" width="5" height="10"/><rect x="183" y="492" width="6" height="12"/><rect x="238" y="458" width="6" height="12"/><rect x="256" y="458" width="6" height="12"/><rect x="247" y="496" width="6" height="12"/><rect x="313" y="492" width="6" height="12"/><rect x="365" y="540" width="5" height="10"/></g></g></svg>`,
  asgard: `<svg class="scene" viewBox="0 0 375 812" preserveAspectRatio="xMidYMax slice"><defs><filter id="rim"><feDropShadow dx="0" dy="-1" stdDeviation="0" flood-color="#3f8f9a" flood-opacity=".6"/></filter>
    <linearGradient id="br" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#4fb9b4"/><stop offset=".6" stop-color="#7fb2e0"/><stop offset="1" stop-color="#a79ae0"/></linearGradient></defs>
    <defs><linearGradient id="hz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b6a7d" stop-opacity="0"/><stop offset=".55" stop-color="#2f7d90" stop-opacity=".48"/><stop offset="1" stop-color="#14495c" stop-opacity=".9"/></linearGradient></defs><rect y="260" width="375" height="552" fill="url(#hz)"/><g transform="translate(0 -40)">
    <path d="M-30 812Q70 690 150 600L164 594Q96 706 40 812Z" fill="url(#br)" opacity=".17"/>
    <g fill="${INK}" ${RIMF}>
      <path d="M146 592H348L330 636 316 676 296 720 282 668 262 704 244 640 222 676 206 624 186 660 170 620Z"/>
      <path d="M176 592V530h134V592z"/>
      <path d="M166 532L243 474 320 532z"/>
      <path d="M243 474V446M214 494V470M272 494V470" stroke="${INK}" stroke-width="3"/>
      <path d="M0 812V740Q60 720 100 744V812zM375 812V760Q330 744 300 776V812z"/></g>
    <g fill="none" stroke="#4fb9b4" stroke-width="1.6" opacity=".7"><circle cx="198" cy="566" r="9"/><circle cx="226" cy="566" r="9"/><circle cx="254" cy="566" r="9"/><circle cx="282" cy="566" r="9"/></g>
    <g fill="#4fb9b4" opacity=".18"><rect x="236" y="500" width="6" height="12"/><rect x="250" y="500" width="6" height="12"/></g></g></svg>`,

  berg: `<svg class="scene" viewBox="0 0 375 812" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="hz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b6a7d" stop-opacity="0"/><stop offset=".55" stop-color="#2f7d90" stop-opacity=".48"/><stop offset="1" stop-color="#14495c" stop-opacity=".9"/></linearGradient></defs><rect y="260" width="375" height="552" fill="url(#hz)"/><g transform="translate(0 -70)"><defs><filter id="rim"><feDropShadow dx="0" dy="-1" stdDeviation="0" flood-color="#3f8f9a" flood-opacity=".6"/></filter>
    </defs>
    <g fill="#04141f" opacity=".85" ${RIMF}><path d="M-10 812V560l60-50 40 30 70-90 60 80 40-30 70 70 60-40 70 90V812z"/></g>
    <g fill="${INK}" ${RIMF}><path d="M-10 812V640l50-60 36 40 60-130 50 100 36-40 80 110 40-50 60 70 50-20V812z"/>
      <path d="M-10 812V730l70-50 50 40 60-70 70 80 50-30 60 50 60-30 50 40V812z"/></g>
    <circle cx="160" cy="426" r="8" fill="none" stroke="#e6ffee" stroke-width="2.5"/>
    <g fill="#4fb9b4" opacity=".18"><circle cx="90" cy="690" r="3"/><circle cx="104" cy="694" r="3"/><circle cx="118" cy="690" r="3"/></g></g></svg>`,
};

// Weitere Hintergründe: Wald (neu) und die Bildschirme Prolog, Pause, Ende
const GLOW = '<defs><filter id="rim"><feDropShadow dx="0" dy="-1" stdDeviation="0" flood-color="#3f8f9a" flood-opacity=".6"/></filter><linearGradient id="hz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b6a7d" stop-opacity="0"/><stop offset=".55" stop-color="#2f7d90" stop-opacity=".48"/><stop offset="1" stop-color="#14495c" stop-opacity=".9"/></linearGradient><linearGradient id="path" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#7fd6da" stop-opacity=".12"/><stop offset="1" stop-color="#7fd6da" stop-opacity=".03"/></linearGradient></defs><rect y="260" width="375" height="552" fill="url(#hz)"/>';
const sc = (inner) => `<svg class="scene" viewBox="0 0 375 812" preserveAspectRatio="xMidYMax slice">${GLOW}<g transform="translate(0 -70)">${inner}</g></svg>`;
// Neue Szenen ohne Versatz: y entspricht der Bildschirmhöhe. Die Hauptsache liegt zwischen Text und Antworten (y 400 bis 560).
const sc2 = (inner) => `<svg class="scene" viewBox="0 0 375 812" preserveAspectRatio="xMidYMax slice">${GLOW}${inner}</svg>`;

// Tintenkleks: runder dunkler Körper, spitz auslaufende Arme mit Tropfen an den Enden, ein paar Spritzer und ein Glanzlicht
// (feste Zufallsfolge, immer gleich).
let seed = 7;
const rnd = (a = 0, b = 1) => a + ((seed = (seed * 16807) % 2147483647) / 2147483647) * (b - a);
function ink(cx, cy, r) {
  const sq = 0.8, f = (pt) => pt.map((v) => v.toFixed(1)).join(' ');
  // Ein runder Körper mit vier weichen Ausbuchtungen (Gauß-Kurven über dem Winkel).
  const lobes = Array.from({ length: 4 }, (_, i) => ({ a: (i / 4) * Math.PI * 2 + rnd(-0.4, 0.4), h: rnd(0.5, 1.0), w: rnd(0.22, 0.38) }));
  const radius = (a) => r * (0.85 + 0.06 * Math.sin(a * 5 + 1) + lobes.reduce((sum, l) => {
    const d = Math.atan2(Math.sin(a - l.a), Math.cos(a - l.a));
    return sum + l.h * Math.exp(-(d * d) / (2 * l.w * l.w));
  }, 0));
  const n = 48, pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2, k = radius(a);
    return [cx + Math.cos(a) * k, cy + Math.sin(a) * k * sq];
  });
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  let d = `M${f(mid(pts[n - 1], pts[0]))}`;
  for (let i = 0; i < n; i++) d += `Q${f(pts[i])} ${f(mid(pts[i], pts[(i + 1) % n]))}`;
  const drops = Array.from({ length: 7 }, () => {
    const a = rnd(0, Math.PI * 2), k = r * rnd(1.9, 2.8);
    return `<circle cx="${(cx + Math.cos(a) * k).toFixed(1)}" cy="${(cy + Math.sin(a) * k * sq).toFixed(1)}" r="${rnd(1.2, 3.4).toFixed(1)}"/>`;
  }).join('');
  return `<g fill="#01070d" stroke="#4fb9b4" stroke-opacity=".4" stroke-width="1"><path d="${d}"/>${drops}</g>
  <ellipse cx="${(cx - r * 0.3).toFixed(1)}" cy="${(cy - r * 0.25).toFixed(1)}" rx="${(r * 0.26).toFixed(1)}" ry="${(r * 0.13).toFixed(1)}" fill="#cfeff0" opacity=".07" transform="rotate(-25 ${cx - r * 0.3} ${cy - r * 0.25})"/>`;
}
// Kochlöffel: Stiel, der zur Laffe hin breiter wird, mit hellem Rand. Gezeichnet senkrecht, dann gedreht.
const spoon = (x, y, deg) => `<g transform="translate(${x} ${y}) rotate(${deg}) scale(.62)" fill="${INK}" stroke="#4fb9b4" stroke-opacity=".55" stroke-width="1.2">
  <path d="M-3.5 0H3.5L5 -88Q6 -104 15 -118C28 -138 20 -168 0 -168S-28 -138 -15 -118Q-6 -104 -5 -88Z"/>
  <ellipse cx="0" cy="-138" rx="9" ry="16" fill="none" stroke="#4fb9b4" stroke-opacity=".3"/></g>`;
// Aufgeschlagenes Buch im Hochformat: zwei Seiten im Verhältnis etwa 3 : 4, Einband, Seitenstapel, Textzeilen.
const bookLines = (x0, x1) => Array.from({ length: 9 }, (_, i) => {
  const y = 620 + i * 17, w = i === 8 ? 0.55 : i % 4 === 3 ? 0.8 : 1;
  const xs = x0 + (x1 - x0) * 0.12, xe = xs + (x1 - x0) * 0.76 * w, sag = 6 - i * 0.4;
  return `M${xs.toFixed(0)} ${y + sag}Q${((xs + xe) / 2).toFixed(0)} ${y} ${xe.toFixed(0)} ${y + sag * 0.6}`;
}).join('');
art.prolog = sc(`<g ${RIMF}>
  <path d="M46 600Q116 574 187 592Q258 574 329 600V784Q258 764 187 780Q116 764 46 784Z" fill="#06182a" stroke="#4fb9b4" stroke-opacity=".5" stroke-width="2"/>
  <path d="M56 604Q120 582 187 598V772Q120 758 56 776Z" fill="#0d2f42" stroke="#4fb9b4" stroke-opacity=".75" stroke-width="2"/>
  <path d="M318 604Q254 582 187 598V772Q254 758 318 776Z" fill="#0d2f42" stroke="#4fb9b4" stroke-opacity=".75" stroke-width="2"/>
  <path d="M56 776Q120 760 187 774Q254 760 318 776M56 781Q120 765 187 779Q254 765 318 781" fill="none" stroke="#4fb9b4" stroke-opacity=".4" stroke-width="1.5"/>
  <path d="M187 598V774" stroke="#4fb9b4" stroke-opacity=".8" stroke-width="2.5"/>
  <path d="${bookLines(56, 183)}${bookLines(191, 318)}" stroke="#4fb9b4" stroke-opacity=".32" stroke-width="2" fill="none" stroke-linecap="round"/>
  ${ink(252, 668, 19)}
  ${spoon(104, 770, 26)}</g>`);
art.pause = sc(`<g ${RIMF}>
  <path d="M120 800L140 740M255 800L235 740" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
  <path d="M118 650Q118 740 187 748Q256 740 256 650Z" fill="${INK}"/>
  <path d="M106 650H268" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>
  <path d="M256 680Q292 674 300 702" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/></g>
  <g fill="none" stroke="#7fd6da" stroke-opacity=".13" stroke-width="5" stroke-linecap="round"><path d="M160 630c-18-28 18-44 0-72s16-44 0-70"/><path d="M200 630c-18-28 18-44 0-72s16-44 0-70"/><path d="M236 630c-14-24 14-38 0-60"/></g>
  <g fill="#4fb9b4" opacity=".18"><path d="M150 790q6-20 14 0z"/><path d="M180 792q6-24 14 0z"/><path d="M210 790q6-18 14 0z"/></g>`);
art.ende = sc2(`
  <path d="M-10 560L40 470 80 510 140 400 200 480 250 420 310 490 350 450 385 500V812H-10Z" fill="#0e3a4e" opacity=".8"/>
  <rect y="480" width="375" height="90" fill="#2f7d90" opacity=".18"/>
  <path d="M-10 600L60 520 120 565 190 470 260 550 320 505 385 565V812H-10Z" fill="#051a27" ${RIMF}/>
  <path d="M-10 812V604Q40 566 110 556Q150 548 190 566Q270 584 385 604V812Z" fill="${INK}" ${RIMF}/>
  <g fill="${INK}" ${RIMF}><path d="M104 520H166V556H104z"/><path d="M96 522L135 488 174 522z"/><path d="M152 500V484h9v22z"/></g>
  <path d="M128 534h12v22h-12z" fill="#06182a"/>
  <g fill="#4fb9b4" opacity=".18"><rect x="112" y="530" width="10" height="10"/><rect x="148" y="530" width="10" height="10"/></g>
  <g fill="none" stroke="#7fd6da" stroke-opacity=".13" stroke-width="4" stroke-linecap="round"><path d="M157 480c-8-12 8-18 0-30s8-18 0-28"/></g>
  <path d="M130 556C120 590 176 606 152 650S126 740 136 812L200 812C186 740 220 700 192 650S178 600 146 556Z" fill="url(#path)"/>`);

// Wunderland (Entwurf, noch kein Kapitel): zwei große Spielkarten als Pfeiler am Rand (der Text liegt in der Mitte, wie bei den Ästen
// im Nachtwald), tiefer Schachbrett-Boden, Krone als dünne Linie. Körper in Tinte mit Randlicht, Rahmen und Zeichen nur als dünne
// Linien. Kein Rot, Braun, Grün. Wahl der Nutzerin 2026-12-16: Bild 3 (Pfeiler, Mond bleibt). Der Mond kommt aus dem CSS.
const SYM = { dia: 'M0 -14l10 14-10 14-10-14z', spade: 'M0 -14c-14 12-14 20-6 20 3 0 5-2 6-4 1 2 3 4 6 4 8 0 8-8-6-20zM0 6v8' };
const pillar = (x, y, w, h, rot, sym) => `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"><g ${RIMF}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${INK}"/></g>
  <g fill="none" stroke="#4fb9b4" stroke-width="1.6" opacity=".5"><rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h - 16}" rx="6"/><g transform="translate(${x + w / 2} ${y + h / 2}) scale(2.2)"><path d="${SYM[sym]}" vector-effect="non-scaling-stroke"/></g></g></g>`;
const checker = (y0, rows, h, grow) => {
  const w = 375 / 8;
  let d = '';
  for (let r = 0; r < rows; r++) {
    const k0 = 1 + r * grow, k1 = 1 + (r + 1) * grow, ya = y0 + r * h, yb = ya + h;
    for (let c = 0; c < 12; c++) {
      if ((c + r) % 2) continue;
      const x = (i, k) => (187.5 + (i * w - 187.5 - 2 * w) * k).toFixed(1);
      d += `M${x(c, k0)} ${ya}L${x(c + 1, k0)} ${ya}L${x(c + 1, k1)} ${yb}L${x(c, k1)} ${yb}Z`;
    }
  }
  return `<path d="${d}" fill="#0f3a4c" opacity=".95"/><path d="M0 ${y0}H375" stroke="#3f8f9a" stroke-opacity=".7" stroke-width="1.2"/>`;
};
art.wunderland = sc2(`
  <rect y="330" width="375" height="330" fill="url(#hz)"/>
  ${checker(610, 6, 36, 0.24)}
  ${pillar(-44, 250, 112, 236, -5, 'dia')}${pillar(307, 300, 112, 236, 6, 'spade')}
  <g fill="none" stroke="#7fd6da" stroke-width="2" opacity=".6"><path d="M157 396l8-22 12 14 10-20 10 20 12-14 8 22z"/></g>`);


export const scenes = art;
export default scenes;
