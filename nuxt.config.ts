// https://nuxt.com/docs/api/configuration/nuxt-config
import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { readFactSheets } from './scripts/fact-sheets.mjs'
import { readGeneratorDocuments } from './scripts/generator-documents.mjs'

const publishedFactSheets = readFactSheets()
const factSheetRedirects = Object.fromEntries(
  publishedFactSheets.map((sheet) => [
    `/fact-sheets/${sheet.slug}`,
    {
      redirect: sheet.category === 'Program Sheets'
        ? `/programs#${sheet.slug}`
        : `/documents/info-sheets#${sheet.slug}`,
    },
  ]),
)

// Pages left out of sitemap.xml (redirects).
const SITEMAP_EXCLUDE = [
  '/services',
  '/documents/fact-sheet',
  '/fact-sheets',
  ...Object.keys(factSheetRedirects),
]

function factSheetsVirtualPlugin() {
  const virtualId = 'virtual:fact-sheets'
  const resolvedId = `\0${virtualId}`
  let includeDrafts = false

  return {
    name: 'npts-fact-sheets-virtual',
    configResolved(config: { command: string }) {
      includeDrafts = config.command === 'serve'
    },
    resolveId(id: string) {
      return id === virtualId ? resolvedId : undefined
    },
    load(id: string) {
      if (id !== resolvedId) return
      return `export const factSheets = ${JSON.stringify(readFactSheets({ includeDrafts }))}`
    },
  }
}

function generatorDocumentsVirtualPlugin() {
  const virtualId = 'virtual:documents'
  const resolvedId = `\0${virtualId}`

  return {
    name: 'npts-generator-documents-virtual',
    resolveId(id: string) {
      return id === virtualId ? resolvedId : undefined
    },
    async load(id: string) {
      if (id !== resolvedId) return
      return `export const generatorDocuments = ${JSON.stringify(await readGeneratorDocuments())}`
    },
  }
}

export default defineNuxtConfig({
  devtools: { enabled: true },
  colorMode: {
    preference: 'dark'
  },
  css: ['~/assets/main.css'],
  modules: ["@nuxt/ui"],
  runtimeConfig: {
    public: {
      stripeDonationLink: process.env.STRIPE_DONATION_LINK || 'https://donate.stripe.com/aFacN50j55vF9lt1Zk04800',
    }
  },
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  components: [
    { path: '~/components', pathPrefix: false },
  ],
  vite: {
    plugins: [factSheetsVirtualPlugin(), generatorDocumentsVirtualPlugin()],
  },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      // The site's fonts. Without these, each device falls back to its own monospace font
      // (Courier on iPhone), which is wider and changes the whole layout.
      link: [
        // Browser tab and home-screen icon.
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap' },
      ],
    },
  },
  routeRules: {
    '/documents/fact-sheet': { redirect: '/documents' },
    '/fact-sheets': { redirect: '/documents' },
    ...factSheetRedirects,
  },
  nitro: {
    prerender: {
      routes: ['/', '/documents/fact-sheet', '/fact-sheets', ...Object.keys(factSheetRedirects)],
    },
  },
  hooks: {
    // Builds sitemap.xml from every page the site generates, so new pages and case studies
    // are listed for search engines automatically.
    'nitro:init'(nitro) {
      const pages = new Set<string>()
      nitro.hooks.hook('prerender:route', (route) => {
        const isPage = route.contentType?.includes('text/html') && !route.error && !route.route.includes('.')
        if (isPage && !SITEMAP_EXCLUDE.includes(route.route)) pages.add(route.route)
      })
      nitro.hooks.hook('prerender:done', async () => {
        if (!pages.size) return
        const urls = [...pages].sort().map((path) => {
          const clean = path.replace(/\/+$/, '')
          return `  <url><loc>https://npts.tech${clean}/</loc></url>`
        })
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
        await writeFile(join(nitro.options.output.publicDir, 'sitemap.xml'), xml)
      })
    },
  },
})
