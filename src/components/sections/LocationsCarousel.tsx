"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Hotel } from "@/data/hotels";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { HotelCard } from "./HotelCard";
import { cn } from "@/lib/cn";

type Props = { hotels: Hotel[]; label: string; title: string; className?: string };

export function LocationsCarousel({ hotels, label, title, className }: Props) {
  const t = useTranslations("common");
  const [emblaRef, embla] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" });
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!embla) return;
    setSelected(embla.selectedScrollSnap());
    setSnaps(embla.scrollSnapList());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    embla.on("select", onSelect).on("reInit", onSelect);
    const raf = requestAnimationFrame(onSelect);
    return () => {
      cancelAnimationFrame(raf);
      embla.off("select", onSelect).off("reInit", onSelect);
    };
  }, [embla, onSelect]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={title}
      className={cn("overflow-hidden bg-white py-20 sm:py-24", className)}
    >
      <div className="container-site">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <SectionLabel>{label}</SectionLabel>
            <h2 className="h-section">{title}</h2>
          </div>
          <div className="flex shrink-0 gap-1.5">
            <button
              type="button"
              onClick={() => embla?.scrollPrev()}
              disabled={selected === 0}
              aria-label={t("previous")}
              className="grid h-10 w-14 place-items-center bg-lime text-ink transition-colors hover:bg-lime-dark disabled:opacity-40"
            >
              <ArrowLeft aria-hidden className="size-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => embla?.scrollNext()}
              disabled={snaps.length > 0 && selected === snaps.length - 1}
              aria-label={t("next")}
              className="grid h-10 w-14 place-items-center bg-lime text-ink transition-colors hover:bg-lime-dark disabled:opacity-40"
            >
              <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div ref={emblaRef} className="-mr-5 sm:-mr-8">
          <div className="flex touch-pan-y gap-2">
            {hotels.map((hotel, i) => (
              <div
                key={hotel.slug}
                role="group"
                aria-roledescription="slide"
                aria-label={t("slide", { n: i + 1 })}
                className="min-w-0 shrink-0 grow-0 basis-[85%] sm:basis-[46%] lg:basis-[29.6%]"
              >
                <HotelCard hotel={hotel} tall={i % 2 === 0} />
              </div>
            ))}
          </div>
        </div>

        {snaps.length > 1 && (
          <div className="mt-8 flex justify-center gap-2.5">
            {snaps.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => embla?.scrollTo(i)}
                aria-label={t("slide", { n: i + 1 })}
                aria-current={i === selected ? "true" : undefined}
                className="group flex w-12 flex-col items-center gap-2 sm:w-[88px]"
              >
                <span
                  className={cn(
                    "h-[3px] w-full transition-colors duration-300",
                    i === selected ? "bg-lime" : "bg-line group-hover:bg-ink/30",
                  )}
                />
                <span className={cn("text-[11px]", i === selected ? "text-ink" : "text-muted")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
