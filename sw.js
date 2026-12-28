/* OpenKidsStudio – Offline-Cache für GitHub Pages */
const CACHE_NAME = 'openkidsstudio-offline-v4';
const APP_FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './sounds/instrumente.js',
  './sounds/samples-and-export.js',
  './libs/lame.min.js',
  './sounds/Elephant_trumpeting.mp3',
  './sounds/George_vuf_1996.ogg',
  './sounds/Herd_of_goats_bleating.ogg',
  './sounds/Lion_raring-sound1TamilNadu178.ogg',
  './sounds/Meow.ogg',
  './sounds/Sheep_bleat.ogg',
  './sounds/Single_Frog_Croak.oga',
  './sounds/crash-01.wav',
  './sounds/hihat-closed.wav',
  './sounds/kick-01.wav',
  './sounds/snare-01.wav',
  './sounds/tom-01.wav'
];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Install succeeds only when every required app and sound file is cached.
    await cache.addAll(APP_FILES);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('openkidsstudio-offline-') && name !== CACHE_NAME).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  // Only handle this app's own GitHub Pages origin and path.
  if (url.origin !== self.location.origin || !url.pathname.startsWith(new URL('./', self.registration.scope).pathname)) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        const cache = await caches.open(CACHE_NAME);
        cache.put('./index.html', response.clone());
        return response;
      } catch (_) {
        return (await caches.match('./index.html')) || (await caches.match('./'));
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok && response.type === 'basic') {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      throw error;
    }
  })());
});
