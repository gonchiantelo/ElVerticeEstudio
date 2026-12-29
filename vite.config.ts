import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        artistas: resolve(__dirname, 'artistas/index.html'),
        cadena: resolve(__dirname, 'cadena/index.html'),
        estudio: resolve(__dirname, 'estudio/index.html'),
      },
    },
  },
})
