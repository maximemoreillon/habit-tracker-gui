import { version } from '$app/env';
import { assets, immutable } from '$app/manifest';
import { resolve } from '$app/paths';
import { self } from '$app/service-worker';

const CACHE = `cache-${version}`;
// Every page is served by the same HTML document
const SHELL = resolve('/');
const FILES = [...immutable, ...assets].map(
	({ path }) => new URL(path, self.location.origin).pathname
);

self.addEventListener('install', (event) => {
	// Take over from the service worker of previous versions, see static/sw.js
	if (self.registration.active?.scriptURL.endsWith('/sw.js')) void self.skipWaiting();
	event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll([SHELL, ...FILES])));
});

self.addEventListener('activate', (event) => {
	event.waitUntil(
		caches
			.keys()
			.then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((k) => caches.delete(k))))
	);
});

async function respond(request: Request, cacheKey: string, cacheFirst: boolean) {
	const cache = await caches.open(CACHE);
	if (cacheFirst) return (await cache.match(cacheKey)) ?? fetch(request);
	try {
		return await fetch(request);
	} catch (error) {
		const cached = await cache.match(cacheKey);
		if (cached) return cached;
		throw error;
	}
}

self.addEventListener('fetch', (event) => {
	const { request } = event;
	const url = new URL(request.url);
	// Leave requests to Firebase alone
	if (request.method !== 'GET' || url.origin !== self.location.origin) return;

	if (request.mode === 'navigate') event.respondWith(respond(request, SHELL, false));
	else if (FILES.includes(url.pathname)) event.respondWith(respond(request, url.pathname, true));
});
