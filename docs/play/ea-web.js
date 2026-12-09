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
    else if (m.t === 'msg') { const s = socks.get(m.id); if (s && s.readyState === 1 && s.onmessage) { try { const t = m.d.slice(6, 12).split('"')[0]; window.__eaServer.got[t] = (window.__eaServer.got[t] || 0) + 1; } catch (_) { /* ignoré */ } s.onmessage({ data: m.d }); } }
    else if (m.t === 'close') { const s = socks.get(m.id); if (s) s._closed(1000, ''); }
    else if (m.t === 'err') { window.__eaServer.error = m.m; console.error('[serveur]', m.m); }
  };
  worker.onerror = (e) => { window.__eaServer.error = String(e.message || e); console.error('[serveur]', e.message || e); };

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
    if (navigator.serviceWorker) navigator.serviceWorker.getRegistrations().then((rs) => rs.forEach((r) => r.update()));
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
