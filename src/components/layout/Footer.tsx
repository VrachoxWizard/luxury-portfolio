import { getTranslations } from "next-intl/server";
import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { Wordmark } from "@/components/ui/Wordmark";
import { Newsletter } from "./Newsletter";

type Href = ComponentProps<typeof Link>["href"];

export async function Footer() {
  const t = await getTranslations();

  const columns: { label: string; href: Href }[][] = [
    [
      { label: t("nav.about"), href: "/about" },
      { label: t("nav.conferences"), href: "/conferences" },
      { label: t("nav.celebrate"), href: "/celebrate" },
      { label: t("nav.dining"), href: "/dining" },
    ],
    [
      { label: t("nav.gallery"), href: "/gallery" },
      { label: t("nav.journal"), href: "/journal" },
      { label: t("nav.shop"), href: "/shop" },
      { label: t("nav.booking"), href: "/booking" },
    ],
    [
      { label: t("nav.careers"), href: "/careers" },
      { label: t("nav.terms"), href: "/terms" },
      { label: t("nav.privacy"), href: "/privacy" },
      { label: t("nav.faq"), href: { pathname: "/contact", hash: "faq" } },
    ],
  ];

  return (
    <footer className="bg-cream pt-16 pb-10 sm:pt-20">
      <div className="container-site">
        <div className="flex flex-col items-center text-center">
          <Link href="/" aria-label="Adria Verde">
            <Wordmark className="text-[28px]" />
          </Link>
          <address className="mt-4 text-[11px] uppercase not-italic leading-[1.9] tracking-[0.08em] text-ink/75">
            {t("footer.address")}
            <br />
            <a href="mailto:info@adriaverde.example" className="hover:text-ink">
              info@adriaverde.example
            </a>
          </address>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-y-10 border-t border-line pt-10 md:grid-cols-[1fr_1fr_1fr_auto] md:gap-x-10">
          {columns.map((col, i) => (
            <ul key={i} className="flex flex-col gap-3">
              {col.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-[11.5px] uppercase tracking-[0.06em] text-ink/75 transition-colors hover:text-ink"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
          <div className="col-span-2 md:col-span-1">
            <p className="mb-4 text-[11.5px] uppercase tracking-[0.06em] text-ink/75">{t("footer.stay")}</p>
            <Newsletter />
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-2 text-center text-[11px] uppercase tracking-[0.06em] text-ink/60 sm:flex-row sm:justify-between">
          <p>{t("footer.rights")}</p>
          <p>{t("footer.credit")}</p>
        </div>
      </div>
    </footer>
  );
}
