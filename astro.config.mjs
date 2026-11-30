import { defineConfig } from "astro/config"
import sitemap from "@astrojs/sitemap"
import tailwindcss from "@tailwindcss/vite"

// Canonical production URL. Used for canonical tags, Open Graph, sitemap and robots.txt.
const SITE_URL = "https://my-page-black-psi.vercel.app"

export default defineConfig({
  site: SITE_URL,
  // English lives at "/", Spanish at "/es/". Every page is an explicit file,
  // so the toggle links to real URLs instead of rewriting the page in place.
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es"],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: { en: "en-US", es: "es-ES" },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
})
