// Fragensätze, die die Lehrperson im Editor (lehrperson/fragen.html) geändert hat.
// GET: für alle (die Spiele laden die Änderungen). POST/DELETE: nur mit Lehrpersonen-Anmeldung (Cookie aus middleware.js).
import crypto from 'node:crypto';
import Redis from 'ioredis';

const KEY = 'ls:sets';
const SALT = 'lernspiele-lehrer-v1';
let redis = null;
function redisUrl() {
  for (const k of ['REDIS_URL', 'KV_URL', 'UPSTASH_REDIS_URL', 'STORAGE_URL']) if (/^rediss?:\/\//.test(process.env[k] || '')) return process.env[k];
  for (const [k, v] of Object.entries(process.env)) if (/^rediss?:\/\//.test(v || '') && /REDIS|KV|STORAGE/i.test(k)) return v;
  return null;
}
function db() { if (!redis) { const u = redisUrl(); if (u) { redis = new Redis(u, { maxRetriesPerRequest: 2, enableReadyCheck: false }); redis.on('error', e => console.error('redis', e.message)); } } return redis; }
export const authToken = pw => crypto.createHash('sha256').update(pw + ':' + SALT).digest('hex');
function isTeacher(req) {
  const pw = ['LEHRER_PASSWORD', 'LEHRER_PASSWORT', 'LEHRERPASSWORD', 'LEHRERPASSWORT', 'LEHRER_PW'].map(n => (process.env[n] || '').trim()).find(Boolean)
    || (Object.entries(process.env).find(([k, v]) => /^\s*lehrer_?passw(or[dt])?\s*$/i.test(k) && (v || '').trim()) || [])[1]?.trim();
  if (!pw) return false;
  const m = (req.headers.cookie || '').match(/(?:^|;\s*)lehrer_auth=([^;]*)/);
  return !!m && m[1] === authToken(pw);
}
function send(res, code, obj) { res.statusCode = code; res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(obj)); }
async function body(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body);
  let raw = ''; for await (const ch of req) { raw += ch; if (raw.length > 600000) throw new Error('zu gross'); }
  return JSON.parse(raw || '{}');
}
const str = (v, max) => typeof v === 'string' && v.trim() && v.length <= max;
function clean(cards) {
  if (!Array.isArray(cards) || cards.length > 800) return null;
  const out = [];
  for (const c of cards) {
    if (!c || !str(c.q, 600) || !str(c.a, 200) || !str(c.t, 40)) return null;
    const o = { t: c.t, q: c.q.trim(), a: c.a.trim() };
    if (str(c.g, 40)) o.g = c.g;
    if (str(c.img, 40)) o.img = c.img;
    if (Array.isArray(c.m) && c.m.length === 2 && c.m.every(Number.isFinite)) o.m = c.m;
    if (c.loc === true) o.loc = true;
    if (Array.isArray(c.w)) { const w = c.w.filter(v => str(v, 200)).map(v => v.trim()).slice(0, 9); if (w.length) o.w = w; }
    if (str(c.x, 600)) o.x = c.x.trim();
    if (['der', 'die', 'das', 'pl', 'zahl', 'tun', 'name', 'name_f'].includes(c.ga)) o.ga = c.ga;
    if (c.frei) o.frei = 1;
    if (Array.isArray(c.d)) { const d = c.d.filter(v => str(v, 200)).map(v => v.trim()).slice(0, 9); if (d.length) o.d = d; }
    out.push(o);
  }
  return out;
}

export default async function handler(req, res) {
  const r = db();
  try {
    if (req.method === 'GET') {
      if (!r) return send(res, 200, { sets: {}, redis: false });
      const all = await r.hgetall(KEY), sets = {};
      for (const [id, v] of Object.entries(all || {})) { try { sets[id] = JSON.parse(v); } catch (e) { } }
      return send(res, 200, { sets, redis: true, teacher: isTeacher(req) });
    }
    if (!isTeacher(req)) return send(res, 401, { error: 'login' });
    if (!r) return send(res, 503, { error: 'no-redis' });
    if (req.method === 'POST') {
      const b = await body(req);
      if (!/^[\w-]{1,40}$/.test(b.id || '')) return send(res, 400, { error: 'id' });
      const cards = clean(b.cards); if (!cards) return send(res, 400, { error: 'cards' });
      const savedAt = new Date().toISOString();
      await r.hset(KEY, b.id, JSON.stringify({ cards, savedAt }));
      return send(res, 200, { ok: true, savedAt, n: cards.length });
    }
    if (req.method === 'DELETE') {
      const id = new URL(req.url, 'http://x').searchParams.get('id') || '';
      await r.hdel(KEY, id); return send(res, 200, { ok: true });
    }
    return send(res, 405, { error: 'method' });
  } catch (e) { return send(res, 500, { error: String(e.message || e) }); }
}
