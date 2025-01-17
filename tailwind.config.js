/**
 * Tailwind CSS Configuration
 * @type {import('tailwindcss').Config}
 */
export default {
  // Configure content sources
  content: [
    /**
     * Include all JavaScript and TypeScript files in src directory
     * This ensures Tailwind processes all component files for styles
     */
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  // Theme customization
  theme: {
    extend: {
      /**
       * Custom backdrop blur extensions
       * Extends the default backdrop blur utilities
       */
      backdropBlur: {
        // Extra large blur effect - 20px strength
        xl: '20px',
      },

      /**
       * Add more theme extensions here
       * Example structure:
       * colors: {
       *   primary: '#1234567',
       *   secondary: '#890123',
       * },
       * fontSize: {
       *   xxl: '2.5rem',
       * },
       */
    },
  },

  /**
   * Tailwind CSS plugins
   * Add custom plugins here when needed
   * Example: require('@tailwindcss/forms')
   */
  plugins: [],
}
