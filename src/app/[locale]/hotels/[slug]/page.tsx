import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Mail, MapPin, Phone, Users, Maximize, BedDouble } from "lucide-react";
import { getHotel, hotels } from "@/data/hotels";
import { formatPrice, pick } from "@/lib/i18n-utils";
import { pageMetadata } from "@/lib/seo";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { amenityIcons } from "@/components/ui/Icons";
import { BookingBar } from "@/components/sections/BookingBar";
import { LocationsCarousel } from "@/components/sections/LocationsCarousel";

export function generateStaticParams() {
  return hotels.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/hotels/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const hotel = getHotel(slug);
  if (!hotel) return {};
  const locale = await getLocale();
  return pageMetadata({
    locale,
    href: { pathname: "/hotels/[slug]", params: { slug } },
    title: `${hotel.name}, ${pick(hotel.place, locale)}`,
    description: pick(hotel.intro, locale),
    image: hotel.image,
  });
}

export default async function HotelPage({ params }: PageProps<"/[locale]/hotels/[slug]">) {
  const { slug } = await params;
  const hotel = getHotel(slug);
  if (!hotel) notFound();

  const locale = await getLocale();
  const t = await getTranslations();
  const others = hotels.filter((h) => h.slug !== hotel.slug);

  return (
    <>
      {/* Hero: image mosaic */}
      <section className="bg-white pt-6 sm:px-2.5">
        <div className="grid gap-2 lg:h-[min(74vh,680px)] lg:grid-cols-[1.6fr_1fr] lg:grid-rows-2">
          <div className="relative aspect-[4/3] overflow-hidden lg:row-span-2 lg:aspect-auto">
            <Image src={hotel.gallery[0]} alt="" fill priority sizes="(min-width: 1024px) 62vw, 100vw" quality={80} className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-10">
              <SectionLabel tone="light">{pick(hotel.place, locale)}</SectionLabel>
              <h1 className="h-display mt-4">{hotel.name}</h1>
              <p className="mt-3 max-w-lg text-[15px] text-white/85">{pick(hotel.tagline, locale)}</p>
            </div>
          </div>
          {hotel.gallery.slice(1, 3).map((src) => (
            <div key={src} className="relative hidden overflow-hidden lg:block">
              <Image src={src} alt="" fill sizes="38vw" quality={70} className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* Overview + sticky booking */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-[1fr_400px] lg:gap-20">
          <div>
            <SectionLabel>{t("hotel.overview")}</SectionLabel>
            <p className="mt-6 text-[24px] leading-[1.4] tracking-[-0.015em] sm:text-[28px]">{pick(hotel.intro, locale)}</p>
            <p className="body-copy mt-8 max-w-2xl text-[15px]">{pick(hotel.story, locale)}</p>

            <h2 className="mt-16 text-[13px] font-medium uppercase tracking-[0.12em] text-ink/70">{t("hotel.amenities")}</h2>
            <ul className="mt-6 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3">
              {hotel.amenities.map((a) => {
                const Icon = amenityIcons[a];
                return (
                  <li key={a} className="flex items-center gap-3 bg-white px-5 py-5 text-[14px]">
                    <Icon aria-hidden className="size-5 text-lime-ink" strokeWidth={1.5} />
                    {t(`amenities.${a}`)}
                  </li>
                );
              })}
            </ul>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="bg-cream p-7 sm:p-8">
              <p className="text-[13px] text-muted">
                {t("common.from")}{" "}
                <span className="text-[28px] tracking-[-0.02em] text-ink">{formatPrice(hotel.fromPrice, locale)}</span>{" "}
                {t("common.perNight")}
              </p>
              <h2 className="mt-5 text-[22px] tracking-[-0.015em]">{t("hotel.bookThis")}</h2>
              <p className="body-copy mt-3">{t("hotel.bookText")}</p>
              <LinkButton href={{ pathname: "/booking", query: { hotel: hotel.slug } }} className="mt-6 w-full">
                {t("common.makeBooking")}
              </LinkButton>
              <ul className="mt-8 flex flex-col gap-3 border-t border-line pt-6 text-[13.5px]">
                <li className="flex gap-3">
                  <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-lime-ink" />
                  {hotel.address}
                </li>
                <li className="flex gap-3">
                  <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-lime-ink" />
                  <a href={"tel:" + hotel.phone.replace(/\s/g, "")} className="hover:underline">{hotel.phone}</a>
                </li>
                <li className="flex gap-3">
                  <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-lime-ink" />
                  <a href={"mailto:" + hotel.email} className="break-all hover:underline">{hotel.email}</a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Rooms */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-site">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <SectionLabel>{t("common.rooms", { count: hotel.rooms.length })}</SectionLabel>
            <h2 className="h-section">{t("hotel.rooms")}</h2>
          </div>
          <ul className="grid gap-8 md:grid-cols-3 md:gap-3">
            {hotel.rooms.map((room, i) => (
              <Reveal as="li" key={room.image + i} delay={i * 90} className="flex flex-col bg-white">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={room.image} alt="" fill sizes="(min-width: 768px) 32vw, 100vw" quality={70} className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[20px] tracking-[-0.015em]">{pick(room.name, locale)}</h3>
                  <ul className="mb-6 mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[12.5px] text-muted">
                    <li className="flex items-center gap-1.5">
                      <Maximize aria-hidden className="size-3.5" /> {room.size} {t("common.sqm")}
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Users aria-hidden className="size-3.5" /> {t("common.guests", { count: room.guests })}
                    </li>
                    <li className="flex items-center gap-1.5">
                      <BedDouble aria-hidden className="size-3.5" /> {pick(room.bed, locale)}
                    </li>
                  </ul>
                  <div className="mt-auto flex items-end justify-between gap-4 border-t border-line pt-5">
                    <p className="text-[13px] text-muted">
                      <span className="block text-[22px] tracking-[-0.02em] text-lime-ink">{formatPrice(room.price, locale)}</span>
                      {t("common.perNight")}
                    </p>
                    <LinkButton
                      variant="outline"
                      href={{ pathname: "/booking", query: { hotel: hotel.slug, room: String(i) } }}
                    >
                      {t("hotel.selectRoom")}
                    </LinkButton>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
          <div className="mt-14">
            <BookingBar defaultHotel={hotel.slug} />
          </div>
        </div>
      </section>

      <LocationsCarousel hotels={others} label={t("nav.hotels")} title={t("hotel.otherHotels")} />
    </>
  );
}
