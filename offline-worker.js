// Only a user who selects "Save offline startup" registers this worker.
// Its scope is the separate offline/ folder. Online requests never pass
// through it, including updates to JS, the Wasm image and the RedSea drive.
const root = new URL("../", self.registration.scope);
importScripts(new URL("offline-list.js",root).href);
const files = new Set(self.startupFiles);
const store = "TempleOS startup v1 " + root.href;
self.addEventListener("fetch", event => {
  const r = event.request;
  if (r.method !== "GET" || !r.url.startsWith(self.registration.scope)) return;
  let file = r.url.slice(self.registration.scope.length).split("?")[0] || "index.html";
  if (file==="chat/") file+="index.html";
  if (!files.has(file)) return;
  event.respondWith((async () => {
    const cache = await caches.open(store);
    const response = await cache.match(new URL(file, root).href);
    // Let imports and import.meta.url resolve against the offline request.
    // A cached response otherwise retains its original online resource URL.
    if (response) {
      const headers = new Headers(response.headers);
      headers.delete("Content-Encoding");
      headers.delete("Content-Length");
      return new Response(response.body, {headers});
    }
    return new Response("The offline startup files are missing. Run ./start and save them again with Shift+F2.", {
      status: 503, headers: {"Content-Type": "text/plain;charset=UTF-8"}
    });
  })());
});
