self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open("life1")
      .then((c) => c.addAll(["./", "./icon.svg", "./manifest.webmanifest"])),
  ),
);
self.addEventListener("fetch", (e) => {
  if (
    e.request.url.startsWith(self.registration.scope) && !e.request.url.endsWith("personal.json") &&
    e.request.method === "GET"
  )
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          if (res.ok)
            caches.open("life1").then((c) => c.put(e.request, res.clone()));
          return res;
        })
        .catch(() => caches.match(e.request)),
    );
});
