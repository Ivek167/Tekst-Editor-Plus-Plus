import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    rollupOptions: {
      treeshake: {
        moduleSideEffects: (id) => id.includes('monaco-editor') || id.endsWith('.css')
      }
    }
  },
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true
  }
});
