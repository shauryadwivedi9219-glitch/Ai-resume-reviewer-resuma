const CACHE_NAME = "resuma-cache-v2";
const STATIC_ASSETS = ["/favicon.svg", "/manifest.json"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  // Never intercept non-GET, API calls, or Next.js build/HMR chunks
  if (
    event.request.method !== "GET" ||
    url.pathname.startsWith("/api/") ||
    url.pathname.startsWith("/_next/")
  ) {
    return;
  }

  // Always prefer fresh network response; show friendly message if server is offline
  event.respondWith(
    fetch(event.request).catch(async () => {
      const cached = await caches.match(event.request);
      if (cached) {
        return cached;
      }
      if (event.request.mode === "navigate") {
        return new Response(
          `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Resuma — Starting Server</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; display: flex; min-height: 100vh; margin: 0; align-items: center; justify-content: center; background: #0b0c10; color: #f8fafc; padding: 24px; }
    .card { max-width: 440px; padding: 28px; border-radius: 16px; background: #141720; border: 1px solid #262b3d; text-align: center; }
    h1 { font-size: 20px; margin: 0 0 10px; }
    p { font-size: 14px; color: #94a3b8; line-height: 1.5; margin: 0 0 18px; }
    code { background: #1e2433; padding: 2px 6px; border-radius: 6px; color: #c7d2fe; }
    button { background: #4f46e5; color: #fff; border: 0; padding: 10px 18px; border-radius: 10px; font-weight: 600; cursor: pointer; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Resuma local server is not running</h1>
    <p>Double-click <code>Open Resuma</code> on your Desktop (or inside <code>C:\\Users\\Shaurya\\resume reviewer</code>), then click Retry.</p>
    <button onclick="location.reload()">Retry</button>
  </div>
</body>
</html>`,
          { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } }
        );
      }
      return Response.error();
    })
  );
});
