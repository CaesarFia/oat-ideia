// The film camera. A script says where the mouse goes, what it clicks and what the camera looks at.
// The whole take is worked out once, 60 pictures a second, so that scrolling can play it forwards and backwards.
const CURSOR = `<div class="cur"><svg viewBox="0 0 32 46" width="48" height="69"><path d="M5 6.500 5 35.500 11.900 29.200 16.300 39.600 21.300 37.500 17 27.300 26.400 26.900Z" fill="#0c1724" opacity=".16" stroke="#0c1724" stroke-width="5" stroke-linejoin="round"/><path d="M3 2.500 3 31.500 9.900 25.200 14.300 35.600 19.300 33.500 15 23.300 24.400 22.900Z" fill="#141d27" stroke="#fff" stroke-width="2.300" stroke-linejoin="round"/></svg></div>`;
const jerk = q => q * q * q * (10 + q * (6 * q - 15));

const rig = ({ plane, script, draw }) => {
  let S = null, N = 0, total = 1, acts = {}, marks = [], clicks = [], hovers = [], V = {}, cur, rips = [], lastHot = new Map();
  // Where something is on the flat screen, before the camera moves. fx, fy: which part of it. dy: how far its page has scrolled.
  const at = (sel, fx = .5, fy = .5, dy = 0) => {
    const e = typeof sel === 'string' ? plane.querySelector(sel) : sel; let x = e.offsetWidth * fx, y = e.offsetHeight * fy + dy;
    for (let n = e; n && n !== plane; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } return [x, y];
  };
  const build = view => {
    V = view; cur = plane.querySelector('.cur'); rips.forEach(r => r.remove()); rips = []; acts = {}; marks = []; clicks = []; hovers = []; lastHot = new Map();
    let t = 0; const keys = [], cams = []; let pos = [1520, 1010];
    const r = {
      at, V, get t() { return t; }, start: p => { pos = p; },
      go(p, d = .8, bend = .1) { const from = pos; keys.push({ a: t, b: t + d, f: q => { const e = jerk(q), dx = p[0] - from[0], dy = p[1] - from[1], k = Math.sin(Math.PI * e) * bend; return [from[0] + dx * e - dy * k, from[1] + dy * e + dx * k]; } }); pos = p; t += d; },
      trace(f, d) { keys.push({ a: t, b: t + d, f }); pos = f(1); t += d; },
      click() { clicks.push({ t, p: pos }); t += .3; },
      tap(sel, d = .8, { fx = .5, fy = .56, dy = 0, bend = .1, rest = .12 } = {}) { r.go(at(sel, fx, fy, dy), d, bend); const a = t - .16; t += rest; const c = t; r.click(); hovers.push({ sel, a, c, b: t + .12 }); },
      hover(sel, a, b) { hovers.push({ sel, a, c: 1e9, b }); },
      wait(d) { t += d; }, act(n, d = .5, late = 0) { acts[n] = [t + late, t + late + d]; }, mark() { marks.push(t); }, cam(c) { cams.push({ t, ...(V.fit ? V.fit(c) : c) }); },
    };
    script(r); total = t; N = Math.ceil(total * 60) + 1; S = new Float32Array(N * 9);
    // The camera is on a soft spring: it wants to be where the script says, and leans into its own movement.
    let ki = 0, ci = 0, c = [1520, 1010], w = { x: 720, y: 450, z: 1, w: 0, rx: 0, ry: 0, rz: 0, k: 11, kt: 9, p: [720, 450] }, s = null, vx = 0, vy = 0, vz = 0, v1 = 0, v2 = 0, v3 = 0, speed = 0; if (keys.length) c = keys[0].f(0);
    const dt = 1 / 60;
    for (let i = 0; i < N; i++) {
      const T = i * dt; while (ci < cams.length && cams[ci].t <= T + 1e-6) Object.assign(w, cams[ci++]);
      while (ki < keys.length - 1 && T > keys[ki].b) ki++; const k = keys[ki], old = c; if (k && T >= k.a) c = k.f(Math.min(1, (T - k.a) / (k.b - k.a)));
      let X = lerp(w.p[0], c[0], w.w), Y = lerp(w.p[1], c[1], w.w); const Z = Math.log(w.z), K = w.k, C = 2 * Math.sqrt(K);
      // On a phone the picture is small: stay on the screen, and never let a click happen outside it.
      if (V.tight && w.z >= 1 && !w.raw && w.p[0] < 1460) { const u = V.F * (s ? Math.exp(s.z) : w.z), hw = V.W / 2 / u, hh = (V.y0 - 68) / 2 / u, keep = (v, h, size) => h * 2 >= size ? size / 2 : lim(v, h - 34 / u, size - h + 34 / u); if (clicks.some(q => T > q.t - .85 && T < q.t + .35)) { X = lim(X, c[0] - hw * .66, c[0] + hw * .78); Y = lim(Y, c[1] - hh * .7, c[1] + hh * .8); } X = keep(X, hw, V.w0); Y = keep(Y, hh, V.h0); } s ||= { x: X, y: Y, z: Z, rx: w.rx, ry: w.ry, rz: w.rz };
      for (let n = 0; n < 2; n++) { const h = dt / 2; vx += (K * (X - s.x) - C * vx) * h; s.x += vx * h; vy += (K * (Y - s.y) - C * vy) * h; s.y += vy * h; const kz = K * .8, cz = 2 * Math.sqrt(kz); vz += (kz * (Z - s.z) - cz * vz) * h; s.z += vz * h; }
      const zz = Math.exp(s.z), tx = w.rx + lim(-vy * zz * .0042, -7, 7), ty = w.ry + lim(vx * zz * .0048, -11, 11), tz = w.rz + lim(vx * zz * .0009, -1.6, 1.6), kr = w.kt, cr = 2 * Math.sqrt(kr);
      v1 += (kr * (tx - s.rx) - cr * v1) * dt; s.rx += v1 * dt; v2 += (kr * (ty - s.ry) - cr * v2) * dt; s.ry += v2 * dt; v3 += (kr * (tz - s.rz) - cr * v3) * dt; s.rz += v3 * dt;
      speed += (lim((c[0] - old[0]) * .5, -16, 16) - speed) * .22; S.set([c[0], c[1], s.x, s.y, s.z, s.rx, s.ry, s.rz, speed], i * 9);
    }
    if (cur) for (let i = 0; i < 2; i++) { const e = document.createElement('div'); e.className = 'rip'; cur.before(e); rips.push(e); }
  };
  const a = (n, T) => { const k = acts[n]; return k ? lim((T - k[0]) / (k[1] - k[0])) : 0; };
  const v = new Float32Array(9);
  // q: how far through the take, 0 to 1.
  const show = (q, t, still) => {
    const T = q * total, f = Math.min(N - 1.001, T * 60), i = Math.floor(f), m = f - i; for (let n = 0; n < 9; n++) v[n] = lerp(S[i * 9 + n], S[(i + 1) * 9 + n], m);
    const z = Math.exp(v[4]), s = V.F * z, tilt = still ? 0 : 1; const turn = `rotateX(${(v[5] * tilt + (V.my || 0)).toFixed(3)}deg) rotateY(${(v[6] * tilt + (V.mx || 0)).toFixed(3)}deg) rotateZ(${(v[7] * tilt).toFixed(3)}deg)`;
    plane.style.transform = `translate(${V.cx}px,${V.cy}px) perspective(${V.P}px) ${turn} scale3d(${s.toFixed(5)},${s.toFixed(5)},${s.toFixed(5)}) translate(${(-v[2]).toFixed(2)}px,${(-v[3]).toFixed(2)}px)`;
    // Seen from behind, the screen is hidden here by hand. Safari would show it mirrored.
    const q0 = Math.PI / 180, front = Math.cos((v[5] * tilt + (V.my || 0)) * q0) * Math.cos((v[6] * tilt + (V.mx || 0)) * q0) > 0 ? '' : 'hidden'; if (plane.style.visibility !== front) plane.style.visibility = front;
    const cam = { W: V.W, H: V.H, P: V.P, cx: V.cx, cy: V.cy, x: v[2], y: v[3], z: 0, s, rx: v[5] * tilt + (V.my || 0), ry: v[6] * tilt + (V.mx || 0), rz: v[7] * tilt };
    if (cur) {
      const k = Math.min(1.5, .92 / s ** .62), last = clicks.findLast(c => c.t <= T + .09), since = last ? T - last.t : 9, dip = since < .3 ? 1 - .2 * Math.sin(Math.PI * lim((since + .09) / .39)) : 1;
      cur.style.opacity = lim(Math.min(v[0] + 30, 1452 - v[0], 912 - v[1]) / 24).toFixed(2); cur.style.transform = `translate(${v[0].toFixed(1)}px,${v[1].toFixed(1)}px) scale(${(k * dip).toFixed(3)}) rotate(${v[8].toFixed(2)}deg)`;
      rips.forEach((e, n) => { const u = last ? (since - n * .1) / .7 : 2; if (u <= 0 || u >= 1) { e.style.opacity = 0; return; } e.style.opacity = ((1 - u) ** 1.4).toFixed(3); e.style.transform = `translate(${last.p[0]}px,${last.p[1]}px) scale(${(out(u) * (n ? 1.5 : 1) * k).toFixed(3)})`; });
      const now = new Map(); for (const h of hovers) if (T >= h.a && T <= h.b) now.set(h.sel, T >= h.c - .06 && T <= h.c + .2 ? 'hov dn' : 'hov');
      for (const [sel, c] of lastHot) if (now.get(sel) !== c) plane.querySelector(sel)?.classList.remove('hov', 'dn'); for (const [sel, c] of now) if (lastHot.get(sel) !== c) plane.querySelector(sel)?.classList.add(...c.split(' ')); lastHot = now;
    }
    draw?.(T, n => a(n, T), { x: v[0], y: v[1], z, s, camx: v[2], camy: v[3], t });
    // Does the screen cover everything behind it? Then the land doesn't need painting.
    return { cam, z, s, x: v[2], covers: s * v[2] > V.cx + 60 && s * (V.w0 - v[2]) > V.W - V.cx + 60 && s * v[3] > V.cy + 40 && s * (V.h0 - v[3]) > V.y0 - V.cy + 40 };
  };
  // Which part of the story is on, and how far through it: 2.5 means halfway through the third part.
  const part = q => { const T = q * total; let i = marks.findLastIndex(m => m <= T); if (i < 0) return -1 + T / (marks[0] || 1); const b = marks[i + 1] ?? total; return i + lim((T - marks[i]) / (b - marks[i])); };
  return { build, show, part, get total() { return total; }, get marks() { return marks; } };
};
