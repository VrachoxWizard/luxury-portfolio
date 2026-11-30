import Image from "next/image";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { img } from "@/data/images";
import { jobs } from "@/data/venues";
import { getHotel } from "@/data/hotels";
import { pick } from "@/lib/i18n-utils";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Accordion } from "@/components/sections/Accordion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { buttonClass } from "@/components/ui/Button";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("careers");
  return pageMetadata({ locale, href: "/careers", title: t("metaTitle"), description: t("intro"), image: img.team });
}

export default async function CareersPage() {
  const locale = await getLocale();
  const t = await getTranslations("careers");
  const perks = t.raw("perks") as { title: string; text: string }[];

  return (
    <>
      <PageHero variant="split" image={img.team} label={t("label")} title={t("title")} intro={t("intro")} />

      <section className="bg-olive py-16 text-white sm:py-20">
        <div className="container-site">
          <SectionLabel tone="light">{t("perksLabel")}</SectionLabel>
          <ul className="mt-10 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p, i) => (
              <li key={p.title} className="bg-olive p-7">
                <span className="text-[44px] leading-none tracking-[-0.03em] text-lime">0{i + 1}</span>
                <h3 className="mt-6 text-[19px] tracking-[-0.01em]">{p.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-white/70">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionLabel>{t("openLabel")}</SectionLabel>
            <h2 className="h-section mt-5">{t("openTitle")}</h2>
            <div className="relative mt-10 hidden aspect-[4/5] overflow-hidden lg:block">
              <Image src={img.breakfast} alt="" fill sizes="35vw" quality={70} className="object-cover" />
            </div>
          </div>
          <div>
            <Accordion
              items={jobs.map((job) => {
                const hotel = getHotel(job.hotel)!;
                return {
                  title: pick(job.title, locale),
                  meta: `${hotel.name} · ${pick(job.type, locale)}`,
                  content: (
                    <div>
                      <p className="text-[12px] uppercase tracking-[0.08em] text-lime-ink sm:hidden">
                        {hotel.name} · {pick(job.type, locale)}
                      </p>
                      <p className="body-copy mt-2 text-[15px] sm:mt-0">{pick(job.text, locale)}</p>
                      <a
                        href={`mailto:karijere@adriaverde.example?subject=${encodeURIComponent(pick(job.title, locale) + " – " + hotel.name)}`}
                        className={buttonClass("lime", "mt-6")}
                      >
                        {t("apply")}
                      </a>
                    </div>
                  ),
                };
              })}
            />
            <p className="mt-10 text-[14px] text-muted">{t("openApplication")}</p>
          </div>
        </div>
      </section>
    </>
  );
}
