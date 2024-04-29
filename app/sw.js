// const CACHE_NAME = 'mohamed50';
//
// self.addEventListener('install', event => {
//   console.log(`${CACHE_NAME} is here`);
//   self.skipWaiting();
// });
//
//
// self.addEventListener('activate', event => {
//   event.waitUntil(
//     caches.keys().then(keys => Promise.all(
//       keys.map(key => {
//         if (CACHE_NAME != key) {
//           return caches.delete(key);
//           console.log(`${key} deleted!`);
//         }
//       })
//     )).then(() => {
//       console.log(`${CACHE_NAME} now ready to handle fetches!`);
//     })
//   )
// })
//
// self.addEventListener('fetch', event => {
//   if (!(event.request.url.indexOf('http') === 0)) return;
//
//   event.respondWith(
//     caches.match(event.request).then(res => {
//       if (res) return res;
//
//       return fetch(event.request).then(res => {
//         if (!res || res.status !== 200 || res.type !== 'basic') {
//           return res;
//         }
//
//         const resToCache = res.clone();
//
//         caches.open(CACHE_NAME).then(cach => {
//           cach.put(event.request, resToCache).then(() => {
//             console.log('cached');
//           })
//         })
//       })
//     })
//   )
// })

var CACHE_NAME = 'v14';

self.addEventListener('install', event => {
  self.skipWaiting();
});

// Call Activate Event
self.addEventListener('activate', e => {
  console.log('Service Worker: Activated');
  // Remove unwanted caches
  e.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            console.log('Service Worker: Clearing Old Cache');
            return caches.delete(cache);
          }
        })
      );
    })
  );
});

// Call Fetch Event
self.addEventListener('fetch', e => {
  self.skipWaiting();
  if (!(e.request.url.indexOf('http') === 0)) return;
  e.respondWith(
    caches.match(e.request)
      .then(function (response) {
        // Cache hit - return response
        if (response) {
          return response;
        }

        return fetch(e.request).then(
          function (response) {
            // Check if we received a valid response
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }

            // IMPORTANT: Clone the response. A response is a stream
            // and because we want the browser to consume the response
            // as well as the cache consuming the response, we need
            // to clone it so we have two streams.
            var responseToCache = response.clone();

            caches.open(CACHE_NAME)
              .then(function (cache) {
                cache.put(e.request, responseToCache).then(() => {
                  console.log('cached');
                });
              });

            return response;
          }
        );
      })
  );
});



