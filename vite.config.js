import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: 'src',
  resolve: {
    alias: {
      // Govorimo Viteu gdje je točno monaco-editor u glavnoj mapi projekta
      'monaco-editor': resolve(__dirname, 'node_modules/monaco-editor')
    }
  },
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
