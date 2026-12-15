// This service worker is required to expose an exported Godot project as a
// Progressive Web App. It provides an offline fallback page telling the user
// that they need an Internet connection to run the project if desired.
// Incrementing CACHE_VERSION will kick off the install event and force
// previously cached resources to be updated from the network.
/** @type {string} */
const CACHE_VERSION = '1796828300|35085959-zb';
/** @type {string} */
const CACHE_PREFIX = 'Eternal Story-sw-cache-';
const CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;
/** @type {string} */
const OFFLINE_URL = 'index.offline.html';
/** @type {boolean} */
const ENSURE_CROSSORIGIN_ISOLATION_HEADERS = false;
// Files that will be cached on load.
/** @type {string[]} */
const CACHED_FILES = ["index.html","index.js","index.offline.html","index.icon.png","index.apple-touch-icon.png","index.audio.worklet.js","index.audio.position.worklet.js","ea-web.js","server-worker.js","server.bundle.js","sql-wasm-browser.js","sql-wasm-browser.wasm"];
// Files that we might not want the user to preload, and will only be cached on first load.
/** @type {string[]} */
const CACHEABLE_FILES = ["index.wasm","index.pck.part0","index.pck.part1"];
const FULL_CACHE = CACHED_FILES.concat(CACHEABLE_FILES);

self.addEventListener('install', (event) => {
	// Nouvelle version : on prend les fichiers frais (pas le cache HTTP) et on s'active tout de suite,
	// sinon l'app de l'écran d'accueil d'iPhone garde l'ancienne version indéfiniment.
	event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(CACHED_FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
	event.waitUntil(caches.keys().then(
		function (keys) {
			// Remove old caches.
			const old = keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME);
			return Promise.all(old.map((key) => caches.delete(key))).then(() => old.length);
		}
	).then(function (nOld) {
		// Enable navigation preload if available.
		return (('navigationPreload' in self.registration) ? self.registration.navigationPreload.enable() : Promise.resolve()).then(() => nOld);
	}).then(function (nOld) {
		// Mise à jour (une ancienne version était là) : on prend la main et on recharge les pages ouvertes avec la nouvelle version.
		if (!nOld) { return undefined; }
		return self.clients.claim().then(() => self.clients.matchAll({ type: 'window' })).then((all) => Promise.all(all.map((c) => c.navigate(c.url).catch(() => null))));
	}));
});

/**
 * Ensures that the response has the correct COEP/COOP headers
 * @param {Response} response
 * @returns {Response}
 */
function ensureCrossOriginIsolationHeaders(response) {
	if (response.headers.get('Cross-Origin-Embedder-Policy') === 'require-corp'
		&& response.headers.get('Cross-Origin-Opener-Policy') === 'same-origin') {
		return response;
	}

	const crossOriginIsolatedHeaders = new Headers(response.headers);
	crossOriginIsolatedHeaders.set('Cross-Origin-Embedder-Policy', 'require-corp');
	crossOriginIsolatedHeaders.set('Cross-Origin-Opener-Policy', 'same-origin');
	const newResponse = new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers: crossOriginIsolatedHeaders,
	});

	return newResponse;
}

/**
 * Calls fetch and cache the result if it is cacheable
 * @param {FetchEvent} event
 * @param {Cache} cache
 * @param {boolean} isCacheable
 * @returns {Response}
 */
async function fetchAndCache(event, cache, isCacheable) {
	// Use the preloaded response, if it's there
	/** @type { Response } */
	let response = await event.preloadResponse;
	if (response == null) {
		// Or, go over network.
		response = await self.fetch(event.request);
	}

	if (ENSURE_CROSSORIGIN_ISOLATION_HEADERS) {
		response = ensureCrossOriginIsolationHeaders(response);
	}

	if (isCacheable) {
		// And update the cache
		cache.put(event.request, response.clone());
	}

	return response;
}

// Petits fichiers du jeu (page, scripts, serveur caché) : on les prend sur internet quand il y a du réseau,
// pour que chaque nouvelle version arrive tout de suite ; la copie en mémoire ne sert que hors ligne.
// Gros fichiers (paquet du jeu, moteur) : copie en mémoire d'abord (la page vérifie leur taille).
async function networkFirst(event, cache, key) {
	try {
		const ctl = new AbortController();
		const timer = setTimeout(() => ctl.abort(), 6000);
		const response = await fetch(event.request.url, { cache: 'no-cache', signal: ctl.signal, credentials: 'same-origin' });
		clearTimeout(timer);
		if (response && response.ok) {
			cache.put(key, response.clone());
			return response;
		}
	} catch (e) { /* pas de réseau : copie en mémoire */ }
	const cached = await cache.match(key);
	if (cached) {
		return cached;
	}
	if (event.request.mode === 'navigate') {
		return (await caches.match(OFFLINE_URL)) || Response.error();
	}
	return Response.error();
}

self.addEventListener(
	'fetch',
	/**
	 * Triggered on fetch
	 * @param {FetchEvent} event
	 */
	(event) => {
		const isNavigate = event.request.mode === 'navigate';
		const url = event.request.url || '';
		const referrer = event.request.referrer || '';
		const base = referrer.slice(0, referrer.lastIndexOf('/') + 1);
		const local = url.startsWith(base) ? url.replace(base, '') : '';
		const isSmall = CACHED_FILES.some((v) => v === local);
		const isBig = CACHEABLE_FILES.some((v) => v === local);
		if (isNavigate || isSmall) {
			event.respondWith((async () => {
				const cache = await caches.open(CACHE_NAME);
				return networkFirst(event, cache, isNavigate ? 'index.html' : event.request);
			})());
		} else if (isBig) {
			event.respondWith((async () => {
				const cache = await caches.open(CACHE_NAME);
				const cached = await cache.match(event.request);
				if (cached != null) {
					return cached;
				}
				const response = await fetch(event.request);
				if (response && response.ok) {
					cache.put(event.request, response.clone());
				}
				return response;
			})());
		}
	}
);

self.addEventListener('message', (event) => {
	// No cross origin
	if (event.origin !== self.origin) {
		return;
	}
	const id = event.source.id || '';
	const msg = event.data || '';
	// Ensure it's one of our clients.
	self.clients.get(id).then(function (client) {
		if (!client) {
			return; // Not a valid client.
		}
		if (msg === 'claim') {
			self.skipWaiting().then(() => self.clients.claim());
		} else if (msg === 'clear') {
			caches.delete(CACHE_NAME);
		} else if (msg === 'update') {
			self.skipWaiting().then(() => self.clients.claim()).then(() => self.clients.matchAll()).then((all) => all.forEach((c) => c.navigate(c.url)));
		}
	});
});

