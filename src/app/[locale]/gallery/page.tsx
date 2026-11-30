import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { hotels } from "@/data/hotels";
import { img } from "@/data/images";
import { pick } from "@/lib/i18n-utils";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { GalleryGrid, type GalleryImage } from "@/components/sections/GalleryGrid";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("gallery");
  return pageMetadata({ locale, href: "/gallery", title: t("metaTitle"), description: t("intro"), image: img.palmPool });
}

export default async function GalleryPage() {
  const locale = await getLocale();
  const t = await getTranslations();

  const images: GalleryImage[] = [
    ...hotels.flatMap((h) =>
      [...h.gallery, ...h.rooms.map((r) => r.image)].map((src) => ({
        src,
        tag: h.slug,
        caption: `${h.name} · ${pick(h.place, locale).split(",")[0]}`,
      })),
    ),
    { src: img.palmPool, tag: "hvar", caption: "Palmižana Retreat · Hvar" },
    { src: img.infinityDeck, tag: "dubrovnik", caption: "Ploče Residence · Dubrovnik" },
    { src: img.poolNight, tag: "opatija", caption: "Kvarner Palace · Opatija" },
  ];

  // Interleave hotels so the "All" view doesn't show one hotel in a block.
  const byHotel = hotels.map((h) => images.filter((i) => i.tag === h.slug));
  const interleaved: GalleryImage[] = [];
  const seen = new Set<string>();
  for (let i = 0; i < Math.max(...byHotel.map((b) => b.length)); i++) {
    for (const list of byHotel) {
      const item = list[i];
      // Each photo appears once, even when two hotels share a room photo.
      if (item && !seen.has(item.src)) {
        seen.add(item.src);
        interleaved.push(item);
      }
    }
  }

  return (
    <>
      <PageHero variant="minimal" label={t("gallery.label")} title={t("gallery.title")} intro={t("gallery.intro")} />
      <section className="bg-white py-14 sm:py-20">
        <div className="container-site">
          <GalleryGrid
            images={interleaved}
            filters={hotels.map((h) => ({ key: h.slug, label: pick(h.place, locale).split(",")[0] }))}
          />
        </div>
      </section>
    </>
  );
}
