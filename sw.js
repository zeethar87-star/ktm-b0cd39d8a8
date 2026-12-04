// Service Worker لموقع تدريب أسلم ويقين: يشتغل أوفلاين فورًا، ومايكسرش الفيديوهات ولا المزامنة.
const CACHE_NAME = "ktm-v14";
const CORE_SHELL = [
  "./",
  "index.html",
  "css/style.css?v=20261204-v13",
  "css/wordshow.css?v=20261123-v10",
  "js/version.js?v=20261204-v13",
  "js/sync.js?v=20261204-v13",
  "js/store.js?v=20261204-v13",
  "js/progress-rings.js?v=20261204-v13",
  "js/long-division-motion.js?v=20261204-v13",
  "js/app.js?v=20261204-v13",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        CORE_SHELL.map((url) =>
          fetch(url, { cache: "no-cache" }).then((res) => {
            if (res && res.ok) return cache.put(url, res);
          })
        )
      )
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith("ktm-") && k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // طلبات السيرفر والسحابة والـ Range (فيديوهات) تعدّي مباشرة للشبكة
  if (
    url.origin !== self.location.origin ||
    url.pathname.startsWith("/api/") ||
    req.headers.has("range") ||
    /\.(mp4|webm|m3u8|apk)$/i.test(url.pathname)
  ) {
    return;
  }

  // الملفات الثابتة (HTML / JS / CSS / بيانات المناهج): تفتح فورًا من الكاش وتتحدّث في الخلفية
  if (req.mode === "navigate" || /\.(html|js|css|json|svg)$/i.test(url.pathname) || url.pathname === "/") {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req, { ignoreSearch: false }).then((cached) => {
          const net = fetch(req).then((res) => {
            if (res && res.ok) cache.put(req, res.clone());
            return res;
          }).catch(() => cached || (req.mode === "navigate" ? cache.match("index.html") : undefined));
          return cached || net;
        })
      )
    );
  }
});
