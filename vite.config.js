import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools'

export default defineConfig({
  plugins: [
    react(),
    imagetools({
      defaultDirectives: (url) => {
        // Apply optimization to all images
        return new URLSearchParams({
          format: 'webp;jpg', // Convert to webp with jpg fallback
          quality: '75', // Compress to 75% quality for better file size
          w: '1920', // Max width 1920px
        })
      }
    })
  ],
  build: {
    // Optimize asset handling
    assetsInlineLimit: 4096, // Inline assets smaller than 4kb
    rollupOptions: {
      output: {
        // Split chunks for better caching
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'animation-vendor': ['gsap', 'framer-motion']
        },
        // Optimize asset file names
        assetFileNames: (assetInfo) => {
          // Keep videos in a separate folder with cache-friendly names
          if (/\.(mp4|webm|ogg|mov)$/i.test(assetInfo.name)) {
            return 'videos/[name]-[hash][extname]';
          }
          if (/\.(mp3|wav|ogg)$/i.test(assetInfo.name)) {
            return 'audio/[name]-[hash][extname]';
          }
          if (/\.(gif)$/i.test(assetInfo.name)) {
            return 'gifs/[name]-[hash][extname]';
          }
          return 'assets/[name]-[hash][extname]';
        }
      }
    },
    // Increase chunk size warning limit for video files
    chunkSizeWarningLimit: 1000,
    // Enable minification
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.logs in production
      }
    }
  },
  // Ensure video and audio files are properly handled
  assetsInclude: ['**/*.mp4', '**/*.webm', '**/*.ogg', '**/*.mp3', '**/*.gif']
})
