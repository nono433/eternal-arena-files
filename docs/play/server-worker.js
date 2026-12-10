// Worker : fait tourner le serveur du jeu (server.bundle.js) DANS le téléphone / le navigateur.
// La sauvegarde (base SQLite + sauvegardes de l'histoire) est gardée dans IndexedDB.
'use strict';
importScripts('sql-wasm-browser.js');

const STORE = 'kv';
const openIdb = () => new Promise((res, rej) => {
  const r = indexedDB.open('eternal-story-save', 1);
  r.onupgradeneeded = () => r.result.createObjectStore(STORE);
  r.onsuccess = () => res(r.result);
  r.onerror = () => rej(r.error);
});
// iPhone (appli sur l'écran d'accueil) : la mémoire du téléphone peut ne jamais répondre dans le Worker.
// On ne l'attend jamais plus de 3 s ; sinon on passe par la page (qui, elle, y a accès).
const withTimeout = (p, ms, what) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error(what + ' : pas de réponse')), ms))]);
let useProxy = false, pid = 1;
const pending = new Map();
function viaPage(op, k, v) {
  return new Promise((res, rej) => {
    const id = pid++;
    pending.set(id, { res, rej });
    self.postMessage({ t: 'kv', op, id, k, v });
    setTimeout(() => { if (pending.has(id)) { pending.delete(id); rej(new Error('page : pas de réponse')); } }, 8000);
  });
}
async function idbGetDirect(k) { const db = await openIdb(); return new Promise((res, rej) => { const q = db.transaction(STORE).objectStore(STORE).get(k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); }
async function idbPutDirect(k, v) { const db = await openIdb(); return new Promise((res, rej) => { const t = db.transaction(STORE, 'readwrite'); t.objectStore(STORE).put(v, k); t.oncomplete = () => res(); t.onerror = () => rej(t.error); }); }
async function idbGet(k) {
  if (!useProxy) {
    try { return await withTimeout(idbGetDirect(k), 3000, 'mémoire'); } catch (e) { useProxy = true; self.postMessage({ t: 'info', m: 'mémoire du Worker indisponible, passage par la page (' + e.message + ')' }); }
  }
  return await viaPage('get', k);
}
async function idbPut(k, v) {
  if (!useProxy) {
    try { return await withTimeout(idbPutDirect(k, v), 5000, 'mémoire'); } catch (e) { useProxy = true; }
  }
  return await viaPage('put', k, v);
}

const queue = [];
let ready = false, lastW = -1, saving = false;

function handle(m) {
  if (m.t === 'open') self.__wsOpen(m.id);
  else if (m.t === 'msg') self.__wsMsg(m.id, m.d);
  else if (m.t === 'close') self.__wsClose(m.id);
  else if (m.t === 'flush') save();
}
self.onmessage = (e) => {
  const m = e.data;
  if (m && m.t === 'kvres') { const p = pending.get(m.id); if (p) { pending.delete(m.id); if (m.err) p.rej(new Error(m.err)); else p.res(m.v); } return; }
  if (ready) handle(m); else queue.push(m);
};
self.postMessage({ t: 'info', m: 'worker lancé' });

async function save() {
  if (saving || !self.__getDbBytes) return;
  if (self.__dbWrites === lastW && !self.__filesDirty) return;
  saving = true;
  try {
    lastW = self.__dbWrites; self.__filesDirty = false;
    await idbPut('state', { db: self.__getDbBytes(), files: self.__FILES || {}, t: Date.now() });
  } catch (e) { self.postMessage({ t: 'err', m: 'sauvegarde impossible : ' + e }); }
  saving = false;
}

(async () => {
  try {
    self.__SQL = await withTimeout(initSqlJs({ locateFile: (f) => f }), 30000, 'base de données (sql.js)');
    self.postMessage({ t: 'info', m: 'base de données prête' });
    let saved = null;
    try { saved = await idbGet('state'); } catch (e) { self.postMessage({ t: 'info', m: 'sauvegarde illisible : ' + e.message }); }
    self.postMessage({ t: 'info', m: saved ? 'sauvegarde chargée' : 'nouvelle partie' });
    if (saved) { self.__DBBYTES = saved.db; self.__FILES = saved.files || {}; }
    importScripts('server.bundle.js');
    ready = true;
    self.postMessage({ t: 'ready', restored: !!saved });
    queue.splice(0).forEach(handle);
    setInterval(save, 4000);
  } catch (e) { self.postMessage({ t: 'err', m: 'démarrage du serveur impossible : ' + (e && e.stack || e) }); }
})();
