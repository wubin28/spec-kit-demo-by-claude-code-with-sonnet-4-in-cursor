import { defineConfig } from 'vite'

export default defineConfig({
  root: '.',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2022',
    minify: 'esbuild',
    sourcemap: true
  },
  server: {
    port: 5173,
    host: true,
    open: true
  },
  optimizeDeps: {
    include: ['sql.js']
  },
  define: {
    'process.env': {}
  }
})