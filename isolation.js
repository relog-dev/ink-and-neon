// For a host that cannot send its own headers, like GitHub Pages: adds to every file the headers that threads need.
// The start page (game/web/shell.html) installs it only when they are missing. Nothing is kept here, and the
// browser asks each time if a file changed: an old game is never mixed with a new page.
addEventListener('install', () => skipWaiting());
addEventListener('activate', (event) => event.waitUntil(clients.claim()));
addEventListener('fetch', (event) => {
	// The request of a page cannot be changed: its address is asked again.
	const page = event.request.mode === 'navigate';
	event.respondWith(fetch(page ? event.request.url : event.request, { cache: 'no-cache', ...(page && { redirect: 'manual' }) }).then((answer) => {
		if (answer.status === 0) {
			return answer;
		}
		const headers = new Headers(answer.headers);
		headers.set('Cross-Origin-Opener-Policy', 'same-origin');
		headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
		headers.set('Cross-Origin-Resource-Policy', 'same-origin');
		return new Response(answer.body, { status: answer.status, statusText: answer.statusText, headers });
	}));
});
