{
// Scrolling runs everything on this page. The only things to click are the language and a few links.
const $ = i => document.getElementById(i), all = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)'), small = matchMedia('(max-width:760px)'); let phone = small.matches;

// ---- Words ----
let lang = 'pt'; try { lang = localStorage.getItem('oat-show-lang') === 'en' ? 'en' : 'pt'; } catch {}
const w = k => WORDS[k][lang], T = o => o[lang];
// A word between *stars* gets a gold line drawn under it.
const mark = t => esc(t).replace(/\*(.+?)\*/g, '<span class="mk">$1<svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 8C18 3 38 2 54 5S84 9 98 4"/></svg></span>');

// ---- Pieces that repeat ----
const at = (n, html, tag = 'div', cls = '') => `<${tag} class="${cls}" data-at="${n}">${html}</${tag}>`;
const field = 'assets/green-oat-field.jpg';
const people = ['Lúcia Barbosa', 'Rafael Oliveira', 'Marcos Carvalho'];
const v = k => esc(WORDS.v[lang][k]);
const other = () => lang === 'pt' ? 'en' : 'pt', scr = k => esc(WORDS.scr[lang][k]);
// A little mouse that travels to something and clicks it. from and to are spots on the picture; a and b say when.
const mouse = (from, to, a, b) => `<div class="mouse" data-path="${[...from, ...to]}" data-when="${a},${b}">${CURSOR.replace('class="cur"', 'class="cur on"')}<i class="ring"></i></div>`;
const pics = () => [
  `<img class="shot" src="${field}" alt=""><h4><span data-out=".6">${esc(w('site'))}</span><span data-at=".62">${esc(WORDS.site[other()])}</span></h4><div class="tog"><i data-slide="0,66,.58"></i><b>${lang === 'pt' ? 'PT' : 'EN'}</b><b>${lang === 'pt' ? 'EN' : 'PT'}</b></div>` + mouse([330, 540], [462, 536], .28, .56),
  at(.6, v('hi'), 'div', 'msg r" style="right:34px;top:120px') + `<div class="big1" data-hit=".54">${ico('wa')}WhatsApp</div>` + mouse([110, 150], [330, 412], .25, .54),
  `<div class="cal">${Array.from({ length: 12 }, (_, i) => `<i data-on="${.36 + i * .04}">${new Date(2027, i, 1).toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-US', { month: 'short' }).replace('.', '')}</i>`).join('')}</div>`,
  `<div class="rows">${people.map((n, i) => at(.3 + i * .09, `${mono(n, ['', 'b', 'c'][i])}${n}<small>${['9:00', '9:45', '10:30'][i]}</small>`, 'div', i === 1 ? 'one' : '')).join('')}</div>` + mouse([430, 540], [330, 306], .42, .64),
  `<div class="cnt"><div>${HUSK()}${HUSK('on')}</div><b>${v('left')}</b></div>`,
  `<div class="bars3">${[.2, .3, .38, .5, .6, .72, .86, 1].map((b, i) => `<i data-up="${b}" data-k="${i}"><b></b><b></b><b></b></i>`).join('')}</div><div class="get" data-hit=".74">${ico('down')}${scr('down')}</div>` + mouse([120, 470], [462, 66], .48, .74),
  `<div class="msg gh2">${v('due')}</div><div class="msg gh1">${v('due')}</div>` + at(.35, v('due'), 'div', 'msg" style="left:40px;top:262px'),
  `<i class="moon"></i>` + at(.3, v('ask'), 'div', 'msg" style="left:34px;top:196px') + at(.52, v('ans'), 'div', 'msg r" style="right:34px;bottom:120px'),
  `<div class="rows"><div class="from">eClinicalWorks</div>${people.map((n, i) => at(.34 + i * .11, `${mono(n, ['b', 'c', ''][i])}${n}<small>eCW ${20418 + i * 37}</small>`)).join('')}</div>`,
];
// Card colour, text colour, picture colour
const COL = [['#ffffff', '#141d27', '#5b86bd'], ['#cfdce7', '#141d27', '#8aa6bf'], ['#d8b250', '#141d27', '#e9cf8d'], ['#22344a', '#fff', '#6d8dab'], ['#f4ede0', '#141d27', '#dcc48a'], ['#ffffff', '#141d27', '#22344a'], ['#8fa9c0', '#141d27', '#e9e2d5'], ['#3d5570', '#fff', '#16263b'], ['#eadfc8', '#141d27', '#8aa6bf']];

const link = (u, t, cls = '') => `<a class="src ${cls}" href="${u}" target="_blank" rel="noopener">${esc(t)}${ico('up')}</a>`;
const cell = t => esc(t).replace(/\[(.+?)\]\((https:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
const table = ([head, ...rows]) => `<div class="tbl"><table><thead><tr>${head.map(t => `<th scope="col">${esc(t)}</th>`).join('')}</tr></thead><tbody>${rows.map(([a, b]) => `<tr><th scope="row">${esc(a)}</th><td>${cell(b)}</td></tr>`).join('')}</tbody></table></div>`;
const build = () => {
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'; document.title = w('title');
  all('[data-w]').forEach(e => e.textContent = w(e.dataset.w)); all('[data-m]').forEach(e => e.innerHTML = mark(w(e.dataset.m))); if (phone) $('switch').textContent = w('switchp'); $('lang').lang = $('switch').lang = lang === 'pt' ? 'en' : 'pt-BR';
  $('facts').innerHTML = WORDS.facts.map(f => `<li><h3>${esc(T(f)[0])}</h3><p>${esc(T(f)[1])}</p></li>`).join('');
  $('guesses').innerHTML = WORDS.guesses.map(g => `<li>${HUSK('h')}<div><h3>${esc(T(g)[0])}</h3><p>${esc(T(g)[1])}</p></div></li>`).join('');
  all('.whose').forEach((e, i) => e.textContent = w('whose')[i]); $('was').textContent = w('turn')[0]; $('now').innerHTML = mark(w('turn')[1]);
  $('says').innerHTML = WORDS.steps.map(s => `<div><h3>${esc(T(s)[0])}</h3><p>${esc(T(s)[1])}</p></div>`).join('');
  $('beats').innerHTML = WORDS.beats.map(b => `<div><b class="t">${T(b)[0]}</b><h3>${esc(T(b)[1])}</h3><p>${esc(T(b)[2])}</p></div>`).join('');
  $('lines').innerHTML = WORDS.lines.map(l => `<li><b>${esc(T(l)[0])}</b><p>${esc(T(l)[1])}</p></li>`).join(''); $('paperl').innerHTML = link('https://www.flsenate.gov/Laws/Statutes/2026/624.27', w('paperl'));
  $('laws').innerHTML = WORDS.laws.map(({ g, r }) => `<div class="grp"><div class="gh"><h3>${esc(T(g)[0])}</h3><p>${esc(T(g)[1])}</p></div><div class="rs">${r.map(q => { const [t, asks, plan, who] = T(q); return `<article class="rule"><div class="rt"><h4>${esc(t)}</h4><p class="who4">${esc(w('who4'))}: ${link(q.u, who)}</p></div><div><h5>${esc(w('asks4'))}</h5><p>${esc(asks)}</p></div>${q.table ? table(q.table[lang]) : ''}<div class="mine"><h5>${ico('check')}${esc(w('plan4'))}</h5><p>${esc(plan)}</p></div></article>`; }).join('')}</div></div>`).join('');
  $('nevers').innerHTML = w('nevers').map(t => `<li>${ico('x')}${esc(t)}</li>`).join('');
  $('payers').innerHTML = WORDS.payers.map(p => { const [tag, ...rows] = T(p); return `<article><div class="cap"><h3>${esc(p.n)}</h3><p>${esc(tag)}</p></div>${rows.map((t, i) => `<div class="${['good', 'bad', '', '', ''][i]}"><h4>${i < 2 ? ico(i ? 'minus' : 'plus') : ''}${esc(w('payrows')[i])}</h4><p>${esc(t)}</p></div>`).join('')}${link(p.u, new URL(p.u).hostname.replace('www.', ''))}</article>`; }).join('');
  $('paypick').innerHTML = `<h3>${esc(w('paypick')[0])}</h3><p>${esc(w('paypick')[1])}</p>`;
  $('homes').innerHTML = WORDS.homes.map(h => `<div class="home"><div class="hh"><h3>${esc(T(h)[0])}</h3><p>${esc(T(h)[1])}</p></div>${h.l.map(q => { const [cost, good, bad] = T(q); return `<article class="hr${q.top ? ' top' : ''}"><div><h4>${esc(q.n)}</h4><p class="ct1">${esc(cost)}</p>${q.top ? `<b class="first">${ico('check')}${esc(w('hostpick'))}</b>` : ''}</div><div><h5>${ico('plus')}${esc(w('hosth')[0])}</h5><p>${esc(good)}</p></div><div><h5>${ico('minus')}${esc(w('hosth')[1])}</h5><p>${esc(bad)}</p></div></article>`; }).join('')}</div>`).join('');
  $('onlys').innerHTML = WORDS.onlys.map(o => `<li><h3>${esc(T(o)[0])}</h3><p>${esc(T(o)[1])}</p></li>`).join(''); $('handsl').innerHTML = w('handsl').map(t => `<li>${ico('x')}${esc(t)}</li>`).join('');
  const P = pics();
  $('signs').innerHTML = WORDS.ideas.map((d, i) => { const [t, does, takes, cost] = T(d), [c, tx, p] = COL[i]; return `<article class="idea${tx === '#fff' ? ' dk' : ''}" style="--c:${c};--t:${tx};--p:${p}"><div class="pic" aria-hidden="true">${P[i]}</div><div class="tx"><h3>${esc(t)}</h3><p>${esc(does)}</p><dl><div><dt>${esc(w('need'))}</dt><dd>${esc(takes)}</dd></div><div><dt>${esc(w('cost'))}</dt><dd>${esc(cost)}</dd></div></dl><p class="ft">${esc(w('when')[d.when])}</p></div></article>`; }).join('');
  $('stops').innerHTML = WORDS.stops.map(s => { const [wh, t, get, give] = T(s); return `<div><div><p class="w">${esc(wh)}</p><h3>${esc(t)}</h3></div><dl><div><dt>${esc(w('get'))}</dt><dd>${esc(get)}</dd></div><div><dt>${esc(w('give'))}</dt><dd>${esc(give)}</dd></div></dl></div>`; }).join('');
  const L = w('lanes'); $('lanes').innerHTML = L.d.map((t, i) => `<b class="d" style="grid-column:${i + 2}">${esc(t)}</b>`).join('') + `<span class="r2">${esc(L.me)}</span><i class="b1">${esc(L.b[0])}</i><i class="b2">${esc(L.b[1])}</i><i class="b3">${esc(L.b[2])}</i><span class="r3">${esc(L.you)}</span><i class="b4">${esc(L.y[0])}</i><i class="b5">${esc(L.open)}</i>`;
  $('topics').innerHTML = WORDS.topics.map(t => `<li><h3>${esc(T(t)[0])}</h3><p>${esc(T(t)[1])}</p></li>`).join('');
  $('form').hidden = !LINKS.form; $('formsoon').hidden = !!LINKS.form; if (LINKS.form) $('form').href = LINKS.form;
  all('.addr').forEach(e => { e.textContent = LINKS.email; e.href = 'mailto:' + LINKS.email + '?subject=' + encodeURIComponent('O.A.T Health Clinic: ' + w('byes').toLowerCase()); });
  for (const k of ['count', 'ask']) $(k + 's').innerHTML = w(k + 's').map(t => `<li>${HUSK()}<span>${esc(t)}</span></li>`).join('');
  R = {}; for (const [k, s] of Object.entries({ says: '#says>div', beats: '#beats>div', lines: '#lines li', ideas: '.idea', stops: '#stops>div', facts: '#facts li', mk: 'main>section:not(#turn) .mk path', rise: '.solid>h2,.solid>.big,#guesses li,.rule,#never,#payers article,#paypick,.hh,.hr,#onlys li,#hands,#topics li,#deal>div,.night .side,.note' })) R[k] = all(s);
  if (W) shoot(); measure();
};
let R = {};

$('lang').addEventListener('click', () => {
  const el = R.now, off = el ? (scrollY - el.y) / el.h : 0; lang = lang === 'pt' ? 'en' : 'pt'; try { localStorage.setItem('oat-show-lang', lang); } catch {} build();
  if (el) { const n = box.find(x => x.id === el.id); scrollTo({ top: n.y + off * n.h, behavior: 'instant' }); } kick();
});

// ---- The world. field3d.js draws it in 3D; flat.js is the plain version for computers that can't. ----
// If the 3D picture has crashed twice already, use the plain one.
let lost = 0; try { lost = +sessionStorage.getItem('oat-lost') || 0; } catch {}
const deep = $('deep'), g3 = (() => { try { return lost > 1 ? null : field3d(deep); } catch (e) { console.warn(e); return null; } })(), flat = g3 ? null : flatField($('world')); $(g3 ? 'world' : 'deep').remove();
let W = 0, H = 0, best = phone ? 1.75 : 1.5;
const light = (zen, hor, gnd, sunC, sun, more = {}) => ({ zen: lin(zen), hor: lin(hor), gnd: lin(gnd), sunC, sun, stars: 0, clouds: .6, light: 1, ...more });
// The light at each moment: top of the sky, horizon, ground, the sun's colour, and where the sun is.
const SKY = {
  dawn: light('#14253d', '#5f7288', '#1d222a', [2.1, 1.25, .68], [.95, -.30, -.5], { stars: 1 }),
  early: light('#33587f', '#d6d3ca', '#2b2e22', [2.6, 1.6, .9], [.7, -.2, -1], { stars: .1 }),
  day: light('#356692', '#d6dfe2', '#30351f', [2.8, 2.05, 1.3], [.6, -.36, -1]),
  eight: light('#37628c', '#eadcc3', '#30331f', [2.9, 1.9, 1.0], [.62, -.26, -1]),
  nine: light('#346692', '#d9e0e0', '#30351f', [2.8, 2.05, 1.3], [.45, -.42, -1]),
  ten: light('#326592', '#cfdce3', '#2f3620', [2.7, 2.15, 1.5], [.2, -.6, -1]),
  noon: light('#306490', '#cadae3', '#2f3822', [2.7, 2.25, 1.6], [-.15, -.8, -.9]),
  five: light('#2f5788', '#f0c78d', '#352c20', [3.0, 1.6, .68], [-.55, -.2, -1], { clouds: .8 }),
  night: light('#0d1a2d', '#30465f', '#0d131b', [.30, .38, .52], [-.6, -.6, -.7], { stars: 1, clouds: .3, light: 1.2 }),
  gold: light('#3a668f', '#f0dcb5', '#3a3020', [3.0, 1.85, .9], [-.5, -.24, -1], { clouds: .7 }),
  harvest: light('#3a648c', '#f2d6a6', '#3a3020', [3.0, 1.8, .85], [.50, -.27, -1], { clouds: .7 }),
  dusk: light('#1d3557', '#eba35c', '#2a211b', [2.7, 1.3, .5], [.34, -.035, -1], { stars: .6, clouds: .7 }),
};
const blend = (a, b, m) => { const A = SKY[a], B = SKY[b || a], o = {}; for (const k in A) o[k] = typeof A[k] === 'number' ? lerp(A[k], B[k], m) : mix3(A[k], B[k], m); return o; };
const css3 = L => `translate(${L.cx}px,${L.cy}px) perspective(${L.P}px) rotateX(${L.rx}deg) rotateY(${L.ry}deg) rotateZ(${L.rz}deg) scale3d(${L.s},${L.s},${L.s}) translate3d(${-L.x}px,${-L.y}px,${-L.z}px)`;
const LENS = 1500, eye = o => ({ W, H, P: LENS, cx: W / 2, cy: H / 2, x: 0, y: 0, z: 0, s: 1, rx: 0, ry: 0, rz: 0, ...o });

// ---- What grows where ----
const FLOOR = 1140, PLOT = 2900;
const SIGNS = WORDS.ideas.map((_, i) => ({ x: i % 2 ? -690 : 690, y: 505, z: -i * 2350, turn: i % 2 ? 13 : -13 }));
// The size of one sign. On a phone it stands tall, with the picture above the words.
let CARD, signCss; const setCards = () => { CARD = phone ? { w: 574, h: 1138, y: 240 } : { w: 1120, h: 620, y: 505 }; SIGNS.forEach(g => g.y = CARD.y); signCss = SIGNS.map(g => ` translate3d(${g.x}px,${g.y}px,${g.z}px) rotateY(${g.turn}deg) translate(${-CARD.w / 2}px,${-CARD.h / 2}px)`); }; setCards();
const ripeOats = (n, a = .1, b = .2) => a + b * rnd(n);
const PLANT = {
  // The opening: bare ground, and one plant.
  one: () => g3.plantField({ list: [{ x: 0, z: -16, h: 640, k: 1, b: 0, lean: .3, amt: .05 }], tall: 430, y: 0, clear: () => false, grassBox: [-2200, 1600, -2400, -8], blades: 12000 }),
  // The clearing where the computer stands.
  clearing: () => g3.plantField({ box: [-6200, 7600, -6200, 6200], gap: 325, tall: 1260, y: FLOOR, clear: (x, z) => x > -780 && x < 2460 && z > -520 && z < 5200 || Math.hypot(x - 720, z) < 900, start: (x, z, n) => ripeOats(n), cardBox: [-15000, 16000, -15000, 15000], cardGap: 420, grassBox: [-2200, 3600, -1500, 2400], blades: 9000 }),
  // The long way past nine signs.
  way: () => g3.plantField({ box: [-4600, 4600, -23500, 3400], gap: 335, tall: 1240, y: FLOOR, seed: 9000, clear: (x, z) => Math.abs(x) < 1420 && !SIGNS.some(s => z < s.z - 330 && z > s.z - 1350 && Math.abs(x - s.x) < 560) || Math.hypot(x, z - 3000) < 1500, start: (x, z, n) => ripeOats(n), cardBox: [-13000, 13000, -34000, 6000], cardGap: 520, grassBox: [-1700, 1700, -20500, 1800], blades: 15000 }),
  ...Object.fromEntries([0, 1, 2, 3].map(i => ['plot' + i, () => g3.plantField({ box: [i * PLOT - 700, i * PLOT + 700, -1500, -60], gap: [200, 205, 210, 215][i], tall: 1150, y: FLOOR, seed: 20000 + i * 999, clear: () => false, start: (x, z, n) => ripeOats(n, .02, .1), grassBox: [i * PLOT - PLOT / 2, i * PLOT + PLOT / 2, -2300, 900], blades: 5200 })])),
};
const need = k => g3.sets[k] ||= PLANT[k]();
// The grains that fly up and spell the name: where each one starts and where it lands.
const letters = () => g3.mesh('letters', () => { const K = 2.62, o = [], ends = []; for (const [x, y] of letterSpots()) for (const z of [-1, 0, 1]) ends.push([x, y, z]); const c = canvas(1, 1).getContext('2d'); for (let y = -80; y < 60; y += 9) for (let x = 0; x < 330; x += 9) if (c.isPointInPath(LEAF[0], x, y)) for (const z of [-.5, .5]) ends.push([387 + x + (rnd(x + y) - .5) * 7, y, z]);
  ends.forEach(([x, y, z], i) => o.push(720 + (rnd(i * 1.7) - .5) * 5600, FLOOR - 1000 - 260 * rnd(i * 2.3), -700 - 2600 * rnd(i * 3.1), rnd(i * 5.3), 720 + (x - ROW / 2) * K, (y - 134) * K + NAMEY, z * 40 + (rnd(i * 7.7) - .5) * 30 - 300, 98 + 18 * rnd(i * 9.1))); return g3.many(g3.spike(9, 6, .12), new Float32Array(o), 8); });
const NAMEY = -1050, FIELD0 = { X: -250, Y: -70, Z: 1700, s: .6 }, FIELD1 = { X: 720, Y: -330, Z: 2500, s: .44 };

// ---- Small helpers for moving things ----
const put = (e, o, x = 0, y = 0, extra = '') => { e.style.opacity = o.toFixed(3); e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)${extra}`; e.style.visibility = o <= .002 ? 'hidden' : 'visible'; };
const travel = (root, q) => {
  for (const e of root._out ||= all('[data-out]', root)) e.style.opacity = (1 - seg(q, +e.dataset.out, +e.dataset.out + .08)).toFixed(3);
  for (const e of root._sl ||= all('[data-slide]', root)) { const [a, b, t] = e.dataset.slide.split(',').map(Number); e.style.transform = `translateX(${lerp(a, b, io(seg(q, t, t + .1))).toFixed(1)}px)`; }
  for (const e of root._hit ||= all('[data-hit]', root)) { const t = +e.dataset.hit, d = seg(q, t - .02, t + .02) * (1 - seg(q, t + .02, t + .08)); e.style.transform = `translateZ(${(80 - 46 * d).toFixed(1)}px)`; e.classList.toggle('hit', q > t); }
  for (const e of root._ms ||= all('.mouse', root)) { const [x0, y0, x1, y1] = e._p ||= e.dataset.path.split(',').map(Number), [a, b] = e._w ||= e.dataset.when.split(',').map(Number), m = io(seg(q, a, b - .03)), d = seg(q, b - .02, b + .01) * (1 - seg(q, b + .02, b + .07)), g = seg(q, b, b + .16); e.style.opacity = seg(q, a - .06, a).toFixed(2); e.style.transform = `translate3d(${lerp(x0, x1, m).toFixed(1)}px,${(lerp(y0, y1, m) - Math.sin(m * Math.PI) * 34).toFixed(1)}px,190px) scale(${(1 - .14 * d).toFixed(3)})`; e.lastChild.style.transform = `scale(${(.2 + 1.5 * out(g)).toFixed(3)})`; e.lastChild.style.opacity = g > 0 ? (1 - g).toFixed(3) : 0; }
};
const play = (root, q) => { travel(root, q); for (const e of root._at ||= all('[data-at]', root)) { const a = out(seg(q, +e.dataset.at, +e.dataset.at + .13)); e.style.opacity = a.toFixed(3); e.style.transform = `translateZ(70px) translateY(${((1 - a) * 40).toFixed(1)}px)`; } };
const lead = (e, p, a, b, c0, d) => { const i = out(seg(p, a, b)), o = seg(p, c0, d); put(e, Math.min(i, 1 - o), 0, (1 - i) * 60 - o * 70); };
const [L2, L3, L5, L6, L8] = ['s2', 's3', 's5', 's6', 's8'].map(i => $(i).querySelector('.lead'));

// ---- The two films ----
const SHOTS = { s2: ['ana', anaFilm, 'says', { a: 'early', b: 'day' }], s3: ['clinic', clinicFilm, 'beats', {}] }, film = {};
const PACE = 21; // how much scrolling, in hundredths of the window's height, one second of film takes
// A phone is narrow, so the camera goes in closer than it does on a computer. Wide shots stay wide.
// A shot can also carry its own framing for a phone, as ph.
const closer = c => c.ph ? { raw: 0, ...c, ...c.ph } : c.raw || c.z === undefined ? { raw: 0, ...c } : { raw: 0, ...c, z: c.z < 1 ? 1 - (1 - c.z) * .55 : c.z * lerp(1, 1.5, seg(c.z, 1.03, 1.34)) };
const shoot = () => { for (const [id, [el, make, cap]] of Object.entries(SHOTS)) {
  const plane = $(el), F = make(WORDS, lang), draw = F.build(plane), g = rig({ plane, script: F.script, draw }), low = !phone && H < 480, y0 = Math.round(H - (low ? 88 : Math.max(phone ? 148 : 136, H * .185))), V = { W, H, P: LENS, phone, tight: phone || low, fit: phone && closer, F: phone ? W * .96 / 1440 : low ? W * .5 / 1440 : Math.min(W * .92 / 1440, (y0 - 68 - 14) / 930), cx: W / 2, cy: (68 + y0) / 2, y0, w0: 1440, h0: 900, mx: 0, my: 0 };
  g.build(V); film[id] = { g, V, plane, caps: all(`#${cap}>div`), band: $(id).querySelector('.band'), line: $(id).querySelector('.line'), mark: g.marks.map(m => m / g.total) };
  $(id).style.height = `${Math.round(g.total * PACE + 100)}svh`; const f = film[id]; f.band.style.height = H - y0 + 'px'; f.line.innerHTML = `<svg viewBox="0 0 ${W} 26"><path d="${wavy()}"/><path class="on" pathLength="1" d="${wavy()}"/></svg>` + g.marks.map((_, i) => `<i style="left:${((i + .5) / g.marks.length * 100).toFixed(2)}%"></i>`).join(''); f.on = f.line.querySelector('.on'); f.dots = all('i', f.line);
} };
let solidTop = 0; // how solid the bar at the top is while a film plays
const wavy = () => { let d = 'M0 13'; for (let i = 0; i < W / 40; i++) d += `q10 ${i % 2 ? 7 : -7} 20 0t20 0`; return d; };
const roll = (id, p, t, over) => {
  const f = film[id], { g, V, mark } = f, n = mark.length, first = mark[0], tail = 1 - (id === 's2' ? 3.4 : 1.7) / g.total; V.mx = aim.x * 1.6; V.my = -aim.y * 1.1;
  const r = g.show(p, t, calm.matches), k = g.part(p), b = io(seg(p, first * .72, first)) * (1 - io(seg(p, tail, tail + 1.2 / g.total))); f.r = r; f.b = b;
  f.band.style.transform = `translateY(${((1 - b) * 104).toFixed(2)}%)`; f.plane.classList.toggle('mv', moving); f.on.style.strokeDashoffset = (1 - lim((k + .02) / n)).toFixed(4); f.dots.forEach((e, i) => e.className = k > i + .45 ? 'on' : '');
  f.caps.forEach((e, i) => { const d = k - i, a = i ? out(seg(d, .0, .16)) : out(seg(d, -.05, .1)), o = i < n - 1 ? seg(d, .93, 1) : 0; put(e, Math.min(a, 1 - o), 0, (1 - a) * 40 - o * 30); });
  lead(id === 's2' ? L2 : L3, p, -1, 0, first * .42, first * .74); solidTop = b; return r;
};

// ---- Each scene. dom() moves the words. view() says what the 3D world shows. p goes from 0 to 1 while the scene is held. ----
const K1 = () => H / 900, sideX = () => -.18 * W / K1(), SEEDY = 236, GY = .13;
const ground = p => lerp(lerp(.93, .46, io(seg(p, .16, .42))), GY, io(seg(p, .42, .62)));
let rootMesh = [], rootKey = '';
const opening = (p, over, t) => {
  const k = K1(), gy = ground(p) * H - over, fall = seg(p, .13, .43), e = fall * fall * (3 - 2 * fall), rest = seg(p, .43, .5), y = lerp(phone ? -180 : -470, SEEDY, e), wake = seg(p, .56, .72), size = lerp(phone ? 310 : 700, 124, out(e)), deepY = (H - gy) / k, front = over > 0 ? (.74 * H - gy) / k : lerp(SEEDY - 20, (.74 * H - ground(1) * H) / k, io(seg(p, .62, 1)));
  const sky = blend('dawn', 'early', seg(p, .2, .8)); sky.stars *= 1 - seg(p, .3, .7);
  return { L: eye({ x: sideX(), y: (H / 2 - gy) / k, s: k }), o: { t, sky, floor: 0, cut: 1, fields: [{ set: 'one', G: .34 * out(seg(p, .7, 1)) + .0 }], blur: e < 1 ? lerp(.85, .5, e) : 0, focus: LENS / k,
    grain: { x: lerp(-10, 0, e), y, z: lerp(120, 44, e), size: size * (1 - seg(over, H * .6, H * 1.4) * .0), turn: [Math.sin(t * .4) * .10 * (1 - e) + e * .25 + fall * 5.4 * (1 - rest * 0), t * .32 * (1 - e) + .5 + e * 6.6, -.42 + Math.sin(t * .33) * .07 * (1 - e) + e * .42], glow: wake * (.42 + .1 * Math.sin(t * 1.8)) }, seedling: [0, SEEDY, 250, wake * (.95 + .1 * Math.sin(t * 1.8))],
    soil: { x: sideX(), w: W / k + 900, h: deepY + 700 }, roots: rootMesh.map((m, i) => ({ mesh: m, front: i ? lerp(-1, 330, io(seg(p, .6, .86))) : front })), bloom: .5, edge: 1.15 } };
};
// The camera walks from sign to sign, rests at each one, and glides past it.
const STOPN = 9, walk = p => { const u = seg(p, .075, .945) * (STOPN + .35), i = Math.min(STOPN - 1, Math.floor(u)); return { u, i, m: io(seg(u - i, .5, 1)), hold: seg(u - i, 0, .5) }; };
const signScale = () => phone ? Math.min(W * .88 / CARD.w, (H - 68 - 62) / CARD.h) : Math.min(W * .765 / 1120, (H - 68 - 112) / 660), stand = (i, h) => { const g = SIGNS[i], k = i % 2 ? 1 : -1; return { x: g.x + k * 26, y: g.y - 6 / signScale(), z: g.z, ry: -g.turn * .7 + (h - .5) * 9 * k, s: signScale() * (1 + .03 * h), rx: lerp(1.6, -1.2, h), rz: 0 }; };
// The same camera, told by where it stands instead of what it looks at.
const turnBack = ({ rx = 0, ry = 0, rz = 0, s }) => { const q = Math.PI / 180, [a, b, g] = [rx * q, ry * q, rz * q], k = LENS / s; return [(-Math.cos(a) * Math.sin(b) * Math.cos(g) + Math.sin(a) * Math.sin(g)) * k, (Math.cos(a) * Math.sin(b) * Math.sin(g) + Math.sin(a) * Math.cos(g)) * k, Math.cos(a) * Math.cos(b) * k]; };
const footing = q => { const d = turnBack(q); return { X: q.x + d[0], Y: q.y + d[1], Z: q.z + d[2], rx: q.rx || 0, ry: q.ry || 0, rz: q.rz || 0, s: q.s }; };
const from = (q, more) => { const d = turnBack(q); return eye({ x: q.X - d[0], y: q.Y - d[1], z: q.Z - d[2], s: q.s, rx: q.rx || 0, ry: q.ry || 0, rz: q.rz || 0, ...more }); };
const mixAll = (a, b, e) => { const o = {}; for (const k in a) o[k] = lerp(a[k], b[k] ?? 0, e); return o; };
const signY = () => phone ? (68 + H) / 2 : (68 + H - 84) / 2;
const flight = p => {
  const F = signScale(), { i, m, hold } = walk(p), start = { x: 0, y: 40, z: 3400, ry: 0, s: F * .62, rx: 5, rz: 0 }, a0 = io(seg(p, .012, .075)); let q;
  const go = (a, b, e, arc) => { const o = mixAll(a, b, e), h = Math.sin(Math.PI * e); o.s *= 1 - .24 * h * arc; o.y -= 90 * h * arc; o.rz = (b.x > a.x ? -1 : 1) * 2.6 * h * arc; o.rx -= 2 * h * arc; return o; };
  const up = io(seg(p, .94, 1)), sway = (o, k) => { o.ry += aim.x * 2.2 * k; o.rx += (-aim.y * 1.4 + (calm.matches ? 0 : Math.sin(performance.now() / 2600) * .12)) * k; return o; };
  if (up > 0) return from(sway(mixAll(footing(stand(8, 1)), { ...SKYWARD, Z: SIGNS[8].z + 1500, s: F }, up), 1 - up), { cy: lerp(signY(), H / 2, up) });
  q = a0 < 1 ? go(start, stand(0, 0), a0, .3) : i < STOPN - 1 ? go(stand(i, hold), stand(i + 1, 0), m, 1) : stand(i, hold);
  return eye({ ...sway(q, 1), cy: signY() });
};
// Looking up at nothing but sky. The flight ends here and the next scene starts here, so the join can't be seen.
const SKYWARD = { X: 0, Y: -700, Z: 0, rx: 31, ry: 0, rz: 0, s: .6 };
const signSolids = () => g3.mesh('signs' + CARD.w, () => { const board = g3.vao(g3.slab(CARD.w + 24, CARD.h + 24, 46, 30, 8)), leg = g3.vao(g3.slab(26, 700, 13, 26, 6)); return SIGNS.flatMap((g, i) => { const r = g.turn * Math.PI / 180, on = (x, z) => [g.x + x * Math.cos(r) + z * Math.sin(r), g.z - x * Math.sin(r) + z * Math.cos(r)], c = lin(COL[i][0]).map(v => v * .8), [a, b] = on(-CARD.w * .34, -34), [d, e] = on(CARD.w * .34, -34), [bx, bz] = on(0, -3); return [{ mesh: board, m: g3.spin(bx, g.y, bz, 1, [0, r, 0], [0, 0, 0]), tint: [...c, 1], glassy: [.10, 40] }, { mesh: leg, m: g3.spin(a, 795, b, 1, [0, r, 0], [0, 0, 0]) }, { mesh: leg, m: g3.spin(d, 795, e, 1, [0, r, 0], [0, 0, 0]) }]; }); });
// The computer, with the small QR sign beside it.
const frontDesk = () => g3.mesh('desk', () => { const O = [0, 0, 0], sand = lin('#e9dcc0'); return [...g3.computer(), { mesh: g3.vao(g3.slab(DESK.w + 26, DESK.h + 26, 46, 26, 7)), m: g3.spin(DESK.x, DESK.y, -4, 1, O, O), tint: [...sand.map(v => v * .9), 1], glassy: [.10, 60] }, { mesh: g3.vao(g3.slab(34, 460, 17, 26, 6)), m: g3.spin(DESK.x, 930, -34, 1, O, O) }, { mesh: g3.vao(g3.slab(340, 250, 60, 16, 5)), m: g3.spin(DESK.x, FLOOR - 12, -34, 1, [Math.PI / 2, 0, 0], O) }]; });
let fly = null;
const plots = p => { const u = seg(p, .1, .97) * 4, i = Math.min(3, Math.floor(u)); return { u, i, x: i + (i < 3 ? io(seg(u - i, .66, 1)) : 0) }; };

const scenes = {
  s1: { dom(p) { const h = seg(p, .08, .2); put($('hero'), 1 - h, 0, -h * 90); $('hint').style.opacity = 1 - seg(p, .03, .08); lead($('told'), p, .56, .68, 2, 3); }, view: (p, over, t) => opening(p, over, t), flat: p => ({ a: 'dawn', b: 'early', m: seg(p, .3, 1), G: .5 * seg(p, .3, 1), ripe: 0, stars: 1 - p, only: 1 }) },
  roots: { dom() {}, view: (p, over, t, b) => opening(1, H + sy - b.y, t), flat: () => ({ a: 'early', G: .54, ripe: 0, lift: -.9 }) },
  s2: { dom(p, t, over) { roll('s2', p, t, over); }, view(p, over, t) { const f = film.s2; if (f.r.covers && f.b > .98) return null; return { L: { ...f.r.cam, cy: f.r.cam.cy - over }, o: { t, sky: blend('early', 'day', seg(p, .02, .5)), fields: [{ set: 'clearing', G: lerp(.66, .80, p), ripe: 0 }], floor: FLOOR, blur: 1, focus: LENS / f.r.cam.s, solids: frontDesk(), shadow: [720, 0, 760, 1], part: [600, 1700], haze: .00003 } }; }, flat: p => ({ a: 'early', b: 'day', m: seg(p, 0, .4), G: lerp(.6, .7, p), ripe: 0 }) },
  s3: { dom(p, t, over) { roll('s3', p, t, over); }, view(p, over, t) {
    const f = film.s3; if (f.r.covers && f.b > .98) return null; const S = ['day', 'eight', 'eight', 'nine', 'ten', 'noon', 'five', 'night'], k = f.g.part(p), end = seg(p, f.mark[5] + (1 - f.mark[5]) * .55, .985), u = k < 0 ? k + 1 : k < 5 ? k + 1 : 6 + end, i = Math.min(6, Math.floor(u)), sky = blend(S[i], S[i + 1], io(seg(u - i, k < 0 ? 0 : .35, 1)));
    return { L: { ...f.r.cam, cy: f.r.cam.cy - over }, o: { t, sky, fields: [{ set: 'clearing', G: lerp(.80, .94, p), ripe: .16 * p }], floor: FLOOR, blur: 1, focus: LENS / f.r.cam.s, solids: g3.computer(), shadow: [720, 0, 760, 1 - end * .7], part: [600, 1700], haze: .00003, lamp: [720, 640, 420, 900], lampC: [.5, .62, .8].map(v => v * end * 1.3) } }; }, flat: p => ({ a: ['eight', 'eight', 'nine', 'ten', 'noon', 'five'][Math.min(5, Math.floor(p * 6))], G: lerp(.7, .8, p), ripe: 0 }) },
  s5: { dom(p) {
    lead(L5, p, -1, 0, .018, .05); const c = flight(p), L = lens(c), base = css3(c), { u } = walk(p); fly = L;
    R.ideas.forEach((e, i) => { const g = SIGNS[i], q = L.see([g.x, g.y, g.z]), o = q.d < 380 ? 0 : (1 - seg(q.d, 5200, 7600)) * seg(q.d, 380, 760), far = i && !phone && q.d > 2300 ? lerp(0, 5, seg(q.d, 2300, 4200)) : 0; if (e._far !== far) e.style.filter = far ? `blur(${far.toFixed(1)}px)` : ''; e._far = far; if (o <= .01) { if (e._on !== 0) { e._on = 0; e.style.visibility = 'hidden'; } return; } e._on = 1; e.style.visibility = 'visible'; e.style.opacity = o.toFixed(3); e.style.zIndex = 20 - i; e.style.transform = base + signCss[i]; const live = calm.matches ? 1 : i ? seg(u, i - .30, i + .36) : seg(p, .045, .1); play(e, live); (e._dots ||= all('[data-on]', e)).forEach(x => x.classList.toggle('on', live > +x.dataset.on)); (e._up ||= all('[data-up]', e)).forEach(x => x.style.transform = `scaleY(${(x.dataset.up * out(seg(live, .3 + x.dataset.k * .04, .7 + x.dataset.k * .04))).toFixed(3)})`); });
  }, view(p, over, t) { const { u, i, m } = walk(p), a = SIGNS[i], b = SIGNS[Math.min(8, i + 1)], n = m > .5 ? b : a; return { L: fly, o: { t, sky: blend('day', 'gold', p), fields: [{ set: 'way', G: lerp(.94, 1, p), ripe: lerp(.18, .85, p) }], floor: FLOOR, blur: 1.05, focus: LENS / fly.s, solids: signSolids(), shadow: [n.x, n.z, 600, .9 * Math.abs(1 - 2 * m)], open: [1200, 30000, .001], haze: .00005 } }; }, flat: p => ({ a: 'mist', G: lerp(.8, .95, p), ripe: .5 * p }) },
  s6: { dom(p) { lead(L6, p, -1, 0, .055, .1); const { u } = plots(p); R.stops.forEach((e, i) => { const k = u - i, a = i ? out(seg(k, -.12, .1)) : out(seg(p, .09, .15)), b = i < 3 ? seg(k, .68, .84) : 0, o = Math.min(a, 1 - b); put(e, o); e.firstChild.style.transform = `translateX(${((1 - a) * 130 - b * 170).toFixed(1)}px)`; e.lastChild.style.transform = `translateX(${((1 - a) * 260 - b * 90).toFixed(1)}px)`; }); const la = out(seg(p, .1, .17)), at = Math.min(3, Math.floor(u + .12)); put($('lanes'), la, 0, (1 - la) * 60); if ($('lanes').dataset.i !== String(at)) $('lanes').dataset.i = at; },
    view(p, over, t) { const { u, x } = plots(p), tip = 1 - io(seg(p, .012, .115)), s = H * .5 / 900, AGE = [[.0, .2, 0], [.2, .52, 0], [.5, .84, .02], [.8, 1, 1]], fields = AGE.map(([a, b, r], i) => { const q = io(seg(u, i - .45, i + .42)); return { set: 'plot' + i, G: Math.max(.004, lerp(a, b, i ? q : io(seg(p, .02, .22)))), ripe: r * q }; }).filter((f, i) => Math.abs(i - x) < 1.6);
      const S = s * 1.16, at = footing({ x: x * PLOT - .225 * W / S, y: 660, z: -380, s: S, rx: 3 - aim.y * 1.2, ry: -7 + aim.x * 2 + 5 * (seg(u - Math.floor(Math.min(u, 3.999)), 0, .66) - .5), rz: Math.sin(io(seg(u % 1, .66, 1)) * Math.PI) * -1.6 * (u < 3 ? 1 : 0) });
      return { L: from(tip > 0 ? mixAll(at, { ...SKYWARD, X: at.X, s: S }, tip) : at), o: { t, sky: tip > 0 ? blend('gold', 'day', 1 - tip) : blend('day', 'harvest', io(u / 4)), fields, floor: FLOOR, blur: .8, focus: LENS / S, open: [1200, 30000, .001] } }; }, flat: p => ({ a: 'mist', G: lerp(.1, 1, p), ripe: p }) },
  s8: { dom(p) { lead(L8, p, -1, 0, 2, 3); }, view: (p, over, t) => ({ L: from({ ...mixAll(FIELD0, FIELD1, io(p)), ry: lerp(-15, 0, io(p)) + aim.x * 2, rx: lerp(2.5, -1.5, io(p)) - aim.y * 1.2 }), o: { t, sky: blend('harvest', 'dusk', .3 * p), fields: [{ set: 'clearing', G: 1, ripe: 1 }], floor: FLOOR, blur: 1.1, focus: lerp(2300, 4400, p), part: [500, 1500] } }), flat: p => ({ a: 'mist', b: 'gold', m: p, G: 1, ripe: .5 + .5 * p }) },
  s9: { dom(p) { const a = out(seg(p, .7, .86)); put($('bye'), a, 0, (1 - a) * 60); const n = out(seg(p, .6, .76)); put($('clinicname'), n, 0, (1 - n) * 40); }, view(p, over, t) { const s = Math.min(W * .84 / 2702, H * .27 / 702), up = io(seg(p, .02, .5)), name = footing({ x: 720, y: NAMEY + (H * .5 - H * .33) / s, z: -300, s, rx: -aim.y * 3, ry: aim.x * 9 - 8 + 16 * seg(p, .4, 1) }); return { L: from(mixAll({ ...FIELD1, rx: -1.5 - aim.y * 1.2, ry: aim.x * 2 }, name, up), { cy: H / 2 - over }), o: { t, sky: blend('harvest', 'dusk', .3 + .7 * io(seg(p, 0, .5))), fields: [{ set: 'clearing', G: 1, ripe: 1 }], floor: FLOOR, blur: lerp(1.1, .7, up), focus: lerp(4400, LENS / s, up), part: W < 800 ? [4500, 9500] : [500, 1500], fly: p > .03 ? { go: seg(p, .05, .68), mesh: letters() } : null, bloom: .42 } }; }, flat: p => ({ a: 'gold', b: 'dusk', m: p, G: 1, ripe: 1 }) },
};

// ---- Things on the plain sections that follow the scroll ----
// The roots run from the grain, under the ground, to each thing she told me.
const roots = () => {
  const b = $('roots'), w = b.clientWidth, h = b.clientHeight; if (!w || !g3) return; const k = K1(), X = x => (x - .68 * w) / k, y1 = (H - GY * H) / k, Y = y => y1 + y / k, x1 = R.facts[0].querySelector('h3').offsetLeft + $('facts').offsetLeft, x = x1 - 120, rows = R.facts.map(l => $('facts').offsetTop + l.offsetTop + Math.min(30, l.querySelector('h3').clientHeight / 2)), key = [w, h, H, ...rows].join(); if (key === rootKey) return; rootKey = key;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'path'), along = (d, n, z) => { svg.setAttribute('d', d); const L = svg.getTotalLength(); return Array.from({ length: n + 1 }, (_, i) => { const q = svg.getPointAtLength(L * i / n); return [q.x, q.y, z(i / n)]; }); };
  const P = rows.map(Y), U = X(x), end = P[P.length - 1]; let d = `M0 ${SEEDY + 20}C-14 ${SEEDY + 190} 46 ${y1 - 160} 8 ${y1 - 10}C-30 ${y1 + 120} ${U + 60} ${P[0] - 210} ${U} ${P[0]}`; P.slice(1).forEach((y, i) => { const m = i % 2 ? 1 : -1; d += `C${U + 30 * m} ${lerp(P[i], y, .3)} ${U - 34 * m} ${lerp(P[i], y, .7)} ${U} ${y}`; }); d += `C${U + 14} ${end + 60} ${U - 22} ${end + 160} ${U + 6} ${end + 300}`;
  const parts = [], add = (pts, r0, r1, kind, from) => { let clock = from, top = -1e9; const m = g3.tubeAlong(pts, f => 1, kind > .5 ? 5 : 10), rows2 = pts.length, sides = m.p.length / 3 / rows2, u4 = []; pts.forEach((q, i) => { const f = i / (rows2 - 1), r = lerp(r0, r1, f); if (from === undefined) clock = top = Math.max(top, q[1]); else if (i) clock += Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1]) * .7; for (let j = 0; j < sides; j++) { const o = (i * sides + j) * 3; m.p[o] = q[0]; m.p[o + 1] = q[1]; m.p[o + 2] = q[2]; u4.push(r, clock, kind, 0); } }); m.u4 = u4; parts.push(m); };
  const main = along(d, 260, f => 26 + 12 * Math.sin(f * 21)); add(main, 13, 5, 0); rows.forEach((_, i) => add(along(`M${U} ${P[i] - 26}C${U + 6} ${P[i]} ${U + 20} ${P[i]} ${X(x1 - 16)} ${P[i]}`, 26, f => 24 - 8 * f), 7.5, 2, 0, P[i] - 26));
  for (let i = 0; i < 90; i++) { const q = main[Math.min(259, 8 + Math.floor(i * 2.75))], s = i % 2 ? 1 : -1, l = (60 + 170 * rnd(i * 3.3)) * (q[1] > y1 && q[0] > U + 70 ? .4 : 1) /* short where the root runs above the words */, a = .4 + .9 * rnd(i * 5.1); add(along(`M${q[0]} ${q[1]}q${s * l * .4} ${l * .12} ${s * l * .62 * a} ${l * .5}t${s * l * .3} ${l * .55}`, 14, f => q[2] - 6 - 14 * f), 2.6 + 1.6 * rnd(i), .5, .75, q[1] + 26); }
  rootMesh.forEach(m => g3.free(m)); const all1 = g3.join(...parts), shoot2 = (() => { const n = parts.length; add(along(`M0 ${SEEDY - 40}C10 ${SEEDY - 110} -8 60 0 -6`, 30, () => 30), 8, 5, .35, 0); return parts[n]; })();
  rootMesh = [g3.vao(all1, parts.slice(0, -1).flatMap(m => m.u4)), g3.vao(shoot2, shoot2.u4)];
};
const plain = () => {
  const vh = innerHeight, b = $('roots').getBoundingClientRect();
  if (b.top < vh && b.bottom > 0) { const y = vh * .74 - b.top; R.facts.forEach(l => { const a = out(seg(y, $('facts').offsetTop + l.offsetTop - 10, $('facts').offsetTop + l.offsetTop + 150)); put(l, a, (1 - a) * 50); }); }
  for (const e of R.rise) { const r = e.getBoundingClientRect(); if (r.top > vh + 80 || r.bottom < -80) continue; const a = calm.matches ? 1 : out(seg(vh - r.top, 0, vh * .3)); e.style.opacity = (.05 + .95 * a).toFixed(3); e.style.transform = a > .999 ? '' : `perspective(1300px) translateY(${((1 - a) * 70).toFixed(1)}px) rotateX(${((1 - a) * -26).toFixed(2)}deg)`; }
  // From Ana's side to hers: the light half slides over the blue one, then the line is drawn under "your".
  const tn = $('turn').getBoundingClientRect(); if (tn.top < vh && tn.bottom > 0) { const p = lim(-tn.top / Math.max(1, tn.height - vh)), q = io(seg(p, .16, .58)), up = out(seg(vh - tn.top, vh * .2, vh * .9)); $('mineside').style.clipPath = `inset(0 0 0 ${(100 - q * 100).toFixed(2)}%)`; $('was').style.transform = `translateX(${(-q * W * .3).toFixed(1)}px) translateY(${((1 - up) * 90).toFixed(1)}px)`; $('now').style.transform = `translateX(${((1 - q) * W * .22).toFixed(1)}px)`; $('now').querySelector('path').style.strokeDashoffset = (1.02 * (1 - seg(p, .56, .76))).toFixed(3); }
  for (const e of R.mk) { const r = e.ownerSVGElement.getBoundingClientRect(); if (r.top < vh * 1.1 && r.bottom > -20) e.style.strokeDashoffset = (calm.matches ? 0 : 1.02 * (1 - io(seg(vh * .86 - r.top, 0, vh * .3)))).toFixed(3); }
  const pp = $('paper'), pr = pp.parentElement.getBoundingClientRect(); if (pr.top < vh && pr.bottom > 0) { const q = calm.matches ? 1 : io(seg(vh - pr.top, 0, vh * .95)); pp.style.transform = `perspective(1700px) translateY(${((1 - q) * 120).toFixed(1)}px) rotateX(${((1 - q) * 48).toFixed(2)}deg) rotateY(${(-11 * (1 - q) + aim.x * 2.4).toFixed(2)}deg) rotateZ(${lerp(5, -1.1, q).toFixed(2)}deg)`; R.lines.forEach(l => { const r = l.getBoundingClientRect(), a = seg(vh * .86 - r.top, 0, vh * .22); l.firstChild.style.clipPath = `inset(-10% ${(100 - a * 100).toFixed(1)}% -10% 0)`; l.lastChild.style.opacity = seg(a, .6, 1).toFixed(3); }); all('.signs path').forEach((e, i) => { const r = e.ownerSVGElement.getBoundingClientRect(); e.style.strokeDashoffset = 1.02 * (1 - seg(vh * .92 - r.top, i * vh * .08, vh * .2 + i * vh * .08)); }); }
};
// A row of oats at the foot of each half of the turn, blue on Ana's side and gold on hers.
const BLUE = tint('#4d6a86');
const rows2 = () => { for (const [id, P, key] of [['was', BLUE, 'blue'], ['now', OCHRE, 'ochre']]) { const cv = $(id).parentElement.querySelector('canvas'), h = Math.round(H * .5), c = pen(cv, W, h, 1.5); c.clearRect(0, 0, W, h); const n = Math.round(W / 74); for (let i = -1; i <= n; i++) oat(c, i * 74 + rnd(i + 3) * 40, h + 4, h * (.42 + .5 * rnd(i * 3 + 1)), (rnd(i + 2) - .5) * 70, i + 5, { g: 1, P, key }); } };

// ---- The loop ----
let far0 = 1, box = [], sy = null, raf = 0, last = 0, moved = 0, moving = false, tick = 0; const aim = { x: 0, y: 0, tx: 0, ty: 0 };
const BAR = { s4: '#16212e', get roots() { return phone ? '#1c2937e0' : undefined; } }, LIGHT = { guess: '#f4ede0', turn: 'transparent', pays: '#e3eaf0', hosts: '#ffffff', only: '#f4ede0', s7: '#f4ede0', mail: '#d8b250', deal: '#ffffff' };
const measure = () => { box = all('main>section').map(e => ({ id: e.id, y: e.offsetTop, h: e.offsetHeight })); far0 = Math.max(1, document.documentElement.scrollHeight - innerHeight); if (R.facts?.length && H) roots(); };
const frame = now => {
  cancelAnimationFrame(raf); raf = 0; const dt = Math.min(100, now - last || 16); last = now; const Y = scrollY, vh = innerHeight, sy0 = sy; sy = sy === null || calm.matches || Math.abs(Y - sy) > vh * 3 ? Y : Math.abs(Y - sy) < .4 ? Y : sy + (Y - sy) * (1 - Math.exp(-dt / 95));
  const was = moving; moving = sy !== Y || sy !== sy0; if (moving) moved = now; for (const k of ['x', 'y']) { const d = aim['t' + k] - aim[k]; aim[k] += d * (1 - Math.exp(-dt / 260)); if (Math.abs(d) > .002) moved = Math.max(moved, now - 900); }
  const vis = box.filter(b => b.y < Y + vh && b.y + b.h > Y), t = calm.matches ? 2 : now / 1000; let live = false; solidTop = 0;
  // Two scenes can share the screen for a moment. The one that is arriving sets the 3D view.
  const act = vis.filter(b => scenes[b.id]), top = act[act.length - 1];
  for (const b of act) { const S = scenes[b.id], p = lim((sy - b.y) / Math.max(1, b.h - H)), over = Math.max(0, sy - (b.y + b.h - H)); if (b === top || p < 1 || b.at !== 1) { S.dom(p, t, over); b.at = p; } if (b !== top) continue; live = true;
    if (flat) flat.paint(S.flat(p), t); else if (moving || was || fresh || resized || now - moved < 1600 || tick % 2) { const v = S.view(p, over, t, b); if (v) { v.o.fields?.forEach(f => need(f.set)); if (resized) { size(); resized = false; } /* changing the size wipes the picture, so do it right before drawing */ g3.render(v.L.m ? v.L : lens(v.L), v.o); fresh = false; pace(dt); } } }
  tick++; plain();
  const head = box.find(b => b.y <= Y + 36 && b.y + b.h > Y + 36) || box[0], bar = LIGHT[head.id]; R.now = head; document.body.classList.toggle('light', !!bar); document.body.style.setProperty('--bar', bar || BAR[head.id] || (film[head.id] && solidTop > .02 ? `rgba(22,33,46,${solidTop.toFixed(3)})` : 'transparent'));
  const sw = 1 - (phone ? seg(Y / vh, .04, .13) : seg(Y / vh, .15, .35)); $('switch').style.opacity = sw.toFixed(2); $('switch').style.visibility = sw ? 'visible' : 'hidden';
  $('bar').firstElementChild.style.transform = `scaleX(${lim(sy / far0).toFixed(4)})`;
  if ((moving || live && !calm.matches) && !document.hidden) kick();
};
// If this computer can't keep up, draw the 3D picture a little smaller. If that doesn't help (a phone saving battery, say), go back to the sharp one.
let resized = false, fresh = true, steady = 0, sum = 0, seen = 0, tried = null, fails = 0;
const pace = dt => {
  if (ahead.length) { steady = sum = seen = 0; return; } // still getting ready, so this says nothing about its speed
  if (++steady < 8 || fails > 1) return; sum += dt; if (++seen < 30) return; const avg = sum / seen, low = phone ? 1 : .7; sum = seen = 0;
  if (avg < 24) { tried = null; return; }
  if (best > low) { tried ||= { avg, best }; best = Math.max(low, best - (avg > 40 ? .35 : .2)); } else if (tried) { if (avg > tried.avg * .85) { best = tried.best; fails++; } tried = null; } else return;
  steady = 0; resized = true;
};
const size = () => { if (!g3) return; const k = Math.min(devicePixelRatio || 1, best), w = Math.round(W * k), h = Math.round(H * k); if (deep.width !== w || deep.height !== h) { deep.width = w; deep.height = h; fresh = true; } };
const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
let ow = 0, oh = 0; const resize = () => { const w = document.documentElement.clientWidth, h = (g3 ? deep : $('world')).clientHeight || innerHeight; /* the canvas keeps its height when a phone's address bar hides, so nothing jumps */ if (w !== ow || h !== oh) { ow = W = w; oh = H = h; if (phone !== small.matches) { phone = small.matches; setCards(); $('switch').textContent = WORDS[phone ? 'switchp' : 'switch'][lang]; } flat?.land(); size(); shoot(); rows2(); measure(); } kick(); };
build(); resize();
addEventListener('scroll', kick, { passive: true }); addEventListener('resize', resize); document.addEventListener('visibilitychange', kick); calm.addEventListener('change', kick);
addEventListener('pointermove', e => { if (e.pointerType === 'touch' || calm.matches) return; aim.tx = e.clientX / W - .5; aim.ty = e.clientY / H - .5; kick(); }, { passive: true });
deep.addEventListener?.('webglcontextlost', e => { e.preventDefault(); try { sessionStorage.setItem('oat-lost', lost + 1); } catch {} location.reload(); });
const settle = new ResizeObserver(() => { measure(); kick(); }); settle.observe(document.querySelector('main')); document.fonts?.ready.then(() => { shoot(); measure(); kick(); });
kick();
// Grow the fields ahead of time, one per quiet moment, so scrolling never waits for them.
const idle = window.requestIdleCallback || (f => setTimeout(f, 120)), ahead = g3 ? ['clearing', 'way', 'plot0', 'plot1', 'plot2', 'plot3'].map(k => () => { need(k); g3.render(lens(eye({ s: .4 })), { quiet: 1, t: 0, sky: SKY.day, floor: FLOOR, fields: [{ set: k, G: 1, ripe: .5 }], blur: 1, solids: k === 'way' ? signSolids() : k === 'clearing' ? frontDesk() : [], fly: k === 'plot3' ? { go: 1, mesh: letters() } : null }); fresh = true; frame(performance.now()); }) : ['#7f97ac', '#5d7891', '#d9b979', '#b08a3f'].map((c, i) => () => crowd(c, i % 2 ? .9 : 1.8));
// Let the browser get to know the films and the signs too, so nothing pauses the first time it is seen. They sit on top of the page while it does, so they are kept too faint to see (at 0 the browser would skip them).
const behind = (e, act) => () => new Promise(done => { if (moving || scrollY > H * 2) return done(); e.style.cssText = 'position:fixed;inset:0;opacity:.001;pointer-events:none'; act(); requestAnimationFrame(() => requestAnimationFrame(() => { e.style.cssText = ''; done(); })); });
for (const p of [.12, .24, .36, .44, .5, .57, .66, .74, .8, .88]) ahead.push(behind($('ana').parentElement, () => film.s2.g.show(p, 0, true)));
for (const p of [.08, .2, .25, .3, .42, .5, .66, .8, .93]) ahead.push(behind($('clinic').parentElement, () => film.s3.g.show(p, 0, true)));
for (const p of [.1, .2, .3, .4, .5, .6, .7, .8, .9]) ahead.push(behind($('signs'), () => scenes.s5.dom(p)));
const nextUp = async () => { const f = ahead.shift(); if (f) { await f(); idle(nextUp); } }; setTimeout(() => idle(nextUp), 500);
}
