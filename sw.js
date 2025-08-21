// 定义缓存的名称和需要缓存的文件列表
const CACHE_NAME = 'focus-timer-v1';
const URLS_TO_CACHE = [
  '/',
  'index.html',
  'manifest.json',
  'icon-512x512.png'
];

// 1. 安装 Service Worker
self.addEventListener('install', event => {
  // 等待缓存操作完成后再完成安装
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(URLS_TO_CACHE);
      })
  );
});

// 2. 拦截网络请求
self.addEventListener('fetch', event => {
  event.respondWith(
    // 尝试从缓存中查找匹配的请求
    caches.match(event.request)
      .then(response => {
        // 如果缓存中有匹配的响应，则返回它
        if (response) {
          return response;
        }
        // 否则，从网络获取
        return fetch(event.request);
      })
  );
});