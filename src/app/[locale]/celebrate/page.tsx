import Image from "next/image";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { img } from "@/data/images";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CelebrateTabs } from "@/components/sections/CelebrateTabs";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("celebrate");
  return pageMetadata({ locale, href: "/celebrate", title: t("metaTitle"), description: t("intro"), image: img.longTable });
}

export default async function CelebratePage() {
  const t = await getTranslations("celebrate");
  const keys = ["weddings", "private", "birthdays"] as const;
  const images = { weddings: img.weddingTent, private: img.longTable, birthdays: img.balloons };
  const tabs = keys.map((key) => ({
    key,
    title: t(`tabs.${key}.title`),
    text: t(`tabs.${key}.text`),
    points: t.raw(`tabs.${key}.points`) as string[],
    image: images[key],
  }));
  const quotes = t.raw("quotes") as { text: string; author: string }[];
  const gallery = [img.banquet, img.confetti, img.friendsDinner, img.wineToast, img.terraceSea];

  return (
    <>
      <PageHero variant="image" image={img.longTable} label={t("label")} title={t("title")} intro={t("intro")} />
      <CelebrateTabs tabs={tabs} cta={t("cta")} />

      {/* Mosaic */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-site">
          <SectionLabel>{t("galleryLabel")}</SectionLabel>
          <h2 className="h-section mt-5">{t("galleryTitle")}</h2>
          <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-2 sm:auto-rows-[240px] lg:grid-cols-4">
            {gallery.map((src, i) => (
              <Reveal
                key={src}
                delay={i * 60}
                className={
                  "relative overflow-hidden " +
                  (i === 0 ? "col-span-2 row-span-2" : "")
                }
              >
                <Image src={src} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" quality={70} className="object-cover" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quotes */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-site">
          <SectionLabel>{t("quotesLabel")}</SectionLabel>
          <div className="mt-10 grid gap-12 md:grid-cols-2">
            {quotes.map((q) => (
              <figure key={q.author} className="border-l-2 border-lime pl-6">
                <blockquote className="text-[22px] leading-[1.45] tracking-[-0.01em] sm:text-[26px]">“{q.text}”</blockquote>
                <figcaption className="mt-6 text-[13px] text-muted">{q.author}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <ContactBlock defaultDepartment="events" />
    </>
  );
}
