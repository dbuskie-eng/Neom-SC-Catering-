const CACHE = 'neom-catering-v18';
const FILES = ["./", "index.html", "manifest.json", "data/breakfast.json", "data/cold.json", "data/days.json", "data/home_hotel.json", "data/hotel.json", "data/hotel_macros.json", "data/lunchlive.json", "data/macros.json", "data/postmatch_home.json", "data/weeks.json", "img/badge.png", "img/breakfast_station_fit.jpg", "img/eventti.png", "img/fruit_bar_fit.jpg", "img/hb_breakfast.jpg", "img/hb_dinner.jpg", "img/hb_dressing.jpg", "img/hb_hbreakfast.jpg", "img/hb_hdinner.jpg", "img/hb_hlunch.jpg", "img/hb_lunch.jpg", "img/hb_postdr.jpg", "img/hb_postmeal.jpg", "img/hb_snack.jpg", "img/hilton.png", "img/hot_buffet_fit.jpg", "img/hotel_room.jpg", "img/icon-192.png", "img/icon-512.png", "img/icon-maskable-512.png", "img/live_station_fit.jpg", "img/room_breakfast.jpg", "img/room_lunch.jpg", "img/salad_bar_fit.jpg", "img/thumb.png", "img/touch.png"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const fresh = u.pathname.endsWith('/') || u.pathname.endsWith('.html') || u.pathname.endsWith('.json');
  if (fresh) {
    e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(CACHE).then((x) => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
  } else {
    e.respondWith(caches.match(e.request).then((r) => { const net = fetch(e.request).then((n) => { const c = n.clone(); caches.open(CACHE).then((x) => x.put(e.request, c)); return n; }).catch(() => r); return r || net; }));
  }
});
