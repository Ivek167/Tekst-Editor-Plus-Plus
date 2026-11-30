import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 0
  },
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true
  }
});
