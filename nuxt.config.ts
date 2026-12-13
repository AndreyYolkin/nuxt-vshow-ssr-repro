export default defineNuxtConfig({
  future: { compatibilityVersion: 5 },
  devtools: { enabled: false },
  experimental: {
    viteEnvironmentApi: process.env.LEGACY_VITE === '1' ? false : undefined,
  },
})
