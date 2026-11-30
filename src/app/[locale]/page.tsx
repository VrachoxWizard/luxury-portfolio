import Image from "next/image";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { hotels } from "@/data/hotels";
import { experiences } from "@/data/experiences";
import { products, productCategories } from "@/data/products";
import { img } from "@/data/images";
import { pick } from "@/lib/i18n-utils";
import { pageMetadata } from "@/lib/seo";
import { BookingBar } from "@/components/sections/BookingBar";
import { LocationsCarousel } from "@/components/sections/LocationsCarousel";
import { ExperienceList } from "@/components/sections/ExperienceList";
import { ProductTabs } from "@/components/sections/ProductTabs";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { InstagramIcon } from "@/components/ui/Icons";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("meta");
  return {
    ...pageMetadata({ locale, href: "/", description: t("siteDescription"), image: img.heroPool }),
    title: { absolute: t("siteTitle") },
  };
}

export default async function HomePage() {
  const locale = await getLocale();
  const t = await getTranslations("home");
  const tc = await getTranslations("common");

  const experienceItems = experiences.map((e) => ({
    slug: e.slug,
    number: e.number,
    title: pick(e.title, locale),
    text: pick(e.short, locale),
    image: e.image,
    cta: t(`experienceCta.${e.slug}`),
  }));

  const social = [img.heroPool, img.lake, img.palmPool, img.deckLoungers];

  return (
    <>
      {/* Hero */}
      <section className="relative px-0 sm:px-2.5">
        <div className="relative flex min-h-[560px] flex-col justify-end overflow-hidden bg-olive sm:min-h-[640px] lg:h-[min(88vh,800px)]">
          <Image
            src={img.heroPool}
            alt=""
            fill
            priority
            sizes="100vw"
            quality={80}
            className="object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/5 via-black/10 to-black/55" />
          <div className="relative px-4 pb-6 text-center text-white sm:px-6 lg:pb-5">
            <h1 className="font-display text-[40px] leading-[1.05] tracking-[-0.01em] sm:text-[56px] lg:text-[66px]">
              {t("heroTitle")}
            </h1>
            <p className="mx-auto mt-4 max-w-xl font-display text-[15px] tracking-[0.02em] text-white/90 sm:text-[16px]">
              {t("heroSubtitle")}
            </p>
            <div className="mx-auto mt-10 hidden max-w-[1240px] lg:block">
              <BookingBar />
            </div>
          </div>
        </div>
        <div className="container-site -mt-2 lg:hidden">
          <BookingBar className="relative" />
        </div>
      </section>

      {/* About */}
      <section className="bg-cream py-20 sm:py-24 lg:mt-0">
        <div className="container-site grid gap-12 md:grid-cols-[0.75fr_1fr] lg:grid-cols-[0.8fr_1fr_1.05fr] lg:gap-14">
          <Reveal className="md:col-span-2 lg:col-span-1">
            <figure className="border-l-2 border-lime pl-4">
              <figcaption className="text-[14px]">- {t("quoteAuthor")} -</figcaption>
              <blockquote className="mt-3 max-w-[16ch] text-[24px] leading-[1.25] tracking-[-0.01em] text-lime-ink">
                {t("quote")}
              </blockquote>
            </figure>
          </Reveal>
          <Reveal delay={100} className="relative aspect-[3.55/5] w-full overflow-hidden">
            <Image
              src={img.terraceSea}
              alt=""
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 100vw"
              quality={70}
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={200} className="flex flex-col pt-2 lg:pt-6">
            <SectionLabel>{t("aboutLabel")}</SectionLabel>
            <h2 className="mt-6 max-w-[12ch] text-[34px] leading-[1.12] tracking-[-0.02em] sm:text-[40px]">
              {t("aboutTitle")}
            </h2>
            <div className="mt-auto pt-12">
              <p className="body-copy text-justify text-ink/80">{t("aboutP1")}</p>
              <p className="body-copy mt-4 text-justify text-ink/80">{t("aboutP2")}</p>
              <LinkButton href="/about" className="mt-8">
                {tc("readMore")}
              </LinkButton>
            </div>
          </Reveal>
        </div>
      </section>

      <LocationsCarousel hotels={hotels} label={t("locationsLabel")} title={t("locationsTitle")} />

      <ExperienceList items={experienceItems} />

      {/* Products */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-site">
          <ProductTabs
            products={products}
            categories={productCategories}
            limit={4}
            header={
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
                <SectionLabel>{t("productLabel")}</SectionLabel>
                <h2 className="h-section">{t("productTitle")}</h2>
              </div>
            }
            action={
              <LinkButton href="/shop">{tc("viewAll")}</LinkButton>
            }
          />
        </div>
      </section>

      {/* Social */}
      <section className="bg-white pb-4 pt-8 sm:pt-12">
        <div className="container-site text-center">
          <SectionLabel>{t("socialLabel")}</SectionLabel>
          <h2 className="h-section mx-auto mt-5 max-w-[18ch]">{t("socialTitle")}</h2>
          <ul className="mt-12 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {social.map((src, i) => (
              <li key={src} className="relative aspect-square overflow-hidden">
                <Reveal delay={i * 80} className="absolute inset-0">
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 24vw, 50vw"
                    quality={70}
                    className="object-cover transition-transform duration-[1.2s] hover:scale-105"
                  />
                </Reveal>
              </li>
            ))}
          </ul>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2.5 bg-lime px-5 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:bg-lime-dark"
          >
            <InstagramIcon className="size-4" />
            {t("instagram")}
          </a>
        </div>
      </section>

      <ContactBlock />
    </>
  );
}
