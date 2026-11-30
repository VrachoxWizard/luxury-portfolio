import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

export type Href = Parameters<typeof getPathname>[0]["href"];

export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export function localizedUrl(href: Href, locale: Locale) {
  return getPathname({ href, locale });
}

export function pageMetadata({
  locale,
  href,
  title,
  description,
  image,
}: {
  locale: string;
  href: Href;
  title?: string;
  description?: string;
  image?: string;
}): Metadata {
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, localizedUrl(href, l)]),
  ) as Record<Locale, string>;

  return {
    title,
    description,
    alternates: {
      canonical: languages[locale as Locale],
      languages: { ...languages, "x-default": languages[routing.defaultLocale] },
    },
    openGraph: {
      title,
      description,
      locale: locale === "hr" ? "hr_HR" : "en_GB",
      url: languages[locale as Locale],
      siteName: "Adria Verde",
      type: "website",
      images: image ? [{ url: image.replace("w=2000", "w=1200"), width: 1200, height: 800 }] : undefined,
    },
  };
}
