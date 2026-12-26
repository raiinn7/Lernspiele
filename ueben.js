// Üben im Warteraum: Solange die SuS in der Lobby warten, üben sie die Fragen, die die Lehrperson gewählt hat.
// Benutzt von quiz-live.html, tauziehen.html, angeln.html und lobby.html (braucht sets.js und net.js).
//
// Die Spielleitung schickt in { t: 'lobby', prac } nur die Auswahl mit; die Karten holt sich das Gerät selbst aus sets.js:
//   prac = { src: 'set', set: 'nt-k1', topics: ['…'], loc: true, v: … }  (loc: auch «Wo ist …?»-Fragen, nur Quiz Live;
//                                                                  v: Stand der Änderungen aus dem Fragen-Editor)
//   prac = { src: 'math', ops: ['+', '·'], lv: 1 }                 (Kopfrechnen)
//   prac = null                                                    (nichts zu üben → normaler Warteraum)
'use strict';
(function () {
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- Kopfrechnen: eine Aufgabe (auch für Tauziehen und Angelfieber) ---------- */
  window.mathTask = function (ops, lv) {
    const op = ops[rnd(0, ops.length - 1)]; let a, b, r;
    if (op === '+') { const M = [20, 100, 1000][lv - 1]; r = rnd(lv === 1 ? 5 : 20, M); a = rnd(1, r - 1); b = r - a; }
    if (op === '−') { const M = [20, 100, 1000][lv - 1]; a = rnd(lv === 1 ? 5 : 20, M); b = rnd(1, a - 1); r = a - b; }
    if (op === '·') { if (lv === 1) { a = rnd(1, 10); b = rnd(1, 10); } else if (lv === 2) { a = rnd(2, 12); b = rnd(2, 12); } else { a = rnd(11, 25); b = rnd(3, 9); } r = a * b; }
    if (op === ':') { let x, y; if (lv === 1) { x = rnd(1, 10); y = rnd(1, 10); } else if (lv === 2) { x = rnd(2, 12); y = rnd(2, 12); } else { x = rnd(11, 25); y = rnd(3, 9); } a = x * y; b = y; r = x; }
    const set = new Set([r]), cand = shuffle([r + 1, r - 1, r + 2, r - 2, r + 10, r - 10, r + (op === '·' || op === ':' ? b : 3), r * 1 + 5]);
    if (r > 9) cand.unshift(+String(r).split('').reverse().join(''));
    for (const x of cand) { if (set.size >= 4) break; if (x >= 0 && x !== r) set.add(x); }
    return { q: a + ' ' + op + ' ' + b, a: String(r), opts: shuffle([...set].map(String)), math: true };
  };

  /* ---------- Spielleitung: geänderte Auswahl melden ----------
     push() schickt den SuS im Spiel die Lobby-Nachricht neu. Im Rahmen der Spielleitung geht die Auswahl zusätzlich
     an lehrperson/index.html, damit auch die SuS im allgemeinen Warteraum (lobby.html) damit üben.
     prac = null (gerade zu wenig gewählt, z. B. «Keine» angeklickt) wird nicht gemeldet: Die SuS üben mit der letzten
     gültigen Auswahl weiter. Diese steht in .last und gehört in jede Lobby-Nachricht. */
  window.uebenMelder = function (push) {
    let key, t = null;
    const f = prac => {
      if (!prac) return;
      if (prac.src === 'set') prac.v = (window.SETS_EDITED || {})[prac.set] || 0;
      const k = JSON.stringify(prac); if (k === key) return;
      key = k; f.last = prac; clearTimeout(t);
      t = setTimeout(() => { if (EMBED) parent.postMessage({ ls: 'prac', prac }, location.origin); push(); }, 400); // kurz warten: oft werden mehrere Themen nacheinander angeklickt
    };
    f.last = null; return f;
  };

  /* ---------- SuS: Übungsansicht ---------- */
  const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const U = { root: null, info: null, head: null, stat: null, want: null, loading: null, tried: new Set(), area: null, key: null, set: null, math: null, cards: [], pool: [], deck: [], cur: null, n: 0, ok: 0, bad: 0, timer: null };

  function build() {
    const st = mk('style'); st.textContent = `
.ueb{padding-bottom:64px}.ueb .shead{margin-bottom:10px}
.ueb-info{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid var(--line);border-radius:12px;padding:10px 14px;margin-bottom:12px;text-align:left}
.ueb-info .e{font-size:30px;line-height:1}.ueb-info b{display:block;font-size:18px;line-height:1.25;overflow-wrap:anywhere}.ueb-info span{color:var(--muted);font-size:15px;line-height:1.3;display:block}
.ueb-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin:0 0 8px;font-weight:700}
.ueb-head .s{font-size:15px;font-variant-numeric:tabular-nums;color:var(--muted)}
.ueb-q{background:#fff;border:2px solid var(--line);border-radius:16px;padding:16px;font-size:22px;line-height:1.35;font-weight:600;text-align:center;margin:0 0 12px;min-height:84px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}
.ueb-q.math{font-size:44px;font-variant-numeric:tabular-nums}
.ueb-img{position:relative;display:inline-block;line-height:0}.ueb-img img{display:block;width:auto;height:auto;max-width:100%;max-height:min(420px,48vh);border-radius:8px}
.ueb-mark{position:absolute;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;background:#f2a900;border:3px solid #fff;box-shadow:0 0 0 3px #b77a00;animation:uebm 1.2s infinite}
@keyframes uebm{50%{transform:scale(1.25)}}@media (prefers-reduced-motion:reduce){.ueb-mark{animation:none}}
.ueb-pt{position:absolute;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:#fff;border:3px solid var(--acc);box-shadow:0 1px 4px rgba(0,0,0,.35);padding:0;cursor:pointer}
.ueb-pt:hover:not(:disabled){background:#ffe08a}.ueb-pt:disabled{cursor:default}
.ueb-pt.ok{background:#2f9e44;border-color:#fff;box-shadow:0 0 0 4px #2f9e44}.ueb-pt.bad{background:#e03131;border-color:#fff}
.ueb-as{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.ueb-a{font:600 19px/1.3 "Segoe UI",system-ui,sans-serif;color:var(--ink);background:#fff;border:2px solid var(--line);border-radius:12px;padding:12px;min-height:62px;cursor:pointer;overflow-wrap:anywhere;hyphens:auto}
.ueb-a.long{font-size:16px}.ueb-a:hover:not(:disabled){border-color:var(--acc)}.ueb-a:disabled{cursor:default}
.ueb-a.dim{opacity:.5}.ueb-a.ok{background:#e6f4ea;border-color:#2b8a3e}.ueb-a.bad{background:#fdecec;border-color:#c92a2a}
.ueb-fb{display:flex;align-items:center;justify-content:space-between;gap:12px;border-radius:12px;padding:10px 14px;margin-top:12px;scroll-margin-bottom:76px;font-weight:700;font-size:18px;line-height:1.35;border:2px solid;text-align:left}
.ueb-fb.ok{background:#e6f4ea;color:#2b8a3e}.ueb-fb.bad{background:#fdecec;color:#c92a2a}
.ueb-fb small{display:block;font-size:16px;font-weight:600;color:#4a3b00;margin-top:4px}
.ueb-w{flex:none;font:600 18px/1.2 "Segoe UI",system-ui,sans-serif;border:0;border-radius:10px;padding:11px 20px;background:var(--acc);color:#fff;cursor:pointer}
@media (min-width:861px){.ueb-split{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:16px;align-items:center}.ueb-split .ueb-q{margin:0}.ueb-split .ueb-fb{align-items:flex-start;flex-direction:column}.ueb-split .ueb-as{grid-template-columns:1fr}.ueb-split .ueb-img img{max-height:max(260px,calc(100vh - 330px))}}
@media (max-width:600px){.ueb-mark{width:16px;height:16px;margin:-8px 0 0 -8px;border-width:2px;box-shadow:0 0 0 2px #b77a00}.ueb-q{font-size:19px;padding:12px;min-height:64px}.ueb-a{font-size:17px;padding:10px 8px;min-height:56px}.ueb-img img{max-height:38vh}.ueb-info{padding:8px 12px}.ueb-info .e{font-size:24px}.ueb-info b{font-size:16px}.ueb-info span{font-size:14px}.ueb-head{gap:4px;font-size:16px}.ueb-head .s{font-size:13px}}`;
    document.head.append(st);
    U.root = mk('div', 'ueb'); U.info = mk('div'); U.area = mk('div');
    const head = U.head = mk('div', 'ueb-head'); U.stat = mk('span', 's'); head.append(mk('span', '', '✏️ Schon mal üben'), U.stat);
    U.root.append(U.info, head, U.area);
  }

  // Auswahl der Lehrperson übernehmen. false = damit kann man nicht üben (unbekannter Fragensatz, zu wenig Fragen)
  function useSel(p) {
    if (!p || typeof p !== 'object') return false;
    const key = JSON.stringify(p); if (key === U.key) return true;
    if (p.src === 'math') {
      const ops = (Array.isArray(p.ops) ? p.ops : []).filter(o => ['+', '−', '·', ':'].includes(o)), lv = [1, 2, 3].includes(p.lv) ? p.lv : 1;
      if (!ops.length) return false;
      Object.assign(U, { key, math: { ops, lv }, set: null, cards: [], pool: [], deck: [] });
      next(); return true;
    }
    const S = (window.SETS || []).find(x => x.id === p.set); if (!S || !Array.isArray(p.topics)) return false;
    if (reload(p)) return true;
    const cards = window.playCards(S), pool = cards.map((c, i) => i).filter(i => !cards[i].ghost && p.topics.includes(cards[i].t) && (!cards[i].loc || (p.loc && (IMGS[cards[i].img] || { pts: {} }).pts[cards[i].a])));
    if (pool.length < 4) return false;
    const same = U.set === S.id && U.src === S.cards; // neu geladene Fragen haben andere Nummern
    Object.assign(U, { key, math: null, set: S.id, src: S.cards, cards, pool, deck: null });
    const stay = same && U.cur && pool.includes(U.cur.id), done = seen(); // laufende Frage bleibt stehen, wenn sie noch dazugehört
    U.deck = shuffle(pool.filter(i => !done.has(cardKey(i)) && !(stay && i === U.cur.id))); // schon beantwortete Fragen dieser Runde nicht nochmals
    if (!stay) next();
    return true;
  }
  // Hat das Gerät einen anderen Stand der bearbeiteten Fragen als die Lehrperson (z. B. langsames Netz beim Laden),
  // werden sie zuerst neu geholt – sonst würden die SuS mit alten Fragen üben. true = lädt noch.
  function reload(p) {
    const v = p.v || 0, k = p.set + '|' + v;
    if (U.loading) { if (U.loading === k) return true; }
    else if (v === ((window.SETS_EDITED || {})[p.set] || 0)) return false;
    else if (!v) { window.useOriginal(p.set); return false; } // die Lehrperson spielt mit den Originalfragen
    else if (U.tried.has(k)) return false;
    if (!U.loading) {
      U.tried.add(k); U.loading = k; U.key = null; U.cur = null; clearTimeout(U.timer);
      U.area.replaceChildren(mk('div', 'ueb-q', 'Fragen werden geladen …'));
      window.reloadSetEdits().then(() => { U.loading = null; if (U.root.isConnected && !useSel(U.want)) U.area.replaceChildren(mk('div', 'ueb-q', 'Gleich geht es los.')); });
    }
    return true;
  }
  // «Wo ist …?»: Punkte, die auf diesem Bildschirm zu nahe beieinander liegen, weglassen (sonst trifft man am Handy den falschen)
  function points(I, a) {
    const small = innerWidth <= 600, w = Math.min(innerWidth, 1100) - (small ? 60 : 68), k = Math.min(1, w / I.w, (small ? innerHeight * .38 : Math.min(420, innerHeight * .48)) / I.h);
    const dist = (x, y) => k * Math.hypot(I.pts[x][0] - I.pts[y][0], I.pts[x][1] - I.pts[y][1]), rest = shuffle(Object.keys(I.pts).filter(n => n !== a && !window.alsoRight(a, n))), out = [a];
    rest.forEach(n => { if (out.every(o => dist(n, o) >= 38)) out.push(n); });
    if (out.length < 2 && rest.length) out.push(rest.sort((x, y) => dist(y, a) - dist(x, a))[0]);
    return out;
  }
  // Beantwortete Fragen der laufenden Runde: Eine Frage kommt erst wieder, wenn alle gewählten Fragen dran waren.
  // In sessionStorage, damit das auch beim Wechsel Warteraum → Spiel → Warteraum gilt (jeweils neue Seite).
  const seen = () => { try { return new Set(JSON.parse(sessionStorage.getItem('ueben-' + U.set)) || []); } catch (e) { return new Set(); } };
  const save = s => { try { sessionStorage.setItem('ueben-' + U.set, JSON.stringify([...s])); } catch (e) { } };
  const cardKey = i => { const c = U.cards[i]; return [c.q, c.a, c.img || '', c.m || '', c.loc ? 1 : 0].join('|'); };
  function pick() {
    if (U.math) { const last = U.cur && U.cur.q; let t; for (let i = 0; i < 5; i++) { t = mathTask(U.math.ops, U.math.lv); if (t.q !== last) break; } return t; }
    if (!U.deck.length) { // alle gewählten Fragen waren dran: neue Runde in neuer Reihenfolge, nicht mit der letzten Frage beginnend
      const last = U.cur ? U.cur.id : -1, s = seen(); U.pool.forEach(i => s.delete(cardKey(i))); save(s);
      U.deck = shuffle(U.pool); if (U.deck[U.deck.length - 1] === last) U.deck.reverse();
    }
    const id = U.deck.pop(), c = U.cards[id];
    return { id, q: c.q, a: c.a, img: c.img, m: c.m, loc: c.loc, x: c.x, opts: c.loc ? null : shuffle([c.a, ...window.wrongIds(U.cards, id).map(j => U.cards[j].a)]) };
  }
  function next() {
    clearTimeout(U.timer); U.timer = null; U.n++;
    const Q = U.cur = pick(), I = Q.img && window.IMGS && IMGS[Q.img], els = [];
    const q = mk('div', 'ueb-q' + (Q.math ? ' math' : '')); q.append(mk('span', '', Q.q + (Q.math ? ' = ?' : '')));
    const at = (e, p) => { e.style.left = 100 * p[0] / I.w + '%'; e.style.top = 100 * p[1] / I.h + '%'; return e; };
    if (I) {
      const box = mk('div', 'ueb-img'), im = mk('img'); im.width = I.w; im.height = I.h; im.src = I.src; im.alt = ''; box.append(im);
      if (Q.loc) points(I, Q.a).forEach(n => { const b = at(mk('button', 'ueb-pt'), I.pts[n]); b.type = 'button'; b.setAttribute('aria-label', 'Punkt'); b._v = n; els.push(b); box.append(b); });
      else if (Q.m) box.append(at(mk('span', 'ueb-mark'), Q.m));
      q.append(box);
    }
    const body = mk('div', I && !Q.loc ? 'ueb-split' : ''), as = mk('div', 'ueb-as'), right = mk('div'); body.append(q);
    if (Q.opts) { const long = Q.opts.some(o => o.length > 55); Q.opts.forEach(o => { const b = mk('button', 'ueb-a' + (long ? ' long' : ''), o); b.type = 'button'; b._v = o; els.push(b); as.append(b); }); right.append(as); body.append(right); }
    els.forEach(b => { b.onclick = () => answer(Q, b, els); });
    U.area.replaceChildren(body); stat();
    readLock(els, 'ueben' + U.n, Q.opts ? as : q); // wie im Spiel: zuerst lesen, dann antworten
    if (U.root.isConnected && U.head.getBoundingClientRect().top < 0) U.head.scrollIntoView({ block: 'start' });
  }
  function stat() { U.stat.textContent = '✅ ' + U.ok + ' richtig · ❌ ' + U.bad + ' falsch'; }
  function answer(Q, btn, els) {
    if (Q !== U.cur || Q.done) return; Q.done = true;
    const ok = btn._v === Q.a;
    els.forEach(b => { b.disabled = true; if (b._v === Q.a) b.classList.add('ok'); else if (b === btn) b.classList.add('bad'); else b.classList.add('dim'); });
    if (ok) U.ok++; else U.bad++;
    if (Q.id != null) save(seen().add(cardKey(Q.id)));
    stat();
    const fb = mk('div', 'ueb-fb ' + (ok ? 'ok' : 'bad')), t = mk('div', '', ok ? 'Richtig!' : Q.loc ? 'Falsch. Dieser Punkt gehört zu «' + btn._v + '». Richtig ist der grüne Punkt.' : 'Falsch. Richtig ist: ' + Q.a);
    if (Q.x) t.append(mk('small', '', '💡 ' + Q.x));
    fb.setAttribute('role', 'status'); fb.append(t); (btn.closest('.ueb-split') ? btn.parentNode.parentNode : U.area).append(fb);
    if (ok && !Q.x) U.timer = setTimeout(() => { if (U.cur === Q && U.root.isConnected) next(); }, 1200); // nicht im Hintergrund weiterlaufen, wenn das Spiel startet
    else { const w = mk('button', 'ueb-w', 'Weiter'); w.type = 'button'; w.onclick = () => { if (U.cur === Q) next(); }; fb.append(w); }
    fb.scrollIntoView({ block: 'nearest' });
  }

  // Kurze Statuszeile über der Übung
  window.uebenInfo = function (emo, title, sub) {
    const b = mk('div', 'ueb-info'), t = mk('div'); t.append(mk('b', '', title), mk('span', '', sub)); b.append(mk('div', 'e', emo), t); return b;
  };
  // Warteraum mit Übung zeigen. info: Elemente über der Übung; mount(el): setzt die Ansicht in die Seite.
  // Gibt false zurück, wenn es (noch) nichts zu üben gibt – dann zeigt die Seite ihren normalen Wartebildschirm.
  // Ist die Übung schon sichtbar, wird nur die Statuszeile erneuert: Die laufende Frage bleibt stehen.
  window.uebenZeigen = function (prac, info, mount) {
    if (!U.root) build();
    U.want = prac;
    if (!useSel(prac)) return false;
    U.info.replaceChildren(...[].concat(info).filter(Boolean));
    if (!U.root.isConnected) { mount(U.root); if (U.cur && U.cur.done) next(); } // nach einem Spiel: nicht mit einer schon beantworteten Frage beginnen
    return true;
  };
  // Verbindung unterbrochen: Ist die Übung offen, nur die Statuszeile ändern und weiterüben lassen (false = Übung ist nicht sichtbar)
  window.uebenUnterbruch = function () {
    if (!U.root || !U.root.isConnected) return false;
    U.info.replaceChildren(uebenInfo('🔌', 'Verbindung unterbrochen …', 'Ich verbinde dich neu. Du kannst weiter üben. Lass diese Seite offen.')); return true;
  };
})();
