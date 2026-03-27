import { defineRouting } from "next-intl/routing"

export const routing = defineRouting({
  locales: ["en", "de"],
  defaultLocale: "en",
  localePrefix: "as-needed",

  // The `pathnames` object holds pairs of internal and
  // external paths. Based on the locale, the external
  // paths are rewritten to the shared, internal ones.
  pathnames: {
    // If all locales use the same pathname, a single
    // external path can be used for all locales
    "/": "/",
    "/blog": "/blog",

    // Encoding of non-ASCII characters is handled
    // automatically where relevant
    "/about": {
      en: "/about",
      de: "/ueber-uns",
    },

    "/contact": {
      en: "/contact",
      de: "/kontakt",
    },

    // Dynamic params are supported via square brackets
    "/blog/[slug]": {
      en: "/blog/[slug]",
      de: "/blog/[slug]",
    },
  },
})
