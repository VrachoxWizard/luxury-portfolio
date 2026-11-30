import Image from "next/image";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { Clock } from "lucide-react";
import { img } from "@/data/images";
import { restaurants, signatureMenu } from "@/data/venues";
import { getHotel } from "@/data/hotels";
import { formatPrice, pick } from "@/lib/i18n-utils";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("dining");
  return pageMetadata({ locale, href: "/dining", title: t("metaTitle"), description: t("intro"), image: img.fineDining });
}

export default async function DiningPage() {
  const locale = await getLocale();
  const t = await getTranslations("dining");

  return (
    <>
      <PageHero variant="split" image={img.fineDining} label={t("label")} title={t("title")} intro={t("intro")} />

      {/* Restaurants: editorial list */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-site">
          <SectionLabel>{t("restaurantsLabel")}</SectionLabel>
          <h2 className="h-section mt-5">{t("restaurantsTitle")}</h2>
          <ul className="mt-14 flex flex-col gap-16 sm:gap-20">
            {restaurants.map((r, i) => {
              const hotel = getHotel(r.hotel)!;
              return (
                <Reveal as="li" key={r.name} className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
                  <div
                    className={cn(
                      "relative aspect-[16/10] overflow-hidden md:col-span-7",
                      i % 2 === 1 && "md:order-2 md:col-start-6",
                    )}
                  >
                    <Image src={r.image} alt="" fill sizes="(min-width: 768px) 58vw, 100vw" quality={70} className="object-cover" />
                  </div>
                  <div className={cn("md:col-span-5", i % 2 === 1 && "md:order-1 md:col-span-4 md:col-start-1")}>
                    <p className="text-[13px] text-lime-ink">
                      {hotel.name} · {pick(hotel.place, locale).split(",")[0]}
                    </p>
                    <h3 className="mt-3 text-[32px] leading-[1.1] tracking-[-0.025em] sm:text-[40px]">{r.name}</h3>
                    <p className="mt-2 text-[13px] uppercase tracking-[0.1em] text-ink/60">{pick(r.cuisine, locale)}</p>
                    <p className="body-copy mt-5">{pick(r.text, locale)}</p>
                    <p className="mt-5 flex items-center gap-2 text-[13px]">
                      <Clock aria-hidden className="size-4 text-lime-ink" />
                      {pick(r.hours, locale)}
                    </p>
                    <LinkButton
                      href={{ pathname: "/contact", query: { hotel: r.hotel, department: "reservations" } }}
                      variant="outline"
                      className="mt-7"
                    >
                      {t("reserve")}
                    </LinkButton>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Menu, set like a printed card */}
      <section className="bg-olive py-20 text-white sm:py-28">
        <div className="container-site max-w-4xl">
          <div className="text-center">
            <SectionLabel tone="light">{t("menuLabel")}</SectionLabel>
            <h2 className="h-section mx-auto mt-5 max-w-[20ch]">{t("menuTitle")}</h2>
          </div>
          <div className="mt-16 flex flex-col gap-14">
            {signatureMenu.map((section) => (
              <div key={section.section.hr}>
                <h3 className="text-center font-display text-[13px] uppercase tracking-[0.3em] text-lime">
                  {pick(section.section, locale)}
                </h3>
                <ul className="mt-8 flex flex-col gap-6">
                  {section.items.map((item) => (
                    <li key={item.name.hr} className="flex items-baseline gap-4">
                      <div>
                        <p className="text-[19px] tracking-[-0.01em]">{pick(item.name, locale)}</p>
                        <p className="mt-1 text-[13px] text-white/60">{pick(item.note, locale)}</p>
                      </div>
                      <span aria-hidden className="mb-1.5 flex-1 border-b border-dotted border-white/25" />
                      <p className="text-[17px] tabular-nums">{formatPrice(item.price, locale)}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-14 text-center text-[12px] text-white/55">{t("menuNote")}</p>
        </div>
      </section>
    </>
  );
}
