
import { defineConfig } from 'vite';
import glob from 'glob';
import injectHTML from 'vite-plugin-html-inject';
import FullReload from 'vite-plugin-full-reload';

export default defineConfig({
  define: {
    global: {},
  },

  root: 'src',

  base: './',

  build: {
    rollupOptions: {
      input: glob.sync('./src/**/*.html', {
        ignore: ['./src/partials/**/*.html'],
      }),
    },

    outDir: '../dist',
    emptyOutDir: true,
  },

  plugins: [
    injectHTML(),
    FullReload(['./src/**/*.html']),
  ],
});
