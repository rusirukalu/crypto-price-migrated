/**
 * Vite Configuration File
 * Configures build tools and development server settings
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  /**
   * Configure Vite plugins
   * Plugins extend Vite's functionality
   */
  plugins: [
    // Enable React support with Fast Refresh
    react(),
  ],

  /**
   * Module resolution configuration
   * Handles import aliases and module paths
   */
  resolve: {
    alias: {
      // Ensure consistent React imports throughout the project
      react: 'react',
      
      /**
       * Add more aliases here as needed
       * Example:
       * '@components': '/src/components',
       * '@utils': '/src/utils',
       * '@styles': '/src/styles',
       */
    },
  },

  /**
   * Additional configuration options (commented for future use)
   * Uncomment and configure as needed
   */
  /*
  server: {
    port: 3000,
    open: true,
    cors: true,
  },

  build: {
    outDir: 'dist',
    sourcemap: true,
    minify: 'terser',
  },

  css: {
    modules: {
      localsConvention: 'camelCase',
    },
  },
  */
});
