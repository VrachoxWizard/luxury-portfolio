import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getPathname } from "@/i18n/navigation";
import { siteUrl, type Href } from "@/lib/seo";
import { hotels } from "@/data/hotels";
import { experiences } from "@/data/experiences";
import { products } from "@/data/products";
import { articles } from "@/data/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "/", "/hotels", "/about", "/experiences", "/conferences", "/celebrate", "/dining", "/shop",
    "/contact", "/booking", "/gallery", "/journal", "/careers", "/terms", "/privacy",
  ] as const;

  const hrefs: Href[] = [
    ...staticPaths,
    ...hotels.map((h) => ({ pathname: "/hotels/[slug]" as const, params: { slug: h.slug } })),
    ...experiences.map((e) => ({ pathname: "/experiences/[slug]" as const, params: { slug: e.slug } })),
    ...products.map((p) => ({ pathname: "/shop/[slug]" as const, params: { slug: p.slug } })),
    ...articles.map((a) => ({ pathname: "/journal/[slug]" as const, params: { slug: a.slug } })),
  ];

  return hrefs.map((href) => {
    const languages = Object.fromEntries(
      routing.locales.map((locale) => [locale, siteUrl + getPathname({ href, locale })]),
    );
    return {
      url: languages[routing.defaultLocale],
      alternates: { languages },
    };
  });
}
