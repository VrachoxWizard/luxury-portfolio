import type { Locale } from "@/i18n/routing";

export type Localized<T = string> = Record<Locale, T>;

export function pick<T>(value: Localized<T>, locale: string): T {
  return value[(locale as Locale) in value ? (locale as Locale) : "hr"];
}

export function formatPrice(value: number, locale: string) {
  return new Intl.NumberFormat(locale === "hr" ? "hr-HR" : "en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "hr" ? "hr-HR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Zagreb",
  }).format(new Date(iso));
}
