// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false,
  css: ['~/assets/css/main.scss'
  ],

  app: {
    head:{
      title: 'GreenAllegro',
      meta:[
        { charset: "utf-8"},
        { name: "viewport", content: "width=device-width, initial-scale=1"},
        { name: 'desription', content:'GreenAllegro projekt'}
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href:"/favicon.ico"}
      ],
      htmlAttrs: {
        lang: "pl",
      },
    }
  }
})
