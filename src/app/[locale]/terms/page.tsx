import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/LegalPage";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("legal.terms");
  return pageMetadata({ locale, href: "/terms", title: t("metaTitle") });
}

export default function TermsPage() {
  return <LegalPage doc="terms" />;
}
