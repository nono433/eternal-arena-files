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
async function idbGet(k) { const db = await openIdb(); return new Promise((res, rej) => { const q = db.transaction(STORE).objectStore(STORE).get(k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); }
async function idbPut(k, v) { const db = await openIdb(); return new Promise((res, rej) => { const t = db.transaction(STORE, 'readwrite'); t.objectStore(STORE).put(v, k); t.oncomplete = () => res(); t.onerror = () => rej(t.error); }); }

const queue = [];
let ready = false, lastW = -1, saving = false;

function handle(m) {
  if (m.t === 'open') self.__wsOpen(m.id);
  else if (m.t === 'msg') self.__wsMsg(m.id, m.d);
  else if (m.t === 'close') self.__wsClose(m.id);
  else if (m.t === 'flush') save();
}
self.onmessage = (e) => { if (ready) handle(e.data); else queue.push(e.data); };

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
    self.__SQL = await initSqlJs({ locateFile: (f) => f });
    let saved = null;
    try { saved = await idbGet('state'); } catch (e) { /* première fois */ }
    if (saved) { self.__DBBYTES = saved.db; self.__FILES = saved.files || {}; }
    importScripts('server.bundle.js');
    ready = true;
    self.postMessage({ t: 'ready', restored: !!saved });
    queue.splice(0).forEach(handle);
    setInterval(save, 4000);
  } catch (e) { self.postMessage({ t: 'err', m: 'démarrage du serveur impossible : ' + (e && e.stack || e) }); }
})();
