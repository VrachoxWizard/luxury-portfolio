import { Suspense } from "react";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { Mail, Phone } from "lucide-react";
import { hotels } from "@/data/hotels";
import { pick } from "@/lib/i18n-utils";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { ContactFromQuery } from "@/components/sections/ContactFromQuery";
import { Accordion } from "@/components/sections/Accordion";
import { SectionLabel } from "@/components/ui/SectionLabel";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("contactPage");
  return pageMetadata({ locale, href: "/contact", title: t("metaTitle"), description: t("intro") });
}

export default async function ContactPage() {
  const locale = await getLocale();
  const t = await getTranslations("contactPage");
  const faq = t.raw("faq") as { q: string; a: string }[];

  return (
    <>
      <PageHero variant="minimal" label={t("label")} title={t("title")} intro={t("intro")} />

      <Suspense fallback={<ContactBlock />}>
        <ContactFromQuery />
      </Suspense>

      <section className="bg-white pb-20 sm:pb-24">
        <div className="container-site">
          <h2 className="text-[13px] font-medium uppercase tracking-[0.12em] text-ink/70">{t("hotelsTitle")}</h2>
          <ul className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {hotels.map((h) => (
              <li key={h.slug} className="flex flex-col gap-3 bg-white p-6">
                <p className="text-[12px] text-lime-ink">{pick(h.place, locale)}</p>
                <p className="text-[18px] tracking-[-0.01em]">{h.name}</p>
                <p className="text-[12.5px] leading-[1.6] text-muted">{h.address}</p>
                <a href={"tel:" + h.phone.replace(/\s/g, "")} className="mt-auto flex items-center gap-2 text-[13px] hover:underline">
                  <Phone aria-hidden className="size-3.5 text-lime-ink" /> {h.phone}
                </a>
                <a href={"mailto:" + h.email} className="flex items-center gap-2 break-all text-[13px] hover:underline">
                  <Mail aria-hidden className="size-3.5 shrink-0 text-lime-ink" /> {h.email}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 bg-cream py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionLabel>{t("faqLabel")}</SectionLabel>
            <h2 className="h-section mt-5 max-w-[14ch]">{t("faqTitle")}</h2>
          </div>
          <Accordion
            defaultOpen={0}
            items={faq.map((f) => ({ title: f.q, content: <p className="body-copy text-[15px]">{f.a}</p> }))}
          />
        </div>
      </section>
    </>
  );
}
