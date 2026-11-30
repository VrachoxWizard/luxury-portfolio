import Image from "next/image";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { img } from "@/data/images";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { StatsBand } from "@/components/sections/StatsBand";
import { LocationsCarousel } from "@/components/sections/LocationsCarousel";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { hotels } from "@/data/hotels";

type TimelineItem = { year: string; title: string; text: string };
type Stat = { value: string; label: string };
type Value = { title: string; text: string };

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("about");
  return pageMetadata({ locale, href: "/about", title: t("metaTitle"), description: t("intro"), image: img.terraceSea });
}

export default async function AboutPage() {
  const t = await getTranslations("about");
  const tn = await getTranslations("nav");
  const timeline = t.raw("timeline") as TimelineItem[];
  const stats = t.raw("stats") as Stat[];
  const values = t.raw("values") as Value[];
  const timelineImages = [img.rovinj, img.opatija, img.plitvice, img.hvar, img.dubrovnik];

  return (
    <>
      <PageHero variant="split" image={img.deckLoungers} label={t("label")} title={t("title")} intro={t("intro")} />

      {/* Timeline */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-site">
          <div className="max-w-2xl">
            <SectionLabel>{t("timelineLabel")}</SectionLabel>
            <h2 className="h-section mt-5">{t("timelineTitle")}</h2>
          </div>
          <ol className="relative mt-16 before:absolute before:inset-y-0 before:left-[7px] before:w-px before:bg-line md:before:left-1/2">
            {timeline.map((item, i) => (
              <Reveal
                as="li"
                key={item.year}
                className="relative grid gap-6 pb-16 pl-10 last:pb-0 md:grid-cols-2 md:gap-16 md:pl-0"
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-2 size-[15px] rounded-full border-[3px] border-white bg-lime ring-1 ring-line md:left-1/2 md:-translate-x-1/2"
                />
                <div className={i % 2 === 0 ? "md:pr-16 md:text-right" : "md:order-2 md:pl-16"}>
                  <p className="text-[48px] leading-none tracking-[-0.04em] text-lime-ink sm:text-[64px]">{item.year}</p>
                  <h3 className="mt-4 text-[22px] tracking-[-0.015em]">{item.title}</h3>
                  <p className={"body-copy mt-3 max-w-sm" + (i % 2 === 0 ? " md:ml-auto" : "")}>{item.text}</p>
                </div>
                <div className={"relative aspect-[16/10] overflow-hidden" + (i % 2 === 0 ? " md:pl-0" : " md:order-1")}>
                  <Image src={timelineImages[i]} alt="" fill sizes="(min-width: 768px) 45vw, 100vw" quality={70} className="object-cover" />
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <StatsBand stats={stats} tone="olive" />

      {/* Values */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-site">
          <SectionLabel>{t("valuesLabel")}</SectionLabel>
          <h2 className="h-section mt-5">{t("valuesTitle")}</h2>
          <ul className="mt-12 grid gap-px bg-line md:grid-cols-3">
            {values.map((v, i) => (
              <li key={v.title} className="bg-cream p-8 md:p-10">
                <span className="text-[13px] text-lime-ink">0{i + 1}</span>
                <h3 className="mt-6 text-[26px] tracking-[-0.02em]">{v.title}</h3>
                <p className="body-copy mt-4">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src={img.friendsDinner} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" quality={70} className="object-cover" />
          </div>
          <div>
            <SectionLabel>{t("teamLabel")}</SectionLabel>
            <h2 className="h-section mt-5 max-w-[16ch]">{t("teamTitle")}</h2>
            <p className="body-copy mt-6 max-w-md text-[15px]">{t("teamText")}</p>
            <LinkButton href="/careers" variant="outline" className="mt-8">
              {tn("careers")}
            </LinkButton>
          </div>
        </div>
      </section>

      <LocationsCarousel hotels={hotels} label={tn("hotels")} title={(await getTranslations("home"))("locationsTitle")} className="bg-white pt-0" />
    </>
  );
}
