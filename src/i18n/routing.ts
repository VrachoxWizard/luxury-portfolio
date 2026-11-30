import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["hr", "en"],
  defaultLocale: "hr",
  localePrefix: "as-needed",
  // Croatian is the default for everyone; English only when the visitor picks it.
  localeDetection: false,
  pathnames: {
    "/": "/",
    "/hotels": { hr: "/hoteli", en: "/hotels" },
    "/hotels/[slug]": { hr: "/hoteli/[slug]", en: "/hotels/[slug]" },
    "/about": { hr: "/o-nama", en: "/about" },
    "/experiences": { hr: "/dozivljaji", en: "/experiences" },
    "/experiences/[slug]": { hr: "/dozivljaji/[slug]", en: "/experiences/[slug]" },
    "/conferences": { hr: "/konferencije", en: "/conferences" },
    "/celebrate": { hr: "/proslave", en: "/celebrate" },
    "/dining": { hr: "/gastronomija", en: "/dining" },
    "/shop": { hr: "/trgovina", en: "/shop" },
    "/shop/[slug]": { hr: "/trgovina/[slug]", en: "/shop/[slug]" },
    "/contact": { hr: "/kontakt", en: "/contact" },
    "/booking": { hr: "/rezervacija", en: "/booking" },
    "/gallery": { hr: "/galerija", en: "/gallery" },
    "/journal": { hr: "/magazin", en: "/journal" },
    "/journal/[slug]": { hr: "/magazin/[slug]", en: "/journal/[slug]" },
    "/careers": { hr: "/karijere", en: "/careers" },
    "/terms": { hr: "/uvjeti", en: "/terms" },
    "/privacy": { hr: "/privatnost", en: "/privacy" },
  },
});

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
