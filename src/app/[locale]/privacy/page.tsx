import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/LegalPage";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("legal.privacy");
  return pageMetadata({ locale, href: "/privacy", title: t("metaTitle") });
}

export default function PrivacyPage() {
  return <LegalPage doc="privacy" />;
}
