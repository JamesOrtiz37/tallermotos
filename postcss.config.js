export default {
  plugins: {
    'tailwindcss/nesting': {},
    tailwindcss: {},
    autoprefixer: {},
    // Add cssnano for production builds
    ...(process.env.NODE_ENV === 'production' ? { cssnano: {} } : {})
  },
}
