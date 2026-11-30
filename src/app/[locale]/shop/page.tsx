import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { img } from "@/data/images";
import { products, productCategories } from "@/data/products";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ProductTabs } from "@/components/sections/ProductTabs";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("shop");
  return pageMetadata({ locale, href: "/shop", title: t("metaTitle"), description: t("intro"), image: img.wineVineyard });
}

export default async function ShopPage() {
  const t = await getTranslations("shop");

  return (
    <>
      <PageHero variant="split" image={img.wineTasting} label={t("label")} title={t("title")} intro={t("intro")} />
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <ProductTabs products={products} categories={productCategories} withAll />
          <p className="mt-16 border-t border-line pt-6 text-[13px] text-muted">{t("shipping")}</p>
        </div>
      </section>
    </>
  );
}
