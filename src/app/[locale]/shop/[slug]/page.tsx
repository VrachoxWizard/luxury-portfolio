import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { getProduct, products } from "@/data/products";
import { formatPrice, pick } from "@/lib/i18n-utils";
import { pageMetadata } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ProductCard } from "@/components/sections/ProductCard";
import { OrderBox } from "@/components/sections/OrderBox";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const locale = await getLocale();
  return pageMetadata({
    locale,
    href: { pathname: "/shop/[slug]", params: { slug } },
    title: pick(product.name, locale),
    description: pick(product.description, locale),
    image: product.image,
  });
}

export default async function ProductPage({ params }: PageProps<"/[locale]/shop/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const locale = await getLocale();
  const t = await getTranslations();
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);

  return (
    <>
      <section className="bg-white py-10 sm:py-14">
        <div className="container-site">
          <Link href="/shop" className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.1em] text-ink/70 hover:text-ink">
            <ArrowLeft aria-hidden className="size-3.5" /> {t("nav.shop")}
          </Link>
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-20">
            <div className="relative aspect-[4/4.4] overflow-hidden bg-cream">
              <Image src={product.image} alt={pick(product.name, locale)} fill priority sizes="(min-width: 1024px) 50vw, 100vw" quality={80} className="object-cover" />
              <span className="absolute left-4 top-4 bg-white px-3 py-1.5 text-[11px] text-lime-ink">
                {t(`categories.${product.category}`)}
              </span>
            </div>
            <div className="lg:py-6">
              <SectionLabel>{pick(product.origin, locale)}</SectionLabel>
              <h1 className="h-display mt-5">{pick(product.name, locale)}</h1>
              <p className="mt-5 text-[28px] tracking-[-0.02em] text-lime-ink">
                {product.priceFrom && <span className="mr-1.5 text-[15px]">{t("common.from")}</span>}
                {formatPrice(product.price, locale)}
              </p>
              <p className="body-copy mt-6 max-w-lg text-[15px]">{pick(product.description, locale)}</p>
              <OrderBox slug={product.slug} />
              <div className="mt-12 border-t border-line pt-6">
                <h2 className="text-[12px] font-medium uppercase tracking-[0.12em] text-ink/70">{t("shop.details")}</h2>
                <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-[14px]">
                  {pick(product.details, locale).map((d) => (
                    <li key={d} className="flex items-center gap-2.5">
                      <span aria-hidden className="size-1.5 rounded-full bg-lime" />
                      {d}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 text-[12.5px] text-muted">{t("shop.shipping")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-cream py-20">
          <div className="container-site">
            <h2 className="h-section">{t("shop.related")}</h2>
            <div className="mt-10 grid gap-x-2 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
