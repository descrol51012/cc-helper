/* 離線快取：程式與優惠資料都「先上網拿新的，拿不到才用快取」，
   所以每月更新 data.js 後，App 下次開啟就會是新優惠。 */
const CACHE = "cc-helper-v1";
const CORE = ["./", "index.html", "data.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

function networkFirst(req) {
  const timeout = new Promise(r => setTimeout(r, 4000));
  const net = fetch(req, { cache: "no-store" }).then(res => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  });
  return Promise.race([net, timeout.then(() => caches.match(req, { ignoreSearch: true }))])
    .then(r => r || net)
    .catch(() => caches.match(req, { ignoreSearch: true }));
}
function cacheFirst(req) {
  return caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }));
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (req.mode === "navigate") e.respondWith(networkFirst(new Request("./")).then(r => r || caches.match("index.html")));
    else if (/\.(png|webmanifest)$/.test(url.pathname)) e.respondWith(cacheFirst(req));
    else e.respondWith(networkFirst(req));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(cacheFirst(req));
  }
});
