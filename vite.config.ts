import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [
          ['babel-plugin-react-compiler', {}]
        ]
      }
    })
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '~': resolve(__dirname, '.'),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
    include: [
      'secure-json-parse',
      'react-dom',
      'use-sync-external-store/shim',
      'use-sync-external-store/shim/index.js',
      'throttleit'
    ]
  },
});