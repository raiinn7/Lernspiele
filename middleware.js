// Passwortschutz für die Lehrpersonen-Seite /lehrperson/ (Vercel Routing Middleware) – gleich wie bei den NT-Tools.
// Das Passwort steht NICHT im Code, sondern in der Vercel-Umgebungsvariable LEHRER_PASSWORD.
// /lehrperson/index.html und /lehrperson/fragen.html liegen im Ordner lehrperson/. Alle anderen Adressen unter /lehrperson/
// (z. B. /lehrperson/quiz-live.html) zeigen die gleiche Datei wie ohne /lehrperson/ – die Spiele merken am Pfad,
// dass die Lehrperson sie geöffnet hat, und zeigen dann auch «Spiel leiten» und den Klassenmodus.
// Die alte Adresse /lehrer/… leitet auf /lehrperson/… weiter (alte Lesezeichen funktionieren weiter).
import { next, rewrite } from '@vercel/functions';

export const config = { matcher: ['/lehrperson', '/lehrperson/:path*', '/lehrer', '/lehrer/:path*'] };

const COOKIE = 'lehrer_auth';
const SALT = 'lernspiele-lehrer-v1';
const OWN = ['/lehrperson', '/lehrperson/', '/lehrperson/index.html', '/lehrperson/fragen.html'];

async function hash(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
function getCookie(req, name) {
  const m = (req.headers.get('cookie') || '').match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'));
  return m ? m[1] : '';
}
function page(msg) {
  const html = `<!doctype html><html lang="de"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><link rel="icon" href="/favicon.ico" sizes="32x32"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><title>Lernspiele – Lehrpersonen</title>
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;padding:16px;font-family:"Segoe UI",system-ui,sans-serif;background:#fbf3ee;color:#2a211d}
form{width:100%;max-width:360px;background:#fff;border:1px solid #d5dfdc;border-radius:14px;padding:26px;display:flex;flex-direction:column;gap:12px}
h1{margin:0;font-size:1.3rem}
p{margin:0;color:#5d6f6c;font-size:.95rem}
input{padding:11px 12px;border-radius:8px;border:2px solid #d5dfdc;font-size:1rem}
input:focus{outline:none;border-color:#c2410c}
button{padding:11px;border:0;border-radius:8px;background:#c2410c;color:#fff;font-weight:700;font-size:1rem;cursor:pointer}
.err{color:#c92a2a;font-size:.9rem}
a{color:#c2410c;font-size:.9rem}
</style></head><body>
<form method="POST">
<h1>🔒 Lernspiele – Lehrpersonen</h1>
<p>Hier startest du Spiele und bearbeitest die Fragen. Bitte Passwort eingeben.</p>
<input type="password" name="password" placeholder="Passwort" autocomplete="current-password" autofocus required>
${msg ? '<div class="err">' + msg + '</div>' : ''}
<button type="submit">Anmelden</button>
<a href="/">Zur Seite für SuS</a>
</form></body></html>`;
  return new Response(html, { status: 401, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}
function pass(request) {
  const url = new URL(request.url);
  if (OWN.includes(url.pathname)) return next();
  url.pathname = url.pathname.replace(/^\/lehrperson/, '') || '/';
  return rewrite(url);
}

// Passwort aus der Umgebungsvariable; auch übliche Schreibvarianten werden akzeptiert (z. B. LEHRER_PASSWORT)
function getPw() {
  const names = ['LEHRER_PASSWORD', 'LEHRER_PASSWORT', 'LEHRERPASSWORD', 'LEHRERPASSWORT', 'LEHRER_PW'];
  for (const n of names) { const v = (process.env[n] || '').trim(); if (v) return v; }
  try { for (const [k, v] of Object.entries(process.env)) if (/^\s*lehrer_?passw(or[dt])?\s*$/i.test(k) && (v || '').trim()) return v.trim(); } catch (e) { }
  return '';
}
function similarNames() {
  try { return Object.keys(process.env).filter((k) => /lehrer|passw/i.test(k)); } catch (e) { return []; }
}

export default async function middleware(request) {
  const u0 = new URL(request.url);
  if (/^\/lehrer(\/|$)/.test(u0.pathname)) { u0.pathname = u0.pathname.replace(/^\/lehrer/, '/lehrperson'); return Response.redirect(u0, 308); } // alte Adresse
  const pw = getPw();
  if (!pw) {
    const sim = similarNames();
    return page('Passwortschutz nicht eingerichtet: Die Vercel-Umgebungsvariable LEHRER_PASSWORD fehlt in diesem Deployment.' + (sim.length ? ' Gefunden wurde: ' + sim.join(', ') + '.' : '') + ' Seite bleibt gesperrt.');
  }
  const token = await hash(pw + ':' + SALT);
  if (getCookie(request, COOKIE) === token) return pass(request);
  if (request.method === 'POST') {
    let given = '';
    try { given = String((await request.formData()).get('password') || ''); } catch (e) { }
    if (given && (await hash(given.trim() + ':' + SALT)) === token) {
      const u = new URL(request.url);
      return new Response(null, {
        status: 303,
        headers: {
          Location: u.pathname + u.search,
          'Set-Cookie': `${COOKIE}=${token}; Path=/; Max-Age=31536000; HttpOnly; Secure; SameSite=Lax`,
          'cache-control': 'no-store',
        },
      });
    }
    return page('Falsches Passwort.');
  }
  return page('');
}
