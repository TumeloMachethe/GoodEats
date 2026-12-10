/* Good Eats menu board: saves every file so the board keeps running when the Wi-Fi drops.
   - Page and menu: network first (a manual refresh picks up a new menu), saved copy if offline.
   - Videos, pictures, fonts: saved copy first. Videos are saved as the WHOLE file and
     the TV's "Range" requests are answered from that saved copy, so videos play offline.
   - Nothing checks in the background. Each file is downloaded once and then reused. */
var C = "goodeats-board-v2";
var CORE = ["./", "display.html", "menu-data.js", "settings.js"];
var MEDIA = /\.(mp4|webm|webp|png|jpe?g|gif|woff2?|ttf)$/i;

function key(u) { var x = new URL(u, self.registration.scope); return x.origin + x.pathname; }

/* download one file in full and save it (skips files already saved) */
function save(u) {
  var k = key(u);
  return caches.open(C).then(function (c) {
    return c.match(k).then(function (hit) {
      if (hit) return;
      return fetch(k).then(function (res) { if (res.ok && res.status === 200) return c.put(k, res); });
    });
  }).catch(function () {});
}
/* one file at a time so the TV is not overloaded */
function saveAll(list) {
  return list.reduce(function (p, u) { return p.then(function () { return save(u); }); }, Promise.resolve());
}

self.addEventListener("install", function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(function (c) {
    return Promise.all(CORE.map(function (u) {
      return fetch(u, { cache: "reload" }).then(function (r) { if (r.ok) return c.put(key(u), r); }).catch(function () {});
    }));
  }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.map(function (k) { if (k !== C) return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
/* the board sends its file list once when it opens */
self.addEventListener("message", function (e) {
  if (e.data && e.data.warm) e.waitUntil(saveAll(e.data.warm));
});

/* answer "bytes=start-end" from the saved full file */
function ranged(req, res) {
  var h = req.headers.get("range") || "";
  return res.blob().then(function (b) {
    var m = /bytes=(\d*)-(\d*)/.exec(h) || [], s, en;
    if (!m[1] && m[2]) { s = Math.max(0, b.size - +m[2]); en = b.size - 1; }
    else { s = +m[1] || 0; en = m[2] ? Math.min(+m[2], b.size - 1) : b.size - 1; }
    if (s >= b.size) return new Response("", { status: 416, headers: { "Content-Range": "bytes */" + b.size } });
    return new Response(b.slice(s, en + 1), { status: 206, statusText: "Partial Content", headers: {
      "Content-Type": res.headers.get("Content-Type") || "video/mp4",
      "Content-Range": "bytes " + s + "-" + en + "/" + b.size,
      "Content-Length": String(en - s + 1), "Accept-Ranges": "bytes" } });
  });
}

self.addEventListener("fetch", function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== self.location.origin) return;
  var k = u.origin + u.pathname;

  if (MEDIA.test(u.pathname)) {
    e.respondWith(caches.match(k).then(function (hit) {
      if (hit) return r.headers.has("range") ? ranged(r, hit) : hit;
      e.waitUntil(save(k));          // save the whole file for next time
      return fetch(r);
    }).catch(function () { return Response.error(); }));
    return;
  }

  /* page, menu, settings: network first (6 s limit), saved copy if offline */
  var net = new Promise(function (ok, no) {
    var t = setTimeout(no, 6000);
    fetch(r).then(function (res) { clearTimeout(t); ok(res); }, function (x) { clearTimeout(t); no(x); });
  });
  e.respondWith(net.then(function (res) {
    if (res.ok && res.status === 200) { var cp = res.clone(); caches.open(C).then(function (c) { c.put(k, cp); }); }
    return res;
  }).catch(function () {
    return caches.match(k).then(function (m) {
      if (m) return m;
      if (r.mode !== "navigate") return Response.error();
      return caches.match(key("display.html")).then(function (p) { return p || Response.error(); });
    });
  }));
});
