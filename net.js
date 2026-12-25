// Gemeinsame Spielverbindung für Quiz Live und den Verbindungstest
'use strict';
function peerOpts() {
  const q = new URLSearchParams(location.search);
  if (q.get('peerhost')) return { host: q.get('peerhost'), port: +(q.get('peerport') || 9000), path: q.get('peerpath') || '/', secure: q.get('peersecure') === '1', debug: 1 };
  return { debug: 1 };
}
/* ---------- Verbindung ----------
   Standard: über die eigene Vercel-Seite (api/ws, WebSocket) – geht durch Schulfilter, weil es die gleiche Adresse ist.
   Reserve: PeerJS (direkte Verbindung), z. B. wenn die Seite ohne Server läuft (GitHub Pages, lokal).
   WsPeer ahmt die Teile der PeerJS-Schnittstelle nach, die Quiz Live braucht. */
const NET = { kind: 'peer', redis: false };
function wsBase() { const q = new URLSearchParams(location.search); return q.get('wsurl') || ((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/api/ws'); }
function netCheck() {
  const q = new URLSearchParams(location.search);
  if (q.get('net') === 'peer' || q.get('peerhost') || !/^https?:$/.test(location.protocol)) return Promise.resolve();
  const url = wsBase().replace(/^ws/, 'http') + '?ping=1';
  return Promise.race([
    fetch(url, { cache: 'no-store' }).then(r => r.ok ? r.json() : null).then(j => { if (j && j.ws) { NET.kind = 'ws'; NET.redis = !!j.redis; } }).catch(() => { }),
    new Promise(r => setTimeout(r, 3000)),
  ]);
}
function emitter(o) { const L = {}; o.on = (e, f) => { (L[e] = L[e] || []).push(f); return o; }; o.emit = (e, ...a) => (L[e] || []).slice().forEach(f => { try { f(...a); } catch (x) { console.error(x); } }); return o; }
class WsConn {
  constructor(peer, other, outgoing) { emitter(this); this.peer = peer.id; this._p = peer; this.other = other; this.out = outgoing; this.open = false; this.closed = false; this._bye = null; this._ack = null; }
  send(data) { if (!this.closed) this._p._raw(this.other, { m: data }); }
  close() { if (this.closed) return; this._p._raw(this.other, { c: 'close' }); this._end(); }
  _end() { if (this.closed) return; this.closed = true; this.open = false; clearTimeout(this._bye); clearTimeout(this._ack); this._p.conns.delete(this.other); this.emit('close'); }
  _hi(again) { // Anfrage an die Gegenseite; ohne Antwort gilt das Spiel als nicht gefunden
    this._p._raw(this.other, { c: 'hi' }); clearTimeout(this._ack);
    if (again) { // Nach einer Neuverbindung: Die Spielleitung verbindet sich evtl. gerade selbst neu → geduldig nachfragen statt abbrechen
      let n = 0; const re = () => { if (this.closed || this._acked) return; if (++n > 10) return this._end(); this._p._raw(this.other, { c: 'hi' }); this._ack = setTimeout(re, 3000); };
      this._acked = false; this._ack = setTimeout(re, 3000); return;
    }
    this._ack = setTimeout(() => { if (this.open || this.closed) return; this.closed = true; this._p.conns.delete(this.other); this._p.emit('error', { type: 'peer-unavailable' }); }, 6000);
  }
}
class WsPeer {
  constructor(id) {
    emitter(this); this.id = id || ('c' + Math.random().toString(36).slice(2, 12) + Date.now().toString(36));
    this.open = false; this.destroyed = false; this.disconnected = false; this.conns = new Map(); this.q = []; this.fails = 0; this._dial();
  }
  _dial() {
    if (this.destroyed) return;
    let ws; try { ws = new WebSocket(wsBase() + '?id=' + encodeURIComponent(this.id)); } catch (e) { return this._lost(); }
    this.ws = ws; let opened = false;
    ws.onopen = () => {
      opened = true; this.fails = 0; const first = !this.open; this.open = true;
      this.q.splice(0).forEach(s => ws.send(s));
      clearInterval(this._ping); this._ping = setInterval(() => { if (ws.readyState === 1) ws.send('{"p":1}'); }, 25000);
      if (first) this.emit('open', this.id);
      else this.conns.forEach(c => c.out ? c._hi(true) : this._raw(c.other, { c: 'back' })); // nach Neuverbindung wieder anmelden
    };
    ws.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch (x) { return; } if (m && m.from) this._in(m); };
    ws.onclose = ev => { clearInterval(this._ping); if (this.ws !== ws || this.destroyed) return; if (!opened) this.fails++; this._lost(); };
  }
  _lost() { // Vercel schliesst Verbindungen nach einigen Minuten: still neu verbinden
    if (this.destroyed) return;
    if (!this.open && this.fails >= 3) { this.fails = 0; this.emit('error', { type: 'network' }); }
    setTimeout(() => this._dial(), Math.min(500 * 2 ** Math.min(this.fails, 5), 8000));
  }
  _raw(to, d) { const s = JSON.stringify({ to, d }); if (this.ws && this.ws.readyState === 1) this.ws.send(s); else if (this.q.length < 300) this.q.push(s); }
  _in({ from, d, bye }) {
    let c = this.conns.get(from);
    if (bye) { if (c && !c.closed) { c.away = Date.now(); clearTimeout(c._bye); c._bye = setTimeout(() => c._end(), 12000); } return; } // kurz warten: vielleicht nur Neuverbindung
    if (!d || typeof d !== 'object') return;
    if (c) { c.away = 0; clearTimeout(c._bye); }
    if (d.c === 'hi') {
      if (!c) { c = new WsConn(this, from, false); this.conns.set(from, c); this.emit('connection', c); }
      this._raw(from, { c: 'ack' });
      if (!c.open) { c.open = true; c.emit('open'); }
    } else if (d.c === 'ack') {
      if (c && !c.closed) { clearTimeout(c._ack); c._acked = true; c.open = true; c.emit('open'); } // auch nach Neuverbindung: App meldet sich neu an
    } else if (d.c === 'back') { if (c && c.out) c._hi(true); }
    else if (d.c === 'close') { if (c) c._end(); }
    else if ('m' in d) { if (c && c.open) c.emit('data', d.m); else if (!c) this._raw(from, { c: 'close' }); }
  }
  connect(other) { const old = this.conns.get(other); if (old) old._end(); const c = new WsConn(this, other, true); this.conns.set(other, c); if (this.open) c._hi(); else this.on('open', () => c._hi()); return c; }
  reconnect() { }
  destroy() {
    if (this.destroyed) return; this.conns.forEach(c => { try { c.close(); } catch (e) { } });
    this.destroyed = true; this.open = false; clearInterval(this._ping); try { this.ws && this.ws.close(1000); } catch (e) { }
  }
}
/* Sicherung gegen «Einfrieren»: Nach einer Antwort muss die Spielleitung innert 4 s etwas schicken.
   Kommt nichts (Nachricht unterwegs verloren), meldet sich die Seite neu an – die Spielleitung
   schickt dann den aktuellen Stand (z. B. die Frage) nochmals. */
function replyWatch(rejoin, ms) {
  let t = null, n = 0; ms = ms || 4000;
  const fire = () => { t = null; try { rejoin(); } catch (e) { } if (++n < 6) t = setTimeout(fire, ms); };
  return { arm() { clearTimeout(t); n = 0; t = setTimeout(fire, ms); }, got() { clearTimeout(t); t = null; n = 0; }, stop() { clearTimeout(t); t = null; } };
}
/* Lesesperre: Bei jeder neuen Frage sind die Antworten zuerst 4 s ausgegraut (gegen blindes Drücken).
   key = Kennung der Frage; wird dieselbe Frage neu gezeichnet, läuft die Sperre einfach weiter. */
const READ_MS = 4000, RL = { key: null, until: 0 };
(function () { try { const st = document.createElement('style'); st.textContent = '.rlock{opacity:.45!important;cursor:not-allowed!important}.rlbar{height:8px;background:#e9eef1;border-radius:4px;overflow:hidden;margin:0 0 10px}.rlbar i{display:block;height:100%;background:#74c0fc;animation:rlfill linear forwards}@keyframes rlfill{from{width:0}to{width:100%}}.rlin{grid-column:1/-1;margin:0}'; document.head.appendChild(st); } catch (e) { } })();
function readLock(els, key, barBefore) {
  if (key !== RL.key) { RL.key = key; RL.until = Date.now() + READ_MS; }
  const left = RL.until - Date.now(); els = [...els].filter(Boolean);
  if (left <= 50 || !els.length) return;
  els.forEach(b => { if (!b.disabled) { b.disabled = true; b.classList.add('rlock'); } });
  let bar = null;
  if (barBefore && barBefore.parentNode) { bar = document.createElement('div'); bar.className = 'rlbar'; bar.innerHTML = `<i style="animation-duration:${left}ms"></i>`;
    // Bildfragen (Raster .split: Bild links, Antworten rechts): Balken zu den Antworten, sonst rutschen diese unter das Bild
    if (barBefore.parentNode.classList.contains('split')) { bar.classList.add('rlin'); barBefore.prepend(bar); } else barBefore.parentNode.insertBefore(bar, barBefore); }
  setTimeout(() => { els.forEach(b => { if (b.classList.contains('rlock')) { b.classList.remove('rlock'); b.disabled = false; } }); if (bar) bar.style.visibility = 'hidden'; }, left); // Platz behalten: Die Antworten sollen beim Freigeben nicht verrutschen
}
/* Personen: Jeder Tab der SuS hat eine Kennung (pid), die beim Seitenwechsel (Warteraum → Quiz → Tauziehen …) gleich bleibt.
   So sind zwei Kinder mit gleichem Vornamen zwei Personen, und dieselbe Person zählt nach dem Seitenwechsel nicht doppelt. */
let PID = '';
function persId() {
  if (!PID) {
    try { PID = sessionStorage.getItem('ls-pid') || ''; } catch (e) { }
    if (!PID) PID = 'p' + Math.random().toString(36).slice(2, 12) + Date.now().toString(36);
    try { sessionStorage.setItem('ls-pid', PID); } catch (e) { }
  }
  return PID;
}
const baseName = n => String(n || '').replace(/ \d+$/, '').toLowerCase(); // «Lena 2» → «lena»
const blockedName = (old, n) => [String(old || '').toLowerCase(), baseName(old)].includes(String(n || '').toLowerCase()); // entfernter Name (mit oder ohne Nummer)
function uniqueIn(taken, n) { // freier Name: «Lena», «Lena 2», «Lena 3» … (höchstens 16 Zeichen); taken = Set mit klein geschriebenen Namen
  if (!taken.has(n.toLowerCase())) return n;
  const b = n.replace(/ \d+$/, '');
  for (let i = 2; ; i++) { const s = ' ' + i, x = b.slice(0, 16 - s.length).trimEnd() + s; if (!taken.has(x.toLowerCase())) return x; }
}
function makePeer(id) { return NET.kind === 'ws' ? new WsPeer(id) : new Peer(id, peerOpts()); }
const netReady = () => !!EMBED || NET.kind === 'ws' || typeof Peer !== 'undefined';

/* ---------- Eingebettet in die Spielleitung (lehrperson/index.html) ----------
   Die Spielleitung hält den Raum (Code) offen. Ein Spiel im iframe bekommt statt einer echten Verbindung
   eine «BridgePeer»: Nachrichten der SuS kommen über postMessage von der Spielleitung. So können die SuS
   beim Spielwechsel im Raum bleiben. */
const EMBED = (() => {
  try { const q = new URLSearchParams(location.search); if (q.get('embed') === '1' && window.parent !== window && /^\d{5}$/.test(q.get('code') || '')) return { code: q.get('code') }; } catch (e) { }
  return null;
})();
class BridgeConn {
  constructor(id) { emitter(this); this.id = id; this.open = true; this.peer = 'bridge-' + id; }
  send(d) { if (this.open) parent.postMessage({ ls: 'send', id: this.id, d }, location.origin); }
  close() { if (!this.open) return; this.open = false; parent.postMessage({ ls: 'drop', id: this.id }, location.origin); this.emit('close'); }
}
class BridgePeer {
  constructor(id) {
    emitter(this); this.id = id; this.open = false; this.destroyed = false; this.disconnected = false; this.conns = new Map();
    window.addEventListener('message', e => {
      if (e.source !== parent || e.origin !== location.origin || !e.data || this.destroyed) return;
      const m = e.data;
      if (m.ls === 'open') { if (!this.open) { this.open = true; this.emit('open', this.id); } }
      else if (m.ls === 'conn') { const c = new BridgeConn(m.id); this.conns.set(m.id, c); this.emit('connection', c); setTimeout(() => c.emit('open'), 0); }
      else if (m.ls === 'data') { const c = this.conns.get(m.id); if (c && c.open) c.emit('data', m.d); }
      else if (m.ls === 'close') { const c = this.conns.get(m.id); if (c && c.open) { c.open = false; this.conns.delete(m.id); c.emit('close'); } }
    });
    parent.postMessage({ ls: 'ready' }, location.origin);
  }
  connect() { throw new Error('BridgePeer ist nur für die Spielleitung'); }
  reconnect() { }
  destroy() { this.destroyed = true; this.open = false; } // der Raum bleibt in der Spielleitung offen
}
if (EMBED) {
  const _mk = makePeer;
  makePeer = id => (id && id.startsWith('lernspiele-quiz-') ? new BridgePeer(id) : _mk(id));
  // «← Lernarena» führt zurück zur Übersicht der Spielleitung (Lobby bleibt offen)
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    const u = new URL(a.href, location.href);
    if (u.origin === location.origin && /^\/lehrperson\/?(index\.html)?$/.test(u.pathname)) { e.preventDefault(); parent.postMessage({ ls: 'exit' }, location.origin); }
    // «Spiel leiten» / «Selber alleine ausprobieren»: über die Spielleitung öffnen, sonst geht der Code der Lobby verloren
    else if ((a.getAttribute('href') || '').startsWith('?')) { e.preventDefault(); parent.postMessage({ ls: 'open', href: u.pathname + u.search }, location.origin); }
  }, true);
}
