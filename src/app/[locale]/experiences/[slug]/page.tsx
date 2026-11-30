import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Check } from "lucide-react";
import { experiences, getExperience } from "@/data/experiences";
import { formatPrice, pick } from "@/lib/i18n-utils";
import { pageMetadata } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/experiences/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const exp = getExperience(slug);
  if (!exp) return {};
  const locale = await getLocale();
  return pageMetadata({
    locale,
    href: { pathname: "/experiences/[slug]", params: { slug } },
    title: pick(exp.title, locale),
    description: pick(exp.short, locale),
    image: exp.image,
  });
}

export default async function ExperiencePage({ params }: PageProps<"/[locale]/experiences/[slug]">) {
  const { slug } = await params;
  const exp = getExperience(slug);
  if (!exp) notFound();

  const locale = await getLocale();
  const t = await getTranslations("experiences");
  const others = experiences.filter((e) => e.slug !== exp.slug);
  const department = exp.slug === "spa" ? "spa" : "reservations";

  return (
    <>
      <PageHero
        variant="image"
        image={exp.image}
        label={`${exp.number} · ${t("label")}`}
        title={pick(exp.title, locale)}
        intro={pick(exp.short, locale)}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <p className="text-[24px] leading-[1.45] tracking-[-0.015em] sm:text-[28px]">{pick(exp.intro, locale)}</p>
            <div className="mt-12 grid grid-cols-2 gap-2">
              {exp.gallery.map((src, i) => (
                <Reveal key={src} delay={i * 70} className="relative aspect-square overflow-hidden">
                  <Image src={src} alt="" fill sizes="(min-width: 1024px) 26vw, 50vw" quality={70} className="object-cover" />
                </Reveal>
              ))}
            </div>
          </div>
          <div className="lg:pt-2">
            <SectionLabel>{t("includes")}</SectionLabel>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {pick(exp.includes, locale).map((x) => (
                <li key={x} className="flex items-center gap-4 py-4 text-[15px]">
                  <span className="grid size-7 shrink-0 place-items-center bg-lime">
                    <Check aria-hidden className="size-3.5" />
                  </span>
                  {x}
                </li>
              ))}
            </ul>

            <SectionLabel className="mt-14">{t("packages")}</SectionLabel>
            <ul className="mt-6 flex flex-col gap-2">
              {exp.packages.map((p) => (
                <li key={p.name.hr} className="flex items-start justify-between gap-6 bg-cream p-6">
                  <div>
                    <h3 className="text-[18px] tracking-[-0.01em]">{pick(p.name, locale)}</h3>
                    <p className="body-copy mt-1">{pick(p.text, locale)}</p>
                  </div>
                  <p className="shrink-0 text-right">
                    <span className="block text-[22px] tracking-[-0.02em] text-lime-ink">{formatPrice(p.price, locale)}</span>
                    <span className="text-[12px] text-muted">{t("perPerson")}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="container-site">
          <SectionLabel>{t("more")}</SectionLabel>
          <ul className="mt-8 grid gap-2 md:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={{ pathname: "/experiences/[slug]", params: { slug: o.slug } }}
                  className="group relative flex aspect-[16/8] items-end overflow-hidden p-8 text-white"
                >
                  <Image src={o.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" quality={70} className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="relative">
                    <span className="text-[13px] text-lime">{o.number}</span>
                    <span className="mt-2 block text-[32px] tracking-[-0.02em]">{pick(o.title, locale)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBlock
        defaultDepartment={department}
        defaultMessage={`${pick(exp.title, locale)}: `}
        title={t("book")}
      />
    </>
  );
}
