
const CACHE_NAME = "drift-tune-v1"

const APP_SHELL = [
  "/",
  "/offline",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
]

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  )

  self.skipWaiting()
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter(
            (key) =>
              key.startsWith("drift-tune-") && key !== CACHE_NAME
          )
          .map((key) => caches.delete(key))
      )
    )
  )

  self.clients.claim()
})

self.addEventListener("fetch", (event) => {
  const { request } = event
  const url = new URL(request.url)

  if (
    request.method !== "GET" ||
    url.origin !== self.location.origin
  ) {
    return
  }

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          return await fetch(request)
        } catch {
          if (url.pathname === "/") {
            return (await caches.match("/")) ||
              (await caches.match("/offline"))
          }

          return (
            (await caches.match("/offline")) ||
            Response.error()
          )
        }
      })()
    )

    return
  }

  if (
    ["script", "style", "image", "font"].includes(
      request.destination
    )
  ) {
    event.respondWith(
      (async () => {
        const cached = await caches.match(request)

        if (cached) return cached

        const response = await fetch(request)

        if (response.ok) {
          const copy = response.clone()

          event.waitUntil(
            caches.open(CACHE_NAME).then((cache) =>
              cache.put(request, copy)
            )
          )
        }

        return response
      })()
    )
  }
})
