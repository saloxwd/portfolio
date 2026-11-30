export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/i18n'],
  css: ['~/assets/css/main.css'],

  // Maxfiy kalitlar: .env faylidan o'qiladi (NUXT_ prefiksi bilan). Ochiq kodga tushmaydi.
  runtimeConfig: {
    telegramBotToken: '',
    telegramChatId: '',
    resendApiKey: '',
    contactEmailTo: ''
  },

  i18n: {
    locales: [
      { code: 'uz', language: 'uz-UZ', name: "O'zbekcha", file: 'uz.json' },
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'ru', language: 'ru-RU', name: 'Русский', file: 'ru.json' }
    ],
    langDir: 'locales',
    defaultLocale: 'uz',
    strategy: 'no_prefix',
    bundle: { optimizeTranslationDirective: false },
    detectBrowserLanguage: { useCookie: true, cookieKey: 'lang', redirectOn: 'root' }
  },

  app: {
    head: {
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#0A192F' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600&family=Syne:wght@600;700;800&display=swap'
        }
      ],
      // Sahifa yuklanishidan oldin temani o'rnatadi (miltillashni oldini oladi)
      script: [
        {
          innerHTML:
            "(function(){try{var t=localStorage.getItem('theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})()"
        }
      ]
    }
  }
})
