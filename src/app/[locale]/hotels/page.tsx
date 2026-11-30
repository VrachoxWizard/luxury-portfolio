import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { hotels, regions } from "@/data/hotels";
import { img } from "@/data/images";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { HotelsExplorer } from "@/components/sections/HotelsExplorer";
import { ContactBlock } from "@/components/sections/ContactBlock";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("hotels");
  return pageMetadata({ locale, href: "/hotels", title: t("metaTitle"), description: t("intro"), image: img.infinityDeck });
}

export default async function HotelsPage() {
  const t = await getTranslations("hotels");

  return (
    <>
      <PageHero variant="image" image={img.infinityDeck} label={t("label")} title={t("title")} intro={t("intro")} />
      <HotelsExplorer hotels={hotels} regions={regions} />
      <ContactBlock defaultDepartment="reservations" />
    </>
  );
}
