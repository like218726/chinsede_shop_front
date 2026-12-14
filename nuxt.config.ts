export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: [
    '@fontsource-variable/montserrat',
    '@fontsource/dm-serif-display',
    '~/style.css',
    '~/media.css',
    '~/store.css',
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Aurevia | Professional Beauty Equipment',
      link: [{ rel: 'icon', href: '/mark.svg' }],
    },
  },
})
