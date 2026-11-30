import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { articles, getArticle } from "@/data/journal";
import { formatDate, pick } from "@/lib/i18n-utils";
import { pageMetadata } from "@/lib/seo";
import { Link } from "@/i18n/navigation";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  const locale = await getLocale();
  return pageMetadata({
    locale,
    href: { pathname: "/journal/[slug]", params: { slug } },
    title: pick(a.title, locale),
    description: pick(a.excerpt, locale),
    image: a.image,
  });
}

export default async function ArticlePage({ params }: PageProps<"/[locale]/journal/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const locale = await getLocale();
  const t = await getTranslations();
  const next = articles[(articles.indexOf(article) + 1) % articles.length];

  return (
    <article>
      <header className="bg-white pt-12 sm:pt-16">
        <div className="container-site max-w-3xl text-center">
          <Link href="/journal" className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.1em] text-ink/70 hover:text-ink">
            <ArrowLeft aria-hidden className="size-3.5" /> {t("nav.journal")}
          </Link>
          <p className="mt-8 text-[12px] uppercase tracking-[0.1em] text-lime-ink">
            {pick(article.category, locale)} · <time dateTime={article.date} className="text-ink/60">{formatDate(article.date, locale)}</time>
          </p>
          <h1 className="h-display mt-5">{pick(article.title, locale)}</h1>
          <p className="mx-auto mt-6 max-w-xl text-[17px] leading-[1.6] text-muted">{pick(article.excerpt, locale)}</p>
        </div>
        <div className="mt-12 sm:px-2.5">
          <div className="relative aspect-[16/9] max-h-[640px] w-full overflow-hidden sm:aspect-[21/9]">
            <Image src={article.image} alt="" fill priority sizes="100vw" quality={80} className="object-cover" />
          </div>
        </div>
      </header>

      <div className="bg-white py-16 sm:py-20">
        <div className="container-site max-w-2xl">
          {pick(article.body, locale).map((p, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? "text-[19px] leading-[1.75] first-letter:float-left first-letter:mr-3 first-letter:text-[64px] first-letter:leading-[0.9] first-letter:text-lime-ink"
                  : "mt-6 text-[17px] leading-[1.8] text-ink/85"
              }
            >
              {p}
            </p>
          ))}
          <p className="mt-10 text-[13px] text-muted">{t("common.minutes", { count: article.readMinutes })}</p>
        </div>
      </div>

      <aside className="bg-cream">
        <Link
          href={{ pathname: "/journal/[slug]", params: { slug: next.slug } }}
          className="container-site group grid items-center gap-8 py-14 sm:grid-cols-[1fr_280px]"
        >
          <span>
            <span className="text-[12px] uppercase tracking-[0.1em] text-lime-ink">{t("common.next")} →</span>
            <span className="mt-3 block text-[28px] leading-[1.15] tracking-[-0.02em] group-hover:text-lime-ink sm:text-[36px]">
              {pick(next.title, locale)}
            </span>
          </span>
          <span className="relative block aspect-[4/3] overflow-hidden">
            <Image src={next.image} alt="" fill sizes="280px" quality={70} className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
          </span>
        </Link>
      </aside>
    </article>
  );
}
