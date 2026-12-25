// A simpler, flat painting of the field. Only used when the computer can't draw the 3D one.
const flatField = cv => {
const c = cv.getContext('2d', { alpha: false }); let W = 0, H = 0, D = 1, grass, plants = [], stars = [];
const FAR = ['#7f97ac', '#5d7891'], FARG = ['#d9b979', '#b08a3f'], SOIL = '#1c2937';
const land = () => {
  D = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = Math.round(W * D); cv.height = Math.round(H * D);
  const big = W >= 900, n = Math.max(6, Math.round(W / (big ? 96 : 58)));
  plants = Array.from({ length: n }, (_, i) => ({ x: (i + .5 + (rnd(i + 3) - .5) * .7) / n, h: (big ? .4 : .36) + .22 * rnd(i * 3 + 1), k: i + 2, b: .46 + .3 * rnd(i * 7 + 2), lean: (rnd(i + 9) - .5) * .16 })).sort((a, b) => a.h < b.h ? 1 : -1);
  plants.push({ x: big ? .68 : .5, h: big ? .66 : .6, k: 1, b: 0, lean: .07, main: 1 });
  grass = canvas(W * D, 60 * D); const g = grass.getContext('2d'); g.scale(D, D); g.fillStyle = SOIL; g.beginPath();
  for (let i = 0; i < W / 4.2; i++) { const x = i * 4.2 + rnd(i) * 5, h = 8 + 34 * rnd(i * 1.7) ** 2, l = (rnd(i * 2.3) - .5) * 20; g.moveTo(x - 2, 60); g.quadraticCurveTo(x + l * .2, 60 - h * .6, x + l, 60 - h); g.quadraticCurveTo(x + l * .3 + 2, 60 - h * .5, x + 3, 60); } g.fill();
  stars = Array.from({ length: 90 }, (_, i) => [rnd(i * 5) * W, rnd(i * 9 + 1) * H * .7, .5 + rnd(i) * 1.1]);
};
const SKY = {
  dawn: ['#1b2939', '#61788f'], early: ['#29435f', '#8fabc1'], day: ['#3d6791', '#c3d7e4'], eight: ['#4c6787', '#f0d3ab'], nine: ['#3c6a98', '#cadce8'], ten: ['#34679a', '#bbd5e6'], noon: ['#2d6199', '#a7cae1'], five: ['#43547a', '#edb469'], night: ['#16212e', '#2b3c52'],
  mist: ['#426a92', '#eaddc4'], gold: ['#3b587b', '#f0c680'], dusk: ['#1c2c42', '#c98f45'],
};
// One picture of the field. o: a sky, b sky, m mix, G growth, ripe, stars, sun
const paint = (o, t) => {
  c.setTransform(D, 0, 0, D, 0, 0); c.globalAlpha = 1;
  const A = SKY[o.a], B = SKY[o.b || o.a], top = mix(A[0], B[0], o.m || 0), bot = mix(A[1], B[1], o.m || 0), y0 = H * (.9 + (o.lift || 0));
  const sky = c.createLinearGradient(0, 0, 0, Math.min(H, y0)); sky.addColorStop(0, top); sky.addColorStop(.42, mix(top, bot, .14)); sky.addColorStop(1, bot); c.fillStyle = sky; c.fillRect(0, 0, W, H);
  if (o.stars > .01) { c.fillStyle = '#fff'; stars.forEach(([x, y, r], i) => { c.globalAlpha = o.stars * (.35 + .35 * Math.sin(t * 1.3 + i)); c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }); c.globalAlpha = 1; }
  if (o.sun) { const [x, y, a] = o.sun, r = W >= 900 ? 58 : 27; c.globalAlpha = a; const h = c.createRadialGradient(x, y, r * .8, x, y, r * 3.4); h.addColorStop(0, '#ffe9b066'); h.addColorStop(1, '#ffe9b000'); c.fillStyle = h; c.fillRect(x - r * 4, y - r * 4, r * 8, r * 8); c.fillStyle = '#ffe7a8'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.globalAlpha = 1; }
  const blow = (x, p) => Math.sin(t * .8 - x * .004 + p * .35) * .6 + Math.sin(t * 1.9 - x * .012 + p) * .22;
  const row = seg(o.G, .5, .74);
  if (row > 0) [0, 1].forEach(r => { const gap = [19, 24][r], h0 = [.25, .24][r] * (.55 + .45 * row); [[FAR[r], 1 - o.ripe], [FARG[r], o.ripe]].forEach(([col, al]) => { if (al < .01) return; c.globalAlpha = al * row * (r ? .75 : .6); const im = crowd(col, r ? .9 : 1.8); for (let n = -2; n * gap < W + 60; n++) { const x = n * gap + rnd(n + r * 50) * gap * 1.3, h = H * h0 * (.72 + rnd(n * 3 + r) * .55); far(c, im[Math.abs(n * 5 + r) % 6], x, y0 + h * .1, h, blow(x, rnd(n) * 6) * h * .12); } }); c.globalAlpha = 1; });
  const seeds = [];
  for (const p of plants) { const g = p.main ? o.G : lim((o.G - p.b) / (1 - p.b)) ** .8, h = H * p.h, x = W * p.x; if (o.only && !p.main) continue; const s = oat(c, x, y0 + 4, h, h * p.lean + blow(x, p.k * 1.7) * h * .07 * lim(g * 2), p.k, { g, ripe: o.ripe, t }); if (o.keep) seeds.push(...s); }
  c.fillStyle = SOIL; if (y0 < H) c.fillRect(0, y0, W, H - y0 + 1); c.drawImage(grass, 0, y0 - 58, W, 60);
  return seeds;
};

return { land, paint };
};
