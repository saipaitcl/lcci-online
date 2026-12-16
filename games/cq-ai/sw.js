// Increment the release/cache name and asset versions for every deployment.
const CACHE = "cq-ai-v711";
const FILES = [
  "./",
  "index.html",
  "manifest.json",
  "icon192.png",
  "icon512.png",
  "core/engine.js?v=711",
  "levels/level-01/game.js?v=711",
  "levels/level-02/game.js?v=711",
  "levels/level-03/game.js?v=711",
  "levels/level-04/game.js?v=711",
  "levels/level-05/game.js?v=711",
  "levels/level-06/game.js?v=711",
  "levels/level-07/game.js?v=711",
  "levels/level-08/game.js?v=711",
  "levels/level-09/game.js?v=711",
  "levels/level-10/game.js?v=711",
  "levels/level-11/game.js?v=711",
  "levels/level-12/game.js?v=711",
  "levels/level-13/game.js?v=711",
  "levels/level-14/game.js?v=711",
  "levels/level-15/game.js?v=711",
  "levels/level-16/game.js?v=711",
  "levels/level-17/game.js?v=711",
  "levels/level-18/game.js?v=711",
  "levels/level-19/game.js?v=711",
  "levels/level-20/game.js?v=711",
  "core/v4-games.js?v=711",
  "levels/level-21/game.js?v=711",
  "levels/level-22/game.js?v=711",
  "levels/level-23/game.js?v=711",
  "levels/level-24/game.js?v=711",
  "levels/level-25/game.js?v=711",
  "levels/level-26/game.js?v=711",
  "levels/level-27/game.js?v=711",
  "levels/level-28/game.js?v=711",
  "levels/level-29/game.js?v=711",
  "levels/level-30/game.js?v=711",
  "levels/level-31/game.js?v=711",
  "levels/level-32/game.js?v=711",
  "levels/level-33/game.js?v=711",
  "levels/level-34/game.js?v=711",
  "levels/level-35/game.js?v=711",
  "levels/level-36/game.js?v=711",
  "levels/level-37/game.js?v=711",
  "levels/level-38/game.js?v=711",
  "levels/level-39/game.js?v=711",
  "levels/level-40/game.js?v=711",
  "core/v5-games.js?v=711",
  "levels/level-41/game.js?v=711",
  "levels/level-42/game.js?v=711",
  "levels/level-43/game.js?v=711",
  "levels/level-44/game.js?v=711",
  "levels/level-45/game.js?v=711",
  "levels/level-46/game.js?v=711",
  "levels/level-47/game.js?v=711",
  "levels/level-48/game.js?v=711",
  "levels/level-49/game.js?v=711",
  "levels/level-50/game.js?v=711",
  "levels/level-51/game.js?v=711",
  "levels/level-52/game.js?v=711",
  "levels/level-53/game.js?v=711",
  "levels/level-54/game.js?v=711",
  "levels/level-55/game.js?v=711",
  "levels/level-56/game.js?v=711",
  "levels/level-57/game.js?v=711",
  "levels/level-58/game.js?v=711",
  "levels/level-59/game.js?v=711",
  "levels/level-60/game.js?v=711",
  "core/v6-games.js?v=711",
  "levels/level-61/game.js?v=711",
  "levels/level-62/game.js?v=711",
  "levels/level-63/game.js?v=711",
  "levels/level-64/game.js?v=711",
  "levels/level-65/game.js?v=711",
  "levels/level-66/game.js?v=711",
  "levels/level-67/game.js?v=711",
  "levels/level-68/game.js?v=711",
  "levels/level-69/game.js?v=711",
  "levels/level-70/game.js?v=711",
  "levels/level-71/game.js?v=711",
  "levels/level-72/game.js?v=711",
  "levels/level-73/game.js?v=711",
  "levels/level-74/game.js?v=711",
  "levels/level-75/game.js?v=711",
  "levels/level-76/game.js?v=711",
  "levels/level-77/game.js?v=711",
  "levels/level-78/game.js?v=711",
  "levels/level-79/game.js?v=711",
  "levels/level-80/game.js?v=711",
  "core/v7-games.js?v=711",
  "levels/level-81/game.js?v=711",
  "levels/level-82/game.js?v=711",
  "levels/level-83/game.js?v=711",
  "levels/level-84/game.js?v=711",
  "levels/level-85/game.js?v=711",
  "levels/level-86/game.js?v=711",
  "levels/level-87/game.js?v=711",
  "levels/level-88/game.js?v=711",
  "levels/level-89/game.js?v=711",
  "levels/level-90/game.js?v=711",
  "levels/level-91/game.js?v=711",
  "levels/level-92/game.js?v=711",
  "levels/level-93/game.js?v=711",
  "levels/level-94/game.js?v=711",
  "levels/level-95/game.js?v=711",
  "levels/level-96/game.js?v=711",
  "levels/level-97/game.js?v=711",
  "levels/level-98/game.js?v=711",
  "levels/level-99/game.js?v=711",
  "levels/level-100/game.js?v=711",
  "worlds/world.js?v=711",
  "core/certificate.js?v=711",
  "main.js?v=711",
  "style.css?v=711"
];
const scope = new URL(self.registration.scope);
const appIndex = new URL("index.html", scope).href;

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Bypass the browser HTTP cache while downloading a complete new release.
    await cache.addAll(FILES.map(file =>
      new Request(new URL(file, scope), {cache: "reload"})
    ));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    // Only remove caches belonging to CodeQuest AI, not other apps or student progress.
    const keys = await caches.keys();
    await Promise.all(keys.filter(key =>
      key !== CACHE && /^(cq-ai-v|codequest-ai-v)/.test(key)
    ).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== scope.origin ||
      !url.pathname.startsWith(scope.pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // Keep HTML and all cached game assets on the same release, including offline.
    if (request.mode === "navigate" &&
        (url.pathname === scope.pathname || url.pathname === new URL(appIndex).pathname)) {
      const shell = await cache.match(appIndex);
      if (shell) return shell;
    }
    return (await cache.match(request)) || fetch(request);
  })());
});
