import Image from "next/image";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { Cast, Coffee, Mic, Monitor, Users, Wifi } from "lucide-react";
import { img } from "@/data/images";
import { halls } from "@/data/venues";
import { getHotel } from "@/data/hotels";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { StatsBand } from "@/components/sections/StatsBand";
import { ConferenceForm } from "@/components/sections/ConferenceForm";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("conferences");
  return pageMetadata({ locale, href: "/conferences", title: t("metaTitle"), description: t("intro"), image: img.conference });
}

const equipmentIcons = [Monitor, Mic, Cast, Wifi, Coffee, Users];

export default async function ConferencesPage() {
  const t = await getTranslations("conferences");
  const stats = t.raw("stats") as { value: string; label: string }[];
  const equipment = t.raw("equipment") as string[];

  return (
    <>
      <PageHero variant="image" image={img.conference} label={t("label")} title={t("title")} intro={t("intro")} />
      <StatsBand stats={stats} tone="lime" />

      {/* Halls table */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-site">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <SectionLabel>{t("hallsLabel")}</SectionLabel>
            <h2 className="h-section">{t("hallsTitle")}</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-ink text-[11px] uppercase tracking-[0.1em] text-ink/70">
                  <th scope="col" className="py-4 pr-4 font-medium">{t("hall")}</th>
                  <th scope="col" className="py-4 pr-4 font-medium">{t("hotel")}</th>
                  <th scope="col" className="py-4 pr-4 text-right font-medium">{t("area")}</th>
                  <th scope="col" className="py-4 pr-4 text-right font-medium">{t("theatre")}</th>
                  <th scope="col" className="py-4 pr-4 text-right font-medium">{t("banquet")}</th>
                  <th scope="col" className="py-4 pr-4 text-right font-medium">{t("classroom")}</th>
                  <th scope="col" className="py-4 text-right font-medium">{t("daylight")}</th>
                </tr>
              </thead>
              <tbody>
                {halls.map((h) => (
                  <tr key={h.name} className="border-b border-line transition-colors hover:bg-cream">
                    <th scope="row" className="py-5 pr-4 text-[17px] font-normal tracking-[-0.01em]">{h.name}</th>
                    <td className="py-5 pr-4 text-muted">{getHotel(h.hotel)?.name}</td>
                    <td className="py-5 pr-4 text-right tabular-nums">{h.area} m²</td>
                    <td className="py-5 pr-4 text-right tabular-nums">{h.theatre}</td>
                    <td className="py-5 pr-4 text-right tabular-nums">{h.banquet}</td>
                    <td className="py-5 pr-4 text-right tabular-nums">{h.classroom}</td>
                    <td className="py-5 text-right">
                      <span className={h.daylight ? "text-lime-ink" : "text-muted"}>{h.daylight ? t("yes") : t("no")}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Equipment */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <SectionLabel>{t("equipmentLabel")}</SectionLabel>
            <h2 className="h-section mt-5 max-w-[14ch]">{t("equipmentTitle")}</h2>
            <div className="relative mt-10 aspect-[4/3] overflow-hidden">
              <Image src={img.workshop} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" quality={70} className="object-cover" />
            </div>
          </div>
          <ul className="grid gap-px self-start bg-line sm:grid-cols-2">
            {equipment.map((e, i) => {
              const Icon = equipmentIcons[i % equipmentIcons.length];
              return (
                <Reveal as="li" key={e} delay={i * 60} className="flex flex-col gap-8 bg-cream p-8">
                  <Icon aria-hidden className="size-7 text-lime-ink" strokeWidth={1.4} />
                  <span className="text-[17px] leading-[1.35] tracking-[-0.01em]">{e}</span>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* RFP */}
      <section className="bg-olive py-20 text-white sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionLabel tone="light">{t("formLabel")}</SectionLabel>
            <h2 className="h-section mt-5">{t("formTitle")}</h2>
            <p className="mt-6 max-w-sm text-[15px] leading-[1.7] text-white/75">{t("formText")}</p>
          </div>
          <div className="text-ink">
            <ConferenceForm />
          </div>
        </div>
      </section>
    </>
  );
}
