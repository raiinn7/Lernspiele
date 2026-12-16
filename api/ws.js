// Spielverbindung für Quiz Live über die eigene Vercel-Seite (WebSocket).
// Der Server leitet nur Nachrichten weiter: Jede Seite hat eine Adresse (id) und schickt { to, d }.
// Mehrere Vercel-Instanzen werden über Redis (Vercel Marketplace, z. B. Upstash) verbunden.
// Ohne Redis klappt es nur, solange alle Verbindungen auf der gleichen Instanz landen.
import http from 'node:http';
import { WebSocketServer } from 'ws';
import Redis from 'ioredis';

const ID_RE = /^[A-Za-z0-9_-]{1,64}$/;
const MAX_MSG = 64 * 1024;

// Redis-Adresse: übliche Namen, sonst irgendeine Umgebungsvariable mit redis(s)://
function redisUrl() {
  for (const k of ['REDIS_URL', 'KV_URL', 'UPSTASH_REDIS_URL', 'STORAGE_URL']) if (/^rediss?:\/\//.test(process.env[k] || '')) return process.env[k];
  for (const [k, v] of Object.entries(process.env)) if (/^rediss?:\/\//.test(v || '') && /REDIS|KV|STORAGE/i.test(k)) return v;
  return null;
}
const RURL = redisUrl();
const INST = Math.random().toString(36).slice(2, 10);
let pub = null, sub = null;
if (RURL) {
  const o = { maxRetriesPerRequest: 2, enableReadyCheck: false };
  pub = new Redis(RURL, o); sub = new Redis(RURL, o);
  pub.on('error', e => console.error('redis pub', e.message)); sub.on('error', e => console.error('redis sub', e.message));
  sub.on('message', (ch, raw) => {
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (m.i === INST) return;
    const ws = local.get(ch.slice(3)); if (ws) out(ws, m.o);
  });
}

const local = new Map(); // id -> ws (nur diese Instanz)
function out(ws, o) { if (ws.readyState === 1) { try { ws.send(typeof o === 'string' ? o : JSON.stringify(o)); } catch (e) { } } }
function route(to, o) {
  const ws = local.get(to);
  if (ws) return out(ws, o);
  if (pub) pub.publish('ql:' + to, JSON.stringify({ i: INST, o })).catch(() => { });
}

const server = http.createServer((req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.end(JSON.stringify({ ok: true, ws: true, redis: !!pub, inst: INST }));
});
const wss = new WebSocketServer({ server, maxPayload: MAX_MSG });

wss.on('connection', (ws, req) => {
  const u = new URL(req.url, 'http://x');
  const id = u.searchParams.get('id') || '';
  if (!ID_RE.test(id)) { ws.close(1008, 'bad id'); return; }
  const old = local.get(id);
  if (old && old !== ws) { old._replaced = true; try { old.close(4000, 'replaced'); } catch (e) { } }
  local.set(id, ws);
  if (sub && !old) sub.subscribe('ql:' + id).catch(() => { });
  ws._contacts = new Set();
  let n = 0, t0 = Date.now();
  ws.on('message', raw => {
    if (Date.now() - t0 > 1000) { t0 = Date.now(); n = 0; }
    if (++n > 2000) return; // Bremse nur gegen echtes Fluten (die Spielleitung schickt bei 25 SuS gut 100 Nachrichten pro Sekunde)
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (!m || m.p) return; // Ping
    if (typeof m.to !== 'string' || !ID_RE.test(m.to)) return;
    ws._contacts.add(m.to);
    route(m.to, { from: id, d: m.d });
  });
  ws.on('close', () => {
    if (local.get(id) === ws) {
      local.delete(id);
      if (sub) sub.unsubscribe('ql:' + id).catch(() => { });
    }
    if (!ws._replaced) for (const to of ws._contacts) route(to, { from: id, bye: 1 });
  });
  out(ws, { hello: 1, redis: !!pub });
});

// Zum lokalen Testen: QL_PORT=3001 node api/ws.js
if (process.env.QL_PORT) server.listen(+process.env.QL_PORT);
export default server;
