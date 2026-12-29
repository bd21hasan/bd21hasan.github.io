/* BD21 Hasan Shop service worker Version 11.5: network-first page, cache-first images/fonts. */
var CACHE='bd21hasan-v11.5';
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.map(function(k){return k===CACHE?null:caches.delete(k);}));}).then(function(){return clients.claim();}));});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 var url=new URL(e.request.url);
 var staticAsset=/\.(?:jpg|jpeg|png|webp|gif|svg|ico|woff2?)$/i.test(url.pathname)||url.hostname==='fonts.gstatic.com';
 if(staticAsset){e.respondWith(caches.match(e.request).then(function(hit){return hit||fetch(e.request).then(function(res){var copy=res.clone();caches.open(CACHE).then(function(c){c.put(e.request,copy);});return res;});}));return;}
 e.respondWith(fetch(e.request).then(function(res){if(url.origin===self.location.origin){var copy=res.clone();caches.open(CACHE).then(function(c){c.put(e.request,copy);});}return res;}).catch(function(){return caches.match(e.request);}));
});
/* Push notifications (Version 11.5): order alerts for Admin, order-complete alerts for customers. */
self.addEventListener('push', function (e) {
  var data = {};
  try { data = e.data ? e.data.json() : {}; } catch (err) {
    data = { title: 'BD21 Hasan Shop', body: e.data ? e.data.text() : '' };
  }
  var title = data.title || 'BD21 Hasan Shop';
  var options = {
    body: data.body || '',
    icon: data.icon || '/icons/icon-192.png',
    badge: data.badge || '/icons/icon-192.png',
    tag: data.tag || 'bd21-notification',
    renotify: true,
    data: { url: data.url || '/' }
  };
  e.waitUntil(self.registration.showNotification(title, options));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || '/';
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        if ('focus' in list[i]) {
          if ('navigate' in list[i]) list[i].navigate(url);
          return list[i].focus();
        }
      }
      return clients.openWindow(url);
    })
  );
});
