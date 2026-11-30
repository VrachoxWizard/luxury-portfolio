import Image from "next/image";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { articles } from "@/data/journal";
import { img } from "@/data/images";
import { formatDate, pick } from "@/lib/i18n-utils";
import { pageMetadata } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("journal");
  return pageMetadata({ locale, href: "/journal", title: t("metaTitle"), description: t("intro"), image: img.wineVineyard });
}

export default async function JournalPage() {
  const locale = await getLocale();
  const t = await getTranslations();
  const [featured, ...rest] = articles;
  const featuredHref = { pathname: "/journal/[slug]" as const, params: { slug: featured.slug } };

  return (
    <>
      <section className="bg-cream pb-16 pt-14 sm:pb-20 sm:pt-20">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 border-b border-ink/15 pb-10 lg:flex-row lg:items-end">
            <div>
              <SectionLabel>{t("journal.label")}</SectionLabel>
              <h1 className="mt-5 text-[52px] leading-[0.95] tracking-[-0.04em] sm:text-[88px]">{t("journal.title")}</h1>
            </div>
            <p className="max-w-sm text-[15px] leading-[1.7] text-muted">{t("journal.intro")}</p>
          </div>

          {/* Featured */}
          <article className="group mt-12 grid items-center gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
            <Link href={featuredHref} className="relative block aspect-[16/10] overflow-hidden" tabIndex={-1} aria-hidden>
              <Image src={featured.image} alt="" fill priority sizes="(min-width: 1024px) 58vw, 100vw" quality={80} className="object-cover transition-transform duration-[1.2s] group-hover:scale-[1.03]" />
            </Link>
            <div>
              <p className="flex items-center gap-3 text-[12px] uppercase tracking-[0.1em] text-ink/60">
                <span className="bg-lime px-2 py-1 text-ink">{t("journal.featured")}</span>
                {pick(featured.category, locale)} · {formatDate(featured.date, locale)}
              </p>
              <h2 className="mt-5 text-[32px] leading-[1.1] tracking-[-0.025em] sm:text-[40px]">
                <Link href={featuredHref} className="hover:text-lime-ink">
                  {pick(featured.title, locale)}
                </Link>
              </h2>
              <p className="body-copy mt-5 text-[15px]">{pick(featured.excerpt, locale)}</p>
              <LinkButton href={featuredHref} className="mt-8">
                {t("journal.read")}
              </LinkButton>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-site">
          <h2 className="text-[13px] font-medium uppercase tracking-[0.12em] text-ink/70">{t("journal.more")}</h2>
          <ul className="mt-8 grid gap-x-6 gap-y-14 md:grid-cols-3">
            {rest.map((a, i) => {
              const href = { pathname: "/journal/[slug]" as const, params: { slug: a.slug } };
              return (
                <Reveal as="li" key={a.slug} delay={i * 80}>
                  <article className="group">
                    <Link href={href} className="relative block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden>
                      <Image src={a.image} alt="" fill sizes="(min-width: 768px) 32vw, 100vw" quality={70} className="object-cover transition-transform duration-[1.2s] group-hover:scale-[1.04]" />
                    </Link>
                    <p className="mt-5 text-[12px] uppercase tracking-[0.1em] text-lime-ink">
                      {pick(a.category, locale)} · <span className="text-ink/60">{t("common.minutes", { count: a.readMinutes })}</span>
                    </p>
                    <h3 className="mt-3 text-[22px] leading-[1.2] tracking-[-0.015em]">
                      <Link href={href} className="hover:text-lime-ink">
                        {pick(a.title, locale)}
                      </Link>
                    </h3>
                    <p className="body-copy mt-3">{pick(a.excerpt, locale)}</p>
                  </article>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
