// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  future: {
    compatibilityVersion: 4
  },

  css: [
    '~/assets/styles/tokens.css',
    '~/assets/styles/animations.css',
    '~/assets/styles/themes/theme-a.css',
    '~/assets/styles/themes/theme-b.css',
    '~/assets/styles/themes/theme-c.css'
  ],

  runtimeConfig: {
    // Private (server-side only)
    telegramBotToken: process.env.TELEGRAM_BOT_TOKEN,
    telegramChatId: process.env.TELEGRAM_CHAT_ID,

    // Public (available on client)
    public: {
      // Nothing needed for public access
    }
  },

  typescript: {
    strict: true
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'ru',
        'data-theme': 'A'
      },
      title: 'TicTacGlow - Крестики-нолики',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Премиальная игра в крестики-нолики с красивым дизайном, тремя темами и промокодами за победу!' },
        { name: 'theme-color', content: '#FFF8F3' }
      ],
      link: [
        // Google Fonts - DM Sans for body, JetBrains Mono for promo code
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com'
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: ''
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@700&display=swap'
        }
      ]
    }
  }
})
