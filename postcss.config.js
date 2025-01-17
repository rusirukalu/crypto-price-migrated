/**
 * PostCSS Configuration
 * Configures CSS processing tools and plugins
 */

export default {
  /**
   * PostCSS Plugins Configuration
   * Order of plugins matters - they are processed sequentially
   */
  plugins: {
    /**
     * TailwindCSS Plugin
     * Processes Tailwind class definitions and generates utility classes
     * Must come before Autoprefixer for proper CSS processing
     */
    tailwindcss: {},

    /**
     * Autoprefixer Plugin
     * Automatically adds vendor prefixes to CSS rules
     * Ensures cross-browser compatibility
     * Example: transform -> -webkit-transform, -moz-transform, etc.
     */
    autoprefixer: {},

    /**
     * Additional plugins can be added here
     * Example structure:
     * 
     * cssnano: {
     *   preset: 'default'
     * },
     * 
     * postcssPresetEnv: {
     *   stage: 3,
     *   features: {
     *     'nesting-rules': true
     *   }
     * }
     */
  },
};
