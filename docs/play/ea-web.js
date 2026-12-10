// Colle côté page : fait croire au jeu qu'il parle à un serveur « ws://127.0.0.1:3811 »,
// alors que ce serveur tourne dans un Worker (server-worker.js) à l'intérieur du téléphone. Aucune connexion internet nécessaire.
(function () {
  'use strict';
  const RealWS = window.WebSocket;
  const worker = new Worker('server-worker.js');
  const socks = new Map();
  const queue = [];
  let ready = false, nid = 1;
  window.__eaServer = { ready: false, error: '', sent: {}, got: {} };   // sent/got : compteurs de messages (pour les tests)

  const post = (m) => { if (ready) worker.postMessage(m); else queue.push(m); };
  worker.onmessage = (e) => {
    const m = e.data;
    if (m.t === 'ready') { ready = true; window.__eaServer.ready = true; queue.splice(0).forEach((x) => worker.postMessage(x)); }
    else if (m.t === 'msg') { lastGot = Date.now(); const s = socks.get(m.id); if (s && s.readyState === 1 && s.onmessage) { try { const t = m.d.slice(6, 12).split('"')[0]; window.__eaServer.got[t] = (window.__eaServer.got[t] || 0) + 1; } catch (_) { /* ignoré */ } s.onmessage({ data: m.d }); } }
    else if (m.t === 'close') { const s = socks.get(m.id); if (s) s._closed(1000, ''); }
    else if (m.t === 'err') { window.__eaServer.error = m.m; console.error('[serveur]', m.m); }
    else if (m.t === 'info') { window.__eaServer.steps = (window.__eaServer.steps || []).concat([m.m]).slice(-6); }
    else if (m.t === 'kv') { pageKv(m); }
  };
  worker.onerror = (e) => { window.__eaServer.error = String(e.message || e); console.error('[serveur]', e.message || e); };

  // mémoire de sauvegarde côté page (secours quand le Worker n'y a pas accès, ex. appli sur l'écran d'accueil de l'iPhone)
  const openPageIdb = () => new Promise((res, rej) => {
    const r = indexedDB.open('eternal-story-save', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  function pageKv(m) {
    const reply = (v, err) => worker.postMessage({ t: 'kvres', id: m.id, v, err });
    openPageIdb().then((db) => {
      const tx = db.transaction('kv', m.op === 'put' ? 'readwrite' : 'readonly');
      const st = tx.objectStore('kv');
      if (m.op === 'put') { st.put(m.v, m.k); tx.oncomplete = () => reply(true); tx.onerror = () => reply(null, String(tx.error)); }
      else { const q = st.get(m.k); q.onsuccess = () => reply(q.result); q.onerror = () => reply(null, String(q.error)); }
    }).catch((e) => reply(null, String(e)));
  }

  // bandeau de diagnostic : si le serveur caché ne répond pas à la connexion au bout de 12 s, on affiche ce qu'il en est
  let lastSend = 0, lastGot = 0, banner = null;
  setInterval(() => {
    if (lastSend && lastSend > lastGot && Date.now() - lastSend > 12000) {
      if (!banner) {
        banner = document.createElement('div');
        banner.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99998;background:rgba(120,0,0,.88);color:#fff;font:13px sans-serif;padding:8px 12px;white-space:pre-wrap';
        document.body.appendChild(banner);
      }
      banner.textContent = 'Le jeu hors ligne ne répond pas. Fais une capture de ce bandeau.\n' + JSON.stringify(window.__eaServer) + '\nmode : ' + (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone ? 'écran d\'accueil' : 'navigateur');
    } else if (banner && lastGot >= lastSend) { banner.remove(); banner = null; }
  }, 2000);

  class FakeWS {
    // le moteur du jeu vérifie « socket.readyState === socket.OPEN » avant d'envoyer : ces valeurs doivent exister
    get CONNECTING() { return 0; }
    get OPEN() { return 1; }
    get CLOSING() { return 2; }
    get CLOSED() { return 3; }
    constructor(url) {
      this.url = url; this.readyState = 0; this.binaryType = 'arraybuffer';
      this.bufferedAmount = 0; this.protocol = ''; this.extensions = '';
      this.id = nid++;
      socks.set(this.id, this);
      post({ t: 'open', id: this.id });
      setTimeout(() => { if (this.readyState === 0) { this.readyState = 1; if (this.onopen) this.onopen({}); } }, 0);
    }
    send(d) {
      if (this.readyState !== 1) return;
      if (typeof d !== 'string') { try { d = new TextDecoder().decode(d); } catch (_) { return; } }
      try { const t = JSON.parse(d).t; window.__eaServer.sent[t] = (window.__eaServer.sent[t] || 0) + 1; } catch (_) { /* ignoré */ }
      lastSend = Date.now();
      post({ t: 'msg', id: this.id, d });
    }
    close(code, reason) {
      if (this.readyState >= 2) return;
      this.readyState = 2;
      post({ t: 'close', id: this.id });
      setTimeout(() => this._closed(code || 1000, reason || ''), 0);
    }
    _closed(code, reason) {
      if (this.readyState === 3) return;
      this.readyState = 3; socks.delete(this.id);
      if (this.onclose) this.onclose({ code, reason, wasClean: true });
    }
  }
  const Wrapper = function (url, protocols) {
    if (String(url).indexOf('127.0.0.1:3811') >= 0) return new FakeWS(url);
    return new RealWS(url, protocols);
  };
  Wrapper.CONNECTING = 0; Wrapper.OPEN = 1; Wrapper.CLOSING = 2; Wrapper.CLOSED = 3;
  Wrapper.prototype = RealWS.prototype;
  window.WebSocket = Wrapper;

  // nouvelle version publiée : on demande tout de suite au cache du navigateur de se mettre à jour
  try {
    if (navigator.serviceWorker) {
      // une version plus récente attend son tour (fréquent dans l'app de l'écran d'accueil) : on l'active tout de suite
      const kick = (r) => { if (r && r.waiting) r.waiting.postMessage('update'); };
      navigator.serviceWorker.getRegistrations().then((rs) => rs.forEach((r) => {
        kick(r);
        r.addEventListener('updatefound', () => { const w = r.installing; if (w) w.addEventListener('statechange', () => { if (w.state === 'installed') kick(r); }); });
        r.update().then(() => kick(r)).catch(() => {});
      }));
    }
  } catch (_) { /* tant pis */ }
  // erreurs du serveur caché : gardées pour les afficher à l'écran
  window.addEventListener('error', (e) => { if (!window.__eaServer.error && String(e.filename || '').indexOf('server') >= 0) window.__eaServer.error = String(e.message); });

  // téléphones : l'écran a souvent 3 pixels par point -> trop lourd pour le jeu 3D. On limite à 1,25 (net, mais ~5x moins de pixels).
  try {
    const real = window.devicePixelRatio || 1;
    if (real > 1.25 && (navigator.maxTouchPoints || 0) > 0) Object.defineProperty(window, 'devicePixelRatio', { get: () => 1.25, configurable: true });
  } catch (_) { /* tant pis */ }

  // on enregistre la partie quand la page est cachée / fermée (téléphone verrouillé, changement d'appli...)
  const flush = () => worker.postMessage({ t: 'flush' });
  document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
  window.addEventListener('pagehide', flush);
  // demande au navigateur de ne pas effacer la sauvegarde tout seul
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (_) { /* tant pis */ }
})();
