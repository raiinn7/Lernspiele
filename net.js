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
  _hi() { // Anfrage an die Gegenseite; ohne Antwort gilt das Spiel als nicht gefunden
    this._p._raw(this.other, { c: 'hi' }); clearTimeout(this._ack);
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
      else this.conns.forEach(c => c.out ? c._hi() : this._raw(c.other, { c: 'back' })); // nach Neuverbindung wieder anmelden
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
    if (bye) { if (c && !c.closed) { clearTimeout(c._bye); c._bye = setTimeout(() => c._end(), 12000); } return; } // kurz warten: vielleicht nur Neuverbindung
    if (!d || typeof d !== 'object') return;
    if (c) clearTimeout(c._bye);
    if (d.c === 'hi') {
      if (!c) { c = new WsConn(this, from, false); this.conns.set(from, c); this.emit('connection', c); }
      this._raw(from, { c: 'ack' });
      if (!c.open) { c.open = true; c.emit('open'); }
    } else if (d.c === 'ack') {
      if (c && !c.closed) { clearTimeout(c._ack); c.open = true; c.emit('open'); } // auch nach Neuverbindung: App meldet sich neu an
    } else if (d.c === 'back') { if (c && c.out) c._hi(); }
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
function makePeer(id) { return NET.kind === 'ws' ? new WsPeer(id) : new Peer(id, peerOpts()); }
const netReady = () => NET.kind === 'ws' || typeof Peer !== 'undefined';
