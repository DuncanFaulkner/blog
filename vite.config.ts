/// <reference types="vitest" />
import analog from '@analogjs/platform';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  publicDir: 'src/assets',
  build: {
    target: ['es2020'],
  },
  resolve: {
    mainFields: ['module'],
  },
  // Bundle @analogjs/content for SSR so the content-glob transform (which
  // populates the content file list) also runs during the server build —
  // otherwise injectContentFiles() returns an empty list in prerendered HTML.
  ssr: {
    noExternal: ['@analogjs/content'],
  },
  plugins: [
    analog({
      static: true,
      content: {
        highlighter: 'prism',
      },
      prerender: {
        // Crawl rendered links so derived pages (e.g. /blog/tag/:slug, linked
        // from /tags and from card tag pills) get prerendered automatically.
        discover: true,
        routes: [
          '/',
          '/blog',
          '/books',
          '/portfolio',
          '/about',
          '/tags',
          // Every blog post: /blog/post/<slug>
          {
            contentDir: '/src/content/posts',
            transform: (file) => `/blog/post/${file.name}`,
          },
          // Every book: /books/<slug>
          {
            contentDir: '/src/content/books',
            transform: (file) => `/books/${file.name}`,
          },
          // Every portfolio project: /portfolio/<slug>
          {
            contentDir: '/src/content/portfolio',
            transform: (file) => `/portfolio/${file.name}`,
          },
        ],
        sitemap: {
          host: 'https://anglebrackets.dev',
        },
      },
    }),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['src/test.ts'],
    include: ['**/*.spec.ts'],
    reporters: ['default'],
  },
  define: {
    'import.meta.vitest': mode !== 'production',
  },
}));
