import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Zero-dependency Offline-First PWA Service Worker Generator.
 * After `vite build`, scans every generated asset in `dist/` (JS, CSS, KaTeX fonts,
 * corkboard textures, PNG icons, manifest, index.html) and writes `dist/sw.js`
 * so installed Android/iOS/Desktop PWAs work 100% offline with zero missing assets.
 */
function offlinePwaPrecachePlugin(): Plugin {
  return {
    name: 'neuraatlas-offline-pwa-precache',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      if (!fs.existsSync(distDir)) return;

      const urls = new Set<string>(['/', '/index.html']);
      const walk = (dir: string) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            walk(full);
          } else {
            const rel = '/' + path.relative(distDir, full).replace(/\\/g, '/');
            if (rel !== '/sw.js' && !rel.endsWith('.map')) {
              urls.add(rel);
            }
          }
        }
      };
      walk(distDir);

      const cacheVersion = `neuraatlas-v${Date.now().toString(36)}`;
      const precacheList = JSON.stringify(Array.from(urls).sort(), null, 2);

      const swSource = `/* NeuraAtlas Auto-Generated Offline-First Service Worker (${cacheVersion}) */
const CACHE_NAME = '${cacheVersion}';
const PRECACHE_URLS = ${precacheList};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  if (new URL(request.url).pathname.startsWith('/_vercel/')) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      caches.match('/index.html').then((cached) => {
        const networkFetch = fetch(request)
          .then((res) => {
            if (res && res.status === 200) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put('/index.html', copy));
            }
            return res;
          })
          .catch(() => cached);
        return cached || networkFetch;
      }),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((res) => {
          if (res && (res.status === 200 || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(request, copy));
          }
          return res;
        })
        .catch(() => caches.match('/index.html'));
    }),
  );
});
`;
      fs.writeFileSync(path.join(distDir, 'sw.js'), swSource, 'utf8');
    },
  };
}

export default defineConfig({
  plugins: [react(), offlinePwaPrecachePlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('cytoscape')) return 'vendor-cytoscape';
            if (id.includes('katex')) return 'vendor-katex';
            if (id.includes('framer-motion')) return 'vendor-motion';
            if (id.includes('lucide-react')) return 'vendor-icons';
            if (id.includes('react-dom') || id.includes('/react/')) return 'vendor-react';
          }
          if (id.includes('/src/data/')) return 'data-knowledge';
        },
      },
    },
  },
  server: {
    port: 5173,
    host: true,
  },
});
