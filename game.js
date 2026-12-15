// Table-Top Racers: an isometric tiny-car racer on household tracks.
'use strict';

// ---------- Track data ----------
// Coordinates are top-down world units; rendering projects them isometrically.
const TRACKS = [
  {
    id: 'breakfast', name: 'Breakfast Run', room: 'Dining table', difficulty: 'Beginner', diffColor: '#27ae60',
    w: 1700, h: 1100, width: 160, laps: 3, falls: true,
    surface: { base: '#a8703f', alt: '#96612f', kind: 'wood', edge: '#5e3b1d' },
    road: { color: '#efe6d2', edge: '#3d7fd1' },
    grip: 7, offGrip: 5, offDrag: 1.6,
    ai: { speed: 0.80, accuracy: 0.6 },
    points: [[300, 280], [850, 220], [1400, 280], [1520, 550], [1400, 830], [850, 880], [300, 830], [180, 550]],
    props: [
      { t: 'cyl', x: 850, y: 550, r: 150, h: 46, top: '#f5f5f5', side: '#dcdcdc', inner: '#e9c46a' }, // cereal bowl
      { t: 'cyl', x: 560, y: 550, r: 48, h: 70, top: '#6b3e1e', side: '#c0392b' }, // mug
      { t: 'box', x: 1150, y: 550, l: 160, w: 90, h: 140, top: '#f1c40f', side: '#e67e22', ang: 0.3 }, // cereal box
      { t: 'cyl', x: 80, y: 120, r: 22, h: 60, top: '#ecf0f1', side: '#bdc3c7' }, // salt
      { t: 'cyl', x: 1620, y: 1000, r: 22, h: 60, top: '#2c3e50', side: '#34495e' }, // pepper
      { t: 'box', x: 1600, y: 130, l: 120, w: 80, h: 12, top: '#f4d58d', side: '#c9a25a', ang: -0.2 }, // toast
    ],
  },
  {
    id: 'rug', name: 'Rug Rally', room: 'Living room floor', difficulty: 'Intermediate', diffColor: '#f39c12',
    w: 2100, h: 1500, width: 140, laps: 3, falls: false,
    surface: { base: '#7b2d3a', alt: '#8f3a47', kind: 'rug', edge: '#4a1a22' },
    road: { color: '#e8d9b5', edge: '#f1c40f' },
    grip: 6.5, offGrip: 4, offDrag: 2.2,
    ai: { speed: 0.90, accuracy: 0.75 },
    points: [[300, 300], [900, 250], [1200, 520], [1650, 300], [1850, 700], [1550, 1150], [1050, 950], [650, 1250], [250, 1000], [430, 640]],
    props: [
      { t: 'box', x: 950, y: 650, l: 220, w: 60, h: 26, top: '#2c3e50', side: '#1a252f', ang: 0.5 }, // remote
      { t: 'box', x: 1500, y: 700, l: 70, w: 70, h: 70, top: '#e74c3c', side: '#c0392b', ang: 0.2 }, // toy block
      { t: 'box', x: 1620, y: 790, l: 70, w: 70, h: 70, top: '#3498db', side: '#2471a3', ang: -0.4 },
      { t: 'cyl', x: 500, y: 450, r: 60, h: 18, top: '#bdc3c7', side: '#7f8c8d' }, // coaster
      { t: 'box', x: 1100, y: 1350, l: 300, w: 180, h: 60, top: '#16a085', side: '#0e6655', ang: 0.1 }, // cushion
      { t: 'cyl', x: 1950, y: 1300, r: 70, h: 120, top: '#27ae60', side: '#a04000' }, // plant pot
    ],
  },
  {
    id: 'bedroom', name: 'Duvet Dash', room: 'Bedroom', difficulty: 'Advanced', diffColor: '#e74c3c',
    w: 2250, h: 1650, width: 128, laps: 3, falls: true,
    surface: { base: '#5d7fb5', alt: '#6c8ec4', kind: 'quilt', edge: '#2f4a73' },
    road: { color: '#f7f1e3', edge: '#e84393' },
    grip: 6, offGrip: 3.5, offDrag: 2.6,
    ai: { speed: 0.97, accuracy: 0.85 },
    points: [[300, 300], [1000, 220], [1120, 600], [720, 720], [800, 1040], [1400, 1020], [1500, 420], [1920, 320], [2020, 900], [1720, 1420], [900, 1460], [300, 1320], [200, 800]],
    props: [
      { t: 'box', x: 420, y: 560, l: 260, w: 160, h: 70, top: '#fdfefe', side: '#d5d8dc', ang: 0 }, // pillow
      { t: 'box', x: 1250, y: 1250, l: 140, w: 100, h: 50, top: '#8e44ad', side: '#5b2c6f', ang: 0.4 }, // book
      { t: 'box', x: 1720, y: 700, l: 130, w: 60, h: 40, top: '#f39c12', side: '#b9770e', ang: -0.6 }, // slipper
      { t: 'cyl', x: 1100, y: 850, r: 45, h: 40, top: '#ecf0f1', side: '#95a5a6' }, // alarm clock
      { t: 'box', x: 1950, y: 1500, l: 200, w: 130, h: 30, top: '#1abc9c', side: '#117a65', ang: 0.2 }, // comic
    ],
  },
  {
    id: 'bathroom', name: 'Soap Slide', room: 'Bathroom tiles', difficulty: 'Expert', diffColor: '#8e44ad',
    w: 2050, h: 1650, width: 118, laps: 3, falls: false,
    surface: { base: '#d6eaf8', alt: '#aed6f1', kind: 'tile', edge: '#5d8aa8' },
    road: { color: '#fde3c8', edge: '#16a085' },
    grip: 3.2, offGrip: 2.2, offDrag: 1.4,
    ai: { speed: 1.02, accuracy: 0.92 },
    puddles: [[1250, 300, 110], [1450, 1350, 120], [380, 1000, 100]],
    points: [[300, 250], [1700, 250], [1800, 620], [1300, 720], [1720, 1020], [1760, 1380], [1050, 1430], [900, 920], [600, 1370], [250, 1220], [460, 820], [250, 520]],
    props: [
      { t: 'cyl', x: 1150, y: 1000, r: 55, h: 55, top: '#f7dc6f', side: '#f1c40f' }, // rubber duck
      { t: 'box', x: 1000, y: 520, l: 120, w: 70, h: 35, top: '#f5b7b1', side: '#e6a0a0', ang: 0.3 }, // soap
      { t: 'box', x: 600, y: 600, l: 260, w: 60, h: 50, top: '#ffffff', side: '#3498db', ang: -0.3 }, // toothpaste
      { t: 'cyl', x: 1960, y: 1120, r: 50, h: 110, top: '#a569bd', side: '#7d3c98' }, // shampoo
      { t: 'cyl', x: 1900, y: 1550, r: 60, h: 20, top: '#5d6d7e', side: '#34495e' }, // drain
    ],
  },
];

const RACERS = [
  { name: 'You', body: '#e74c3c', dark: '#922b21' },
  { name: 'Zippy', body: '#3498db', dark: '#1f618d' },
  { name: 'Nugget', body: '#f1c40f', dark: '#b7950b' },
  { name: 'Bolt', body: '#2ecc71', dark: '#1e8449' },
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
  return { def, center, dirs, N, length, props };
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
const input = { left: false, right: false, gas: true, brake: false };
const keys = {};
window.addEventListener('keydown', e => {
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
bindHold('btnBrake', 'brake');
const gasBtn = document.getElementById('btnGas');
gasBtn.addEventListener('pointerdown', e => { e.preventDefault(); input.gas = !input.gas; gasBtn.classList.toggle('on', input.gas); });

function readControls() {
  const kUp = keys.ArrowUp || keys.KeyW, kDown = keys.ArrowDown || keys.KeyS || keys.Space;
  const usingKeys = kUp || kDown || keys.ArrowLeft || keys.ArrowRight || keys.KeyA || keys.KeyD;
  return {
    steer: ((input.right || keys.ArrowRight || keys.KeyD) ? 1 : 0) - ((input.left || keys.ArrowLeft || keys.KeyA) ? 1 : 0),
    throttle: kUp ? 1 : (usingKeys ? 0 : (input.gas ? 1 : 0)),
    brake: (input.brake || kDown) ? 1 : 0,
  };
}

// ---------- Audio (tiny engine hum + beeps) ----------
let audio = null;
function initAudio() {
  if (audio) return;
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ac.createOscillator(), gain = ac.createGain(), filt = ac.createBiquadFilter();
    osc.type = 'sawtooth'; filt.type = 'lowpass'; filt.frequency.value = 600; gain.gain.value = 0;
    osc.connect(filt).connect(gain).connect(ac.destination); osc.start();
    audio = { ac, osc, gain };
  } catch (e) { audio = null; }
}
function beep(freq, dur = 0.15) {
  if (!audio) return;
  const { ac } = audio, o = ac.createOscillator(), g = ac.createGain();
  o.frequency.value = freq; g.gain.value = 0.12;
  g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
  o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + dur);
}
function engineSound(speed, active) {
  if (!audio) return;
  const t = audio.ac.currentTime;
  audio.osc.frequency.setTargetAtTime(55 + Math.abs(speed) * 0.45, t, 0.05);
  audio.gain.gain.setTargetAtTime(active ? 0.035 : 0, t, 0.1);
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
  raceTime = 0; countdown = 3.5; finishOrder = []; state = 'countdown';
  input.gas = true; gasBtn.classList.add('on');
  show('menu', false); show('results', false); show('pause', false);
  show('hud', true); show('controls', true);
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

  // Edges: fall off tables/beds, bounce off skirting boards on floors.
  const m = 6;
  if (car.x < -m || car.y < -m || car.x > def.w + m || car.y > def.h + m) {
    if (def.falls) { car.falling = 0.01; if (!car.ai) beep(180, 0.4); }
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
        const vn = car.vx * nx + car.vy * ny; if (vn < 0) { car.vx -= 1.5 * vn * nx; car.vy -= 1.5 * vn * ny; car.vx *= 0.7; car.vy *= 0.7; }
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
        const vn = car.vx * nx + car.vy * ny; if (vn < 0) { car.vx -= 1.5 * vn * nx; car.vy -= 1.5 * vn * ny; car.vx *= 0.7; car.vy *= 0.7; }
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

function progress(car) { return car.lap * track.N + car.idx + (car.finished ? 1e6 - car.finishTime : 0); }

function collideCars() {
  for (let i = 0; i < cars.length; i++) for (let j = i + 1; j < cars.length; j++) {
    const a = cars[i], b = cars[j]; if (a.falling || b.falling) continue;
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), min = CAR_R * 2;
    if (d < min && d > 0) {
      const nx = dx / d, ny = dy / d, push = (min - d) / 2;
      a.x -= nx * push; a.y -= ny * push; b.x += nx * push; b.y += ny * push;
      const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
      if (rv < 0) { const imp = -rv * 0.6; a.vx -= imp * nx; a.vy -= imp * ny; b.vx += imp * nx; b.vy += imp * ny; }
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
    engineSound(Math.hypot(p.vx, p.vy), state === 'racing' || state === 'countdown');
  }
}

function endRace() {
  state = 'results';
  engineSound(0, false);
  const order = standings();
  const place = order.indexOf(cars[0]) + 1;
  const def = track.def;
  const podium = place <= 3;
  const t = cars[0].finishTime;
  let msg = '';
  if (podium) {
    if (!save.best[def.id] || t < save.best[def.id]) save.best[def.id] = t;
    if (trackIndex + 2 > save.unlocked && trackIndex + 1 < TRACKS.length) {
      save.unlocked = trackIndex + 2;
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

function poly(pts, fill) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }

// Draw an oriented box standing on the ground (or at z0).
function drawBox(cx, cy, ang, l, w, z0, h, top, side) {
  const c = Math.cos(ang), s = Math.sin(ang);
  const corners = [[l / 2, w / 2], [-l / 2, w / 2], [-l / 2, -w / 2], [l / 2, -w / 2]].map(([u, v]) => [cx + u * c - v * s, cy + u * s + v * c]);
  for (let i = 0; i < 4; i++) {
    const a = corners[i], b = corners[(i + 1) % 4];
    const mx = (a[0] + b[0]) / 2 - cx, my = (a[1] + b[1]) / 2 - cy;
    if (mx + my <= 0) continue; // faces pointing away from the viewer
    const light = 0.62 + 0.25 * (mx - my) / Math.hypot(mx, my);
    poly([iso(a[0], a[1], z0), iso(b[0], b[1], z0), iso(b[0], b[1], z0 + h), iso(a[0], a[1], z0 + h)], shade(side, light));
  }
  poly(corners.map(p => iso(p[0], p[1], z0 + h)), top);
}

function drawCyl(cx, cy, r, z0, h, top, side, inner) {
  const [sx, sy] = iso(cx, cy, z0), rx = r * Math.SQRT2, ry = r * Math.SQRT2 / 2;
  const grd = ctx.createLinearGradient(sx - rx, 0, sx + rx, 0);
  grd.addColorStop(0, shade(side, 0.75)); grd.addColorStop(0.5, shade(side, 1.08)); grd.addColorStop(1, shade(side, 0.6));
  ctx.fillStyle = grd;
  ctx.beginPath();
  ctx.ellipse(sx, sy, rx, ry, 0, 0, Math.PI);
  ctx.lineTo(sx - rx, sy - h);
  ctx.ellipse(sx, sy - h, rx, ry, 0, Math.PI, 0, true);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = top; ctx.beginPath(); ctx.ellipse(sx, sy - h, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  if (inner) { ctx.fillStyle = inner; ctx.beginPath(); ctx.ellipse(sx, sy - h + 4, rx * 0.82, ry * 0.82, 0, 0, Math.PI * 2); ctx.fill(); }
}

function drawCar(car) {
  const z = car.z;
  if (car.falling === 0) {
    // shadow
    ctx.save(); ctx.setTransform(...groundMatrix());
    ctx.translate(car.x, car.y); ctx.rotate(car.a);
    ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(-CAR_L / 2 - 2, -CAR_W / 2 - 2, CAR_L + 4, CAR_W + 4);
    ctx.restore();
  }
  const c = Math.cos(car.a), s = Math.sin(car.a);
  // wheels
  for (const [u, v] of [[9, 9], [-9, 9], [9, -9], [-9, -9]]) {
    const wx = car.x + u * c - v * s, wy = car.y + u * s + v * c;
    drawBox(wx, wy, car.a, 8, 4, z, 6, '#222', '#111');
  }
  drawBox(car.x, car.y, car.a, CAR_L, CAR_W, z + 3, 7, car.body, car.dark);
  const cx = car.x - 2 * c, cy = car.y - 2 * s;
  drawBox(cx, cy, car.a, 14, 13, z + 10, 6, shade(car.body, 1.15), '#2c3e50');
  // name tag for rivals
  if (car.ai) {
    const [tx, ty] = iso(car.x, car.y, z + 30);
    ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillText(car.name, tx + 1, ty + 1);
    ctx.fillStyle = car.body; ctx.fillText(car.name, tx, ty);
  }
}

function viewMatrix() {
  const [px, py] = iso(cam.x, cam.y);
  const s = zoom * DPR;
  return [s, 0, 0, s, W * DPR / 2 - px * s, H * DPR * 0.55 - py * s];
}
function groundMatrix() {
  const [a, b, c, d, e, f] = viewMatrix();
  // compose view * iso([1,0.5],[-1,0.5])
  return [a, d * 0.5, -a, d * 0.5, e, f];
}

function drawGround() {
  const def = track.def, sf = def.surface;
  // Thickness of the table / bed slab, or a floor edge.
  const depth = def.falls ? 60 : 14;
  ctx.setTransform(...viewMatrix());
  poly([iso(def.w, 0), iso(def.w, def.h), iso(def.w, def.h, -depth), iso(def.w, 0, -depth)], shade(sf.edge, 1.1));
  poly([iso(0, def.h), iso(def.w, def.h), iso(def.w, def.h, -depth), iso(0, def.h, -depth)], shade(sf.edge, 0.8));

  ctx.setTransform(...groundMatrix());
  ctx.fillStyle = sf.base; ctx.fillRect(0, 0, def.w, def.h);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, def.w, def.h); ctx.clip();
  ctx.strokeStyle = sf.alt; ctx.fillStyle = sf.alt;
  if (sf.kind === 'wood') {
    ctx.lineWidth = 3;
    for (let y = 20; y < def.h; y += 38) { ctx.beginPath(); ctx.moveTo(0, y); for (let x = 0; x <= def.w; x += 80) ctx.lineTo(x, y + Math.sin(x * 0.01 + y) * 6); ctx.stroke(); }
    ctx.lineWidth = 2; ctx.strokeStyle = shade(sf.base, 0.75);
    for (let y = 0; y < def.h; y += 190) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(def.w, y); ctx.stroke(); }
  } else if (sf.kind === 'rug') {
    for (let i = 0; i < 6; i++) { ctx.lineWidth = 18; ctx.strokeRect(60 + i * 70, 60 + i * 70, def.w - 120 - i * 140, def.h - 120 - i * 140); }
    ctx.fillStyle = shade(sf.base, 1.25);
    for (let x = 0; x < def.w; x += 25) { ctx.fillRect(x, 0, 8, 22); ctx.fillRect(x, def.h - 22, 8, 22); }
  } else if (sf.kind === 'quilt') {
    for (let x = 0; x < def.w; x += 150) for (let y = 0; y < def.h; y += 150) if (((x + y) / 150) % 2 === 0) ctx.fillRect(x, y, 150, 150);
    ctx.setLineDash([10, 10]); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.35)';
    for (let x = 0; x < def.w; x += 150) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, def.h); ctx.stroke(); }
    for (let y = 0; y < def.h; y += 150) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(def.w, y); ctx.stroke(); }
    ctx.setLineDash([]);
  } else if (sf.kind === 'tile') {
    ctx.lineWidth = 6; ctx.strokeStyle = '#ffffff';
    for (let x = 0; x <= def.w; x += 110) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, def.h); ctx.stroke(); }
    for (let y = 0; y <= def.h; y += 110) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(def.w, y); ctx.stroke(); }
  }
  if (def.puddles) for (const [px, py, pr] of def.puddles) {
    ctx.fillStyle = 'rgba(93, 173, 226, .55)'; ctx.beginPath(); ctx.ellipse(px, py, pr, pr * 0.8, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.ellipse(px - pr * 0.3, py - pr * 0.2, pr * 0.3, pr * 0.12, 0.4, 0, Math.PI * 2); ctx.fill();
  }

  // Tape road with coloured edges.
  const { center } = track;
  const path = () => { ctx.beginPath(); ctx.moveTo(center[0][0], center[0][1]); for (const p of center) ctx.lineTo(p[0], p[1]); ctx.closePath(); };
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  path(); ctx.lineWidth = def.width + 16; ctx.strokeStyle = def.road.edge; ctx.stroke();
  path(); ctx.lineWidth = def.width; ctx.strokeStyle = def.road.color; ctx.stroke();
  path(); ctx.lineWidth = 3; ctx.setLineDash([22, 26]); ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.stroke(); ctx.setLineDash([]);

  // Chequered start/finish line.
  const p0 = center[0], d0 = track.dirs[0];
  ctx.save(); ctx.translate(p0[0], p0[1]); ctx.rotate(d0);
  const sq = 10, half = def.width / 2;
  for (let r = 0; r < 2; r++) for (let k = -half; k < half; k += sq) {
    ctx.fillStyle = ((k / sq + r) & 1) ? '#111' : '#fff';
    ctx.fillRect(-sq + r * sq, k, sq, sq);
  }
  ctx.restore();
  ctx.restore();
}

function drawMinimap() {
  const def = track.def, size = Math.min(130, W * 0.3);
  const sc = size / (def.w + def.h);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  const ox = W - size / 2 - 12, oy = Math.max(12, 0) + 14 + (def.w * sc) / 2 - (def.w - def.h) * sc / 4;
  const m = (x, y) => [ox + (x - y) * sc, oy - (def.w + def.h) * sc / 4 + (x + y) * sc / 2];
  ctx.beginPath(); track.center.forEach((p, i) => { const q = m(p[0], p[1]); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath();
  ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(0,0,0,.45)'; ctx.stroke();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.stroke();
  for (const c of [...cars].reverse()) { const q = m(c.x, c.y); ctx.fillStyle = c.body; ctx.beginPath(); ctx.arc(q[0], q[1], c.ai ? 3.5 : 5, 0, Math.PI * 2); ctx.fill(); }
}

function render() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
  g.addColorStop(0, '#3b2a1e'); g.addColorStop(1, '#1d130c');
  ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (!track) return;
  // Falling cars draw beneath the surface.
  ctx.setTransform(...viewMatrix());
  for (const c of cars) if (c.falling) drawCar(c);
  drawGround();
  ctx.setTransform(...viewMatrix());
  const items = [
    ...track.props.map(p => ({ k: p.x + p.y, draw: () => p.t === 'cyl' ? drawCyl(p.x, p.y, p.r, 0, p.h, p.top, p.side, p.inner) : drawBox(p.x, p.y, p.ang, p.l, p.w, 0, p.h, p.top, p.side) })),
    ...cars.filter(c => !c.falling).map(c => ({ k: c.x + c.y, draw: () => drawCar(c) })),
  ].sort((a, b) => a.k - b.k);
  for (const it of items) { ctx.setTransform(...viewMatrix()); it.draw(); }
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
  state = 'menu'; engineSound(0, false);
  show('results', false); show('pause', false); show('hud', false); show('controls', false); show('countdown', false);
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
  if (state === 'racing' || state === 'countdown') { state = 'paused:' + state; show('pause', true); engineSound(0, false); }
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
