import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Served from https://aminost.github.io/webprofile/ — change `base` if the repo name changes.
export default defineConfig({
  base: process.env.BASE ?? '/webprofile/',
  build: {
    target: 'es2022',
    rollupOptions: {
      input: { main: resolve(__dirname, 'index.html'), cv: resolve(__dirname, 'cv.html') }
    }
  }
});
