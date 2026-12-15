// Table-Top Racers: serves the game (static assets) and a small high-score API backed by D1.
const TRACKS = ['breakfast', 'rug', 'bedroom', 'bathroom'];
const MIN_TIME_MS = 20000;          // no legit 3-lap race is faster than this
const BAD = /(fuck|shit|cunt|nigg|fagg|rape|nazi|hitler)/i;

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' },
});

async function ipHash(req) {
  const ip = req.headers.get('cf-connecting-ip') || 'unknown';
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('tabletopracers:' + ip));
  return [...new Uint8Array(d)].slice(0, 8).map(b => b.toString(16).padStart(2, '0')).join('');
}

function cleanName(n) {
  if (typeof n !== 'string') return null;
  const s = n.normalize('NFKC').replace(/[^\p{L}\p{N} _.-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 12);
  return s.length < 1 || BAD.test(s.replace(/[ _.-]/g, '')) ? null : s;
}

async function top(env, track, limit) {
  // Best time per name, so one player can't fill the whole table.
  const { results } = await env.DB.prepare(
    'SELECT name, MIN(time_ms) AS time_ms, MIN(created) AS created FROM scores WHERE track = ? GROUP BY name ORDER BY time_ms ASC, created ASC LIMIT ?'
  ).bind(track, limit).all();
  return results.map((r, i) => ({ rank: i + 1, name: r.name, time: r.time_ms / 1000 }));
}

async function readBody(req) {
  try { const t = await req.text(); return t.length > 2000 ? null : JSON.parse(t || '{}'); } catch { return null; }
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    const now = Date.now();
    try {
      if (req.method === 'GET' && url.pathname === '/api/scores') {
        const track = url.searchParams.get('track');
        if (!TRACKS.includes(track)) return json({ error: 'Unknown track' }, 400);
        const limit = Math.min(50, Math.max(1, parseInt(url.searchParams.get('limit') || '10', 10) || 10));
        return json({ scores: await top(env, track, limit) });
      }
      if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
      const origin = req.headers.get('origin');
      if (origin && origin !== url.origin) return json({ error: 'Forbidden' }, 403);
      const ip = await ipHash(req);
      const body = await readBody(req);
      if (!body || !TRACKS.includes(body.track)) return json({ error: 'Bad request' }, 400);

      if (url.pathname === '/api/start') {
        const { c } = await env.DB.prepare('SELECT COUNT(*) AS c FROM sessions WHERE ip = ? AND started > ?').bind(ip, now - 3600e3).first();
        if (c >= 200) return json({ error: 'Too many races. Try again later.' }, 429);
        const token = crypto.randomUUID();
        await env.DB.prepare('INSERT INTO sessions (id, track, started, ip) VALUES (?, ?, ?, ?)').bind(token, body.track, now, ip).run();
        await env.DB.prepare('DELETE FROM sessions WHERE started < ?').bind(now - 86400e3).run();
        return json({ token });
      }

      if (url.pathname === '/api/scores') {
        const name = cleanName(body.name);
        const time = Number.isInteger(body.time_ms) ? body.time_ms : -1;
        const place = Number.isInteger(body.place) ? body.place : -1;
        if (!name) return json({ error: 'Pick a different name (1 to 12 letters or numbers).' }, 400);
        if (typeof body.token !== 'string' || time < MIN_TIME_MS || time > 3600e3 || place < 1 || place > 4) return json({ error: 'Bad request' }, 400);
        const s = await env.DB.prepare('SELECT track, started, used, ip FROM sessions WHERE id = ?').bind(body.token).first();
        if (!s || s.used || s.ip !== ip || s.track !== body.track) return json({ error: 'That race has already been submitted.' }, 409);
        if (now - s.started < time) return json({ error: 'Score rejected.' }, 422);
        const upd = await env.DB.prepare('UPDATE sessions SET used = 1 WHERE id = ? AND used = 0').bind(body.token).run();
        if (!upd.meta.changes) return json({ error: 'That race has already been submitted.' }, 409);
        await env.DB.prepare('INSERT INTO scores (track, name, time_ms, place, created, ip) VALUES (?, ?, ?, ?, ?, ?)').bind(body.track, name, time, place, now, ip).run();
        const scores = await top(env, body.track, 10);
        const { c } = await env.DB.prepare(
          'SELECT COUNT(*) AS c FROM (SELECT name, MIN(time_ms) AS t FROM scores WHERE track = ? GROUP BY name) WHERE t < ?'
        ).bind(body.track, time).first();
        return json({ ok: true, name, rank: c + 1, scores });
      }
      return json({ error: 'Not found' }, 404);
    } catch (e) {
      return json({ error: 'Scoreboard unavailable' }, 503);
    }
  },
};
