// Keeps a copy of the app on the phone so it opens without internet.
const CACHE = "country-risk-v3";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "img/GHA.webp", "img/KEN.webp", "img/NGA.webp", "img/SLE.webp", "img/TZA.webp", "img/africa.webp", "img/earth.webp", "img/h_GHA.webp", "img/h_KEN.webp", "img/h_NGA.webp", "img/h_SLE.webp", "img/h_TZA.webp", "img/m_Ahafo.webp", "img/m_Bulyanhulu.webp", "img/m_Chirano.webp", "img/m_Damang.webp", "img/m_Geita.webp", "img/m_Koidu.webp", "img/m_NorthMara.webp", "img/m_Tarkwa.webp", "img/m_Williamson.webp", "img/night.webp", "img/p_dig.webp", "img/p_mine.webp", "img/p_shovel.webp"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("country-risk-") && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.endsWith(".xlsx")) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    if (u.pathname.includes("/img/")) { const hit = await c.match(e.request); if (hit) return hit; }
    try {
      const r = await fetch(e.request, { signal: AbortSignal.timeout(8000) });
      if (r.ok) await c.put(e.request, r.clone());
      return r;
    } catch { return (await c.match(e.request)) || (e.request.mode === "navigate" && await c.match("index.html")) || Response.error(); }
  })());
});
