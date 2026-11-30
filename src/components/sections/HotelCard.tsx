import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Hotel } from "@/data/hotels";
import { pick } from "@/lib/i18n-utils";
import { cn } from "@/lib/cn";

type Props = {
  hotel: Hotel;
  /** The home carousel alternates tall and short images, like the original design. */
  tall?: boolean;
  className?: string;
  sizes?: string;
};

export function HotelCard({ hotel, tall = true, className, sizes = "(min-width: 1024px) 30vw, 85vw" }: Props) {
  const locale = useLocale();
  const t = useTranslations("common");
  const href = { pathname: "/hotels/[slug]" as const, params: { slug: hotel.slug } };

  return (
    <article className={cn("group flex h-full flex-col", className)}>
      <Link href={href} className="relative block overflow-hidden bg-cream" tabIndex={-1} aria-hidden>
        <div className={cn("relative w-full", tall ? "aspect-[4/4.05]" : "aspect-[4/3.05]")}>
          <Image
            src={hotel.image}
            alt=""
            fill
            sizes={sizes}
            quality={70}
            className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
          />
        </div>
      </Link>
      <div className="px-3.5 pt-4">
        <h3 className="text-[16px] tracking-[-0.01em]">
          <Link href={href} className="hover:text-lime-ink">
            Adria Verde {hotel.name}
          </Link>
        </h3>
        <p className="mt-1 text-[12.5px] text-muted">{pick(hotel.place, locale)}</p>
        <div className="mt-4 flex items-end justify-between gap-4 border-t border-line pt-4">
          <ul className="flex min-w-0 flex-col gap-1.5 text-[12.5px] text-ink/85">
            <li className="flex items-center gap-2.5">
              <Phone aria-hidden className="size-3.5 shrink-0 text-lime-ink" strokeWidth={2} />
              <a href={"tel:" + hotel.phone.replace(/\s/g, "")} className="hover:text-ink">
                {hotel.phone}
              </a>
            </li>
            <li className="flex min-w-0 items-center gap-2.5">
              <Mail aria-hidden className="size-3.5 shrink-0 text-lime-ink" strokeWidth={2} />
              <a href={"mailto:" + hotel.email} className="truncate hover:text-ink">
                {hotel.email}
              </a>
            </li>
          </ul>
          <Link
            href={href}
            aria-label={t("discover") + ": " + hotel.name}
            className="grid size-11 shrink-0 place-items-center bg-cream text-ink transition-colors duration-300 group-hover:bg-lime"
          >
            <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </article>
  );
}
