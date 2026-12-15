// Nachtwald rund um den Text – verdrehte Äste, Nebel, Glühpunkte, Augen.
let seed = 11;
const rnd = (a = 0, b = 1) => a + ((seed = (seed * 16807) % 2147483647) / 2147483647) * (b - a);
const paths = [];

// Ein Ast aus kurzen Bögen, der dünner wird und in einer Locke endet.
function limb(x, y, angle, len, width, depth) {
  const bend = rnd(-0.7, 0.7);
  const nx = x + Math.cos(angle) * len, ny = y + Math.sin(angle) * len;
  const cx = x + Math.cos(angle + bend) * len * 0.55, cy = y + Math.sin(angle + bend) * len * 0.55;
  paths.push(`<path d="M${x} ${y} Q${cx} ${cy} ${nx} ${ny}" stroke-width="${width}"/>`);
  if (depth === 0) return curl(nx, ny, angle - bend, width);
  limb(nx, ny, angle - bend * 0.8 + rnd(-0.3, 0.3), len * rnd(0.72, 0.85), width * 0.68, depth - 1);
  if (rnd() > 0.3) limb(nx, ny, angle + (rnd() > 0.5 ? 1 : -1) * rnd(0.7, 1.3), len * rnd(0.45, 0.65), width * 0.45, Math.max(0, depth - 2));
}

function curl(x, y, angle, width) {
  const turn = rnd() > 0.5 ? 0.45 : -0.45;
  let d = `M${x} ${y}`, step = rnd(7, 11);
  for (let i = 0; i < 13; i++) {
    angle += turn * (1 + i * 0.06);
    x += Math.cos(angle) * step; y += Math.sin(angle) * step;
    step *= 0.87;
    d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  paths.push(`<path d="${d}" stroke-width="${Math.max(1, width * 0.8)}"/>`);
}

limb(-14, 620, -1.45, 150, 34, 4);
limb(392, 420, -1.9, 110, 26, 4);
limb(-10, 40, 0.15, 90, 16, 3);
limb(388, 14, 2.85, 85, 13, 3);
limb(392, 830, -2.0, 90, 24, 3);

const flies = Array.from({ length: 18 }, () =>
  `<i style="left:${rnd(4, 96)}%;top:${rnd(3, 92)}%;animation-delay:-${rnd(0, 9)}s;animation-duration:${rnd(6, 12)}s"></i>`).join('');

const eye = (x, tilt) => `<g transform="translate(${x} 30) rotate(${tilt})">
  <ellipse rx="25" ry="17" fill="url(#iris)"/><ellipse rx="3.2" ry="13" fill="#021013"/>
  <circle cx="-7" cy="-6" r="3.4" fill="#eafffb"/></g>`;

const layer = document.createElement('div');
layer.id = 'atmo';
layer.setAttribute('aria-hidden', 'true');
layer.innerHTML = `<div class="moon"></div><div class="fog one"></div>
  <svg class="wood" viewBox="0 0 375 812" preserveAspectRatio="xMidYMid slice">${paths.join('')}</svg>
  <div class="slot"></div><div class="fog two"></div><div class="flies">${flies}</div><div class="tint"></div><div class="tint2"></div>`;
document.body.prepend(layer);

const eyes = document.createElement('div');
eyes.id = 'eyes';
eyes.setAttribute('aria-hidden', 'true');
eyes.innerHTML = `<svg viewBox="0 0 150 60"><defs><radialGradient id="iris">
  <stop offset="0" stop-color="#e6ffb8"/><stop offset=".35" stop-color="#4dffc3"/><stop offset=".8" stop-color="#0d9c8f"/><stop offset="1" stop-color="#04363a"/>
  </radialGradient></defs>${eye(40, 9)}${eye(110, -9)}</svg>`;
document.querySelector('header').append(eyes);
