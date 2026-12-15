// Table-Top Racers: an isometric tiny-car racer on household tracks.
'use strict';

// ---------- Track data ----------
// Coordinates are top-down world units; rendering projects them isometrically.
const TRACKS = [
  {
    id: 'breakfast', name: 'Breakfast Run', room: 'Dining table', difficulty: 'Beginner', diffColor: '#27ae60',
    w: 1700, h: 1100, width: 160, laps: 3, falls: true,
    surface: { base: '#a8703f', alt: '#96612f', kind: 'wood', edge: '#5e3b1d', dust: '#e9c46a', floor: '#4a3426', floorAlt: '#3f2c20', floorKind: 'boards' },
    road: { color: '#efe6d2', edge: '#3d7fd1' },
    grip: 7, offGrip: 5, offDrag: 1.6,
    ai: { speed: 0.80, accuracy: 0.6 },
    points: [[300, 280], [850, 220], [1400, 280], [1520, 550], [1400, 830], [850, 880], [300, 830], [180, 550]],
    props: [
      { t: 'cyl', x: 850, y: 550, r: 150, h: 46, top: '#f5f5f5', side: '#dcdcdc', inner: '#fbeee0', deco: 'cereal' }, // cereal bowl
      { t: 'cyl', x: 560, y: 550, r: 48, h: 70, top: '#6b3e1e', side: '#c0392b', deco: 'mug' }, // mug
      { t: 'box', x: 1150, y: 550, l: 160, w: 90, h: 140, top: '#f1c40f', side: '#e67e22', ang: 0.3, deco: 'label' }, // cereal box
      { t: 'cyl', x: 80, y: 120, r: 22, h: 60, top: '#ecf0f1', side: '#bdc3c7' }, // salt
      { t: 'cyl', x: 1620, y: 1000, r: 22, h: 60, top: '#2c3e50', side: '#34495e' }, // pepper
      { t: 'box', x: 1600, y: 130, l: 120, w: 80, h: 12, top: '#f4d58d', side: '#c9a25a', ang: -0.2, deco: 'toast' }, // toast
    ],
  },
  {
    id: 'rug', name: 'Rug Rally', room: 'Living room floor', difficulty: 'Intermediate', diffColor: '#f39c12',
    w: 2100, h: 1500, width: 140, laps: 3, falls: false,
    surface: { base: '#7b2d3a', alt: '#8f3a47', kind: 'rug', edge: '#4a1a22', dust: '#c0646f', floor: '#9c6b43', floorAlt: '#8a5c37', floorKind: 'boards' },
    road: { color: '#e8d9b5', edge: '#f1c40f' },
    grip: 6.5, offGrip: 4, offDrag: 2.2,
    ai: { speed: 0.90, accuracy: 0.75 },
    points: [[300, 300], [900, 250], [1200, 520], [1650, 300], [1850, 700], [1550, 1150], [1050, 950], [650, 1250], [250, 1000], [430, 640]],
    props: [
      { t: 'box', x: 950, y: 650, l: 220, w: 60, h: 26, top: '#2c3e50', side: '#1a252f', ang: 0.5, deco: 'remote' }, // remote
      { t: 'box', x: 1500, y: 700, l: 70, w: 70, h: 70, top: '#e74c3c', side: '#c0392b', ang: 0.2, deco: 'block' }, // toy block
      { t: 'box', x: 1620, y: 790, l: 70, w: 70, h: 70, top: '#3498db', side: '#2471a3', ang: -0.4, deco: 'block' },
      { t: 'cyl', x: 500, y: 450, r: 60, h: 18, top: '#bdc3c7', side: '#7f8c8d' }, // coaster
      { t: 'box', x: 1100, y: 1350, l: 300, w: 180, h: 60, top: '#16a085', side: '#0e6655', ang: 0.1 }, // cushion
      { t: 'cyl', x: 1950, y: 1300, r: 70, h: 120, top: '#5d4037', side: '#a04000', deco: 'plant' }, // plant pot
    ],
  },
  {
    id: 'bedroom', name: 'Duvet Dash', room: 'Bedroom', difficulty: 'Advanced', diffColor: '#e74c3c',
    w: 2250, h: 1650, width: 128, laps: 3, falls: true,
    surface: { base: '#5d7fb5', alt: '#6c8ec4', kind: 'quilt', edge: '#2f4a73', dust: '#ffffff', floor: '#8d7b68', floorAlt: '#7f6e5c', floorKind: 'carpet' },
    road: { color: '#f7f1e3', edge: '#e84393' },
    grip: 6, offGrip: 3.5, offDrag: 2.6,
    ai: { speed: 0.97, accuracy: 0.85 },
    points: [[300, 300], [1000, 220], [1120, 600], [720, 720], [800, 1040], [1400, 1020], [1500, 420], [1920, 320], [2020, 900], [1720, 1420], [900, 1460], [300, 1320], [200, 800]],
    props: [
      { t: 'box', x: 420, y: 560, l: 260, w: 160, h: 70, top: '#fdfefe', side: '#d5d8dc', ang: 0, deco: 'pillow' }, // pillow
      { t: 'box', x: 1250, y: 1250, l: 140, w: 100, h: 50, top: '#8e44ad', side: '#5b2c6f', ang: 0.4, deco: 'book' }, // book
      { t: 'box', x: 1720, y: 700, l: 130, w: 60, h: 40, top: '#f39c12', side: '#b9770e', ang: -0.6 }, // slipper
      { t: 'cyl', x: 1100, y: 850, r: 45, h: 40, top: '#ecf0f1', side: '#e74c3c', deco: 'clock' }, // alarm clock
      { t: 'box', x: 1950, y: 1500, l: 200, w: 130, h: 30, top: '#1abc9c', side: '#117a65', ang: 0.2, deco: 'book' }, // comic
    ],
  },
  {
    id: 'bathroom', name: 'Soap Slide', room: 'Bathroom tiles', difficulty: 'Expert', diffColor: '#8e44ad',
    w: 2050, h: 1650, width: 118, laps: 3, falls: false,
    surface: { base: '#d6eaf8', alt: '#aed6f1', kind: 'tile', edge: '#5d8aa8', dust: '#ffffff', floor: '#5d6d7e', floorAlt: '#52616f', floorKind: 'tiles' },
    road: { color: '#fde3c8', edge: '#16a085' },
    grip: 3.2, offGrip: 2.2, offDrag: 1.4,
    ai: { speed: 1.02, accuracy: 0.92 },
    puddles: [[1250, 300, 110], [1450, 1350, 120], [380, 1000, 100]],
    points: [[300, 250], [1700, 250], [1800, 620], [1300, 720], [1720, 1020], [1760, 1380], [1050, 1430], [900, 920], [600, 1370], [250, 1220], [460, 820], [250, 520]],
    props: [
      { t: 'cyl', x: 1150, y: 1000, r: 55, h: 55, top: '#f7dc6f', side: '#f1c40f', deco: 'duck' }, // rubber duck
      { t: 'box', x: 1000, y: 520, l: 120, w: 70, h: 35, top: '#f5b7b1', side: '#e6a0a0', ang: 0.3 }, // soap
      { t: 'box', x: 600, y: 600, l: 260, w: 60, h: 50, top: '#ffffff', side: '#3498db', ang: -0.3, deco: 'tube' }, // toothpaste
      { t: 'cyl', x: 1960, y: 1120, r: 50, h: 110, top: '#a569bd', side: '#7d3c98', deco: 'bottle' }, // shampoo
      { t: 'cyl', x: 1900, y: 1550, r: 60, h: 20, top: '#5d6d7e', side: '#34495e', deco: 'drain' }, // drain
    ],
  },
];

const RACERS = [
  { name: 'You', num: 1, body: '#e74c3c', dark: '#922b21' },
  { name: 'Zippy', num: 7, body: '#3498db', dark: '#1f618d' },
  { name: 'Nugget', num: 3, body: '#f1c40f', dark: '#b7950b' },
  { name: 'Bolt', num: 9, body: '#2ecc71', dark: '#1e8449' },
];

const CAR_L = 30, CAR_W = 17, CAR_R = 13;
const MAX_SPEED = 340, ACCEL = 300, BRAKE = 520, REVERSE_MAX = 110;

// ---------- Save data ----------
const SAVE_KEY = 'tabletop-racers-v1';
let save = { unlocked: 1, best: {} };
try { Object.assign(save, JSON.parse(localStorage.getItem(SAVE_KEY) || '{}')); } catch (e) {}
function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) {} }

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

// Resample a closed polyline to evenly spaced points.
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

function buildTrack(def) {
  const center = resample(catmullRom(def.points, 24), 12);
  const N = center.length;
  const dirs = center.map((p, i) => { const q = center[(i + 1) % N]; return Math.atan2(q[1] - p[1], q[0] - p[0]); });
  const length = N * 12;
  // Drop props that sit on the road so the racing line is always clear.
  const props = def.props.filter(pr => {
    const r = pr.t === 'cyl' ? pr.r : Math.hypot(pr.l, pr.w) / 2;
    let min = Infinity;
    for (const c of center) min = Math.min(min, Math.hypot(c[0] - pr.x, c[1] - pr.y));
    const ok = min > def.width / 2 + r * 0.85;
    if (!ok) console.warn('prop overlaps road, removed', def.id, pr);
    return ok;
  });
  const t = { def, center, dirs, N, length, props };
  t.ground = buildGroundCanvas(t); t.groundCtx = t.ground.getContext('2d');
  return t;
}

// ---------- Canvas / projection ----------
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let W = 0, H = 0, DPR = 1, zoom = 1;
function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth; H = window.innerHeight;
  canvas.width = W * DPR; canvas.height = H * DPR;
  zoom = clamp(Math.min(W, H) / 720, 0.5, 1.4);
}
window.addEventListener('resize', resize);
resize();

// Isometric projection: screen x = x - y, screen y = (x + y) / 2 - z
const cam = { x: 0, y: 0 };
function iso(x, y, z = 0) { return [x - y, (x + y) * 0.5 - z]; }

// ---------- Input ----------
const input = { left: false, right: false };
const keys = {};
window.addEventListener('keydown', e => {
  if (e.target && e.target.tagName === 'INPUT') return; // typing a name
  keys[e.code] = true;
  if (e.code === 'KeyP' || e.code === 'Escape') togglePause();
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

function readControls() {
  const L = input.left || keys.ArrowLeft || keys.KeyA, R = input.right || keys.ArrowRight || keys.KeyD;
  // Holding both steer buttons together brakes (and reverses once stopped).
  if (L && R) return { steer: 0, throttle: 0, brake: 1 };
  return { steer: (R ? 1 : 0) - (L ? 1 : 0), throttle: 1, brake: 0 };
}

// ---------- Audio: synthesised engine + sound effects (no files needed) ----------
let audio = null;
function initAudio() {
  if (audio) return;
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const master = ac.createGain(); master.gain.value = 0.9; master.connect(ac.destination);
    // White noise buffer shared by skids, crashes and rumble.
    const noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const loopNoise = (type, freq, q) => {
      const src = ac.createBufferSource(); src.buffer = noise; src.loop = true;
      const f = ac.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
      const g = ac.createGain(); g.gain.value = 0;
      src.connect(f).connect(g).connect(master); src.start();
      return g;
    };
    // Engine: two detuned oscillators through a low-pass for a buzzy toy motor.
    const eGain = ac.createGain(); eGain.gain.value = 0;
    const eFilt = ac.createBiquadFilter(); eFilt.type = 'lowpass'; eFilt.frequency.value = 700;
    const o1 = ac.createOscillator(), o2 = ac.createOscillator();
    o1.type = 'sawtooth'; o2.type = 'square'; o2.detune.value = 12;
    const o2g = ac.createGain(); o2g.gain.value = 0.4;
    o1.connect(eFilt); o2.connect(o2g).connect(eFilt); eFilt.connect(eGain).connect(master);
    o1.start(); o2.start();
    audio = { ac, master, noise, o1, o2, eGain, eFilt, skid: loopNoise('bandpass', 2600, 4), rumble: loopNoise('lowpass', 260, 1) };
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
function noiseHit(dur, freq, vol) {
  if (!audio) return;
  const { ac } = audio, t = ac.currentTime, src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  src.buffer = audio.noise; f.type = 'lowpass'; f.frequency.value = freq;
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
    noiseHit(0.25, 900, 0.35 * v); tone(110, 0.18, 'sine', 0.3 * v, 0, 45);
  },
  bump(power) { if (audio) { noiseHit(0.1, 1600, clamp(power / 400, 0.05, 0.2)); tone(300, 0.06, 'triangle', 0.08); } },
  fall() { tone(900, 0.8, 'sine', 0.15, 0, 120); tone(1350, 0.8, 'sine', 0.05, 0, 180); setTimeout(() => noiseHit(0.3, 500, 0.3), 800); },
  lap(final) {
    const notes = final ? [659, 784, 988, 1319] : [784, 1047];
    notes.forEach((n, i) => tone(n, 0.18, 'square', 0.08, i * 0.1));
  },
  win() { [523, 659, 784, 1047, 784, 1047].forEach((n, i) => tone(n, i === 5 ? 0.6 : 0.16, 'square', 0.09, i * 0.13)); },
  lose() { [392, 349, 311, 262].forEach((n, i) => tone(n, 0.25, 'triangle', 0.12, i * 0.2)); },
  unlock() { [880, 1175, 1568].forEach((n, i) => tone(n, 0.3, 'sine', 0.12, 1.1 + i * 0.12)); },
  splash() { noiseHit(0.35, 3000, 0.15); tone(500, 0.2, 'sine', 0.06, 0, 1200); },
  click() { tone(660, 0.05, 'square', 0.06); },
};
function engineSound(car, active) {
  if (!audio) return;
  const t = audio.ac.currentTime, speed = car ? Math.hypot(car.vx, car.vy) : 0;
  audio.o1.frequency.setTargetAtTime(48 + speed * 0.42, t, 0.06);
  audio.o2.frequency.setTargetAtTime(96 + speed * 0.84, t, 0.06);
  audio.eFilt.frequency.setTargetAtTime(400 + speed * 3, t, 0.1);
  audio.eGain.gain.setTargetAtTime(active ? 0.05 : 0, t, 0.1);
  const skid = active && car && !car.falling ? clamp(((car.drift || 0) - 70) / 200, 0, 0.12) : 0;
  audio.skid.gain.setTargetAtTime(skid, t, 0.05);
  const rumble = active && car && car.off && !car.falling ? clamp(speed / 300, 0, 1) * 0.25 : 0;
  audio.rumble.gain.setTargetAtTime(rumble, t, 0.08);
}
document.addEventListener('pointerdown', e => { if (e.target.closest('button')) sfx.click(); });

// ---------- High scores ----------
// Three backends, picked at start-up: the Cloudflare Worker API (when the game is
// served by it), the Claude artifact database (the preview link), else this device only.
const Scores = {
  mode: 'local', token: null, ready: null, db: null,
  init() {
    this.ready = (async () => {
      try {
        const r = await fetch('api/scores?track=breakfast&limit=1', { cache: 'no-store' });
        if (r.ok && (r.headers.get('content-type') || '').includes('json')) { this.mode = 'api'; return; }
      } catch (e) {}
      if (window.claude && typeof window.claude.use === 'function') {
        try {
          const db = await Promise.race([window.claude.use('db'), new Promise(r => setTimeout(() => r(null), 10000))]);
          if (db) { this.db = db; this.mode = 'artifact'; return; }
        } catch (e) {}
      }
      this.mode = 'local';
    })();
    return this.ready;
  },
  label() { return this.mode === 'local' ? 'Saved on this device' : 'Global leaderboard'; },
  async start(trackId) {
    this.token = null;
    await this.ready;
    if (this.mode !== 'api') return;
    try {
      const r = await fetch('api/start', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ track: trackId }) });
      if (r.ok) this.token = (await r.json()).token;
    } catch (e) {}
  },
  local() { try { return JSON.parse(localStorage.getItem('tabletop-racers-scores') || '{}'); } catch (e) { return {}; } },
  bestPerName(list) {
    const best = new Map();
    for (const e of list) if (!best.has(e.name) || e.time < best.get(e.name).time) best.set(e.name, e);
    return [...best.values()].sort((a, b) => a.time - b.time).slice(0, 10).map((e, i) => ({ rank: i + 1, name: e.name, time: e.time }));
  },
  async top(trackId) {
    await this.ready;
    if (this.mode === 'api') {
      const r = await fetch(`api/scores?track=${trackId}&limit=10`, { cache: 'no-store' });
      if (!r.ok) throw new Error('Leaderboard unavailable');
      return (await r.json()).scores;
    }
    if (this.mode === 'artifact') {
      const snap = await this.db.collection('scores_' + trackId).orderBy('time').limit(200).get();
      return this.bestPerName(snap.docs.map(d => d.data()).filter(d => typeof d.name === 'string' && typeof d.time === 'number'));
    }
    return this.bestPerName(this.local()[trackId] || []);
  },
  async submit(trackId, name, time, place) {
    await this.ready;
    if (this.mode === 'api') {
      const r = await fetch('api/scores', { method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ track: trackId, name, time_ms: Math.round(time * 1000), place, token: this.token }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || 'Could not save score');
      this.token = null;
      return j.scores;
    }
    if (this.mode === 'artifact') {
      await this.db.collection('scores_' + trackId).add({ name, time, place, at: Date.now() });
      return this.top(trackId);
    }
    const all = this.local(); (all[trackId] = all[trackId] || []).push({ name, time, place, at: Date.now() });
    all[trackId] = all[trackId].sort((a, b) => a.time - b.time).slice(0, 50);
    try { localStorage.setItem('tabletop-racers-scores', JSON.stringify(all)); } catch (e) {}
    return this.top(trackId);
  },
};
Scores.init();

function cleanName(n) { return n.normalize('NFKC').replace(/[^\p{L}\p{N} _.-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 12); }
function esc(v) { return String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }

function renderScoreRows(el, scores, highlightName) {
  if (!scores.length) { el.innerHTML = '<tr><td class="empty">No times yet. Be the first!</td></tr>'; return; }
  let marked = false;
  el.innerHTML = scores.map(s => {
    const me = !marked && highlightName && s.name === highlightName; if (me) marked = true;
    return `<tr class="${me ? 'me' : ''}"><td>${s.rank === 1 ? '🥇' : s.rank === 2 ? '🥈' : s.rank === 3 ? '🥉' : s.rank}</td><td>${esc(s.name)}</td><td>${fmt(s.time)}</td></tr>`;
  }).join('');
}

async function loadScores(el, trackId, note, highlightName) {
  el.innerHTML = '<tr><td class="empty">Loading…</td></tr>';
  try {
    const list = await Scores.top(trackId);
    renderScoreRows(el, list, highlightName);
    if (note) note.textContent = Scores.label();
  } catch (e) { el.innerHTML = '<tr><td class="empty">Leaderboard unavailable right now.</td></tr>'; }
}

let scoresTab = 0;
function showScores() {
  show('menu', false); show('scores', true);
  const tabs = document.getElementById('scoreTabs');
  const draw = () => {
    tabs.innerHTML = TRACKS.map((t, i) => `<button class="tab${i === scoresTab ? ' on' : ''}" data-i="${i}">${t.name}</button>`).join('');
    loadScores(document.getElementById('scoreTable'), TRACKS[scoresTab].id, document.getElementById('scoreNote'), save.name);
  };
  tabs.onclick = e => { const b = e.target.closest('button'); if (b) { scoresTab = +b.dataset.i; draw(); } };
  draw();
}
document.getElementById('scoresBtn').onclick = showScores;
document.getElementById('scoresBack').onclick = showMenu;

function setupScoreEntry(def, time, place) {
  const form = document.getElementById('nameForm'), input = document.getElementById('nameInput'), err = document.getElementById('nameErr');
  const table = document.getElementById('hiTable');
  document.getElementById('hiTitle').textContent = `${def.name} top 10`;
  err.textContent = '';
  input.value = save.name || '';
  form.classList.remove('hidden');
  form.querySelector('button').disabled = false;
  loadScores(table, def.id, document.getElementById('hiNote'), null);
  form.onsubmit = async e => {
    e.preventDefault();
    const name = cleanName(input.value);
    if (!name) { err.textContent = 'Type a name (letters or numbers, up to 12).'; return; }
    form.querySelector('button').disabled = true; err.textContent = 'Saving…';
    try {
      save.name = name; persist();
      const list = await Scores.submit(def.id, name, time, place);
      form.classList.add('hidden'); err.textContent = '';
      renderScoreRows(table, list, name);
      sfx.lap(false);
    } catch (ex) { err.textContent = ex.message || 'Could not save score.'; form.querySelector('button').disabled = false; }
  };
}

// ---------- Race state ----------
let track = null, cars = [], state = 'menu', raceTime = 0, countdown = 0, finishOrder = [], trackIndex = 0;
let lastFrame = 0;

function nearestIndex(car, guess, range) {
  const { center, N } = track;
  let best = guess, bestD = Infinity;
  for (let k = -range; k <= range; k++) {
    const i = (guess + k + N) % N, c = center[i];
    const d = (c[0] - car.x) ** 2 + (c[1] - car.y) ** 2;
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
    const ci = (N - 4 - row * 4) % N;
    const dir = dirs[ci], nx = -Math.sin(dir), ny = Math.cos(dir);
    const side = (col === 0 ? -1 : 1) * def.width * 0.22;
    // Player starts at the back of the grid.
    return {
      ...r, ai: i !== 0, x: center[ci][0] + nx * side, y: center[ci][1] + ny * side, a: dir,
      vx: 0, vy: 0, z: 0, falling: 0, idx: ci, lap: 0, half: true, finished: false, finishTime: 0,
      offset: (Math.random() - 0.5) * def.width * 0.35, skill: def.ai.speed * (0.96 + Math.random() * 0.06),
      wobble: Math.random() * 10, off: false, lastSafe: ci,
    };
  });
  // Put the player at the back of the grid.
  const p = cars.shift(); const last = cars.pop();
  [p.x, last.x] = [last.x, p.x]; [p.y, last.y] = [last.y, p.y]; [p.idx, last.idx] = [last.idx, p.idx];
  cars.unshift(p); cars.push(last);
  cars.forEach(c => { c.lastSafe = c.idx; });
  cam.x = cars[0].x; cam.y = cars[0].y;
  particles = [];
  raceTime = 0; countdown = 3.5; finishOrder = []; state = 'countdown';
  show('menu', false); show('results', false); show('pause', false);
  show('hud', true); show('controls', true);
  Scores.start(track.def.id);
  initAudio();
  if (audio && audio.ac.state === 'suspended') audio.ac.resume();
}

function respawn(car) {
  const i = car.lastSafe, c = track.center[i];
  car.x = c[0]; car.y = c[1]; car.a = track.dirs[i]; car.vx = car.vy = 0; car.z = 0; car.falling = 0; car.idx = i;
}

function updateCar(car, dt, ctl) {
  const def = track.def;
  if (car.falling > 0) {
    car.falling += dt; car.z -= 600 * dt * car.falling * 3; car.x += car.vx * dt; car.y += car.vy * dt;
    if (car.falling > 0.9) respawn(car);
    return;
  }
  const [ni, dist] = nearestIndex(car, car.idx, 14);
  // Lap counting by wrapping around the centerline index.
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
  if (!car.off) car.lastSafe = ni;

  let inPuddle = false;
  if (def.puddles) for (const [px, py, pr] of def.puddles) if (Math.hypot(car.x - px, car.y - py) < pr) inPuddle = true;

  const fx = Math.cos(car.a), fy = Math.sin(car.a);
  let fwd = car.vx * fx + car.vy * fy;
  let lat = -car.vx * fy + car.vy * fx;
  const maxSp = MAX_SPEED * (car.off ? 0.55 : 1) * (car.ai ? car.skill : 1);

  if (ctl.brake) fwd -= (fwd > 0 ? BRAKE : ACCEL * 0.6) * dt;
  else if (ctl.throttle) fwd += ACCEL * ctl.throttle * dt * (fwd < maxSp ? 1 : 0);
  if (fwd > maxSp) fwd -= (fwd - maxSp) * Math.min(1, 3 * dt);
  if (fwd < -REVERSE_MAX) fwd = -REVERSE_MAX;
  const drag = car.off ? def.offDrag : 0.35;
  fwd -= fwd * drag * dt;

  // Steering scales with speed so a stopped car can't spin in place.
  const steerAmt = clamp(Math.abs(fwd) / 120, 0, 1) * (1 - clamp((Math.abs(fwd) - 250) / 400, 0, 0.35));
  car.a += ctl.steer * 3.1 * steerAmt * dt * Math.sign(fwd || 1);

  const grip = inPuddle ? 1.1 : (car.off ? def.offGrip : def.grip);
  lat *= Math.exp(-grip * dt);
  const nfx = Math.cos(car.a), nfy = Math.sin(car.a);
  car.vx = nfx * fwd - nfy * lat;
  car.vy = nfy * fwd + nfx * lat;
  car.x += car.vx * dt; car.y += car.vy * dt;
  car.drift = Math.abs(lat);
  carEffects(car, dt, inPuddle);

  // Edges: fall off tables/beds, bounce off skirting boards on floors.
  const m = 6;
  if (car.x < -m || car.y < -m || car.x > def.w + m || car.y > def.h + m) {
    if (def.falls) { car.falling = 0.01; if (!car.ai) sfx.fall(); }
    else {
      if (car.x < 0 || car.x > def.w) car.vx *= -0.4;
      if (car.y < 0 || car.y > def.h) car.vy *= -0.4;
      car.x = clamp(car.x, 0, def.w); car.y = clamp(car.y, 0, def.h);
    }
  }

  // Props: circular or oriented-box collision, push out and lose speed.
  for (const pr of track.props) {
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
}

function aiControl(car, dt) {
  const { center, N, def } = { ...track, def: track.def };
  car.wobble += dt;
  const speed = Math.hypot(car.vx, car.vy);
  const look = 4 + Math.floor(speed / 40);
  const ti = (car.idx + look) % N, t = center[ti], dir = track.dirs[ti];
  const err = (1 - def.ai.accuracy) * Math.sin(car.wobble * 1.3) * def.width * 0.4;
  const off = car.offset + err;
  const tx = t[0] - Math.sin(dir) * off, ty = t[1] + Math.cos(dir) * off;
  const want = Math.atan2(ty - car.y, tx - car.x);
  const d = angDiff(car.a, want);
  // Corner speed: look further ahead and slow down for sharp turns.
  const far = track.dirs[(car.idx + look + 10) % N];
  const bend = Math.abs(angDiff(track.dirs[car.idx], far));
  const target = MAX_SPEED * car.skill * (1 - clamp(bend * (0.55 - def.ai.accuracy * 0.2), 0, 0.55));
  // Gentle rubber band so races stay close.
  const player = cars[0];
  const gap = progress(car) - progress(player);
  const band = clamp(-gap / (track.length * 0.25), -0.08, 0.1);
  return {
    steer: clamp(d * 3, -1, 1),
    throttle: speed < target * (1 + band) ? 1 : 0,
    brake: speed > target * 1.15 + 30 ? 1 : 0,
  };
}

// ---------- Effects: particles and skid marks ----------
let particles = [];
function emit(x, y, n, color, speed, up, life, size) {
  for (let i = 0; i < n && particles.length < 400; i++) {
    const a = Math.random() * Math.PI * 2, sp = speed * (0.4 + Math.random() * 0.6);
    particles.push({ x, y, z: 2, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, vz: up * (0.5 + Math.random()), life, max: life, color, size: size * (0.6 + Math.random() * 0.8) });
  }
}
function spark(x, y, power) { if (power > 0.6) emit(x, y, Math.min(14, 3 + power * 2), '#ffd166', 160, 120, 0.35, 2.5); }
function onImpact(car, power) {
  if (!car.ai) sfx.crash(power);
  spark(car.x, car.y, power / 50);
}
function updateParticles(dt) {
  for (const p of particles) {
    p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.vz -= 500 * dt;
    if (p.z < 0) { p.z = 0; p.vz *= -0.3; p.vx *= 0.6; p.vy *= 0.6; }
  }
  particles = particles.filter(p => p.life > 0);
}
// Called every physics step for each car: skid marks, dust and splashes.
function carEffects(car, dt, inPuddle) {
  const def = track.def, speed = Math.hypot(car.vx, car.vy);
  const back = [car.x - Math.cos(car.a) * 10, car.y - Math.sin(car.a) * 10];
  if (car.drift > 70 && !car.falling && !inPuddle) {
    const nx = -Math.sin(car.a) * 7, ny = Math.cos(car.a) * 7;
    for (const s of [1, -1]) {
      const pt = [back[0] + nx * s, back[1] + ny * s], key = s > 0 ? 'skidL' : 'skidR', prev = car[key];
      if (prev && Math.hypot(pt[0] - prev[0], pt[1] - prev[1]) < 30) stampSkid(prev[0], prev[1], pt[0], pt[1], clamp(car.drift / 500, 0.05, 0.22));
      car[key] = pt;
    }
  } else { car.skidL = car.skidR = null; }
  if (car.off && speed > 80 && Math.random() < dt * 30) emit(back[0], back[1], 1, def.surface.dust, 50, 90, 0.6, 3);
  if (inPuddle && speed > 60 && Math.random() < dt * 40) emit(back[0], back[1], 2, 'rgba(174,214,241,.9)', 70, 160, 0.5, 2.5);
  if (inPuddle && !car.wasWet && !car.ai) sfx.splash();
  car.wasWet = inPuddle;
}

function progress(car) { return car.lap * track.N + car.idx + (car.finished ? 1e6 - car.finishTime : 0); }

function collideCars() {
  for (let i = 0; i < cars.length; i++) for (let j = i + 1; j < cars.length; j++) {
    const a = cars[i], b = cars[j]; if (a.falling || b.falling) continue;
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), min = CAR_R * 2;
    if (d < min && d > 0) {
      const nx = dx / d, ny = dy / d, push = (min - d) / 2;
      a.x -= nx * push; a.y -= ny * push; b.x += nx * push; b.y += ny * push;
      const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
      if (rv < 0) { if (!a.ai || !b.ai) sfx.bump(-rv); spark((a.x + b.x) / 2, (a.y + b.y) / 2, -rv / 60); const imp = -rv * 0.6; a.vx -= imp * nx; a.vy -= imp * ny; b.vx += imp * nx; b.vy += imp * ny; }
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
      if (car.finished && !car.ai) continue;
      const ctl = car.ai || car.finished ? aiControl(car, dt) : readControls();
      updateCar(car, dt, ctl);
    }
    collideCars();
    if (state === 'racing' && cars[0].finished) endRace();
  }
  const p = cars[0];
  if (p) {
    // Look ahead in the direction of travel so you can see corners coming.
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
  let msg = '';
  podium ? sfx.win() : sfx.lose();
  if (podium) {
    if (!save.best[def.id] || t < save.best[def.id]) save.best[def.id] = t;
    if (trackIndex + 2 > save.unlocked && trackIndex + 1 < TRACKS.length) {
      save.unlocked = trackIndex + 2;
      sfx.unlock();
      msg = `🔓 Unlocked: ${TRACKS[trackIndex + 1].name} (${TRACKS[trackIndex + 1].difficulty})`;
    } else if (trackIndex + 1 >= TRACKS.length) msg = place === 1 ? '🏆 Champion of the whole house!' : 'You conquered the house! Go for 1st?';
    persist();
  } else msg = 'Finish in the top 3 to unlock the next track.';
  document.getElementById('resTitle').textContent = place === 1 ? '1ST PLACE!' : podium ? `${ordinal(place)} PLACE` : `${ordinal(place)}… TRY AGAIN`;
  document.getElementById('resMsg').textContent = msg;
  document.getElementById('resTable').innerHTML = order.map((c, i) =>
    `<tr class="${c.ai ? '' : 'me'}"><td>${i + 1}</td><td><span style="color:${c.body}">■</span> ${c.name}</td><td>${c.finished ? fmt(c.finishTime) : 'still racing'}</td></tr>`).join('');
  const btns = document.getElementById('resBtns');
  btns.innerHTML = '';
  if (podium && trackIndex + 1 < TRACKS.length) addBtn(btns, 'Next track ▶', '', () => startRace(trackIndex + 1));
  addBtn(btns, 'Race again', podium ? 'alt' : '', () => startRace(trackIndex));
  addBtn(btns, 'Menu', 'alt', showMenu);
  setupScoreEntry(def, t, place);
  setTimeout(() => { show('results', true); show('controls', false); }, 900);
}

function addBtn(parent, label, cls, fn) {
  const b = document.createElement('button'); b.className = 'btn ' + cls; b.textContent = label; b.onclick = fn; parent.appendChild(b);
}
function ordinal(n) { return n + (['th', 'st', 'nd', 'rd'][n] || 'th'); }
function fmt(t) { const m = Math.floor(t / 60), s = t - m * 60; return `${m}:${s.toFixed(1).padStart(4, '0')}`; }

// ---------- Rendering ----------
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = clamp(Math.round(((n >> 16) & 255) * f), 0, 255), g = clamp(Math.round(((n >> 8) & 255) * f), 0, 255), b = clamp(Math.round((n & 255) * f), 0, 255);
  return `rgb(${r},${g},${b})`;
}
// Seeded random so textures look the same every race.
function rng(seed) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

function poly(pts, fill, stroke) {
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 0.6; ctx.stroke(); }
}

// Draw an oriented box standing on the ground (or at z0).
function drawBox(cx, cy, ang, l, w, z0, h, top, side, outline = true) {
  const c = Math.cos(ang), s = Math.sin(ang);
  const corners = [[l / 2, w / 2], [-l / 2, w / 2], [-l / 2, -w / 2], [l / 2, -w / 2]].map(([u, v]) => [cx + u * c - v * s, cy + u * s + v * c]);
  const edge = outline ? 'rgba(0,0,0,.25)' : null;
  for (let i = 0; i < 4; i++) {
    const a = corners[i], b = corners[(i + 1) % 4];
    const mx = (a[0] + b[0]) / 2 - cx, my = (a[1] + b[1]) / 2 - cy;
    if (mx + my <= 0) continue; // faces pointing away from the viewer
    const light = 0.62 + 0.25 * (mx - my) / Math.hypot(mx, my);
    poly([iso(a[0], a[1], z0), iso(b[0], b[1], z0), iso(b[0], b[1], z0 + h), iso(a[0], a[1], z0 + h)], shade(side, light), edge);
  }
  poly(corners.map(p => iso(p[0], p[1], z0 + h)), top, edge);
  // soft highlight along the top edges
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
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(sx, sy - h, rx - 1, ry - 0.5, 0, Math.PI * 1.05, Math.PI * 1.6); ctx.stroke();
  if (inner) {
    const ig = ctx.createLinearGradient(0, sy - h - ry, 0, sy - h + ry);
    ig.addColorStop(0, shade(inner, 0.7)); ig.addColorStop(1, inner);
    ctx.fillStyle = ig; ctx.beginPath(); ctx.ellipse(sx, sy - h + 3, rx * 0.84, ry * 0.84, 0, 0, Math.PI * 2); ctx.fill();
  }
  return [sx, sy - h, rx, ry];
}

function dot(x, y, z, r, color) { const [sx, sy] = iso(x, y, z); ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(sx, sy, r * 1.4, r * 0.75, 0, 0, Math.PI * 2); ctx.fill(); }

function drawProp(p) {
  if (p.t === 'cyl') {
    const [tx, ty, rx, ry] = drawCyl(p.x, p.y, p.r, 0, p.h, p.top, p.side, p.inner);
    if (p.deco === 'cereal') {
      const R = rng(7);
      for (let i = 0; i < 70; i++) {
        const a = R() * Math.PI * 2, d = Math.sqrt(R()) * 0.78;
        ctx.fillStyle = ['#e9a23b', '#d35400', '#f5cba7', '#c0392b'][i % 4];
        ctx.beginPath(); ctx.ellipse(tx + Math.cos(a) * rx * d, ty + 3 + Math.sin(a) * ry * d, 4, 2.4, a, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#bdc3c7'; ctx.save(); ctx.translate(tx + rx * 0.3, ty - 10); ctx.rotate(-0.5); ctx.fillRect(-4, -60, 8, 70); ctx.beginPath(); ctx.ellipse(0, 14, 12, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); // spoon
    } else if (p.deco === 'mug') {
      ctx.strokeStyle = shade(p.side, 0.8); ctx.lineWidth = 9;
      ctx.beginPath(); ctx.ellipse(tx + rx + 8, ty + p.h * 0.5, 16, 22, 0, -Math.PI / 2, Math.PI / 2); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.font = 'bold 18px system-ui'; ctx.textAlign = 'center'; ctx.fillText('♥', tx - 5, ty + p.h * 0.6);
      ctx.fillStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(tx - 10 + i * 10, ty - 14 - i * 6, 4, 8, 0, 0, Math.PI * 2); ctx.fill(); } // steam
    } else if (p.deco === 'duck') {
      const [hx, hy] = iso(p.x + p.r * 0.35, p.y + p.r * 0.35, p.h + 30);
      ctx.fillStyle = '#f4d03f'; ctx.beginPath(); ctx.arc(hx, hy, p.r * 0.75, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = '#e67e22'; ctx.beginPath(); ctx.moveTo(hx + 20, hy + 4); ctx.lineTo(hx + 52, hy + 12); ctx.lineTo(hx + 22, hy + 20); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#1b2631'; ctx.beginPath(); ctx.arc(hx + 12, hy - 8, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(hx + 13.5, hy - 9.5, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = shade('#f1c40f', 0.85); ctx.beginPath(); ctx.ellipse(tx - 25, ty + 6, 30, 14, -0.4, 0, Math.PI * 2); ctx.fill(); // wing
    } else if (p.deco === 'plant') {
      const R = rng(3);
      for (let i = 0; i < 14; i++) {
        const a = R() * Math.PI * 2, len = 60 + R() * 70;
        ctx.save(); ctx.translate(tx, ty); ctx.rotate(Math.PI + Math.cos(a) * 0.9);
        ctx.fillStyle = i % 2 ? '#27ae60' : '#1e8449';
        ctx.beginPath(); ctx.ellipse(0, len / 2, 12, len / 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
    } else if (p.deco === 'clock') {
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(tx, ty, rx * 0.8, ry * 0.8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#2c3e50'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx + 18, ty - 5); ctx.moveTo(tx, ty); ctx.lineTo(tx - 6, ty - 12); ctx.stroke();
      for (const s of [-1, 1]) { ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.arc(tx + s * rx * 0.6, ty - ry - 6, 10, 0, Math.PI * 2); ctx.fill(); }
    } else if (p.deco === 'bottle') {
      drawCyl(p.x, p.y, p.r * 0.4, p.h, 22, '#f5f5f5', '#ecf0f1');
      const [lx, ly] = iso(p.x, p.y, p.h * 0.55); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(lx - 22, ly - 14, 44, 26);
      ctx.fillStyle = '#7d3c98'; ctx.font = 'bold 10px system-ui'; ctx.textAlign = 'center'; ctx.fillText('SUDS', lx, ly + 3);
    } else if (p.deco === 'drain') {
      ctx.strokeStyle = '#2c3e50'; ctx.lineWidth = 3;
      for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(tx + i * 12, ty - ry * 0.6); ctx.lineTo(tx + i * 12, ty + ry * 0.6); ctx.stroke(); }
    }
  } else {
    if (p.deco === 'book') {
      drawBox(p.x, p.y, p.ang, p.l - 8, p.w - 4, 4, p.h - 8, '#fdfefe', '#f4ecd8');
      drawBox(p.x, p.y, p.ang, p.l, p.w, p.h - 4, 4, p.top, p.side);
      drawBox(p.x, p.y, p.ang, p.l, p.w, 0, 4, p.top, p.side);
      const [lx, ly] = iso(p.x, p.y, p.h); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText('ZOOM!', lx, ly + 4);
      return;
    }
    const corners = drawBox(p.x, p.y, p.ang, p.l, p.w, 0, p.h, p.top, p.side);
    const c = Math.cos(p.ang), s = Math.sin(p.ang);
    const at = (u, v, z) => iso(p.x + u * c - v * s, p.y + u * s + v * c, z);
    if (p.deco === 'label') {
      poly([at(-p.l / 2 + 15, -p.w / 2 + 10, p.h), at(p.l / 2 - 15, -p.w / 2 + 10, p.h), at(p.l / 2 - 15, p.w / 2 - 10, p.h), at(-p.l / 2 + 15, p.w / 2 - 10, p.h)], '#c0392b');
      const [lx, ly] = at(0, 0, p.h); ctx.fillStyle = '#fff'; ctx.font = 'bold 16px system-ui'; ctx.textAlign = 'center'; ctx.fillText('CRUNCH', lx, ly + 5);
    } else if (p.deco === 'toast') {
      poly([at(-p.l / 2 + 10, -p.w / 2 + 8, p.h + 0.5), at(p.l / 2 - 10, -p.w / 2 + 8, p.h + 0.5), at(p.l / 2 - 10, p.w / 2 - 8, p.h + 0.5), at(-p.l / 2 + 10, p.w / 2 - 8, p.h + 0.5)], '#e8c07a');
      poly([at(-20, -15, p.h + 1), at(25, -18, p.h + 1), at(20, 12, p.h + 1), at(-15, 18, p.h + 1)], '#c0392b'); // jam
    } else if (p.deco === 'remote') {
      const cols = ['#e74c3c', '#2ecc71', '#f1c40f', '#3498db'];
      for (let i = 0; i < 4; i++) dot(...rot(p, 60 - i * 16, -8), p.h + 1, 3.5, cols[i]);
      for (let i = 0; i < 9; i++) dot(...rot(p, -10 - Math.floor(i / 3) * 18, -12 + (i % 3) * 12), p.h + 1, 3, '#7f8c8d');
    } else if (p.deco === 'block') {
      const [lx, ly] = at(0, 0, p.h); ctx.fillStyle = '#fff'; ctx.font = 'bold 30px system-ui'; ctx.textAlign = 'center';
      ctx.fillText(p.top === '#e74c3c' ? 'A' : 'B', lx, ly + 10);
    } else if (p.deco === 'pillow') {
      ctx.strokeStyle = 'rgba(0,0,0,.08)'; ctx.lineWidth = 2;
      for (let i = -2; i <= 2; i++) { const a = at(i * 40, -p.w / 2 + 10, p.h), b = at(i * 40 + 20, p.w / 2 - 10, p.h); ctx.beginPath(); ctx.moveTo(...a); ctx.quadraticCurveTo(a[0] + 10, (a[1] + b[1]) / 2, ...b); ctx.stroke(); }
    } else if (p.deco === 'tube') {
      drawCyl(...rot(p, p.l / 2 + 10, 0), 22, 0, 30, '#ecf0f1', '#ecf0f1');
      const [lx, ly] = at(0, 0, p.h); ctx.fillStyle = '#3498db'; ctx.font = 'bold 13px system-ui'; ctx.textAlign = 'center'; ctx.fillText('MINTY', lx, ly + 4);
    }
  }
}
function rot(p, u, v) { const c = Math.cos(p.ang), s = Math.sin(p.ang); return [p.x + u * c - v * s, p.y + u * s + v * c]; }

function drawCar(car) {
  const z = car.z, c = Math.cos(car.a), s = Math.sin(car.a);
  const at = (u, v) => [car.x + u * c - v * s, car.y + u * s + v * c];
  if (car.falling === 0) {
    ctx.save(); ctx.setTransform(...groundMatrix());
    ctx.translate(car.x + 3, car.y - 1); ctx.rotate(car.a);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(-CAR_L / 2 - 2, -CAR_W / 2 - 2, CAR_L + 4, CAR_W + 4, 6); ctx.fill();
    ctx.restore();
  }
  // Wheels, with the far pair first.
  const wheels = [[9, 8.5], [-9, 8.5], [9, -8.5], [-9, -8.5]].map(([u, v]) => at(u, v)).sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]));
  for (const [wx, wy] of wheels) { drawBox(wx, wy, car.a, 8, 4, z, 7, '#2d2d2d', '#151515', false); }
  drawBox(car.x, car.y, car.a, CAR_L, CAR_W - 3, z + 3, 3, car.dark, car.dark);            // chassis
  drawBox(car.x, car.y, car.a, CAR_L - 2, CAR_W, z + 5, 4.5, car.body, car.dark);           // body
  // Racing stripe and bonnet vent.
  const st = [at(13, -2), at(-13, -2), at(-13, 2), at(13, 2)].map(p => iso(p[0], p[1], z + 9.6));
  poly(st, 'rgba(255,255,255,.85)');
  // Lights: headlights at the nose, tail lights at the back.
  const front = at(14.2, 0), rear = at(-14.2, 0);
  const lights = () => {
    for (const v of [-5, 5]) {
      const f = at(14.2, v), r = at(-14.2, v);
      drawBox(f[0], f[1], car.a, 1.5, 4, z + 6, 2.6, '#fffbe0', '#fff3a0', false);
      drawBox(r[0], r[1], car.a, 1.5, 4, z + 6, 2.6, '#ff6b6b', '#c0392b', false);
    }
  };
  const cab = at(-2.5, 0), spoil = at(-12.5, 0);
  const cabin = () => {
    drawBox(cab[0], cab[1], car.a, 14, 13, z + 9.5, 5.5, shade(car.body, 1.18), '#22313f');
    // windscreen glint
    const g = [at(4.6, -5), at(4.6, 5)].map(p => iso(p[0], p[1], z + 13));
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(...g[0]); ctx.lineTo(...g[1]); ctx.stroke();
  };
  const spoiler = () => {
    for (const v of [-5, 5]) { const q = at(-12.5, v); drawBox(q[0], q[1], car.a, 1.5, 1.5, z + 9.5, 4, '#222', '#111', false); }
    drawBox(spoil[0], spoil[1], car.a, 4, CAR_W + 1, z + 13.5, 1.6, car.dark, shade(car.dark, 0.7));
  };
  const rearCloser = rear[0] + rear[1] > front[0] + front[1];
  lights();
  if (rearCloser) { cabin(); spoiler(); } else { spoiler(); cabin(); }
  // Race number on the roof.
  const [rx, ry] = iso(cab[0], cab[1], z + 15.2);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(rx, ry, 5.5, 3.2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#111'; ctx.font = 'bold 6px system-ui'; ctx.textAlign = 'center'; ctx.fillText(car.num, rx, ry + 2.2);
  if (car.ai) {
    const [tx, ty] = iso(car.x, car.y, z + 34);
    ctx.font = 'bold 11px system-ui';
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillText(car.name, tx + 1, ty + 1);
    ctx.fillStyle = car.body; ctx.fillText(car.name, tx, ty);
  }
}

function drawParticle(p) {
  const [sx, sy] = iso(p.x, p.y, p.z);
  ctx.globalAlpha = clamp(p.life / p.max, 0, 1);
  ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(sx, sy, p.size, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
}

function viewMatrix() {
  const [px, py] = iso(cam.x, cam.y);
  const s = zoom * DPR;
  return [s, 0, 0, s, W * DPR / 2 - px * s, H * DPR * 0.55 - py * s];
}
function groundMatrix(z = 0) {
  const [a, b, c, d, e, f] = viewMatrix();
  // compose view * iso([1,0.5],[-1,0.5]), raised or lowered by z
  return [a, d * 0.5, -a, d * 0.5, e, f - z * d];
}

// Pre-render the whole surface (texture, road, kerbs, start line) once per race.
function buildGroundCanvas(t) {
  const def = t.def, sf = def.surface, cv = document.createElement('canvas');
  cv.width = def.w; cv.height = def.h;
  const g = cv.getContext('2d'), R = rng(def.w + def.h);
  g.fillStyle = sf.base; g.fillRect(0, 0, def.w, def.h);
  g.strokeStyle = sf.alt; g.fillStyle = sf.alt;
  if (sf.kind === 'wood') {
    for (let y = 0; y < def.h; y += 190) {           // planks with grain and knots
      g.fillStyle = shade(sf.base, 0.92 + R() * 0.16); g.fillRect(0, y, def.w, 190);
      g.lineWidth = 2; g.strokeStyle = shade(sf.base, 0.72);
      for (let k = 0; k < 9; k++) {
        const yy = y + 10 + k * 20 + R() * 6; g.beginPath(); g.moveTo(0, yy);
        for (let x = 0; x <= def.w; x += 60) g.lineTo(x, yy + Math.sin(x * 0.004 + k + y) * 5);
        g.globalAlpha = 0.35; g.stroke(); g.globalAlpha = 1;
      }
      for (let k = 0; k < 3; k++) {
        const kx = R() * def.w, ky = y + 30 + R() * 130;
        g.fillStyle = shade(sf.base, 0.6); g.beginPath(); g.ellipse(kx, ky, 18, 7, 0, 0, Math.PI * 2); g.fill();
        g.strokeStyle = shade(sf.base, 0.7); g.lineWidth = 2; g.beginPath(); g.ellipse(kx, ky, 30, 12, 0, 0, Math.PI * 2); g.stroke();
      }
      g.fillStyle = shade(sf.base, 0.5); g.fillRect(0, y, def.w, 3);
    }
    for (let i = 0; i < 160; i++) { g.fillStyle = R() < 0.5 ? '#f5d58b' : '#d9a95c'; g.beginPath(); g.ellipse(R() * def.w, R() * def.h, 2 + R() * 3, 1.5 + R() * 2, R() * 3, 0, Math.PI * 2); g.fill(); } // crumbs
  } else if (sf.kind === 'rug') {
    for (let i = 0; i < 6; i++) { g.lineWidth = 18; g.strokeStyle = i % 2 ? sf.alt : '#c9a227'; g.globalAlpha = i % 2 ? 1 : 0.5; g.strokeRect(60 + i * 70, 60 + i * 70, def.w - 120 - i * 140, def.h - 120 - i * 140); }
    g.globalAlpha = 1;
    for (let i = 0; i < 9000; i++) { g.fillStyle = R() < 0.5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.07)'; g.fillRect(R() * def.w, R() * def.h, 2, 5); } // pile
    g.fillStyle = '#e8d9b5'; for (let x = 0; x < def.w; x += 14) { g.fillRect(x, 0, 5, 18); g.fillRect(x, def.h - 18, 5, 18); } // fringe
  } else if (sf.kind === 'quilt') {
    const pal = ['#6c8ec4', '#5d7fb5', '#7fa1d6', '#e8a0bf', '#f7f1e3'];
    for (let x = 0; x < def.w; x += 150) for (let y = 0; y < def.h; y += 150) {
      g.fillStyle = pal[Math.floor(R() * 3)]; g.fillRect(x, y, 150, 150);
      if (R() < 0.3) { g.fillStyle = 'rgba(255,255,255,.25)'; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(x + 37 + (k % 2) * 76, y + 37 + Math.floor(k / 2) * 76, 14, 0, Math.PI * 2); g.fill(); } }
    }
    g.setLineDash([10, 10]); g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.45)';
    for (let x = 0; x < def.w; x += 150) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, def.h); g.stroke(); }
    for (let y = 0; y < def.h; y += 150) { g.beginPath(); g.moveTo(0, y); g.lineTo(def.w, y); g.stroke(); }
    g.setLineDash([]);
    for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(0,0,0,.08)'; g.lineWidth = 6; g.beginPath(); const x = R() * def.w, y = R() * def.h; g.moveTo(x, y); g.quadraticCurveTo(x + 60, y + R() * 80 - 40, x + 120, y + R() * 40); g.stroke(); } // wrinkles
  } else if (sf.kind === 'tile') {
    for (let x = 0; x < def.w; x += 110) for (let y = 0; y < def.h; y += 110) {
      const tg = g.createLinearGradient(x, y, x + 110, y + 110);
      const b = R() < 0.15 ? sf.alt : sf.base; tg.addColorStop(0, shade(b, 1.05)); tg.addColorStop(1, shade(b, 0.95));
      g.fillStyle = tg; g.fillRect(x, y, 110, 110);
      g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x + 8, y + 8, 30, 4);
    }
    g.lineWidth = 6; g.strokeStyle = '#f8f9f9';
    for (let x = 0; x <= def.w; x += 110) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, def.h); g.stroke(); }
    for (let y = 0; y <= def.h; y += 110) { g.beginPath(); g.moveTo(0, y); g.lineTo(def.w, y); g.stroke(); }
  }
  if (def.puddles) for (const [px, py, pr] of def.puddles) {
    const pg = g.createRadialGradient(px, py, pr * 0.2, px, py, pr);
    pg.addColorStop(0, 'rgba(93,173,226,.7)'); pg.addColorStop(1, 'rgba(93,173,226,.3)');
    g.fillStyle = pg; g.beginPath(); g.ellipse(px, py, pr, pr * 0.8, 0.4, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 3; g.beginPath(); g.ellipse(px, py, pr * 0.6, pr * 0.45, 0.4, 0, Math.PI * 2); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(px - pr * 0.3, py - pr * 0.2, pr * 0.3, pr * 0.1, 0.4, 0, Math.PI * 2); g.fill();
  }

  // Tape road: shadow, coloured edge tape, the road, then a sheen.
  const { center, dirs, N } = t;
  const path = () => { g.beginPath(); g.moveTo(center[0][0], center[0][1]); for (const p of center) g.lineTo(p[0], p[1]); g.closePath(); };
  g.lineJoin = 'round'; g.lineCap = 'round';
  path(); g.lineWidth = def.width + 24; g.strokeStyle = 'rgba(0,0,0,.18)'; g.stroke();
  path(); g.lineWidth = def.width + 16; g.strokeStyle = def.road.edge; g.stroke();
  path(); g.lineWidth = def.width; g.strokeStyle = def.road.color; g.stroke();
  path(); g.lineWidth = def.width * 0.6; g.strokeStyle = 'rgba(255,255,255,.12)'; g.stroke();
  for (let i = 0; i < 1500; i++) {                      // tape texture flecks
    const k = Math.floor(R() * N), off = (R() - 0.5) * def.width, p = center[k], d = dirs[k];
    g.fillStyle = R() < 0.5 ? 'rgba(0,0,0,.05)' : 'rgba(255,255,255,.12)';
    g.fillRect(p[0] - Math.sin(d) * off, p[1] + Math.cos(d) * off, 3, 3);
  }
  path(); g.lineWidth = 3; g.setLineDash([22, 26]); g.strokeStyle = 'rgba(0,0,0,.2)'; g.stroke(); g.setLineDash([]);

  // Red and white kerbs on the tighter bends.
  for (let i = 0; i < N; i++) {
    const bend = angDiff(dirs[(i - 4 + N) % N], dirs[(i + 4) % N]);
    if (Math.abs(bend) < 0.22) continue;
    const side = bend > 0 ? -1 : 1; // outside of the corner
    for (const sd of [side, -side]) {
      if (sd !== side && Math.abs(bend) < 0.4) continue;
      const p = center[i], d = dirs[i], off = sd * (def.width / 2 + 2);
      g.save(); g.translate(p[0] - Math.sin(d) * off, p[1] + Math.cos(d) * off); g.rotate(d);
      g.fillStyle = (i >> 0) % 2 ? '#e74c3c' : '#ffffff'; g.fillRect(-6.5, -7, 13, 14); g.restore();
    }
  }

  // Chequered start/finish line with a gantry shadow.
  const p0 = center[0], d0 = dirs[0];
  g.save(); g.translate(p0[0], p0[1]); g.rotate(d0);
  const sq = 10, half = def.width / 2;
  for (let r = 0; r < 3; r++) for (let k = -half; k < half; k += sq) { g.fillStyle = ((k / sq + r) & 1) ? '#111' : '#fff'; g.fillRect(-sq * 1.5 + r * sq, k, sq, sq); }
  g.restore();
  return cv;
}

// Stamp a skid mark permanently into the ground texture.
function stampSkid(x1, y1, x2, y2, a) {
  if (!track || !track.groundCtx) return;
  const g = track.groundCtx; g.strokeStyle = `rgba(20,20,20,${a})`; g.lineWidth = 3.5; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
}

function drawFloorAndLegs() {
  const def = track.def, sf = def.surface, depth = def.falls ? 320 : 14;
  if (!track.floorPat) {
    const pc = document.createElement('canvas'); pc.width = pc.height = 240; const g = pc.getContext('2d');
    g.fillStyle = sf.floor; g.fillRect(0, 0, 240, 240); g.fillStyle = sf.floorAlt;
    if (sf.floorKind === 'boards') { for (let y = 0; y < 240; y += 60) { g.fillRect(0, y, 240, 3); g.fillRect((y * 1.7) % 240, y, 3, 60); } }
    else if (sf.floorKind === 'tiles') { g.fillRect(0, 0, 120, 120); g.fillRect(120, 120, 120, 120); }
    else { for (let i = 0; i < 1600; i++) g.fillRect(Math.random() * 240, Math.random() * 240, 2, 2); }
    track.floorPat = ctx.createPattern(pc, 'repeat');
  }
  ctx.setTransform(...groundMatrix(-depth));
  ctx.fillStyle = track.floorPat; ctx.fillRect(-2500, -2500, def.w + 5000, def.h + 5000);
  ctx.fillStyle = `rgba(10,6,3,${def.falls ? 0.45 : 0.15})`; ctx.fillRect(-2500, -2500, def.w + 5000, def.h + 5000);
  if (def.falls) {
    ctx.setTransform(...viewMatrix());
    const legCol = sf.kind === 'wood' ? '#5e3b1d' : '#6d4c41';
    for (const [lx, ly] of [[def.w - 60, 60], [60, def.h - 60], [def.w - 60, def.h - 60]]) drawBox(lx, ly, 0, 50, 50, -depth, depth, legCol, legCol);
  }
}

function drawGround() {
  const def = track.def, sf = def.surface;
  // Thickness of the table / bed slab, or a floor edge.
  const depth = def.falls ? 60 : 14;
  ctx.setTransform(...viewMatrix());
  poly([iso(def.w, 0), iso(def.w, def.h), iso(def.w, def.h, -depth), iso(def.w, 0, -depth)], shade(sf.edge, 1.1));
  poly([iso(0, def.h), iso(def.w, def.h), iso(def.w, def.h, -depth), iso(0, def.h, -depth)], shade(sf.edge, 0.8));
  ctx.setTransform(...groundMatrix());
  ctx.drawImage(track.ground, 0, 0);
  // Prop shadows, cast away from a light in the top-left.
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
  for (const c of [...cars].reverse()) { const q = m(c.x, c.y); ctx.fillStyle = c.body; ctx.beginPath(); ctx.arc(q[0], q[1], c.ai ? 3.5 : 5, 0, Math.PI * 2); ctx.fill(); }
}

let vignette = null, vigKey = '';
function render() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#1d130c'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (!track) return;
  drawFloorAndLegs();
  // Falling cars draw beneath the surface.
  ctx.setTransform(...viewMatrix());
  for (const c of cars) if (c.falling) drawCar(c);
  drawGround();
  ctx.setTransform(...viewMatrix());
  const items = [
    ...track.props.map(p => ({ k: p.x + p.y, draw: () => drawProp(p) })),
    ...cars.filter(c => !c.falling).map(c => ({ k: c.x + c.y, draw: () => drawCar(c) })),
    ...particles.map(p => ({ k: p.x + p.y + 1, draw: () => drawParticle(p) })),
  ].sort((a, b) => a.k - b.k);
  for (const it of items) { ctx.setTransform(...viewMatrix()); it.draw(); }
  // Soft vignette for a cosy, toy-photo look.
  const key = canvas.width + 'x' + canvas.height;
  if (vigKey !== key) {
    vigKey = key;
    vignette = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, Math.min(canvas.width, canvas.height) * 0.35, canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height) * 0.75);
    vignette.addColorStop(0, 'rgba(0,0,0,0)'); vignette.addColorStop(1, 'rgba(0,0,0,.45)');
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = vignette; ctx.fillRect(0, 0, canvas.width, canvas.height);
  drawMinimap();
}

// ---------- HUD / UI ----------
function updateHud() {
  if (!track || !cars.length) return;
  const order = standings(), p = cars[0];
  document.getElementById('hudPos').textContent = `${order.indexOf(p) + 1}/${cars.length}`;
  document.getElementById('hudLap').textContent = `${clamp(p.lap, 1, track.def.laps)}/${track.def.laps}`;
  document.getElementById('hudTime').textContent = fmt(raceTime);
  const cd = document.getElementById('countdown');
  if (state === 'countdown') { cd.classList.remove('hidden'); cd.textContent = countdown > 3 ? 'READY' : Math.ceil(countdown); cd.style.fontSize = countdown > 3 ? '64px' : '120px'; }
  else if (state === 'racing' && raceTime < 0.8) { cd.classList.remove('hidden'); cd.textContent = 'GO!'; cd.style.fontSize = '120px'; }
  else cd.classList.add('hidden');
}

function show(id, on) { document.getElementById(id).classList.toggle('hidden', !on); }

function showMenu() {
  state = 'menu'; engineSound(null, false);
  show('results', false); show('pause', false); show('hud', false); show('controls', false); show('countdown', false); show('scores', false);
  const list = document.getElementById('trackList');
  list.innerHTML = '';
  TRACKS.forEach((t, i) => {
    const locked = i >= save.unlocked;
    const b = document.createElement('button');
    b.className = 'card' + (locked ? ' locked' : '');
    b.style.background = `linear-gradient(135deg, ${t.surface.base}, ${t.surface.edge})`;
    b.innerHTML = `<div class="room">${i + 1}. ${t.room}</div><div class="name">${t.name}</div><span class="diff" style="color:${t.diffColor};background:#fff">${t.difficulty}</span>` +
      (locked ? '<div class="best">🔒 Finish top 3 on the previous track</div>' : save.best[t.id] ? `<div class="best">Best: ${fmt(save.best[t.id])}</div>` : '');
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
    // Fixed sub-steps keep the physics stable on slow phones.
    const steps = Math.ceil(dt / 0.0167);
    for (let i = 0; i < steps; i++) update(dt / steps);
  }
  render();
  updateHud();
  requestAnimationFrame(frame);
}

// Menu backdrop: show the first track behind the menu.
track = buildTrack(TRACKS[0]);
cam.x = track.def.w / 2; cam.y = track.def.h / 2;
showMenu();
requestAnimationFrame(frame);

// Debug hook for automated tests.
window.__ttr = { TRACKS, startRace, get state() { return state; }, get cars() { return cars; }, get track() { return track; }, input, save };
