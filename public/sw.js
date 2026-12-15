'use strict';
/* Service worker de StockVoz: guarda la interfaz para que la app abra sin conexión.
   NUNCA guarda respuestas de /api/: el stock y las ventas se leen siempre del servidor,
   porque mostrar un stock viejo sería peor que no mostrar nada. */

// Al cambiar la interfaz, subir el número: así se borra la copia anterior.
const CACHE = 'stockvoz-v6';
const BASICOS = ['./', 'index.html', 'app.css', 'app.js', 'idiomas.js', 'tabla.js', 'logo.svg',
  'manifest.webmanifest', 'icono-192.png', 'icono-512.png', 'icono-512-maskable.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE)
    .then(function (c) { return c.addAll(BASICOS); })
    .then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys()
    .then(function (nombres) {
      return Promise.all(nombres.filter(function (n) { return n !== CACHE; })
        .map(function (n) { return caches.delete(n); }));
    })
    .then(function () { return self.clients.claim(); }));
});

// Primero la red; la copia guardada solo se usa si no hay conexión. Así nadie se queda
// trabajando con una versión vieja de la app después de que la actualicemos.
self.addEventListener('fetch', function (e) {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.indexOf('/api/') === 0) { return; }
  e.respondWith(
    fetch(e.request).then(function (r) {
      if (r.ok) {
        const copia = r.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copia); });
      }
      return r;
    }).catch(function () {
      return caches.match(e.request).then(function (guardada) {
        // Sin conexión y sin copia exacta: se devuelve la página, que es de una sola pantalla.
        return guardada || caches.match('./');
      });
    })
  );
});

// Notificaciones push: alertas de stock bajo que manda el servidor (ver src/push.js).
self.addEventListener('push', function (e) {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { cuerpo: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.titulo || 'Al Grano', {
    body: d.cuerpo || '',
    icon: 'icono-192.png',
    badge: 'icono-192.png',
    tag: d.etiqueta || 'al-grano',
    data: { url: d.url || '#/panel' }
  }));
});

// Al tocar la alerta se abre la app (o se enfoca si ya estaba abierta) en la pantalla indicada.
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  const destino = new URL(e.notification.data && e.notification.data.url || '#/panel', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (ventanas) {
    for (const v of ventanas) {
      if ('focus' in v) { return v.navigate(destino).then(function (w) { return (w || v).focus(); }); }
    }
    return self.clients.openWindow(destino);
  }));
});
