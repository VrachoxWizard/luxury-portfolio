import Image from "next/image";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { experiences } from "@/data/experiences";
import { img } from "@/data/images";
import { pick } from "@/lib/i18n-utils";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("experiences");
  return pageMetadata({ locale, href: "/experiences", title: t("metaTitle"), description: t("intro"), image: img.beachSunrise });
}

export default async function ExperiencesPage() {
  const locale = await getLocale();
  const t = await getTranslations("experiences");
  const th = await getTranslations("home");

  return (
    <>
      <PageHero variant="dark" label={t("label")} title={t("title")} intro={t("intro")} />

      {experiences.map((exp, i) => (
        <section key={exp.slug} className={cn("py-20 sm:py-24", i % 2 === 0 ? "bg-white" : "bg-cream")}>
          <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className={cn("grid grid-cols-[1.4fr_1fr] gap-2", i % 2 === 1 && "lg:order-2")}>
              <div className="relative row-span-2 aspect-[3/4] overflow-hidden">
                <Image src={exp.image} alt="" fill sizes="(min-width: 1024px) 30vw, 60vw" quality={70} className="object-cover" />
              </div>
              {exp.gallery.slice(0, 2).map((src) => (
                <div key={src} className="relative overflow-hidden">
                  <Image src={src} alt="" fill sizes="(min-width: 1024px) 20vw, 40vw" quality={70} className="object-cover" />
                </div>
              ))}
            </Reveal>
            <div>
              <SectionLabel>{exp.number}</SectionLabel>
              <h2 className="mt-5 text-[40px] leading-[1.05] tracking-[-0.03em] sm:text-[56px]">{pick(exp.title, locale)}</h2>
              <p className="body-copy mt-6 max-w-md text-[15px]">{pick(exp.intro, locale)}</p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {pick(exp.includes, locale).map((x) => (
                  <li key={x} className="flex items-start gap-3 text-[14px]">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-lime" />
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3">
                <LinkButton href={{ pathname: "/experiences/[slug]", params: { slug: exp.slug } }}>
                  {th(`experienceCta.${exp.slug}`)}
                </LinkButton>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
