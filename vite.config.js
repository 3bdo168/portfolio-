import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import viteCompression from 'vite-plugin-compression'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    // Gzip compression for all assets — reduces transfer size ~60-70%
    viteCompression({ algorithm: 'gzip', ext: '.gz' }),
    // Brotli compression — even smaller, supported by all modern browsers
    viteCompression({ algorithm: 'brotliCompress', ext: '.br' }),
  ],
  build: {
    // Raise chunk warning limit (profile.jpg is large by design)
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Split vendor libraries into separate chunks for better caching
      manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'react-vendor'
          }
          if (id.includes('node_modules/framer-motion')) {
            return 'motion-vendor'
          }
          if (id.includes('node_modules/lenis')) {
            return 'lenis-vendor'
          }
        },
      },
    },
  },
})
