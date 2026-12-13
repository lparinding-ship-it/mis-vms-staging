// A failed launch may show a local explanation. Never cache maps, credentials,
// API traffic, reports, or even a previous signed-in page.
const root = new URL(self.registration.scope);
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.mode !== 'navigate') return;
  const url = new URL(request.url);
  if (url.origin !== root.origin || ![root.pathname, root.pathname+'index.html'].includes(url.pathname)) return;
  event.respondWith(fetch(request).catch(() => new Response(
    '<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>MIS VMS Uji</title><body style="font:16px/1.6 system-ui;color:#10243c;background:#f5f8fc;padding:8vh 7vw">' +
    '<main><strong>MIS VMS &middot; BPR MODEX</strong><h1>Koneksi diperlukan</h1>' +
    '<p>Sambungkan perangkat ke internet lalu buka kembali aplikasi. Halaman ini tidak merekam GPS.</p>' +
    '<a href="./">Coba lagi</a></main></body></html>',
    {status:503, headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store',
      'Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"}}
  )));
});
