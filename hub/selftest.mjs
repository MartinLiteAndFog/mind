// Selbsttest des Hubs gegen eine lokale Instanz:
//   PORT=8099 HUB_DATA=/tmp/hubtest HUB_KEY=testkey node hub/server.mjs &
//   node hub/selftest.mjs
const B = 'http://127.0.0.1:8099';
const A = { mindId: 'mAAAAAAAAAAA', secret: 'a'.repeat(40), name: 'Owner', lang: 'de' };
const P = { mindId: 'mBBBBBBBBBBB', secret: 'b'.repeat(40), name: 'Partner', lang: 'en' };
const H = (m) => ({ 'content-type': 'application/json', 'x-mind-id': m.mindId, 'x-mind-secret': m.secret });
const post = (p, m, body) => fetch(B + p, { method: 'POST', headers: H(m), body: JSON.stringify(body ?? {}) }).then(async r => [r.status, await r.json().catch(() => ({}))]);
const del = (p, m) => fetch(B + p, { method: 'DELETE', headers: H(m) }).then(async r => [r.status, await r.json().catch(() => ({}))]);
const get = (p, m) => fetch(B + p, { headers: H(m) }).then(async r => [r.status, await r.json().catch(() => ({}))]);
let fails = 0;
const ok = (c, m) => { console.log(`${c ? '✓' : '✗'} ${m}`); if (!c) fails++; };

await post('/v1/hello', A, { ...A, hubKey: 'testkey' });
await post('/v1/hello', P, { ...P, hubKey: 'testkey' });
const [, sh] = await post('/v1/shares', A, { rootId: 'kunst', title: 'Kunst' });
ok(!!sh.id, 'Freigabe angelegt');
// Verbindung herstellen, dann Mitglied
const [, inv] = await post('/v1/connect-invite', A, {});
await post('/v1/connect', P, { ...P, code: inv.code });
const [ms] = await post(`/v1/shares/${sh.id}/members`, A, { mindId: P.mindId });
ok(ms === 200, 'Mitglied hinzugefügt');

// 1. Schreiben ohne Recht
const [w1, w1b] = await post('/v1/mail', P, { kind: 'write', share: sh.id, nodeId: 'kunst', data: { cmd: 'set-summary', args: ['x'] } });
ok(w1 === 403 && /write permission/.test(w1b.error ?? ''), 'Schreiben ohne Recht abgelehnt (403)');

// 2. canWrite ist aus
const [, l1] = await get('/v1/shares', P);
ok(l1.shares[0].canWrite === false, 'canWrite ist aus');

// 3. Schreibrecht nur für Mitglieder
const [w0] = await post(`/v1/shares/${sh.id}/writers`, A, { mindId: 'mZZZZZZZZZZZ' });
ok(w0 === 403, 'Schreibrecht für Nichtmitglied abgelehnt');
// 4. Schreibrecht nur vom Eigentümer
const [w0b] = await post(`/v1/shares/${sh.id}/writers`, P, { mindId: P.mindId });
ok(w0b === 403, 'Schreibrecht nur vom Eigentümer');

// 5. Recht geben
const [wa] = await post(`/v1/shares/${sh.id}/writers`, A, { mindId: P.mindId });
ok(wa === 200, 'Schreibrecht erteilt');
const [, l2] = await get('/v1/shares', P);
ok(l2.shares[0].canWrite === true, 'canWrite ist an');
ok(l2.shares[0].ownerLang === 'de', 'Sprache des Eigentümers gemeldet');

// 6. Schreiben geht jetzt
const [w2] = await post('/v1/mail', P, { kind: 'write', share: sh.id, nodeId: 'kunst', data: { cmd: 'set-summary', args: ['x'] } });
ok(w2 === 200, 'Schreiben mit Recht angenommen');
const [, poll] = await get('/v1/poll', A);
ok(poll.mail?.length === 1 && poll.mail[0].kind === 'write' && poll.mail[0].data.cmd === 'set-summary', 'Schreibpost liegt beim Eigentümer, Nutzlast erhalten');

// 7. Obergrenze
let last = 200;
for (let i = 0; i < 60; i++) { const [c] = await post('/v1/mail', P, { kind: 'write', share: sh.id, nodeId: 'kunst', data: { cmd: 'note', args: ['x'] } }); last = c; }
ok(last === 429, `Obergrenze greift (letzter Status ${last})`);

// 8. Entzug des Mitgliedsrechts entzieht auch das Schreibrecht
await post(`/v1/shares/${sh.id}/writers`, A, { mindId: P.mindId });
await del(`/v1/shares/${sh.id}/members/${P.mindId}`, A);
const [, l3] = await get('/v1/shares', A);
ok((l3.shares[0].writers ?? []).length === 0, 'Mitglied entfernt → Schreibrecht entfernt');

// 9. Altes Verhalten unverändert: ask geht weiter
const [a1] = await post('/v1/mail', A, { kind: 'ask', share: sh.id, nodeId: 'kunst', text: 'hallo' });
ok(a1 === 200 || a1 === 403, 'ask-Pfad unverändert erreichbar');

// 10. Entzug per Verbindung entzieht auch das Schreibrecht
{
  const [, sh2] = await post('/v1/shares', A, { rootId: 'kunst2', title: 'Kunst 2' });
  const [, inv2] = await post('/v1/connect-invite', A, {});
  const C = { mindId: 'mCCCCCCCCCCC', secret: 'c'.repeat(40), name: 'Dritter', lang: 'en' };
  await post('/v1/hello', C, { ...C, hubKey: 'testkey' });
  await post('/v1/connect', C, { ...C, code: inv2.code });
  await post(`/v1/shares/${sh2.id}/members`, A, { mindId: C.mindId });
  await post(`/v1/shares/${sh2.id}/writers`, A, { mindId: C.mindId });
  await del(`/v1/contacts/${C.mindId}`, A);
  const [, l] = await get('/v1/shares', A);
  const e = l.shares.find((x) => x.id === sh2.id);
  ok((e.writers ?? []).length === 0, 'Verbindung getrennt → Schreibrecht entfernt');
}

// 11. Nutzlast wird gedeckelt
{
  const [, sh3] = await post('/v1/shares', A, { rootId: 'kunst3', title: 'K3' });
  const [, inv3] = await post('/v1/connect-invite', A, {});
  const D = { mindId: 'mDDDDDDDDDDD', secret: 'd'.repeat(40), name: 'Vierter', lang: 'en' };
  await post('/v1/hello', D, { ...D, hubKey: 'testkey' });
  await post('/v1/connect', D, { ...D, code: inv3.code });
  await post(`/v1/shares/${sh3.id}/members`, A, { mindId: D.mindId });
  await post(`/v1/shares/${sh3.id}/writers`, A, { mindId: D.mindId });
  await post('/v1/mail', D, { kind: 'write', share: sh3.id, nodeId: 'kunst3', data: { cmd: 'note', args: ['y'.repeat(200000)] } });
  const [, p2] = await get('/v1/poll', A);
  const got = (p2.mail ?? []).find((m) => m.share === sh3.id);
  ok(got && got.data.args[0].length <= 50000, `Nutzlast gedeckelt (${got ? got.data.args[0].length : 'keine Post'})`);
}

console.log(fails ? `\n${fails} Fehler` : '\nHub: alle Prüfungen bestanden.');
process.exit(fails ? 1 : 0);
