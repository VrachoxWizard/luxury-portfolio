"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { Hotel, Region } from "@/data/hotels";
import { Link } from "@/i18n/navigation";
import { pick } from "@/lib/i18n-utils";
import { cn } from "@/lib/cn";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { HotelCard } from "./HotelCard";

type Props = { hotels: Hotel[]; regions: Region[] };

export function HotelsExplorer({ hotels, regions }: Props) {
  const t = useTranslations();
  const locale = useLocale();
  const [region, setRegion] = useState<Region | "all">("all");
  const [hovered, setHovered] = useState<string | null>(null);

  const visible = hotels.filter((h) => region === "all" || h.region === region);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-site">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-muted" aria-live="polite">
            {t("hotels.count", { count: visible.length })}
          </p>
          <div role="group" aria-label={t("hotels.filter")} className="flex flex-wrap gap-1.5">
            {(["all", ...regions] as const).map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={region === r}
                onClick={() => setRegion(r)}
                className={cn(
                  "border px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.1em] transition-colors",
                  region === r ? "border-lime bg-lime text-ink" : "border-line text-ink/75 hover:border-ink/40",
                )}
              >
                {t(`regions.${r}`)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-10">
          <ul className="grid gap-x-3 gap-y-12 sm:grid-cols-2">
            {visible.map((h) => (
              <li
                key={h.slug}
                onMouseEnter={() => setHovered(h.slug)}
                onMouseLeave={() => setHovered(null)}
                className={cn("transition-opacity duration-300", hovered && hovered !== h.slug && "opacity-60")}
              >
                <HotelCard hotel={h} tall={false} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 100vw" />
                <p className="mt-4 px-3.5 text-[13px] leading-[1.6] text-muted">{pick(h.tagline, locale)}</p>
              </li>
            ))}
          </ul>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="bg-olive p-6 text-white">
              <SectionLabel tone="light">{t("hotels.mapLabel")}</SectionLabel>
              <h2 className="mt-4 text-[24px] tracking-[-0.02em]">{t("hotels.mapTitle")}</h2>
              <div className="relative mt-6 aspect-[4/5] w-full">
                <svg viewBox="0 0 100 125" className="absolute inset-0 size-full" aria-hidden>
                  <defs>
                    <pattern id="sea" width="4" height="4" patternUnits="userSpaceOnUse">
                      <circle cx="1" cy="1" r="0.35" fill="rgba(255,255,255,0.12)" />
                    </pattern>
                  </defs>
                  <rect width="100" height="125" fill="url(#sea)" />
                  {/* Stylised Adriatic coastline, NW → SE */}
                  <path
                    d="M4 18 C 8 10, 14 12, 16 20 C 18 26, 22 16, 27 19 C 31 22, 28 30, 33 34 C 38 39, 40 46, 45 52 C 50 58, 52 66, 58 72 C 63 78, 70 84, 76 92 C 81 99, 88 104, 96 112 L 100 112 L 100 0 L 0 0 L 0 18 Z"
                    fill="rgba(255,255,255,0.06)"
                    stroke="rgba(255,255,255,0.35)"
                    strokeWidth="0.4"
                  />
                  {/* islands */}
                  <ellipse cx="25" cy="30" rx="2.5" ry="5" fill="rgba(255,255,255,0.08)" transform="rotate(-25 25 30)" />
                  <ellipse cx="48" cy="72" rx="6" ry="1.4" fill="rgba(255,255,255,0.08)" transform="rotate(-15 48 72)" />
                  <ellipse cx="60" cy="84" rx="7" ry="1.3" fill="rgba(255,255,255,0.08)" transform="rotate(-12 60 84)" />
                </svg>
                {hotels.map((h) => {
                  const active = hovered === h.slug;
                  const dim = region !== "all" && h.region !== region;
                  return (
                    <Link
                      key={h.slug}
                      href={{ pathname: "/hotels/[slug]", params: { slug: h.slug } }}
                      onMouseEnter={() => setHovered(h.slug)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(h.slug)}
                      onBlur={() => setHovered(null)}
                      className={cn(
                        "absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 transition-opacity",
                        dim && "opacity-30",
                      )}
                      style={{ left: `${h.map.x}%`, top: `${(h.map.y / 125) * 100}%` }}
                    >
                      <span className="relative grid place-items-center">
                        <span
                          className={cn(
                            "absolute size-5 rounded-full bg-lime/30 transition-transform duration-300",
                            active ? "scale-150" : "scale-0",
                          )}
                        />
                        <span className="relative size-2.5 rounded-full bg-lime ring-2 ring-olive" />
                      </span>
                      <span
                        className={cn(
                          "whitespace-nowrap text-[11px] tracking-[0.04em] transition-colors",
                          active ? "text-lime" : "text-white/80",
                        )}
                      >
                        {pick(h.place, locale).split(",")[0]}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
