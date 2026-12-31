// Previous versions of the app registered a service worker at this URL, which would keep serving
// them from its cache forever. This one replaces it and loads the current version of the app,
// which registers /service-worker.js instead.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
	event.waitUntil(
		(async () => {
			await self.clients.claim();
			for (const client of await self.clients.matchAll({ type: 'window' })) {
				// Not awaited, as navigation requests wait for the activation to finish
				client.navigate(client.url);
			}
		})()
	);
});
