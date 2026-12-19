// Only a user who selects "Save offline startup" registers this worker.
// Its scope is the separate offline/ folder. Online requests never pass
// through it, including updates to JS, the Wasm image and the RedSea drive.
const root = new URL("../", self.registration.scope);
const files = new Set(["index.html", "desktop.html", "launch.css", "launch.js", "sync.js", "sessionfile.js", "localnames.js", "vista.js", "browser.js", "input.js", "persistence.js",
                       "ai/previous-gpu-files.js", "ai/device.js", "ai/gpu.js", "ai/gpu-worker.js", "ai/worker.js",
                      "ai/llama-worker.js", "ai/formats.js", "ai/llama/index.js", "ai/llama/wllama.wasm",
                      "ai/models/smol.gguf", "ai/models/smol.meta", "ai/models/stories.safetensors", "ai/models/stories.json", "ai/demo.bin", "ai/checkpoints.js", "ai/vendor/Reshape-DrnevA3L.js", "ai/vendor/backend_util-wAk0jKKw.js", "ai/vendor/device-CZPGtQBU.js", "ai/vendor/dist-BEA7rFoO.js", "ai/vendor/dist-Di5OaxMT.js", "ai/vendor/matMul16-BMxqG8cZ.js", "ai/vendor/nanogpt.js", "ai/vendor/pdf-D7kLCPoY.js", "ai/vendor/rolldown-runtime-BIlKYjNY.js", "ai/vendor/shared-DxiFmL-E.js", "ai/vendor/webgpu-BqGB2lmE.js", "ai/vendor/webgpu-GL5nM6pe.js", "ai/vendor/webgpu_backend-CXTdiUk_.js", "ai/vendor/webgpu_base-D9NDwz4I.js", "secondary.js", "temple.wasm", "volume.dat"]);
const store = "TempleOS startup v1 " + root.href;
self.addEventListener("fetch", event => {
  const r = event.request;
  if (r.method !== "GET" || !r.url.startsWith(self.registration.scope)) return;
  const file = r.url.slice(self.registration.scope.length).split("?")[0] || "index.html";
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
