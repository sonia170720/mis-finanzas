"use strict";
// Network-first sin caché de datos privados ni del HTML. Mantiene las
// actualizaciones de GitHub Pages visibles y no simula guardado sin conexión.
self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", event => {
    const url = new URL(event.request.url);
    const scope = new URL(self.registration.scope);
    if (event.request.method !== "GET" || event.request.mode !== "navigate" ||
        url.origin !== scope.origin ||
        !(url.pathname === scope.pathname || url.pathname === scope.pathname+"index.html")) return;
    event.respondWith(fetch(event.request).catch(() => new Response(
        '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mis Finanzas</title><body style="font:16px Arial;background:#fcfaf7;color:#51465d;padding:32px"><h1>Sin conexión</h1><p>Mis Finanzas necesita internet para consultar y guardar tus datos privados.</p><button style="padding:12px;background:#806594;color:white;border:0;border-radius:10px" onclick="location.reload()">Intentar de nuevo</button></body></html>',
        { status: 503, headers: {"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"} }
    )));
});
