export const SW_JS = `
var V = 'down-v4';
var APP = self.navigator.userAgent.indexOf('; wv') >= 0 || self.navigator.userAgent.indexOf('Down/') >= 0;
function key(path) { return new Request(self.location.origin + path); }
self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(V).then(function (c) {
    return fetch('/web', { cache: 'no-store' }).then(function (r) { if (r.ok) return c.put(key('/web'), r); }).catch(function () {});
  }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function swr(fetchReq, k, waitMs) {
  return caches.open(V).then(function (c) {
    return c.match(k).then(function (hit) {
      var net = fetch(fetchReq, { cache: 'no-store' }).then(function (r) {
        if (r && r.ok) { c.put(k, r.clone()); }
        return r;
      });
      if (hit) { net.catch(function () {}); return hit; }
      return net;
    });
  });
}
function netFirst(fetchReq, k, ms) {
  return caches.open(V).then(function (c) {
    var net = fetch(fetchReq, { cache: 'no-store' }).then(function (r) {
      if (r && r.ok) { c.put(k, r.clone()); }
      return r;
    });
    var timed = new Promise(function (res, rej) { setTimeout(function () { rej(new Error('slow')); }, ms); });
    return Promise.race([net, timed]).catch(function () {
      return c.match(k).then(function (hit) { if (hit) return hit; return net; });
    });
  });
}
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var u = new URL(req.url);
  if (u.origin === self.location.origin) {
    if (req.mode === 'navigate' && (u.pathname === '/web' || (u.pathname === '/' && APP))) {
      e.respondWith(swr(key('/web'), key('/web')));
      return;
    }
    if (u.pathname === '/api/config' || u.pathname === '/manifest.webmanifest' || u.pathname === '/icon.svg') {
      e.respondWith(netFirst(req, key(u.pathname), 2500));
      return;
    }
    return;
  }
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(V).then(function (c) {
      return c.match(req).then(function (hit) {
        var net = fetch(req).then(function (r) { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; }).catch(function () { return hit; });
        return hit || net;
      });
    }));
  }
});
`;
