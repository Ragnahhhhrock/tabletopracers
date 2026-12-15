// Tiny Truck Thunder: isometric off-road racing with tiny monster trucks, ramps, weapons and upgrades.
'use strict';

// ---------- Track data ----------
// Coordinates are top-down world units; rendering projects them isometrically.
// Ramps sit on the road: `at` is the fraction of the lap where they start, `len` is in 12-unit steps.
//   kicker = straight ramp with a drop-off lip, table = up/flat/down, hill = smooth mound, whoops = row of bumps.
const TRACKS = [
  {
    id: 'sandpit', name: 'Sandpit Scramble', room: 'Backyard sandpit', difficulty: 'Beginner', diffColor: '#27ae60', tier: 0,
    w: 1800, h: 1200, width: 170, laps: 3,
    surface: { base: '#e6c98f', alt: '#d8b877', kind: 'sand', edge: '#8a5a2b', floor: '#4f8a3a', floorAlt: '#447a32' },
    road: { color: '#b98d5c', rut: '#9c7448', ramp: '#c49a6c' },
    grip: 6.5, offGrip: 4.5, offDrag: 1.5,
    ai: { speed: 0.80, accuracy: 0.6, aggro: 0.25 },
    points: [[300, 300], [900, 250], [1500, 300], [1620, 600], [1500, 900], [900, 950], [300, 900], [180, 600]],
    ramps: [{ at: 0.09, type: 'kicker', len: 5, h: 34 }, { at: 0.24, type: 'hill', len: 10, h: 30 }, { at: 0.58, type: 'table', len: 14, h: 30 }, { at: 0.72, type: 'kicker', len: 5, h: 38 }],
    patches: [],
    props: [
      { t: 'cyl', x: 900, y: 600, r: 120, h: 60, top: '#e8cc95', side: '#d4b06e', deco: 'castle' },
      { t: 'cyl', x: 560, y: 600, r: 55, h: 85, top: '#c0392b', side: '#e74c3c', inner: '#e6c98f', deco: 'bucket' },
      { t: 'box', x: 1250, y: 600, l: 260, w: 40, h: 10, top: '#3498db', side: '#2471a3', ang: 0.5, deco: 'spade' },
      { t: 'cyl', x: 80, y: 1100, r: 40, h: 80, top: '#f1c40f', side: '#f39c12', deco: 'ball' },
      { t: 'cyl', x: 1720, y: 120, r: 45, h: 90, top: '#9b59b6', side: '#8e44ad', deco: 'ball' },
    ],
  },
  {
    id: 'veggie', name: 'Veggie Patch Bash', room: 'Garden bed', difficulty: 'Intermediate', diffColor: '#f39c12', tier: 1,
    w: 2100, h: 1500, width: 150, laps: 3,
    surface: { base: '#5b3a24', alt: '#4d311e', kind: 'soil', edge: '#3b2414', floor: '#3e7a2c', floorAlt: '#356a26' },
    road: { color: '#9a7650', rut: '#7d5d3c', ramp: '#a98258' },
    grip: 6, offGrip: 3.8, offDrag: 2.2,
    ai: { speed: 0.88, accuracy: 0.72, aggro: 0.45 },
    points: [[300, 300], [1000, 260], [1700, 300], [1850, 700], [1600, 1050], [1100, 950], [700, 1250], [300, 1150], [200, 700]],
    ramps: [{ at: 0.07, type: 'kicker', len: 5, h: 36 }, { at: 0.18, type: 'whoops', len: 16, h: 12 }, { at: 0.418, type: 'hill', len: 10, h: 34 }, { at: 0.53, type: 'kicker', len: 5, h: 38 }, { at: 0.86, type: 'table', len: 14, h: 32 }],
    patches: [{ x: 1350, y: 285, r: 70, k: 'mud' }, { x: 900, y: 1100, r: 80, k: 'mud' }, { x: 230, y: 900, r: 70, k: 'mud' }],
    props: [
      { t: 'cyl', x: 1000, y: 650, r: 90, h: 70, top: '#e67e22', side: '#d35400', deco: 'pumpkin' },
      { t: 'cyl', x: 600, y: 700, r: 55, h: 80, top: '#27ae60', side: '#1e8449', deco: 'can' },
      { t: 'cyl', x: 1450, y: 650, r: 60, h: 70, top: '#5d4037', side: '#a04000', deco: 'plant' },
      { t: 'box', x: 1950, y: 1350, l: 200, w: 60, h: 30, top: '#7f8c8d', side: '#566573', ang: 0.3 },
      { t: 'cyl', x: 1100, y: 1400, r: 50, h: 60, top: '#e67e22', side: '#d35400', deco: 'pumpkin' },
    ],
  },
  {
    id: 'garage', name: 'Cardboard Canyon', room: 'Garage floor', difficulty: 'Advanced', diffColor: '#e74c3c', tier: 2,
    w: 2250, h: 1650, width: 138, laps: 3,
    surface: { base: '#8e9297', alt: '#7f8388', kind: 'concrete', edge: '#4d5054', floor: '#3c3f42', floorAlt: '#34373a' },
    road: { color: '#c9a36a', rut: '#b08a52', ramp: '#d4ae74' },
    grip: 5.6, offGrip: 3.4, offDrag: 1.8,
    ai: { speed: 0.95, accuracy: 0.82, aggro: 0.65 },
    points: [[300, 300], [1200, 250], [2000, 320], [2000, 800], [1500, 850], [1450, 1350], [700, 1400], [300, 1200], [550, 800], [250, 600]],
    ramps: [{ at: 0.06, type: 'kicker', len: 5, h: 40 }, { at: 0.17, type: 'table', len: 14, h: 34 }, { at: 0.416, type: 'whoops', len: 14, h: 12 }, { at: 0.51, type: 'kicker', len: 5, h: 42 }, { at: 0.63, type: 'hill', len: 10, h: 36 }, { at: 0.69, type: 'kicker', len: 5, h: 40 }, { at: 0.81, type: 'kicker', len: 5, h: 38 }],
    patches: [{ x: 1950, y: 560, r: 65, k: 'oil' }, { x: 1050, y: 1390, r: 70, k: 'oil' }, { x: 400, y: 1000, r: 60, k: 'oil' }],
    props: [
      { t: 'box', x: 1100, y: 650, l: 240, w: 120, h: 90, top: '#c0392b', side: '#922b21', ang: 0.1, deco: 'toolbox' },
      { t: 'cyl', x: 1700, y: 580, r: 55, h: 75, top: '#bdc3c7', side: '#2980b9', deco: 'paint' },
      { t: 'cyl', x: 900, y: 1050, r: 50, h: 70, top: '#bdc3c7', side: '#27ae60', deco: 'paint' },
      { t: 'box', x: 2150, y: 1450, l: 200, w: 160, h: 110, top: '#c9a36a', side: '#a9814a', ang: 0, deco: 'carton' },
      { t: 'box', x: 1250, y: 1100, l: 160, w: 90, h: 60, top: '#c9a36a', side: '#a9814a', ang: -0.4, deco: 'carton' },
    ],
  },
  {
    id: 'rockery', name: 'Rockery Rumble', room: 'Rock garden', difficulty: 'Expert', diffColor: '#8e44ad', tier: 3,
    w: 2200, h: 1700, width: 126, laps: 3,
    surface: { base: '#a39e93', alt: '#8f8a80', kind: 'gravel', edge: '#5f5a52', floor: '#3e7a2c', floorAlt: '#356a26' },
    road: { color: '#7a6a55', rut: '#655744', ramp: '#8c7a62' },
    grip: 4.6, offGrip: 2.8, offDrag: 1.9,
    ai: { speed: 1.0, accuracy: 0.9, aggro: 0.85 },
    points: [[300, 300], [1100, 240], [1900, 300], [2000, 800], [1600, 1000], [1900, 1380], [1100, 1460], [800, 1000], [400, 1400], [200, 800]],
    ramps: [{ at: 0.05, type: 'kicker', len: 5, h: 42 }, { at: 0.11, type: 'whoops', len: 14, h: 13 }, { at: 0.18, type: 'kicker', len: 5, h: 40 }, { at: 0.55, type: 'table', len: 14, h: 36 }, { at: 0.59, type: 'kicker', len: 5, h: 44 }, { at: 0.66, type: 'kicker', len: 5, h: 40 }, { at: 0.745, type: 'hill', len: 10, h: 38 }, { at: 0.88, type: 'kicker', len: 5, h: 40 }],
    patches: [{ x: 1980, y: 560, r: 60, k: 'mud' }, { x: 600, y: 1200, r: 65, k: 'mud' }],
    props: [
      { t: 'cyl', x: 1100, y: 700, r: 110, h: 80, top: '#95a5a6', side: '#7f8c8d', deco: 'rock' },
      { t: 'cyl', x: 1500, y: 1250, r: 70, h: 60, top: '#aab7b8', side: '#839192', deco: 'rock' },
      { t: 'cyl', x: 500, y: 650, r: 60, h: 90, top: '#5d4037', side: '#a04000', deco: 'plant' },
      { t: 'cyl', x: 2100, y: 1600, r: 60, h: 50, top: '#95a5a6', side: '#7f8c8d', deco: 'rock' },
      { t: 'cyl', x: 1300, y: 1000, r: 55, h: 100, top: '#e74c3c', side: '#c0392b', deco: 'gnome' },
    ],
  },
];

const RACERS = [
  { name: 'You', num: 1, body: '#e67e22', dark: '#a04000' },
  { name: 'Crusher', num: 4, body: '#3498db', dark: '#1f618d' },
  { name: 'Mudpup', num: 8, body: '#2ecc71', dark: '#1e8449' },
  { name: 'Big Bertha', num: 6, body: '#e84393', dark: '#a0306a' },
];

const CAR_R = 15, G = 760;
const UPGRADES = [
  { id: 'engine', ico: '⚙️', name: 'Engine', desc: 'Higher top speed and faster acceleration' },
  { id: 'tyres', ico: '🛞', name: 'Tyres', desc: 'More grip in corners and less drag off the track' },
  { id: 'susp', ico: '🔩', name: 'Suspension', desc: 'Bigger jumps, softer landings, longer air boosts' },
  { id: 'armour', ico: '🛡️', name: 'Armour plate', desc: 'Less damage from rockets, mines and rams' },
];
const UPG_COST = [150, 300, 500, 800], UPG_MAX = 4, NITRO_COST = 40, NITRO_MAX = 9;
const PRIZES = [400, 250, 150, 50];
const WEAPONS = { rocket: '🚀', oil: '🛢️', mine: '💣' };

// ---------- Save data ----------
const SAVE_KEY = 'tiny-truck-thunder-v1';
let save = { unlocked: 1, best: {}, cash: 0, nitros: 3, upg: { engine: 0, tyres: 0, susp: 0, armour: 0 } };
try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); Object.assign(save, s); save.upg = Object.assign({ engine: 0, tyres: 0, susp: 0, armour: 0 }, s.upg || {}); } catch (e) {}
function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) {} }

// Truck performance from upgrade levels (0-4).
function truckStats(u) {
  return {
    maxSp: 300 + u.engine * 24, accel: 270 + u.engine * 35,
    grip: 1 + u.tyres * 0.12, offDrag: 1 - u.tyres * 0.12,
    launch: 1.15 + u.susp * 0.07, soften: 1 - u.susp * 0.15, airBoost: 0.8 + u.susp * 0.15,
    armour: 1 - u.armour * 0.15,
  };
}

// ---------- Geometry helpers ----------
function catmullRom(points, perSeg) {
  const out = [], n = points.length;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n], p1 = points[i], p2 = points[(i + 1) % n], p3 = points[(i + 2) % n];
    for (let s = 0; s < perSeg; s++) {
      const t = s / perSeg, t2 = t * t, t3 = t2 * t;
      out.push([
        0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      ]);
    }
  }
  return out;
}
function resample(pts, spacing) {
  const out = [pts[0]];
  let acc = 0;
  for (let i = 0; i < pts.length; i++) {
    let a = pts[i]; const b = pts[(i + 1) % pts.length];
    let seg = Math.hypot(b[0] - a[0], b[1] - a[1]);
    while (acc + seg >= spacing) {
      const t = (spacing - acc) / seg;
      a = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      out.push(a);
      seg = Math.hypot(b[0] - a[0], b[1] - a[1]);
      acc = 0;
    }
    acc += seg;
  }
  if (Math.hypot(out[out.length - 1][0] - out[0][0], out[out.length - 1][1] - out[0][1]) < spacing * 0.5) out.pop();
  return out;
}
function angDiff(a, b) { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function wrapIdx(d, N) { if (d > N / 2) d -= N; if (d < -N / 2) d += N; return d; }

function profile(type, u) {
  if (type === 'kicker') return u;
  if (type === 'table') return u < 0.3 ? u / 0.3 : u < 0.7 ? 1 : (1 - u) / 0.3;
  if (type === 'hill') return (1 - Math.cos(2 * Math.PI * u)) / 2;
  if (type === 'whoops') return (1 - Math.cos(2 * Math.PI * 4 * u)) / 2;
  return 0;
}

function buildTrack(def) {
  const center = resample(catmullRom(def.points, 24), 12);
  const N = center.length;
  const dirs = center.map((p, i) => { const q = center[(i + 1) % N]; return Math.atan2(q[1] - p[1], q[0] - p[0]); });
  const props = def.props.filter(pr => {
    const r = pr.t === 'cyl' ? pr.r : Math.hypot(pr.l, pr.w) / 2;
    let min = Infinity;
    for (const c of center) min = Math.min(min, Math.hypot(c[0] - pr.x, c[1] - pr.y));
    const ok = min > def.width / 2 + r * 0.85;
    if (!ok) console.warn('prop overlaps road, removed', def.id, pr);
    return ok;
  });
  const ramps = def.ramps.map(r => ({ ...r, s: Math.round(r.at * N), n: r.len }));
  // Pickups spaced around the lap, kept off the ramps.
  const kinds = ['crate', 'nitro', 'crate', 'cash', 'crate', 'wrench', 'crate', 'cash', 'crate', 'nitro'];
  const pickups = [];
  for (let k = 0; k < kinds.length; k++) {
    let i = Math.round(N * (0.04 + k / kinds.length));
    for (let tries = 0; tries < 40 && ramps.some(r => { const d = wrapIdx(i - r.s, N); return d > -4 && d < r.n + 5; }); tries++) i++;
    i %= N;
    for (const side of (kinds[k] === 'crate' ? [-1, 1] : [k % 2 ? 1 : -1])) {
      const off = side * def.width * 0.24, d = dirs[i];
      pickups.push({ kind: kinds[k], x: center[i][0] - Math.sin(d) * off, y: center[i][1] + Math.cos(d) * off, respawn: 0, spin: Math.random() * 6 });
    }
  }
  const t = { def, center, dirs, N, length: N * 12, props, ramps, pickups };
  t.ground = buildGroundCanvas(t); t.groundCtx = t.ground.getContext('2d');
  return t;
}

// Ground height under a point, using the road index the point is nearest to.
function groundAt(x, y, idx) {
  if (!track.ramps.length) return 0;
  const { center, dirs, N, def } = track, c = center[idx], d = dirs[idx];
  const dx = x - c[0], dy = y - c[1], cs = Math.cos(d), sn = Math.sin(d);
  const lat = -dx * sn + dy * cs;
  if (Math.abs(lat) > def.width / 2 + 1) return 0;
  const s = idx + (dx * cs + dy * sn) / 12;
  for (const r of track.ramps) {
    const t = wrapIdx(s - r.s, N);
    if (t >= 0 && t <= r.n) return r.h * profile(r.type, t / r.n);
  }
  return 0;
}

// ---------- Canvas / projection ----------
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let W = 0, H = 0, DPR = 1, zoom = 1;
function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth; H = window.innerHeight;
  canvas.width = W * DPR; canvas.height = H * DPR;
  zoom = clamp(Math.min(W, H) / 540, 0.6, 1.6);
}
window.addEventListener('resize', resize);
resize();

const cam = { x: 0, y: 0 };
function iso(x, y, z = 0) { return [x - y, (x + y) * 0.5 - z]; }

// ---------- Input ----------
const input = { left: false, right: false };
const keys = {};
window.addEventListener('keydown', e => {
  if (e.repeat) { if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault(); return; }
  keys[e.code] = true;
  if (e.code === 'KeyP' || e.code === 'Escape') togglePause();
  if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'KeyN') useNitro(cars[0]);
  if (e.code === 'Space' || e.code === 'KeyF' || e.code === 'Enter') fireWeapon(cars[0]);
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
});
window.addEventListener('keyup', e => { keys[e.code] = false; });

function bindHold(id, prop) {
  const el = document.getElementById(id);
  const on = e => { e.preventDefault(); input[prop] = true; el.classList.add('on'); };
  const off = e => { e.preventDefault(); input[prop] = false; el.classList.remove('on'); };
  el.addEventListener('pointerdown', on);
  el.addEventListener('pointerup', off);
  el.addEventListener('pointercancel', off);
  el.addEventListener('pointerleave', off);
}
bindHold('btnLeft', 'left');
bindHold('btnRight', 'right');
function bindTap(id, fn) {
  const el = document.getElementById(id);
  el.addEventListener('pointerdown', e => { e.preventDefault(); el.classList.add('on'); fn(); });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) el.addEventListener(ev, () => el.classList.remove('on'));
}
bindTap('btnNitro', () => useNitro(cars[0]));
bindTap('btnFire', () => fireWeapon(cars[0]));

function readControls() {
  const L = input.left || keys.ArrowLeft || keys.KeyA, R = input.right || keys.ArrowRight || keys.KeyD;
  if (L && R) return { steer: 0, throttle: 0, brake: 1 };
  return { steer: (R ? 1 : 0) - (L ? 1 : 0), throttle: 1, brake: 0 };
}

// ---------- Audio: synthesised engine + sound effects ----------
let audio = null;
function initAudio() {
  if (audio) return;
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const master = ac.createGain(); master.gain.value = 0.9; master.connect(ac.destination);
    const noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const loopNoise = (type, freq, q) => {
      const src = ac.createBufferSource(); src.buffer = noise; src.loop = true;
      const f = ac.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
      const g = ac.createGain(); g.gain.value = 0;
      src.connect(f).connect(g).connect(master); src.start();
      return g;
    };
    // Engine: a growly V8-ish pair of oscillators through a low-pass.
    const eGain = ac.createGain(); eGain.gain.value = 0;
    const eFilt = ac.createBiquadFilter(); eFilt.type = 'lowpass'; eFilt.frequency.value = 500;
    const o1 = ac.createOscillator(), o2 = ac.createOscillator();
    o1.type = 'sawtooth'; o2.type = 'square'; o2.detune.value = -18;
    const o2g = ac.createGain(); o2g.gain.value = 0.5;
    o1.connect(eFilt); o2.connect(o2g).connect(eFilt); eFilt.connect(eGain).connect(master);
    o1.start(); o2.start();
    audio = { ac, master, noise, o1, o2, eGain, eFilt, skid: loopNoise('bandpass', 1800, 3), rumble: loopNoise('lowpass', 220, 1), roar: loopNoise('bandpass', 700, 1.5) };
  } catch (e) { audio = null; }
}
function tone(freq, dur = 0.15, type = 'square', vol = 0.1, when = 0, slideTo = 0) {
  if (!audio) return;
  const { ac } = audio, t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(audio.master); o.start(t); o.stop(t + dur + 0.05);
}
function noiseHit(dur, freq, vol, type = 'lowpass') {
  if (!audio) return;
  const { ac } = audio, t = ac.currentTime, src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  src.buffer = audio.noise; f.type = type; f.frequency.value = freq;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(f).connect(g).connect(audio.master); src.start(t, Math.random()); src.stop(t + dur + 0.05);
}
function beep(freq, dur = 0.15) { tone(freq, dur, 'square', 0.1); }
let lastCrash = 0;
const sfx = {
  crash(power) {
    if (!audio || audio.ac.currentTime - lastCrash < 0.12) return;
    lastCrash = audio.ac.currentTime;
    const v = clamp(power / 300, 0.15, 1);
    noiseHit(0.25, 900, 0.35 * v); tone(90, 0.2, 'sine', 0.3 * v, 0, 40);
  },
  bump(power) { if (audio) { noiseHit(0.12, 1200, clamp(power / 400, 0.05, 0.25)); tone(160, 0.08, 'triangle', 0.1); } },
  takeoff() { noiseHit(0.3, 2500, 0.08, 'highpass'); },
  land(power) { const v = clamp(power / 500, 0.2, 1); noiseHit(0.3, 400, 0.4 * v); tone(70, 0.25, 'sine', 0.35 * v, 0, 35); },
  bigAir() { [523, 784, 1047].forEach((n, i) => tone(n, 0.14, 'square', 0.07, i * 0.07)); },
  nitro() { noiseHit(0.7, 1400, 0.25, 'bandpass'); tone(200, 0.6, 'sawtooth', 0.06, 0, 600); },
  pickup() { tone(880, 0.08, 'square', 0.07); tone(1320, 0.12, 'square', 0.07, 0.06); },
  cash() { tone(1568, 0.08, 'square', 0.06); tone(2093, 0.2, 'square', 0.06, 0.07); },
  fire() { noiseHit(0.4, 3000, 0.15, 'bandpass'); tone(600, 0.3, 'sawtooth', 0.05, 0, 150); },
  boom(near) { const v = near ? 1 : 0.4; noiseHit(0.6, 700, 0.5 * v); tone(60, 0.5, 'sine', 0.4 * v, 0, 25); },
  wreck() { tone(400, 0.6, 'sawtooth', 0.08, 0, 60); },
  splat() { noiseHit(0.25, 800, 0.15); },
  lap(final) { (final ? [659, 784, 988, 1319] : [784, 1047]).forEach((n, i) => tone(n, 0.18, 'square', 0.08, i * 0.1)); },
  win() { [523, 659, 784, 1047, 784, 1047].forEach((n, i) => tone(n, i === 5 ? 0.6 : 0.16, 'square', 0.09, i * 0.13)); },
  lose() { [392, 349, 311, 262].forEach((n, i) => tone(n, 0.25, 'triangle', 0.12, i * 0.2)); },
  unlock() { [880, 1175, 1568].forEach((n, i) => tone(n, 0.3, 'sine', 0.12, 1.1 + i * 0.12)); },
  buy() { [660, 990, 1320].forEach((n, i) => tone(n, 0.1, 'square', 0.07, i * 0.06)); },
  click() { tone(660, 0.05, 'square', 0.06); },
};
function engineSound(car, active) {
  if (!audio) return;
  const t = audio.ac.currentTime, speed = car ? Math.hypot(car.vx, car.vy) : 0;
  const rev = car && car.air ? 1.25 : 1;
  audio.o1.frequency.setTargetAtTime((34 + speed * 0.3) * rev, t, 0.08);
  audio.o2.frequency.setTargetAtTime((68 + speed * 0.6) * rev, t, 0.08);
  audio.eFilt.frequency.setTargetAtTime(300 + speed * 2.4, t, 0.1);
  audio.eGain.gain.setTargetAtTime(active ? 0.06 : 0, t, 0.1);
  const skid = active && car && !car.air ? clamp(((car.drift || 0) - 80) / 220, 0, 0.1) : 0;
  audio.skid.gain.setTargetAtTime(skid, t, 0.05);
  const rumble = active && car && !car.air ? clamp(speed / 300, 0, 1) * (car.off ? 0.3 : 0.1) : 0;
  audio.rumble.gain.setTargetAtTime(rumble, t, 0.08);
  audio.roar.gain.setTargetAtTime(active && car && car.nitro > 0 ? 0.12 : 0, t, 0.05);
}
document.addEventListener('pointerdown', e => { if (e.target.closest('button')) sfx.click(); });

// ---------- Race state ----------
let track = null, cars = [], state = 'menu', raceTime = 0, countdown = 0, finishOrder = [], trackIndex = 0;
let lastFrame = 0, particles = [], projectiles = [], hazards = [], popups = [], raceCash = 0;

function nearestIndex(x, y, guess, range) {
  const { center, N } = track;
  let best = guess, bestD = Infinity;
  for (let k = -range; k <= range; k++) {
    const i = (guess + k + N) % N, c = center[i];
    const d = (c[0] - x) ** 2 + (c[1] - y) ** 2;
    if (d < bestD) { bestD = d; best = i; }
  }
  return [best, Math.sqrt(bestD)];
}

function startRace(idx) {
  trackIndex = idx;
  track = buildTrack(TRACKS[idx]);
  const def = track.def, { center, dirs, N } = track;
  cars = RACERS.map((r, i) => {
    const row = Math.floor(i / 2), col = i % 2;
    const ci = (N - 5 - row * 5) % N;
    const dir = dirs[ci], nx = -Math.sin(dir), ny = Math.cos(dir);
    const side = (col === 0 ? -1 : 1) * def.width * 0.22;
    // AI trucks get upgrades that grow with the track tier.
    const lv = Math.min(UPG_MAX, def.tier + (i === 3 ? 1 : 0));
    const upg = i === 0 ? save.upg : { engine: lv, tyres: lv, susp: lv, armour: Math.max(0, lv - 1) };
    return {
      ...r, ai: i !== 0, x: center[ci][0] + nx * side, y: center[ci][1] + ny * side, a: dir,
      vx: 0, vy: 0, z: 0, vz: 0, air: false, airTime: 0, totalAir: 0, sq: 0, idx: ci, lap: 0, half: true, finished: false, finishTime: 0,
      offset: (Math.random() - 0.5) * def.width * 0.35, skill: def.ai.speed * (0.96 + Math.random() * 0.06),
      wobble: Math.random() * 10, off: false, lastSafe: ci, stats: truckStats(upg),
      hp: 100, wreck: 0, nitro: 0, boost: 0, weapon: null, nitros: i === 0 ? save.nitros : 1 + def.tier, spin: 0, aiCool: 2 + Math.random() * 3, wheelRot: 0,
    };
  });
  const p = cars.shift(); const last = cars.pop();
  [p.x, last.x] = [last.x, p.x]; [p.y, last.y] = [last.y, p.y]; [p.idx, last.idx] = [last.idx, p.idx];
  cars.unshift(p); cars.push(last);
  cars.forEach(c => { c.lastSafe = c.idx; });
  cam.x = cars[0].x; cam.y = cars[0].y;
  particles = []; projectiles = []; hazards = []; popups = []; raceCash = 0;
  raceTime = 0; countdown = 3.5; finishOrder = []; state = 'countdown';
  for (const id of ['menu', 'results', 'pause', 'garage']) show(id, false);
  show('hud', true); show('controls', true);
  initAudio();
  if (audio && audio.ac.state === 'suspended') audio.ac.resume();
}

function respawn(car) {
  const i = car.lastSafe, c = track.center[i];
  car.x = c[0]; car.y = c[1]; car.a = track.dirs[i]; car.vx = car.vy = 0; car.z = 0; car.vz = 0; car.air = false; car.idx = i;
}

function popup(text, color = '#fff') { popups.push({ text, color, t: 1.4 }); }

function damage(car, amount, attacker) {
  if (car.wreck > 0 || car.finished) return;
  car.hp -= amount * car.stats.armour;
  car.flash = 0.25;
  if (car.hp <= 0) {
    car.hp = 0; car.wreck = 1.6; car.nitro = 0; car.boost = 0;
    emit(car.x, car.y, car.z + 10, 18, '#f39c12', 200, 220, 0.6, 4);
    emit(car.x, car.y, car.z + 10, 12, '#555', 80, 120, 1.2, 6);
    if (!car.ai) { sfx.wreck(); popup('WRECKED!', '#e74c3c'); }
    if (attacker && !attacker.ai) { addCash(75); popup('TAKEDOWN! +$75', '#f7dc6f'); }
  }
}
function addCash(n) { raceCash += n; }

function useNitro(car) {
  if (!car || state !== 'racing' || car.finished || car.wreck > 0 || car.nitros <= 0 || car.nitro > 0) return;
  car.nitros--; car.nitro = 1.7;
  if (!car.ai) { sfx.nitro(); save.nitros = car.nitros; persist(); }
}

function fireWeapon(car) {
  if (!car || state !== 'racing' || !car.weapon || car.wreck > 0 || car.finished) return;
  const w = car.weapon; car.weapon = null;
  const fx = Math.cos(car.a), fy = Math.sin(car.a);
  if (w === 'rocket') {
    const sp = Math.max(0, car.vx * fx + car.vy * fy) + 560;
    projectiles.push({ owner: car, x: car.x + fx * 22, y: car.y + fy * 22, z: car.z + 16, a: car.a, sp, life: 2.2, idx: car.idx });
    if (!car.ai || dist2(car, cars[0]) < 600 * 600) sfx.fire();
  } else {
    hazards.push({ kind: w, owner: car, x: car.x - fx * 26, y: car.y - fy * 26, r: w === 'oil' ? 46 : 14, life: w === 'oil' ? 14 : 25, age: 0 });
    if (!car.ai) sfx.bump(150);
  }
}
function dist2(a, b) { return (a.x - b.x) ** 2 + (a.y - b.y) ** 2; }

function explode(x, y, z, owner) {
  emit(x, y, z, 26, '#f39c12', 260, 240, 0.55, 4.5);
  emit(x, y, z, 14, '#f7dc6f', 160, 200, 0.4, 3);
  emit(x, y, z, 12, '#4a4a4a', 90, 140, 1.1, 7);
  sfx.boom(Math.hypot(x - cars[0].x, y - cars[0].y) < 500);
  for (const c of cars) {
    const d = Math.hypot(c.x - x, c.y - y);
    if (d > 70 || Math.abs(c.z - z) > 40) continue;
    const f = 1 - d / 70;
    damage(c, 34 * f + 8, owner);
    c.vx *= 0.35; c.vy *= 0.35;
    c.vz = 180 * f + 60; c.air = true; c.airTime = 0; c.blown = true; c.spin = (Math.random() < 0.5 ? -1 : 1) * 7;
    if (!c.ai) popup('BOOM!', '#f39c12');
  }
}

function updateCar(car, dt, ctl) {
  const def = track.def, st = car.stats;
  const [ni, dist] = nearestIndex(car.x, car.y, car.idx, 14);
  const N = track.N;
  if (ni > N * 0.4 && ni < N * 0.6) car.half = true;
  if (car.idx > N * 0.85 && ni < N * 0.15 && car.half) {
    car.lap++; car.half = false;
    if (!car.ai && car.lap > 1 && car.lap <= def.laps) sfx.lap(car.lap === def.laps);
    if (car.lap > def.laps && !car.finished) { car.finished = true; car.finishTime = raceTime; finishOrder.push(car); }
  } else if (car.idx < N * 0.15 && ni > N * 0.85) {
    car.lap--; car.half = true;
  }
  car.idx = ni;
  car.off = dist > def.width / 2;
  if (!car.off && !car.air) car.lastSafe = ni;

  // Surface patches (mud slows, oil slides) and dropped oil slicks.
  let mud = false, oil = false;
  if (!car.air) {
    for (const p of def.patches) if (Math.hypot(car.x - p.x, car.y - p.y) < p.r) { if (p.k === 'mud') mud = true; else oil = true; }
    for (const hz of hazards) if (hz.kind === 'oil' && Math.hypot(car.x - hz.x, car.y - hz.y) < hz.r) { oil = true; if (!car.oiled && hz.owner !== car) { car.spin = (Math.random() < 0.5 ? -1 : 1) * 4; if (!car.ai) popup('OIL SLICK!', '#aaa'); } }
  }
  car.oiled = oil;

  // Timers.
  car.nitro = Math.max(0, car.nitro - dt); car.boost = Math.max(0, car.boost - dt);
  car.sq *= Math.exp(-6 * dt); car.flash = Math.max(0, (car.flash || 0) - dt);
  if (car.spin) { car.a += car.spin * dt; car.spin *= Math.exp(-3 * dt); if (Math.abs(car.spin) < 0.2) car.spin = 0; }
  if (car.wreck > 0) {
    car.wreck -= dt; ctl = { steer: 0, throttle: 0, brake: 1 };
    if (Math.random() < dt * 20) emit(car.x, car.y, car.z + 16, 1, '#3d3d3d', 20, 70, 1, 6);
    if (car.wreck <= 0) { car.wreck = 0; car.hp = 60; }
  }

  const fx = Math.cos(car.a), fy = Math.sin(car.a);
  let fwd = car.vx * fx + car.vy * fy;
  let lat = -car.vx * fy + car.vy * fx;
  let maxSp = st.maxSp * (car.off ? 0.6 : 1) * (mud ? 0.62 : 1) * (car.ai ? car.skill : 1);
  let accel = st.accel;
  if (car.nitro > 0) { maxSp *= 1.45; accel *= 2.4; }
  else if (car.boost > 0) { maxSp *= 1.22; accel *= 1.6; }

  if (!car.air) {
    if (ctl.brake) fwd -= (fwd > 0 ? 520 : accel * 0.5) * dt;
    else if (ctl.throttle) fwd += accel * ctl.throttle * dt * (fwd < maxSp ? 1 : 0);
    if (fwd > maxSp) fwd -= (fwd - maxSp) * Math.min(1, 2.5 * dt);
    if (fwd < -110) fwd = -110;
    const drag = (car.off ? def.offDrag * st.offDrag : 0.3) + (mud ? 2 : 0);
    fwd -= fwd * drag * dt;
  } else fwd -= fwd * 0.05 * dt;

  const steerAmt = clamp(Math.abs(fwd) / 110, 0, 1) * (1 - clamp((Math.abs(fwd) - 260) / 400, 0, 0.35)) * (car.air ? 0.3 : 1);
  car.a += ctl.steer * 2.9 * steerAmt * dt * Math.sign(fwd || 1);

  if (!car.air) {
    const grip = oil ? 0.8 : (car.off ? def.offGrip : def.grip) * st.grip;
    lat *= Math.exp(-grip * dt);
  }
  const nfx = Math.cos(car.a), nfy = Math.sin(car.a);
  car.vx = nfx * fwd - nfy * lat;
  car.vy = nfy * fwd + nfx * lat;
  car.x += car.vx * dt; car.y += car.vy * dt;
  car.drift = car.air ? 0 : Math.abs(lat);
  car.wheelRot += fwd * dt / 8;

  // Vertical: follow the ground, or fly when it drops away faster than gravity.
  const gz = groundAt(car.x, car.y, car.idx);
  if (car.air) {
    car.vz -= G * dt; car.z += car.vz * dt; car.airTime += dt;
    if (car.z <= gz) land(car, gz);
  } else {
    const want = (gz - car.z) / dt;
    if (want < car.vz - G * dt && car.vz > 40) {
      car.air = true; car.airTime = 0; car.vz *= st.launch; car.vz -= G * dt; car.z += car.vz * dt;
      if (!car.ai) sfx.takeoff();
    } else { car.z = gz; car.vz = clamp(want, -400, 260); }
  }

  carEffects(car, dt, mud, oil);

  // Bounce off the edges of the play area.
  if (car.x < 0 || car.x > def.w) { car.vx *= -0.4; car.x = clamp(car.x, 0, def.w); onImpact(car, 80); }
  if (car.y < 0 || car.y > def.h) { car.vy *= -0.4; car.y = clamp(car.y, 0, def.h); onImpact(car, 80); }

  // Props: circle or oriented box, unless the truck flies over them.
  for (const pr of track.props) {
    if (car.z > pr.h - 2) continue;
    if (pr.t === 'cyl') {
      const dx = car.x - pr.x, dy = car.y - pr.y, d = Math.hypot(dx, dy), min = pr.r + CAR_R;
      if (d < min && d > 0) {
        const nx = dx / d, ny = dy / d; car.x = pr.x + nx * min; car.y = pr.y + ny * min;
        const vn = car.vx * nx + car.vy * ny; if (vn < 0) { onImpact(car, -vn); car.vx -= 1.5 * vn * nx; car.vy -= 1.5 * vn * ny; car.vx *= 0.7; car.vy *= 0.7; }
      }
    } else {
      const c = Math.cos(-pr.ang), s = Math.sin(-pr.ang);
      const lx = (car.x - pr.x) * c - (car.y - pr.y) * s, ly = (car.x - pr.x) * s + (car.y - pr.y) * c;
      const hx = pr.l / 2 + CAR_R, hy = pr.w / 2 + CAR_R;
      if (Math.abs(lx) < hx && Math.abs(ly) < hy) {
        const px = hx - Math.abs(lx), py = hy - Math.abs(ly);
        let nlx = 0, nly = 0, push;
        if (px < py) { nlx = Math.sign(lx) || 1; push = px; } else { nly = Math.sign(ly) || 1; push = py; }
        const cr = Math.cos(pr.ang), sr = Math.sin(pr.ang);
        const nx = nlx * cr - nly * sr, ny = nlx * sr + nly * cr;
        car.x += nx * push; car.y += ny * push;
        const vn = car.vx * nx + car.vy * ny; if (vn < 0) { onImpact(car, -vn); car.vx -= 1.5 * vn * nx; car.vy -= 1.5 * vn * ny; car.vx *= 0.7; car.vy *= 0.7; }
      }
    }
  }

  // Pickups.
  for (const pk of track.pickups) {
    if (pk.respawn > 0 || Math.abs(car.z) > 30 || (car.x - pk.x) ** 2 + (car.y - pk.y) ** 2 > 26 * 26) continue;
    collect(car, pk);
  }
  // Mines.
  for (const hz of hazards) {
    if (hz.kind !== 'mine' || hz.dead || (hz.owner === car && hz.age < 1.2) || hz.age < 0.4) continue;
    if (car.z < 20 && Math.hypot(car.x - hz.x, car.y - hz.y) < hz.r + CAR_R) { hz.dead = true; explode(hz.x, hz.y, 4, hz.owner); }
  }
}

function land(car, gz) {
  const impact = -car.vz, st = car.stats, air = car.airTime;
  car.z = gz; car.vz = 0; car.air = false; car.totalAir += air;
  car.sq = clamp(impact / 500, 0.15, 1) * st.soften;
  const fx = Math.cos(car.a), fy = Math.sin(car.a);
  emit(car.x - fx * 8, car.y - fy * 8, gz, Math.round(clamp(impact / 40, 3, 14)), track.def.road.color, 120, 90, 0.6, 3.5);
  if (!car.ai) sfx.land(impact);
  // Hard flat landings cost speed and a little armour; suspension helps.
  const loss = clamp((impact - 380) / 1400, 0, 0.3) * st.soften;
  car.vx *= 1 - loss; car.vy *= 1 - loss;
  if (impact > 520) damage(car, (impact - 520) * 0.04 * st.soften);
  const blown = car.blown; car.blown = false;
  if (air > 0.5 && car.wreck <= 0 && !blown) {
    car.boost = st.airBoost;
    if (!car.ai) {
      sfx.bigAir();
      const bonus = Math.round(air * 20);
      addCash(bonus); popup(air > 0.85 ? `MONSTER AIR! +$${bonus}` : `BIG AIR! +$${bonus}`, '#f7dc6f');
    }
  }
}

function collect(car, pk) {
  const respawn = { crate: 6, nitro: 12, cash: 10, wrench: 12 }[pk.kind];
  if (pk.kind === 'crate') {
    if (car.weapon) return;
    const pool = ['rocket', 'rocket', 'oil', 'mine'];
    car.weapon = pool[Math.floor(Math.random() * pool.length)];
    if (!car.ai) { sfx.pickup(); popup(`${WEAPONS[car.weapon]} ${car.weapon.toUpperCase()}`, '#fff'); }
  } else if (pk.kind === 'nitro') {
    if (car.nitros >= NITRO_MAX) return;
    car.nitros++;
    if (!car.ai) { sfx.pickup(); popup('+1 NITRO', '#ff7b00'); save.nitros = car.nitros; persist(); }
  } else if (pk.kind === 'cash') {
    if (car.ai) return;
    addCash(50); sfx.cash(); popup('+$50', '#2ecc71');
  } else if (pk.kind === 'wrench') {
    if (car.hp >= 100) return;
    car.hp = Math.min(100, car.hp + 40);
    if (!car.ai) { sfx.pickup(); popup('REPAIRED', '#2ecc71'); }
  }
  pk.respawn = respawn;
}

function aiControl(car, dt) {
  const { center, N, def } = track;
  car.wobble += dt;
  const speed = Math.hypot(car.vx, car.vy);
  const look = 4 + Math.floor(speed / 40);
  const ti = (car.idx + look) % N, t = center[ti], dir = track.dirs[ti];
  const err = (1 - def.ai.accuracy) * Math.sin(car.wobble * 1.3) * def.width * 0.4;
  const off = car.offset + err;
  const tx = t[0] - Math.sin(dir) * off, ty = t[1] + Math.cos(dir) * off;
  const want = Math.atan2(ty - car.y, tx - car.x);
  const d = angDiff(car.a, want);
  const far = track.dirs[(car.idx + look + 10) % N];
  const bend = Math.abs(angDiff(track.dirs[car.idx], far));
  const target = car.stats.maxSp * car.skill * (1 - clamp(bend * (0.55 - def.ai.accuracy * 0.2), 0, 0.55));
  const player = cars[0];
  const gap = progress(car) - progress(player);
  const band = clamp(-gap / (track.length * 0.25), -0.08, 0.1);

  // Weapons and nitro, more eagerly on harder tracks.
  car.aiCool -= dt;
  if (state === 'racing' && car.aiCool <= 0 && !car.finished) {
    car.aiCool = 0.5 + Math.random();
    if (car.weapon) {
      const fx = Math.cos(car.a), fy = Math.sin(car.a);
      for (const o of cars) {
        if (o === car) continue;
        const dx = o.x - car.x, dy = o.y - car.y, dd = Math.hypot(dx, dy), along = (dx * fx + dy * fy) / (dd || 1);
        if (car.weapon === 'rocket' && dd < 420 && along > 0.9 && Math.random() < def.ai.aggro) { fireWeapon(car); break; }
        if (car.weapon !== 'rocket' && dd < 260 && along < -0.6 && Math.random() < def.ai.aggro) { fireWeapon(car); break; }
      }
    }
    if (car.nitros > 0 && bend < 0.25 && Math.random() < 0.08 + def.ai.aggro * 0.12) useNitro(car);
  }
  return {
    steer: clamp(d * 3, -1, 1),
    throttle: speed < target * (1 + band) ? 1 : 0,
    brake: speed > target * 1.15 + 30 ? 1 : 0,
  };
}

function updateProjectiles(dt) {
  for (const p of projectiles) {
    p.life -= dt;
    // Gentle homing toward the nearest truck in front.
    let best = null, bd = 380;
    for (const c of cars) {
      if (c === p.owner) continue;
      const dx = c.x - p.x, dy = c.y - p.y, d = Math.hypot(dx, dy);
      if (d < bd && Math.abs(angDiff(p.a, Math.atan2(dy, dx))) < 0.8) { bd = d; best = c; }
    }
    if (best) p.a += clamp(angDiff(p.a, Math.atan2(best.y - p.y, best.x - p.x)), -2.6 * dt, 2.6 * dt);
    p.x += Math.cos(p.a) * p.sp * dt; p.y += Math.sin(p.a) * p.sp * dt;
    p.idx = nearestIndex(p.x, p.y, p.idx, 10)[0];
    const gz = groundAt(p.x, p.y, p.idx);
    p.z = Math.max(p.z, gz + 10);
    if (Math.random() < 0.8) emit(p.x - Math.cos(p.a) * 10, p.y - Math.sin(p.a) * 10, p.z, 1, Math.random() < 0.5 ? '#f39c12' : '#bbb', 20, 20, 0.35, 3);
    let hit = p.life <= 0 || p.x < 0 || p.y < 0 || p.x > track.def.w || p.y > track.def.h;
    for (const c of cars) if (c !== p.owner && Math.hypot(c.x - p.x, c.y - p.y) < CAR_R + 8 && Math.abs(c.z + 10 - p.z) < 26) hit = true;
    for (const pr of track.props) {
      if (p.z > pr.h) continue;
      if (pr.t === 'cyl' ? Math.hypot(p.x - pr.x, p.y - pr.y) < pr.r : Math.hypot(p.x - pr.x, p.y - pr.y) < Math.min(pr.l, pr.w) / 2) hit = true;
    }
    if (hit) { p.dead = true; explode(p.x, p.y, p.z, p.owner); }
  }
  projectiles = projectiles.filter(p => !p.dead);
  for (const hz of hazards) { hz.age += dt; hz.life -= dt; }
  hazards = hazards.filter(h => h.life > 0 && !h.dead);
  for (const pk of track.pickups) { pk.spin += dt * 3; if (pk.respawn > 0) pk.respawn -= dt; }
  for (const pu of popups) pu.t -= dt;
  popups = popups.filter(p => p.t > 0);
}

// ---------- Effects ----------
function emit(x, y, z, n, color, speed, up, life, size) {
  for (let i = 0; i < n && particles.length < 500; i++) {
    const a = Math.random() * Math.PI * 2, sp = speed * (0.4 + Math.random() * 0.6);
    particles.push({ x, y, z: z + 2, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, vz: up * (0.5 + Math.random()), life, max: life, color, size: size * (0.6 + Math.random() * 0.8) });
  }
}
function onImpact(car, power) {
  if (!car.ai) sfx.crash(power);
  if (power > 40) emit(car.x, car.y, car.z + 6, Math.min(14, 3 + power / 25), '#ffd166', 160, 120, 0.35, 2.5);
  if (power > 160) damage(car, (power - 160) * 0.05);
}
function updateParticles(dt) {
  for (const p of particles) {
    p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.vz -= 500 * dt;
    if (p.z < 0) { p.z = 0; p.vz *= -0.3; p.vx *= 0.6; p.vy *= 0.6; }
  }
  particles = particles.filter(p => p.life > 0);
}
function carEffects(car, dt, mud, oil) {
  const def = track.def, speed = Math.hypot(car.vx, car.vy);
  const fx = Math.cos(car.a), fy = Math.sin(car.a);
  const back = [car.x - fx * 14, car.y - fy * 14];
  if (!car.air && car.drift > 80) {
    const nx = -fy * 11, ny = fx * 11;
    for (const s of [1, -1]) {
      const pt = [back[0] + nx * s, back[1] + ny * s], key = s > 0 ? 'skidL' : 'skidR', prev = car[key];
      if (prev && Math.hypot(pt[0] - prev[0], pt[1] - prev[1]) < 30) stampSkid(prev[0], prev[1], pt[0], pt[1], clamp(car.drift / 600, 0.05, 0.2));
      car[key] = pt;
    }
  } else { car.skidL = car.skidR = null; }
  if (!car.air && speed > 90 && Math.random() < dt * (car.off ? 30 : 10)) emit(back[0], back[1], car.z, 1, car.off ? def.surface.alt : def.road.rut, 50, 80, 0.6, 3.5);
  if (mud && speed > 50 && Math.random() < dt * 40) emit(back[0], back[1], car.z, 2, '#4a2f1a', 80, 170, 0.6, 3);
  if (mud && !car.wasMud && !car.ai) sfx.splat();
  car.wasMud = mud;
  if (car.nitro > 0 && Math.random() < dt * 60) emit(back[0] - fx * 4, back[1] - fy * 4, car.z + 14, 1, Math.random() < 0.5 ? '#ff7b00' : '#ffd166', 40, 30, 0.25, 4);
  else if (car.boost > 0 && Math.random() < dt * 25) emit(back[0], back[1], car.z + 14, 1, '#ffd166', 30, 30, 0.2, 2.5);
}

function progress(car) { return car.lap * track.N + car.idx + (car.finished ? 1e6 - car.finishTime : 0); }

function collideCars() {
  for (let i = 0; i < cars.length; i++) for (let j = i + 1; j < cars.length; j++) {
    const a = cars[i], b = cars[j];
    if (Math.abs(a.z - b.z) > 16) continue;
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), min = CAR_R * 2;
    if (d < min && d > 0) {
      const nx = dx / d, ny = dy / d, push = (min - d) / 2;
      a.x -= nx * push; a.y -= ny * push; b.x += nx * push; b.y += ny * push;
      const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
      if (rv < 0) {
        if (!a.ai || !b.ai) sfx.bump(-rv);
        emit((a.x + b.x) / 2, (a.y + b.y) / 2, a.z + 8, Math.min(10, -rv / 30), '#ffd166', 140, 110, 0.3, 2.5);
        const imp = -rv * 0.6; a.vx -= imp * nx; a.vy -= imp * ny; b.vx += imp * nx; b.vy += imp * ny;
        // Ramming: whoever drives into the other deals the damage.
        if (-rv > 90) {
          const aIn = a.vx * nx + a.vy * ny, bIn = -(b.vx * nx + b.vy * ny);
          const dmg = (-rv - 90) * 0.09;
          if (aIn > bIn) { damage(b, dmg, a); damage(a, dmg * 0.25); } else { damage(a, dmg, b); damage(b, dmg * 0.25); }
        }
      }
    }
  }
}

function standings() { return [...cars].sort((a, b) => progress(b) - progress(a)); }

function update(dt) {
  if (state === 'countdown') {
    const before = Math.ceil(countdown);
    countdown -= dt;
    const after = Math.ceil(countdown);
    if (after !== before && after > 0 && after <= 3) beep(440, 0.15);
    if (countdown <= 0) { state = 'racing'; beep(880, 0.35); }
  }
  if (state === 'racing' || state === 'results') {
    if (state === 'racing') raceTime += dt;
    for (const car of cars) {
      const ctl = car.ai || car.finished ? aiControl(car, dt) : readControls();
      updateCar(car, dt, ctl);
    }
    collideCars();
    updateProjectiles(dt);
    if (state === 'racing' && cars[0].finished) endRace();
  }
  const p = cars[0];
  if (p) {
    const lx = p.x + p.vx * 0.45, ly = p.y + p.vy * 0.45;
    cam.x += (lx - cam.x) * Math.min(1, dt * 4);
    cam.y += (ly - cam.y) * Math.min(1, dt * 4);
    engineSound(p, state === 'racing' || state === 'countdown');
    updateParticles(dt);
  }
}

function endRace() {
  state = 'results';
  engineSound(null, false);
  const order = standings();
  const place = order.indexOf(cars[0]) + 1;
  const def = track.def;
  const podium = place <= 3;
  const t = cars[0].finishTime;
  const prize = Math.round(PRIZES[place - 1] * (1 + def.tier * 0.5));
  const earned = prize + raceCash;
  save.cash += earned; save.nitros = cars[0].nitros;
  let msg = '';
  podium ? sfx.win() : sfx.lose();
  if (podium) {
    if (!save.best[def.id] || t < save.best[def.id]) save.best[def.id] = t;
    if (trackIndex + 2 > save.unlocked && trackIndex + 1 < TRACKS.length) {
      save.unlocked = trackIndex + 2;
      sfx.unlock();
      msg = `🔓 Unlocked: ${TRACKS[trackIndex + 1].name} (${TRACKS[trackIndex + 1].difficulty})`;
    } else if (trackIndex + 1 >= TRACKS.length) msg = place === 1 ? '🏆 Backyard champion!' : 'You conquered the backyard! Go for 1st?';
  } else msg = 'Finish in the top 3 to unlock the next track. Upgrades help!';
  persist();
  document.getElementById('resTitle').textContent = place === 1 ? '1ST PLACE!' : podium ? `${ordinal(place)} PLACE` : `${ordinal(place)}… TRY AGAIN`;
  document.getElementById('resMsg').textContent = msg;
  document.getElementById('resTable').innerHTML = order.map((c, i) =>
    `<tr class="${c.ai ? '' : 'me'}"><td>${i + 1}</td><td><span style="color:${c.body}">■</span> ${c.name}</td><td>${c.finished ? fmt(c.finishTime) : 'still racing'}</td></tr>`).join('');
  document.getElementById('resEarn').innerHTML = `Prize <b>$${prize}</b> · Stunts and pickups <b>$${raceCash}</b><br>Air time ${cars[0].totalAir.toFixed(1)}s · Bank <b>$${save.cash}</b>`;
  const btns = document.getElementById('resBtns');
  btns.innerHTML = '';
  if (podium && trackIndex + 1 < TRACKS.length) addBtn(btns, 'Next track ▶', '', () => startRace(trackIndex + 1));
  addBtn(btns, 'Race again', podium ? 'alt' : '', () => startRace(trackIndex));
  addBtn(btns, '🔧 Garage', 'alt', () => showGarage(() => { show('garage', false); show('results', true); }));
  addBtn(btns, 'Menu', 'alt', showMenu);
  setTimeout(() => { show('results', true); show('controls', false); }, 900);
}

function addBtn(parent, label, cls, fn) {
  const b = document.createElement('button'); b.className = 'btn ' + cls; b.textContent = label; b.onclick = fn; parent.appendChild(b);
}
function ordinal(n) { return n + (['th', 'st', 'nd', 'rd'][n] || 'th'); }
function fmt(t) { const m = Math.floor(t / 60), s = t - m * 60; return `${m}:${s.toFixed(1).padStart(4, '0')}`; }

// ---------- Garage ----------
let garageBack = null;
function showGarage(back) {
  garageBack = back;
  show('garage', true);
  renderGarage();
}
function renderGarage() {
  document.getElementById('garageCash').textContent = `Bank: $${save.cash}`;
  const shop = document.getElementById('shop');
  shop.innerHTML = '';
  for (const u of UPGRADES) {
    const lv = save.upg[u.id], cost = UPG_COST[lv];
    const row = document.createElement('div'); row.className = 'upg';
    row.innerHTML = `<div class="ico">${u.ico}</div><div class="info"><div class="t">${u.name}</div><div class="d">${u.desc}</div><div class="pips">${[0, 1, 2, 3].map(i => `<div class="pip${i < lv ? ' on' : ''}"></div>`).join('')}</div></div>`;
    const b = document.createElement('button'); b.className = 'btn small';
    if (lv >= UPG_MAX) { b.textContent = 'MAX'; b.disabled = true; }
    else { b.textContent = `$${cost}`; b.disabled = save.cash < cost; b.onclick = () => { if (save.cash < cost) return; save.cash -= cost; save.upg[u.id]++; persist(); sfx.buy(); renderGarage(); }; }
    row.appendChild(b); shop.appendChild(row);
  }
  const row = document.createElement('div'); row.className = 'upg';
  row.innerHTML = `<div class="ico">🔥</div><div class="info"><div class="t">Nitro canister</div><div class="d">A burst of speed. You have ${save.nitros} of ${NITRO_MAX}.</div></div>`;
  const b = document.createElement('button'); b.className = 'btn small';
  b.textContent = `$${NITRO_COST}`; b.disabled = save.cash < NITRO_COST || save.nitros >= NITRO_MAX;
  b.onclick = () => { if (save.cash < NITRO_COST || save.nitros >= NITRO_MAX) return; save.cash -= NITRO_COST; save.nitros++; persist(); sfx.buy(); renderGarage(); };
  row.appendChild(b); shop.appendChild(row);
}
document.getElementById('garageDone').onclick = () => { show('garage', false); if (garageBack) garageBack(); };
document.getElementById('garageBtn').onclick = () => { show('menu', false); showGarage(showMenu); };

// ---------- Rendering ----------
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = clamp(Math.round(((n >> 16) & 255) * f), 0, 255), g = clamp(Math.round(((n >> 8) & 255) * f), 0, 255), b = clamp(Math.round((n & 255) * f), 0, 255);
  return `rgb(${r},${g},${b})`;
}
function rng(seed) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

function poly(pts, fill, stroke) {
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 0.6; ctx.stroke(); }
}

function drawBox(cx, cy, ang, l, w, z0, h, top, side, outline = true) {
  const c = Math.cos(ang), s = Math.sin(ang);
  const corners = [[l / 2, w / 2], [-l / 2, w / 2], [-l / 2, -w / 2], [l / 2, -w / 2]].map(([u, v]) => [cx + u * c - v * s, cy + u * s + v * c]);
  const edge = outline ? 'rgba(0,0,0,.28)' : null;
  for (let i = 0; i < 4; i++) {
    const a = corners[i], b = corners[(i + 1) % 4];
    const mx = (a[0] + b[0]) / 2 - cx, my = (a[1] + b[1]) / 2 - cy;
    if (mx + my <= 0) continue;
    const light = 0.62 + 0.25 * (mx - my) / Math.hypot(mx, my);
    poly([iso(a[0], a[1], z0), iso(b[0], b[1], z0), iso(b[0], b[1], z0 + h), iso(a[0], a[1], z0 + h)], shade(side, light), edge);
  }
  poly(corners.map(p => iso(p[0], p[1], z0 + h)), top, edge);
  return corners;
}

function drawCyl(cx, cy, r, z0, h, top, side, inner) {
  const [sx, sy] = iso(cx, cy, z0), rx = r * Math.SQRT2, ry = r * Math.SQRT2 / 2;
  const grd = ctx.createLinearGradient(sx - rx, 0, sx + rx, 0);
  grd.addColorStop(0, shade(side, 0.7)); grd.addColorStop(0.35, shade(side, 1.12)); grd.addColorStop(0.5, shade(side, 1.25)); grd.addColorStop(1, shade(side, 0.55));
  ctx.fillStyle = grd;
  ctx.beginPath();
  ctx.ellipse(sx, sy, rx, ry, 0, 0, Math.PI);
  ctx.lineTo(sx - rx, sy - h);
  ctx.ellipse(sx, sy - h, rx, ry, 0, Math.PI, 0, true);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 0.8; ctx.stroke();
  ctx.fillStyle = top; ctx.beginPath(); ctx.ellipse(sx, sy - h, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  if (inner) {
    const ig = ctx.createLinearGradient(0, sy - h - ry, 0, sy - h + ry);
    ig.addColorStop(0, shade(inner, 0.7)); ig.addColorStop(1, inner);
    ctx.fillStyle = ig; ctx.beginPath(); ctx.ellipse(sx, sy - h + 3, rx * 0.84, ry * 0.84, 0, 0, Math.PI * 2); ctx.fill();
  }
  return [sx, sy - h, rx, ry];
}

function label(text, x, y, size, color) { ctx.fillStyle = color; ctx.font = `bold ${size}px system-ui`; ctx.textAlign = 'center'; ctx.fillText(text, x, y); }

function drawProp(p) {
  if (p.t === 'cyl') {
    if (p.deco === 'ball') {
      const [sx, sy] = iso(p.x, p.y, p.r);
      const R = p.r * 1.25, g = ctx.createRadialGradient(sx - R * 0.35, sy - R * 0.35, R * 0.1, sx, sy, R);
      g.addColorStop(0, '#fff'); g.addColorStop(0.25, p.top); g.addColorStop(1, shade(p.side, 0.6));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, R, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(sx, sy, R * 0.98, -0.4, 1.2); ctx.stroke();
      return;
    }
    if (p.deco === 'rock') {
      const R = rng(p.x), [sx, sy] = iso(p.x, p.y, 0);
      for (let i = 0; i < 5; i++) {
        const a = i / 5 * Math.PI * 2, rr = p.r * (0.55 + R() * 0.3), ox = Math.cos(a) * p.r * 0.35, oy = Math.sin(a) * p.r * 0.18;
        const g = ctx.createRadialGradient(sx + ox - rr * 0.3, sy + oy - p.h * 0.7, 2, sx + ox, sy + oy - p.h * 0.4, rr * 1.3);
        g.addColorStop(0, shade(p.top, 1.2)); g.addColorStop(1, shade(p.side, 0.65));
        ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(sx + ox, sy + oy - p.h * 0.4, rr * 1.3, p.h * 0.6, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = 'rgba(39,174,96,.7)'; ctx.beginPath(); ctx.ellipse(sx - p.r * 0.3, sy - p.h * 0.85, p.r * 0.35, p.h * 0.12, 0, 0, Math.PI * 2); ctx.fill(); // moss
      return;
    }
    const [tx, ty, rx, ry] = drawCyl(p.x, p.y, p.r, 0, p.h, p.top, p.side, p.inner);
    if (p.deco === 'castle') {
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; drawBox(p.x + Math.cos(a) * p.r * 0.8, p.y + Math.sin(a) * p.r * 0.8, a, 26, 22, p.h, 16, p.top, p.side); }
      drawCyl(p.x, p.y, p.r * 0.45, p.h, 40, p.top, p.side);
      const [fx, fy] = iso(p.x, p.y, p.h + 40); ctx.fillStyle = '#555'; ctx.fillRect(fx - 1, fy - 40, 2, 40); ctx.fillStyle = '#e74c3c'; ctx.beginPath(); ctx.moveTo(fx + 1, fy - 40); ctx.lineTo(fx + 24, fy - 33); ctx.lineTo(fx + 1, fy - 26); ctx.fill();
    } else if (p.deco === 'bucket') {
      ctx.strokeStyle = '#922b21'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(tx, ty, rx, ry * 2.6, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    } else if (p.deco === 'pumpkin') {
      ctx.strokeStyle = 'rgba(0,0,0,.15)'; ctx.lineWidth = 3;
      for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(tx + i * rx * 0.35, ty + ry * 0.4); ctx.lineTo(tx + i * rx * 0.38, ty + p.h); ctx.stroke(); }
      ctx.fillStyle = '#27ae60'; ctx.fillRect(tx - 5, ty - 22, 10, 24);
      ctx.beginPath(); ctx.ellipse(tx + 18, ty - 6, 20, 8, 0.3, 0, Math.PI * 2); ctx.fill();
    } else if (p.deco === 'can') {
      ctx.fillStyle = shade(p.side, 0.85); ctx.save(); ctx.translate(tx + rx * 0.6, ty + 10); ctx.rotate(-0.7); ctx.fillRect(0, -6, 70, 12); ctx.beginPath(); ctx.ellipse(72, 0, 8, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.strokeStyle = shade(p.side, 0.7); ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(tx - rx * 0.4, ty, 18, 26, 0, Math.PI, Math.PI * 2); ctx.stroke();
    } else if (p.deco === 'plant') {
      const R = rng(p.x + p.y);
      for (let i = 0; i < 14; i++) {
        const a = R() * Math.PI * 2, len = 50 + R() * 60;
        ctx.save(); ctx.translate(tx, ty); ctx.rotate(Math.PI + Math.cos(a) * 0.9);
        ctx.fillStyle = i % 2 ? '#27ae60' : '#1e8449';
        ctx.beginPath(); ctx.ellipse(0, len / 2, 11, len / 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
    } else if (p.deco === 'paint') {
      ctx.fillStyle = 'rgba(255,255,255,.85)'; const [lx, ly] = iso(p.x + p.r * 0.7, p.y + p.r * 0.7, p.h * 0.55); ctx.fillRect(lx - 22, ly - 12, 44, 22);
      label('PAINT', lx, ly + 4, 10, p.side);
      ctx.fillStyle = shade(p.side, 1.1); ctx.beginPath(); ctx.ellipse(tx + 10, ty + 2, 14, 6, 0, 0, Math.PI * 2); ctx.fill();
    } else if (p.deco === 'gnome') {
      const [hx, hy] = iso(p.x, p.y, p.h);
      ctx.fillStyle = '#fde3c8'; ctx.beginPath(); ctx.arc(hx, hy + 4, 18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ecf0f1'; ctx.beginPath(); ctx.moveTo(hx - 18, hy + 8); ctx.quadraticCurveTo(hx, hy + 50, hx + 18, hy + 8); ctx.fill();
      ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.moveTo(hx - 20, hy - 4); ctx.lineTo(hx + 4, hy - 60); ctx.lineTo(hx + 20, hy - 4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(hx - 6, hy + 2, 2.5, 0, Math.PI * 2); ctx.arc(hx + 6, hy + 2, 2.5, 0, Math.PI * 2); ctx.fill();
    }
  } else {
    drawBox(p.x, p.y, p.ang, p.l, p.w, 0, p.h, p.top, p.side);
    const c = Math.cos(p.ang), s = Math.sin(p.ang);
    const at = (u, v, z) => iso(p.x + u * c - v * s, p.y + u * s + v * c, z);
    if (p.deco === 'toolbox') {
      drawBox(p.x, p.y, p.ang, p.l * 0.5, 10, p.h, 22, '#7f8c8d', '#566573');
      const [lx, ly] = at(0, p.w / 2, p.h * 0.5); label('TOOLS', lx, ly + 4, 12, 'rgba(255,255,255,.8)');
    } else if (p.deco === 'carton') {
      poly([at(-p.l / 2, -6, p.h + 0.5), at(p.l / 2, -6, p.h + 0.5), at(p.l / 2, 6, p.h + 0.5), at(-p.l / 2, 6, p.h + 0.5)], 'rgba(230,220,180,.8)'); // tape
      const [lx, ly] = at(0, 0, p.h); label('THIS WAY UP', lx, ly + 16, 9, 'rgba(0,0,0,.35)');
    } else if (p.deco === 'spade') {
      drawBox(...rot(p, p.l / 2 + 30, 0), p.ang, 70, 60, 0, 6, '#2980b9', '#1f618d');
    }
  }
}
function rot(p, u, v) { const c = Math.cos(p.ang), s = Math.sin(p.ang); return [p.x + u * c - v * s, p.y + u * s + v * c]; }

// A chunky tyre: a cylinder lying on its side, drawn as its visible faces.
function drawWheel(wx, wy, wz, ang, side, R, Wd, spin) {
  const fx = Math.cos(ang), fy = Math.sin(ang), nx = -fy * side, ny = fx * side;
  const pts = (off) => {
    const out = [];
    for (let k = 0; k < 14; k++) { const t = k / 14 * Math.PI * 2; out.push([wx + fx * Math.cos(t) * R + nx * off, wy + fy * Math.cos(t) * R + ny * off, wz + Math.sin(t) * R, t]); }
    return out;
  };
  const inner = pts(-Wd / 2), outer = pts(Wd / 2);
  for (let k = 0; k < 14; k++) {
    const t = (k + 0.5) / 14 * Math.PI * 2, nz = Math.sin(t), nxx = fx * Math.cos(t), nyy = fy * Math.cos(t);
    if (nxx + nyy + nz <= 0) continue;
    const a = inner[k], b = inner[(k + 1) % 14], c = outer[(k + 1) % 14], d = outer[k];
    const knob = (k + Math.floor(spin)) % 2 ? '#2b2b2b' : '#1a1a1a';
    poly([iso(a[0], a[1], a[2]), iso(b[0], b[1], b[2]), iso(c[0], c[1], c[2]), iso(d[0], d[1], d[2])], knob);
  }
  const face = nx + ny > 0 ? outer : inner;
  poly(face.map(p => iso(p[0], p[1], p[2])), '#262626', 'rgba(0,0,0,.4)');
  if (face === outer) {
    const hub = face.map(p => iso(wx + (p[0] - wx) * 0.45 + nx * 0.5, wy + (p[1] - wy) * 0.45 + ny * 0.5, wz + (p[2] - wz) * 0.45));
    poly(hub, '#d5d8dc');
    const [cx, cy] = iso(wx + nx * Wd / 2, wy + ny * Wd / 2, wz); ctx.fillStyle = '#7f8c8d'; ctx.beginPath(); ctx.arc(cx, cy, 1.6, 0, Math.PI * 2); ctx.fill();
  }
}

function drawTruck(car) {
  const z = car.z, c = Math.cos(car.a), s = Math.sin(car.a);
  const at = (u, v) => [car.x + u * c - v * s, car.y + u * s + v * c];
  // Shadow on the ground (or ramp) below, shrinking with height.
  const gz = groundAt(car.x, car.y, car.idx), hgt = Math.max(0, z - gz), sc = 1 / (1 + hgt / 90);
  ctx.save(); ctx.setTransform(...groundMatrix(gz));
  ctx.translate(car.x + 4 + hgt * 0.3, car.y - 2); ctx.rotate(car.a);
  ctx.fillStyle = `rgba(0,0,0,${0.32 * sc})`; ctx.beginPath(); ctx.roundRect(-20 * sc, -15 * sc, 40 * sc, 30 * sc, 8); ctx.fill();
  ctx.restore();

  const R = 8.5, Wd = 7, wb = 11.5, tw = 12.5;
  const droop = car.air ? 2.5 : 0;
  const bounce = car.sq * -5 + (car.air ? 3 : 0);
  const body = car.flash > 0 && Math.floor(car.flash * 30) % 2 ? '#ffffff' : car.wreck > 0 ? shade(car.body, 0.45) : car.body;
  const dark = car.wreck > 0 ? shade(car.dark, 0.45) : car.dark;
  const wheels = [[wb, tw, 1], [-wb, tw, 1], [wb, -tw, -1], [-wb, -tw, -1]].map(([u, v, sd]) => { const p = at(u, v); return { x: p[0], y: p[1], sd, k: p[0] + p[1] }; });
  const ck = car.x + car.y;
  const drawW = w => drawWheel(w.x, w.y, z + R - droop, car.a, w.sd, R, Wd, car.wheelRot);
  wheels.filter(w => w.k < ck).forEach(drawW);

  const base = z + R + 1 + bounce;
  // Suspension struts and chassis.
  for (const w of wheels) { const [ax, ay] = iso(w.x, w.y, z + R - droop), [bx, by] = iso(w.x * 0.7 + car.x * 0.3, w.y * 0.7 + car.y * 0.3, base + 2); ctx.strokeStyle = '#f1c40f'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); }
  drawBox(car.x, car.y, car.a, 30, 14, base, 3, '#333', '#222', false);
  // Pickup body: lower tub, hood, cab and bed, with the cab drawn last when it is nearer.
  drawBox(car.x, car.y, car.a, 34, 22, base + 3, 7, body, dark);
  const cab = at(-1, 0), hood = at(10.5, 0), bed = at(-12, 0);
  const front = at(17, 0), rear = at(-17, 0), rearCloser = rear[0] + rear[1] > front[0] + front[1];
  const drawBed = () => {
    poly([at(-16, -9), at(-6, -9), at(-6, 9), at(-16, 9)].map(p => iso(p[0], p[1], base + 10.2)), shade(dark, 0.7));
    for (const v of [-6, 6]) { const q = at(-14, v); drawBox(q[0], q[1], car.a, 1.6, 1.6, base + 10, 7, '#bdc3c7', '#95a5a6', false); } // exhaust stacks
  };
  const drawCab = () => {
    drawBox(cab[0], cab[1], car.a, 11, 20, base + 10, 7.5, shade(body, 1.15), '#1b2631');
    // Roll bar with lights.
    const rb = at(-6, 0); drawBox(rb[0], rb[1], car.a, 2, 21, base + 17.5, 2, '#2c3e50', '#1b2631', false);
    for (const v of [-6, -2, 2, 6]) { const q = at(-6, v); const [lx, ly] = iso(q[0], q[1], base + 20.5); ctx.fillStyle = '#fef9e7'; ctx.beginPath(); ctx.arc(lx, ly, 1.7, 0, Math.PI * 2); ctx.fill(); }
    const [rx, ry] = iso(cab[0], cab[1], base + 17.6);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(rx, ry, 6, 3.4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#111'; ctx.font = 'bold 6px system-ui'; ctx.textAlign = 'center'; ctx.fillText(car.num, rx, ry + 2.2);
  };
  const drawHood = () => {
    drawBox(hood[0], hood[1], car.a, 12, 20, base + 10, 1.5, shade(body, 1.05), dark, false);
    const sc2 = at(9, 0); drawBox(sc2[0], sc2[1], car.a, 6, 7, base + 11.5, 3, '#bdc3c7', '#7f8c8d', false); // blower scoop
    for (const v of [-7, 7]) { const f = at(17.2, v); drawBox(f[0], f[1], car.a, 1.2, 4, base + 6, 2.6, '#fffbe0', '#fff3a0', false); }
  };
  if (rearCloser) { drawHood(); drawCab(); drawBed(); } else { drawBed(); drawCab(); drawHood(); }
  wheels.filter(w => w.k >= ck).forEach(drawW);

  // Name and armour bar over rivals; held weapon over the player.
  const [tx, ty] = iso(car.x, car.y, base + 40);
  if (car.ai) {
    ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillText(car.name, tx + 1, ty + 1);
    ctx.fillStyle = car.body; ctx.fillText(car.name, tx, ty);
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(tx - 14, ty + 4, 28, 4);
    ctx.fillStyle = car.hp > 50 ? '#2ecc71' : car.hp > 25 ? '#f1c40f' : '#e74c3c'; ctx.fillRect(tx - 14, ty + 4, 28 * car.hp / 100, 4);
  }
}

function drawPickup(pk) {
  if (pk.respawn > 0) return;
  const bob = 10 + Math.sin(pk.spin * 1.3) * 3;
  const [gx, gy] = iso(pk.x, pk.y, 0);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(gx, gy, 14, 7, 0, 0, Math.PI * 2); ctx.fill();
  if (pk.kind === 'crate') {
    drawBox(pk.x, pk.y, pk.spin * 0.5, 18, 18, bob, 16, '#f5b041', '#ca6f1e');
    const [lx, ly] = iso(pk.x, pk.y, bob + 16); label('?', lx, ly + 5, 13, '#fff');
  } else if (pk.kind === 'nitro') {
    drawCyl(pk.x, pk.y, 6, bob, 22, '#ecf0f1', '#e74c3c');
    const [lx, ly] = iso(pk.x, pk.y, bob + 10); label('N₂O', lx, ly + 3, 7, '#fff');
  } else if (pk.kind === 'cash') {
    const [lx, ly] = iso(pk.x, pk.y, bob + 10);
    ctx.fillStyle = '#27ae60'; ctx.beginPath(); ctx.arc(lx, ly, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1e8449'; ctx.lineWidth = 2; ctx.stroke(); label('$', lx, ly + 5, 14, '#fff');
  } else if (pk.kind === 'wrench') {
    const [lx, ly] = iso(pk.x, pk.y, bob + 10);
    ctx.fillStyle = '#3498db'; ctx.beginPath(); ctx.arc(lx, ly, 11, 0, Math.PI * 2); ctx.fill(); label('🔧', lx, ly + 5, 13, '#fff');
  }
}

function drawProjectile(p) {
  const c = Math.cos(p.a), s = Math.sin(p.a);
  drawBox(p.x, p.y, p.a, 16, 4, p.z - 2, 4, '#ecf0f1', '#bdc3c7', false);
  drawBox(p.x + c * 8, p.y + s * 8, p.a, 3, 4, p.z - 2, 4, '#e74c3c', '#c0392b', false);
  const [fx, fy] = iso(p.x - c * 10, p.y - s * 10, p.z);
  ctx.fillStyle = Math.random() < 0.5 ? '#f39c12' : '#ffd166'; ctx.beginPath(); ctx.arc(fx, fy, 3.5, 0, Math.PI * 2); ctx.fill();
}

function drawMine(hz) {
  const [sx, sy] = iso(hz.x, hz.y, 2);
  ctx.fillStyle = '#2c3e50'; ctx.beginPath(); ctx.ellipse(sx, sy, 13, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#566573'; ctx.beginPath(); ctx.ellipse(sx, sy - 3, 9, 4.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = Math.floor(hz.age * 4) % 2 ? '#e74c3c' : '#641e16'; ctx.beginPath(); ctx.arc(sx, sy - 5, 2.5, 0, Math.PI * 2); ctx.fill();
}

function drawParticle(p) {
  const [sx, sy] = iso(p.x, p.y, p.z);
  ctx.globalAlpha = clamp(p.life / p.max, 0, 1);
  ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(sx, sy, p.size, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
}

// One slice of a ramp between road steps k and k+1.
function rampSlices() {
  const out = [], { center, dirs, N, def } = track, hw = def.width / 2;
  for (const r of track.ramps) {
    for (let j = 0; j < r.n; j++) {
      const k0 = (r.s + j) % N, k1 = (r.s + j + 1) % N;
      const h0 = r.h * profile(r.type, j / r.n), h1 = r.h * profile(r.type, (j + 1) / r.n);
      const edge = (k, sd) => { const c = center[k], d = dirs[k]; return [c[0] - Math.sin(d) * hw * sd, c[1] + Math.cos(d) * hw * sd]; };
      const L0 = edge(k0, 1), L1 = edge(k1, 1), R0 = edge(k0, -1), R1 = edge(k1, -1);
      const mx = (center[k0][0] + center[k1][0]) / 2, my = (center[k0][1] + center[k1][1]) / 2;
      out.push({ r, j, k0, k1, h0, h1, L0, L1, R0, R1, key: mx + my + Math.max(h0, h1) * 0.5, last: j === r.n - 1 });
    }
  }
  return out;
}
function drawRampSlice(sl) {
  const { r, h0, h1, L0, L1, R0, R1 } = sl, col = track.def.road.ramp, d = track.dirs[sl.k0];
  const nX = -Math.sin(d), nY = Math.cos(d);
  // Side walls, only those facing the viewer.
  if (nX + nY > 0) poly([iso(L0[0], L0[1], 0), iso(L1[0], L1[1], 0), iso(L1[0], L1[1], h1), iso(L0[0], L0[1], h0)], shade(col, 0.62), 'rgba(0,0,0,.2)');
  else poly([iso(R0[0], R0[1], 0), iso(R1[0], R1[1], 0), iso(R1[0], R1[1], h1), iso(R0[0], R0[1], h0)], shade(col, 0.62), 'rgba(0,0,0,.2)');
  // Top, lit by slope, with a hazard stripe on kicker lips.
  const slope = (h1 - h0) / 12;
  let top = shade(col, clamp(1 + slope * 0.35 * (Math.cos(d) + Math.sin(d) > 0 ? -1 : 1), 0.7, 1.25));
  if (r.type === 'kicker' && sl.last) top = '#f1c40f';
  else if (r.type === 'kicker' && sl.j % 2) top = shade(col, 0.92);
  poly([iso(L0[0], L0[1], h0), iso(L1[0], L1[1], h1), iso(R1[0], R1[1], h1), iso(R0[0], R0[1], h0)], top, 'rgba(0,0,0,.12)');
  if (r.type === 'kicker' && sl.last) {
    for (let i = 0; i < 6; i++) { const t0 = i / 6 + 0.04, t1 = t0 + 0.08; poly([[L0, R0, t0, h0], [L1, R1, t0 + 0.05, h1], [L1, R1, t1 + 0.05, h1], [L0, R0, t1, h0]].map(([A, B, t, h]) => iso(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, h + 0.2)), '#222'); }
    // Drop-off face at the lip, when it faces the viewer.
    if (Math.cos(d) + Math.sin(d) > 0) poly([iso(L1[0], L1[1], 0), iso(R1[0], R1[1], 0), iso(R1[0], R1[1], h1), iso(L1[0], L1[1], h1)], shade(col, 0.5), 'rgba(0,0,0,.25)');
  }
}

function viewMatrix() {
  const [px, py] = iso(cam.x, cam.y);
  const s = zoom * DPR;
  return [s, 0, 0, s, W * DPR / 2 - px * s, H * DPR * 0.55 - py * s];
}
function groundMatrix(z = 0) {
  const [a, b, c, d, e, f] = viewMatrix();
  return [a, d * 0.5, -a, d * 0.5, e, f - z * d];
}

// Pre-render the surface, dirt track, tyre walls and start line once per race.
function buildGroundCanvas(t) {
  const def = t.def, sf = def.surface, cv = document.createElement('canvas');
  cv.width = def.w; cv.height = def.h;
  const g = cv.getContext('2d'), R = rng(def.w + def.h);
  g.fillStyle = sf.base; g.fillRect(0, 0, def.w, def.h);
  if (sf.kind === 'sand') {
    for (let i = 0; i < 14000; i++) { g.fillStyle = R() < 0.5 ? 'rgba(255,255,255,.18)' : 'rgba(120,80,30,.14)'; g.fillRect(R() * def.w, R() * def.h, 2, 2); }
    for (let i = 0; i < 30; i++) { g.strokeStyle = 'rgba(150,110,60,.18)'; g.lineWidth = 8; g.beginPath(); const x = R() * def.w, y = R() * def.h; g.arc(x, y, 40 + R() * 60, R() * 6, R() * 6 + 2); g.stroke(); }
  } else if (sf.kind === 'soil') {
    for (let y = 40; y < def.h; y += 120) { g.fillStyle = shade(sf.base, 0.85); g.fillRect(0, y, def.w, 40); } // furrows
    for (let i = 0; i < 12000; i++) { g.fillStyle = R() < 0.5 ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.14)'; g.fillRect(R() * def.w, R() * def.h, 3, 3); }
    for (let i = 0; i < 90; i++) { const x = R() * def.w, y = R() * def.h; g.fillStyle = R() < 0.5 ? '#27ae60' : '#1e8449'; for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + (k - 1.5) * 6, y, 4, 12, (k - 1.5) * 0.4, 0, Math.PI * 2); g.fill(); } } // sprouts
  } else if (sf.kind === 'concrete') {
    for (let i = 0; i < 14000; i++) { g.fillStyle = R() < 0.5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.08)'; g.fillRect(R() * def.w, R() * def.h, 2, 2); }
    g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 3;
    for (let x = 0; x <= def.w; x += 450) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, def.h); g.stroke(); }
    for (let y = 0; y <= def.h; y += 450) { g.beginPath(); g.moveTo(0, y); g.lineTo(def.w, y); g.stroke(); }
    g.fillStyle = 'rgba(241,196,15,.7)'; for (let x = 40; x < def.w; x += 80) g.fillRect(x, 30, 40, 12); // hazard paint
  } else if (sf.kind === 'gravel') {
    for (let i = 0; i < 16000; i++) { g.fillStyle = ['#b5b0a5', '#8f8a80', '#cfcac0', '#77726a'][Math.floor(R() * 4)]; g.beginPath(); g.ellipse(R() * def.w, R() * def.h, 2 + R() * 3, 1.5 + R() * 2, R() * 3, 0, Math.PI * 2); g.fill(); }
  }
  for (const p of def.patches) {
    const pg = g.createRadialGradient(p.x, p.y, p.r * 0.2, p.x, p.y, p.r);
    if (p.k === 'mud') { pg.addColorStop(0, '#3b2414'); pg.addColorStop(0.8, '#4a2f1a'); pg.addColorStop(1, 'rgba(74,47,26,0)'); }
    else { pg.addColorStop(0, 'rgba(10,10,15,.9)'); pg.addColorStop(0.85, 'rgba(25,25,35,.8)'); pg.addColorStop(1, 'rgba(25,25,35,0)'); }
    g.fillStyle = pg; g.beginPath(); g.ellipse(p.x, p.y, p.r, p.r * 0.85, 0.4, 0, Math.PI * 2); g.fill();
    g.strokeStyle = p.k === 'mud' ? 'rgba(255,255,255,.15)' : 'rgba(155,89,182,.35)'; g.lineWidth = 3; g.beginPath(); g.ellipse(p.x - p.r * 0.2, p.y - p.r * 0.2, p.r * 0.35, p.r * 0.15, 0.4, 0, Math.PI * 2); g.stroke();
  }

  const { center, dirs, N } = t;
  const path = () => { g.beginPath(); g.moveTo(center[0][0], center[0][1]); for (const p of center) g.lineTo(p[0], p[1]); g.closePath(); };
  g.lineJoin = 'round'; g.lineCap = 'round';
  path(); g.lineWidth = def.width + 30; g.strokeStyle = 'rgba(0,0,0,.18)'; g.stroke();
  path(); g.lineWidth = def.width; g.strokeStyle = def.road.color; g.stroke();
  // Tyre ruts and dirt clods.
  for (const off of [-0.22, 0.22]) {
    g.beginPath(); center.forEach((p, i) => { const d = dirs[i], o = off * def.width; const x = p[0] - Math.sin(d) * o, y = p[1] + Math.cos(d) * o; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath();
    g.lineWidth = 16; g.strokeStyle = def.road.rut; g.globalAlpha = 0.6; g.stroke(); g.globalAlpha = 1;
  }
  for (let i = 0; i < 2200; i++) {
    const k = Math.floor(R() * N), off = (R() - 0.5) * def.width, p = center[k], d = dirs[k];
    g.fillStyle = R() < 0.5 ? 'rgba(0,0,0,.08)' : 'rgba(255,255,255,.1)';
    g.beginPath(); g.arc(p[0] - Math.sin(d) * off, p[1] + Math.cos(d) * off, 1 + R() * 2.5, 0, Math.PI * 2); g.fill();
  }
  // Tyre-stack walls along both edges.
  for (let i = 0; i < N; i += 2) {
    for (const sd of [1, -1]) {
      const p = center[i], d = dirs[i], off = sd * (def.width / 2 + 9);
      const x = p[0] - Math.sin(d) * off, y = p[1] + Math.cos(d) * off;
      g.fillStyle = '#1c1c1c'; g.beginPath(); g.arc(x, y, 10, 0, Math.PI * 2); g.fill();
      g.fillStyle = (i >> 1) % 4 === 0 ? '#e74c3c' : (i >> 1) % 4 === 2 ? '#f5f5f5' : '#444'; g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2); g.fill();
    }
  }
  // Ramp footprints cast a shadow.
  g.fillStyle = 'rgba(0,0,0,.22)';
  for (const r of t.ramps) for (let j = 0; j <= r.len; j++) {
    const k = (r.s + j) % N, p = center[k], d = dirs[k], hh = r.h * profile(r.type, j / r.len);
    g.beginPath(); g.ellipse(p[0] + hh * 0.5, p[1] - hh * 0.1, def.width * 0.5, 10, d + Math.PI / 2, 0, Math.PI * 2); g.fill();
  }
  // Chequered start/finish line.
  const p0 = center[0], d0 = dirs[0];
  g.save(); g.translate(p0[0], p0[1]); g.rotate(d0);
  const sq = 10, half = def.width / 2;
  for (let r = 0; r < 3; r++) for (let k = -half; k < half; k += sq) { g.fillStyle = ((k / sq + r) & 1) ? '#111' : '#fff'; g.fillRect(-sq * 1.5 + r * sq, k, sq, sq); }
  g.restore();
  return cv;
}

function stampSkid(x1, y1, x2, y2, a) {
  if (!track || !track.groundCtx) return;
  const g = track.groundCtx; g.strokeStyle = `rgba(30,20,10,${a})`; g.lineWidth = 6; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
}

function drawFloor() {
  const def = track.def, sf = def.surface;
  if (!track.floorPat) {
    const pc = document.createElement('canvas'); pc.width = pc.height = 240; const g = pc.getContext('2d');
    g.fillStyle = sf.floor; g.fillRect(0, 0, 240, 240); g.fillStyle = sf.floorAlt;
    for (let i = 0; i < 900; i++) g.fillRect(Math.random() * 240, Math.random() * 240, 2, 6);
    track.floorPat = ctx.createPattern(pc, 'repeat');
  }
  ctx.setTransform(...groundMatrix(-16));
  ctx.fillStyle = track.floorPat; ctx.fillRect(-2500, -2500, def.w + 5000, def.h + 5000);
  ctx.fillStyle = 'rgba(10,6,3,.2)'; ctx.fillRect(-2500, -2500, def.w + 5000, def.h + 5000);
}

function drawGround() {
  const def = track.def, sf = def.surface, depth = 16;
  ctx.setTransform(...viewMatrix());
  poly([iso(def.w, 0), iso(def.w, def.h), iso(def.w, def.h, -depth), iso(def.w, 0, -depth)], shade(sf.edge, 1.1));
  poly([iso(0, def.h), iso(def.w, def.h), iso(def.w, def.h, -depth), iso(0, def.h, -depth)], shade(sf.edge, 0.8));
  ctx.setTransform(...groundMatrix());
  ctx.drawImage(track.ground, 0, 0);
  // Dropped oil slicks.
  for (const hz of hazards) if (hz.kind === 'oil') {
    ctx.globalAlpha = clamp(hz.life / 2, 0, 1) * 0.9;
    ctx.fillStyle = '#111318'; ctx.beginPath(); ctx.ellipse(hz.x, hz.y, hz.r, hz.r * 0.8, 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(155,89,182,.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(hz.x - 8, hz.y - 6, hz.r * 0.45, hz.r * 0.2, 0.6, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
  }
  ctx.fillStyle = 'rgba(0,0,0,.2)';
  for (const p of track.props) {
    const o = p.h * 0.35;
    ctx.save(); ctx.translate(p.x + o, p.y - o * 0.2);
    if (p.t === 'cyl') { ctx.beginPath(); ctx.arc(0, 0, p.r * 1.05, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.rotate(p.ang); ctx.fillRect(-p.l / 2 - 3, -p.w / 2 - 3, p.l + 6, p.w + 6); }
    ctx.restore();
  }
}

function drawMinimap() {
  const def = track.def, size = Math.min(130, W * 0.3);
  const sc = size / (def.w + def.h);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  const ox = W - size / 2 - 12, oy = 14 + (def.w * sc) / 2 - (def.w - def.h) * sc / 4;
  const m = (x, y) => [ox + (x - y) * sc, oy - (def.w + def.h) * sc / 4 + (x + y) * sc / 2];
  ctx.beginPath(); track.center.forEach((p, i) => { const q = m(p[0], p[1]); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath();
  ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(0,0,0,.45)'; ctx.stroke();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.stroke();
  ctx.fillStyle = '#f39c12';
  for (const r of track.ramps) { const q = m(...track.center[(r.s + (r.n >> 1)) % track.N]); ctx.fillRect(q[0] - 2.5, q[1] - 2.5, 5, 5); }
  for (const c of [...cars].reverse()) { const q = m(c.x, c.y); ctx.fillStyle = c.body; ctx.beginPath(); ctx.arc(q[0], q[1], c.ai ? 3.5 : 5, 0, Math.PI * 2); ctx.fill(); }
}

let vignette = null, vigKey = '';
function render() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#1d140a'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (!track) return;
  drawFloor();
  drawGround();
  ctx.setTransform(...viewMatrix());
  if (!track.slices) track.slices = rampSlices();
  // Painter's order by depth (x + y + z) for everything that stands up.
  const items = [
    ...track.props.map(p => ({ k: p.x + p.y + p.h * 0.3, draw: () => drawProp(p) })),
    ...track.slices.map(s => ({ k: s.key, draw: () => drawRampSlice(s) })),
    ...track.pickups.filter(p => p.respawn <= 0).map(p => ({ k: p.x + p.y + 10, draw: () => drawPickup(p) })),
    ...hazards.filter(h => h.kind === 'mine').map(h => ({ k: h.x + h.y, draw: () => drawMine(h) })),
    ...cars.map(c => ({ k: c.x + c.y + c.z + (c.z > 1 ? 14 : 0), draw: () => drawTruck(c) })),
    ...projectiles.map(p => ({ k: p.x + p.y + p.z, draw: () => drawProjectile(p) })),
    ...particles.map(p => ({ k: p.x + p.y + p.z + 1, draw: () => drawParticle(p) })),
  ].sort((a, b) => a.k - b.k);
  for (const it of items) { ctx.setTransform(...viewMatrix()); it.draw(); }
  const key = canvas.width + 'x' + canvas.height;
  if (vigKey !== key) {
    vigKey = key;
    vignette = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, Math.min(canvas.width, canvas.height) * 0.35, canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height) * 0.75);
    vignette.addColorStop(0, 'rgba(0,0,0,0)'); vignette.addColorStop(1, 'rgba(0,0,0,.45)');
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = vignette; ctx.fillRect(0, 0, canvas.width, canvas.height);
  drawMinimap();
  // Stunt and pickup call-outs.
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  popups.forEach((pu, i) => {
    const a = clamp(pu.t / 0.4, 0, 1), y = H * 0.3 - i * 34 - (1.4 - pu.t) * 20;
    ctx.globalAlpha = a; ctx.font = `italic 900 ${Math.round(clamp(W / 16, 22, 34))}px system-ui`; ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillText(pu.text, W / 2 + 2, y + 3);
    ctx.fillStyle = pu.color; ctx.fillText(pu.text, W / 2, y);
    ctx.globalAlpha = 1;
  });
}

// ---------- HUD / UI ----------
function updateHud() {
  if (!track || !cars.length || state === 'menu') return;
  const order = standings(), p = cars[0];
  document.getElementById('hudPos').textContent = `${order.indexOf(p) + 1}/${cars.length}`;
  document.getElementById('hudLap').textContent = `${clamp(p.lap, 1, track.def.laps)}/${track.def.laps}`;
  document.getElementById('hudTime').textContent = fmt(raceTime);
  document.getElementById('hudCash').textContent = `$${raceCash}`;
  const hp = document.getElementById('hudHp');
  hp.style.width = p.hp + '%'; hp.style.background = p.hp > 50 ? '#2ecc71' : p.hp > 25 ? '#f1c40f' : '#e74c3c';
  document.getElementById('nitroCount').textContent = p.nitros;
  document.getElementById('btnNitro').classList.toggle('empty', p.nitros <= 0);
  const fire = document.getElementById('btnFire');
  fire.firstChild ? fire.firstChild.nodeValue = p.weapon ? WEAPONS[p.weapon] : '·' : fire.textContent = '·';
  fire.classList.toggle('empty', !p.weapon);
  const cd = document.getElementById('countdown');
  if (state === 'countdown') { cd.classList.remove('hidden'); cd.textContent = countdown > 3 ? 'READY' : Math.ceil(countdown); cd.style.fontSize = countdown > 3 ? '64px' : '120px'; }
  else if (state === 'racing' && raceTime < 0.8) { cd.classList.remove('hidden'); cd.textContent = 'GO!'; cd.style.fontSize = '120px'; }
  else cd.classList.add('hidden');
}

function show(id, on) { document.getElementById(id).classList.toggle('hidden', !on); }

function showMenu() {
  state = 'menu'; engineSound(null, false);
  for (const id of ['results', 'pause', 'hud', 'controls', 'countdown', 'garage']) show(id, false);
  document.getElementById('menuCash').textContent = `Bank: $${save.cash} · 🔥 ${save.nitros} nitros`;
  const list = document.getElementById('trackList');
  list.innerHTML = '';
  TRACKS.forEach((t, i) => {
    const locked = i >= save.unlocked;
    const b = document.createElement('button');
    b.className = 'card' + (locked ? ' locked' : '');
    b.style.background = `linear-gradient(135deg, ${t.road.color}, ${t.surface.edge})`;
    b.innerHTML = `<div class="room">${i + 1}. ${t.room}</div><div class="name">${t.name}</div><span class="diff" style="color:${t.diffColor}">${t.difficulty}</span>` +
      `<div class="best">${t.ramps.length} jumps · ${locked ? '🔒 Top 3 on the previous track' : save.best[t.id] ? `Best ${fmt(save.best[t.id])}` : 'Not raced yet'}</div>`;
    b.onclick = () => { if (!locked) startRace(i); };
    list.appendChild(b);
  });
  show('menu', true);
}

function togglePause() {
  if (state === 'racing' || state === 'countdown') { state = 'paused:' + state; show('pause', true); engineSound(null, false); }
  else if (state.startsWith('paused:')) { state = state.slice(7); show('pause', false); lastFrame = performance.now(); }
}
document.getElementById('pauseBtn').onclick = togglePause;
document.getElementById('resumeBtn').onclick = togglePause;
document.getElementById('restartBtn').onclick = () => startRace(trackIndex);
document.getElementById('quitBtn').onclick = showMenu;
document.addEventListener('visibilitychange', () => { if (document.hidden && (state === 'racing' || state === 'countdown')) togglePause(); });

function frame(now) {
  const dt = Math.min(0.05, (now - (lastFrame || now)) / 1000);
  lastFrame = now;
  if (state === 'countdown' || state === 'racing' || state === 'results') {
    const steps = Math.ceil(dt / 0.0167);
    for (let i = 0; i < steps; i++) update(dt / steps);
  }
  render();
  updateHud();
  requestAnimationFrame(frame);
}

// Menu backdrop: the first track behind the menu.
track = buildTrack(TRACKS[0]);
cam.x = track.def.w / 2; cam.y = track.def.h / 2;
showMenu();
requestAnimationFrame(frame);

// Debug hook for automated tests.
window.__ttt = { TRACKS, startRace, update, get state() { return state; }, get cars() { return cars; }, get track() { return track; }, input, save, useNitro, fireWeapon, showGarage, get popups() { return popups; } };
