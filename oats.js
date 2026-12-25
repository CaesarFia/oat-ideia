// The oat plant and the land it grows in. page.js decides what to draw and when.
const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (p, a, b) => lim((p - a) / (b - a));
const lerp = (a, b, t) => a + (b - a) * t;
const out = t => 1 - (1 - t) ** 3;
const io = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const rnd = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], t)).toString(16).padStart(2, '0')).join(''); };

// Colours: d dark, m middle, l light, e edge, g grain, s stem, h stem light, f leaf, v leaf light.
const PAL = {
  green: { d: '#3d5a2e', m: '#83a559', l: '#cfe2a6', e: '#f0f7d8', g: '#5f7d3e', s: '#5c7d3b', h: '#b9d388', f: '#567c3a', v: '#a5c473' },
  gold: { d: '#7d5a14', m: '#cf9d37', l: '#f8df9d', e: '#fff3cf', g: '#8f7430', s: '#8c6a20', h: '#efcf83', f: '#8d7a35', v: '#cdb767' },
  white: { d: '#7f95aa', m: '#cfdbe5', l: '#ffffff', e: '#ffffff', g: '#93a7b8', s: '#8fa4b7', h: '#ffffff', f: '#8ba1b4', v: '#dbe5ed' },
};
const tint = c => ({ d: mix(c, '#0e1a26', .3), m: c, l: mix(c, '#ffffff', .26), e: mix(c, '#ffffff', .36), g: mix(c, '#0e1a26', .18), s: mix(c, '#0e1a26', .14), h: mix(c, '#ffffff', .14), f: mix(c, '#0e1a26', .16), v: mix(c, '#ffffff', .16) });
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };

// Shrinking a detailed picture a lot in one go makes it shimmer. So keep a copy at each size, shrunk in gentle steps.
const smaller = new WeakMap();
const near = (img, s) => {
  let L = smaller.get(img); if (!L) smaller.set(img, L = {});
  const q = lim(Math.round(Math.log2(1 / s) * 5), 0, 24);
  if (!L[q]) {
    let a = img, w = img.width, h = img.height, left = 2 ** (q / 5);
    while (left > 1.001) { const k = Math.min(2, left); w /= k; h /= k; left /= k; const b = canvas(w + 1, h + 1), g = b.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(a, 0, 0, a.width / k, a.height / k); a = b; }
    L[q] = a;
  }
  return [L[q], 2 ** (q / 5)];
};

// One seed head: two papery outer husks with ridges, the grain between them, and a long bristle. Kinds: 0 open, 1 half open, 2 closed.
const husks = {};
const husk = (P, key, kind, size = 1) => husks[key + kind + 'x' + size] ||= (() => {
  const cv = canvas(132 * size, 236 * size), c = cv.getContext('2d'), W = kind === 2 ? 25 : 31, N = 168;
  c.scale(size, size); c.translate(66, 8); c.lineCap = 'round'; c.lineJoin = 'round';
  const leaf = (s, a, len, w, dark) => {
    c.save(); c.rotate(-s * a);
    const p = new Path2D(); p.moveTo(0, 0); p.bezierCurveTo(s * w * 1.05, len * .08, s * w * 1.32, len * .5, s * w * .1, len); p.bezierCurveTo(-s * w * .3, len * .72, -s * w * .42, len * .24, 0, 0);
    const G = c.createLinearGradient(-s * w * .4, 0, s * w * 1.1, 0); G.addColorStop(0, dark ? P.d : P.m); G.addColorStop(.38, dark ? P.m : P.l); G.addColorStop(.72, P.m); G.addColorStop(1, P.d); c.fillStyle = G; c.fill(p);
    c.save(); c.clip(p);
    const S = c.createLinearGradient(0, 0, 0, len); S.addColorStop(0, P.d + 'b0'); S.addColorStop(.2, P.d + '00'); S.addColorStop(.75, P.d + '00'); S.addColorStop(1, P.d + '90'); c.fillStyle = S; c.fillRect(-80, 0, 160, len);
    const ridges = size > 1 ? 9 : 5;
    for (let i = 0; i < ridges; i++) { const f = -.22 + i * 1.2 / (ridges - 1); c.strokeStyle = i % 2 ? P.d + 'b8' : P.e + 'a0'; c.lineWidth = (i % 2 ? 4 : 3) * 5 / ridges * (size > 1 ? .8 : 1); c.beginPath(); c.moveTo(0, 2); c.bezierCurveTo(s * w * f * .95, len * .1, s * w * f * 1.2, len * .52, s * w * .1, len); c.stroke(); }
    c.restore();
    c.strokeStyle = P.d + '70'; c.lineWidth = 4 / size; c.stroke(p); c.strokeStyle = P.e + 'b8'; c.lineWidth = 1.8; c.stroke(p); c.restore();
  };
  const open = [.25, .14, .05][kind];
  if (kind < 2) { c.strokeStyle = P.s; c.lineWidth = 2.4; c.beginPath(); c.moveTo(1, N * .35); c.quadraticCurveTo(4, N * .95, kind ? -15 : 17, N * 1.28); c.stroke(); }
  leaf(-1, open * .35, N * .8, W * .72, true);
  if (kind === 0) { const p = new Path2D(); p.moveTo(0, 14); p.bezierCurveTo(17, N * .2, 14, N * .62, 1, N * .86); p.bezierCurveTo(-14, N * .62, -15, N * .2, 0, 14); c.fillStyle = P.g; c.fill(p); c.strokeStyle = P.l + '99'; c.lineWidth = 1.5; for (const x of [-6, 0, 6]) { c.beginPath(); c.moveTo(0, 16); c.quadraticCurveTo(x * 1.7, N * .45, x * .3, N * .82); c.stroke(); } }
  leaf(-1, open, N * .94, W, false); leaf(1, open, N, W, false);
  c.fillStyle = P.s; c.beginPath(); c.ellipse(0, 2, 5, 5.5, 0, 0, 7); c.fill();
  return cv;
})();
// One loose grain, tip down. (x, y) is its middle, "long" its length.
const grain = (c, x, y, long, turn, P, key, kind = 2, size = 1) => {
  const img = husk(P, key, kind, size), k = long / 168, M = c.getTransform();
  c.save(); c.translate(x, y); c.rotate(turn); c.scale(k, k); c.translate(0, -84);
  const [im, f] = near(img, Math.min(1, k * M.a / size)); c.drawImage(im, -66, -8, im.width * f / size, im.height * f / size); c.restore();
};

// How one plant branches. Sizes are parts of its height, and every plant is a little different.
const shapes = [];
const shape = k => shapes[k] ||= (() => {
  const r = i => rnd(k * 31.7 + i * 3.3), o = []; let q = 0;
  for (let n = 0; n < 7; n++) {
    const f = n / 6, u = .42 + .53 * f ** .9, many = n < 2 ? 3 : n < 6 ? 2 : 1;
    for (let j = 0; j < many; j++) {
      const B = { u: u + (j - 1) * .008, s: (j + n + k) % 2 ? 1 : -1, L: (.215 - .165 * f) * (j === 2 ? .5 : j ? .72 + .25 * r(q++) : .9 + .3 * r(q++)), up: .3 + .5 * r(q++), fall: .05 + .34 * r(q++), h: [] };
      B.h.push({ t: 1, z: .92 + .2 * r(q++), k: q % 2, p: r(q++) * 6 });
      if (n < 5 && j < 2) B.h.push({ t: .6, z: .8 + .16 * r(q++), k: (q + 1) % 3, p: r(q++) * 6 });
      o.push(B);
    }
  }
  return o;
})();

// The whole plant. x, y: its foot. h: full height. b: lean of the top. k: which plant.
// g: how grown it is, from 0 (nothing) to 1 (full). ripe: 0 young colour, 1 ripe colour. t: seconds, for the wind.
const LEAVES = [[.03, .16, 1], [.11, .26, -1], [.21, .33, 1], [.32, .33, -1], [.44, .22, 1]];
const oat = (c, x, y, h, b, k, { g = 1, ripe = 1, from = 'green', to = 'gold', t = 0, P = null, key = '' } = {}) => {
  if (g <= .004 || h < 20) return [];
  const A = P || PAL[from], B1 = P || PAL[to], col = n => ripe >= 1 ? B1[n] : ripe <= 0 ? A[n] : mix(A[n], B1[n], ripe);
  const rise = lim(g / .92) ** 1.1, H = h * (.02 + .98 * rise), lean = b * rise * rise;
  const cx = x + lean * .1, cy = y - H * .62, tx = x + lean, ty = y - H;
  const at = u => { const v = 1 - u; return [x * v * v + 2 * v * u * cx + u * u * tx, y * v * v + 2 * v * u * cy + u * u * ty]; };
  c.lineCap = 'round'; c.lineJoin = 'round';
  // Leaves: they shoot straight up first, then bend over as they get longer.
  LEAVES.forEach(([u0, l, s0], i) => {
    const q = out(seg(g, .02 + i * .085, .36 + i * .11)); if (!q) return;
    const [px, py] = at(Math.min(u0 * h / H, .96)), s = k % 2 ? s0 : -s0, L = h * l * (.85 + .3 * rnd(k * 7 + i)) * q, w = h * .0078 * (.45 + .55 * q), g1 = b * .25 * q + Math.sin(t * 1.1 + k + i) * L * .025, bend = q * q;
    const ax = px + s * L * lerp(.08, .2, bend) + g1 * .4, ay = py - L * lerp(.6, .82, bend), ex = px + s * L * lerp(.22, .62 + .3 * rnd(k + i * 5), bend) + g1, ey = py - L * lerp(1, .28 + .3 * rnd(k * 3 + i), bend);
    c.fillStyle = col('f'); c.beginPath(); c.moveTo(px - s, py); c.quadraticCurveTo(ax - s * w, ay - w, ex, ey); c.quadraticCurveTo(ax + s * w * 1.5, ay + w * 2.4, px + s * w * .6, py + w); c.fill();
    c.strokeStyle = col('v'); c.lineWidth = Math.max(.6, h * .0024); c.beginPath(); c.moveTo(px, py); c.quadraticCurveTo(ax + s * w * .2, ay + w * .5, ex, ey); c.stroke();
  });
  // Stem: thick at the foot, thin at the top, with a light side and joints.
  const w0 = h * .0066 * (.6 + .4 * rise), L = [], R = [];
  for (let i = 0; i <= 12; i++) { const u = i / 12, [px, py] = at(u), w = w0 * (1 - u * .78); L.push([px - w, py]); R.push([px + w, py]); }
  c.fillStyle = col('s'); c.beginPath(); L.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); R.reverse().forEach(p => c.lineTo(...p)); c.fill();
  c.strokeStyle = col('h'); c.lineWidth = w0 * .75; c.beginPath(); c.moveTo(x - w0 * .3, y); c.quadraticCurveTo(cx - w0 * .25, cy, tx, ty); c.stroke();
  c.fillStyle = col('d'); for (const u of [.12, .24, .36]) if (u * h < H * .9) { const [px, py] = at(u * h / H); c.beginPath(); c.ellipse(px, py, w0 * 1.35, w0 * .95, 0, 0, 7); c.fill(); }
  // Branches, then the seed heads that hang from them.
  const pg = seg(g, .46, 1); if (!pg) return [];
  const seeds = [], thin = Math.max(.6, h * .003); c.beginPath();
  shape(k).forEach((B, j) => {
    const q0 = out(seg(pg, j * .028, .5 + j * .028)); if (!q0) return;
    const [px, py] = at(B.u), l = B.L * h * q0, ax = px + B.s * l * .5 + b * .02, ay = py - l * B.up * 1.15, ex = px + B.s * l + b * .06 * q0, ey = py + l * B.fall; c.moveTo(px, py); c.quadraticCurveTo(ax, ay, ex, ey);
    const sz = out(seg(pg, .14 + j * .026, .6 + j * .026));
    for (const S of B.h) { const q = S.t, v = 1 - q, X = px * v * v + 2 * v * q * ax + q * q * ex, Y = py * v * v + 2 * v * q * ay + q * q * ey, d = S.t === 1 ? 0 : h * .022 * q0, a = B.s * .1 * q + b / h * .5 + Math.sin(t * 1.5 + S.p) * .07; if (d) { c.moveTo(X, Y); c.quadraticCurveTo(X + B.s * d * .5, Y, X + B.s * d * .6, Y + d); } if (sz > .02) seeds.push([X + (d ? B.s * d * .6 : 0), Y + d, a, S.z * sz, S.k]); }
  });
  c.strokeStyle = col('s'); c.lineWidth = thin * 1.5; c.stroke(); c.strokeStyle = col('h'); c.lineWidth = thin * .65; c.stroke();
  const top = out(seg(pg, 0, .4)); if (top > .02) seeds.push([tx, ty, b / h * .8 + Math.sin(t * 1.4 + k) * .05, top, 0]);
  const M = c.getTransform(), K = h * .088 / 168, a0 = c.globalAlpha;
  const put = (P, key) => { for (const [X, Y, a, z, v] of seeds) { const s = K * z, C = Math.cos(a) * s, S = Math.sin(-a) * s; c.setTransform(M.a * C, M.d * S, -M.a * S, M.d * C, M.a * X + M.e, M.d * Y + M.f); const [im, f] = near(husk(P, key, v), Math.max(.03, s * M.a)); c.drawImage(im, -66, -8, im.width * f, im.height * f); } c.setTransform(M); };
  if (P) put(P, key); else { if (ripe < 1) put(PAL[from], from); if (ripe > 0) { c.globalAlpha = a0 * ripe; put(PAL[to], to); c.globalAlpha = a0; } }
  return seeds;
};
// Plants far away: one colour, a little soft, drawn once and reused.
const crowds = {};
const crowd = (col, fog) => crowds[col] ||= [0, 1, 2, 3, 4, 5].map(i => {
  const one = canvas(220, 430), cv = canvas(220, 430), c = cv.getContext('2d'), P = tint(col); oat(one.getContext('2d'), 105, 428, 400, (i % 2 ? 1 : -1) * (8 + i * 4), 60 + i, { P, key: 'far' + col });
  if (fog && 'filter' in c) c.filter = `blur(${fog}px)`; c.drawImage(one, 0, 0); return cv;
});
const far = (c, img, x, y, h, lean) => { const M = c.getTransform(), s = h / 400; c.setTransform(M.a * s, 0, -M.a * lean / 400, M.d * s, M.a * x, M.d * y); const [im, f] = near(img, Math.min(1, s * M.a)); c.drawImage(im, -105, -428, im.width * f, im.height * f); c.setTransform(M); };

// The three letters of the logo, each in its own box, plus the leaf on the A.
const part = (d, m) => { const p = new Path2D(); p.addPath(new Path2D(d), new DOMMatrix(m)); return p; };
const LETTERS = [
  { w: 313, p: part('M365 747C452 747 511 802 511 876C511 956 441 1015 347 1015C258 1015 198 960 198 886C198 806 268 747 365 747ZM364 761C304 761 262 818 262 892C262 958 296 1003 345 1003C406 1003 447 946 447 872C447 806 413 761 364 761Z', [1, 0, 0, 1, -198, -747]) },
  { w: 316, p: part('M690 745H708L801 957C815 988 829 1001 853 1002V1012H723V1002C746 1001 755 990 746 968L677 808L595 973C587 990 592 1002 611 1002V1012H537V1002C558 1000 571 988 583 965Z', [1, 0, 0, 1, -537, -745]) },
  { w: 254, p: part('M91 782L323 780L327 857H316C308 815 285 797 236 797L235 985C235 1012 248 1022 276 1023V1034H127V1023C155 1022 167 1012 167 985L168 797C125 797 103 818 96 860H85Z', [1.05, 0, 0, 1.05, -89.25, -819]) },
];
const LEAF = [part('M130 708C143 668 170 632 215 617C258 603 305 613 347 600C325 626 312 656 283 676C250 697 215 694 190 692C165 690 148 696 130 708Z', [1.1166, 0, 0, 1.1362, -70.4, -585.2]), part('M137 700C165 668 200 655 247 640C205 660 165 672 137 700Z', [1.1166, 0, 0, 1.1362, -70.4, -585.2])];
// Where each grain has to land so that together they spell O A T. The row is 935 wide and 268 tall.
const ROW = 1031;
let spots = null;
const letterSpots = () => spots ||= (() => {
  const c = canvas(1, 1).getContext('2d'), o = []; let x0 = 0, n = 0; const st = 10.5;
  LETTERS.forEach((l, i) => { for (let y = 3; y < 268; y += st) for (let x = 3; x < l.w; x += st) { const X = x + (rnd(n++) - .5) * st * .8 + (Math.round(y / st) % 2) * st / 2, Y = y + (rnd(n++) - .5) * st * .8; if (c.isPointInPath(l.p, X, Y, 'evenodd')) o.push([x0 + X, Y]); } x0 += l.w + 74; if (i < 2) for (const [a, b] of [[-46, 246], [-36, 240], [-26, 246], [-48, 256], [-36, 252], [-24, 256], [-42, 262], [-30, 262]]) o.push([x0 + a, b]); });
  return o;
})();
