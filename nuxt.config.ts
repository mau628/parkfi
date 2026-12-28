// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    // Bulma 1 activa el modo oscuro según el sistema operativo. Se fija el tema claro
    // mientras el selector de modo oscuro siga deshabilitado (ver app.vue).
    head: { htmlAttrs: { 'data-theme': 'light' } },
    pageTransition: { name: 'page', mode: 'out-in' }
  },
  css: ["~/assets/css/global.scss"],
  // Nuxt DevTools expone un servidor RPC local; solo se habilita en desarrollo.
  devtools: { enabled: process.env.NODE_ENV === 'development' },
  i18n: {
    // El idioma se guarda en el store (configuracion.Idioma) y se aplica en plugins/nuxt-hooks.ts,
    // por eso no se usan prefijos en las rutas ni detección automática del navegador.
    strategy: 'no_prefix',
    defaultLocale: 'es',
    locales: [
      { code: 'es', name: 'Español' },
      { code: 'en', name: 'English' }
    ],
    detectBrowserLanguage: false,
    vueI18n: './i18n.config.ts'
  },
  imports: {
    // Funciones de lodash usadas en la app, auto-importadas con el prefijo "_".
    // (Reemplaza al módulo nuxt-lodash, que no es compatible con Nuxt 4.)
    presets: [
      {
        from: 'lodash-es',
        imports: ['capitalize', 'reverse', 'sortBy'].map(name => ({ name, as: `_${name}` }))
      }
    ]
  },
  modules: [
    '@nuxtjs/i18n',
    '@pinia/nuxt'
  ],
  pinia: {
    storesDirs: ['./stores/**', './custom-folder/stores/**'],
  },
  ssr: false,
})
