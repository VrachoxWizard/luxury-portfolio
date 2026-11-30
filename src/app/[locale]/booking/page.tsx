import { Suspense } from "react";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { BookingWizard } from "@/components/sections/BookingWizard";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("booking");
  return pageMetadata({ locale, href: "/booking", title: t("metaTitle"), description: t("intro") });
}

export default async function BookingPage() {
  const t = await getTranslations("booking");

  return (
    <>
      <PageHero variant="minimal" label={t("label")} title={t("title")} intro={t("intro")} />
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <Suspense fallback={<div className="h-[560px] animate-pulse bg-cream/60" />}>
            <BookingWizard />
          </Suspense>
        </div>
      </section>
    </>
  );
}
