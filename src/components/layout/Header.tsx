"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronDown, Menu, X } from "lucide-react";
import type { ComponentProps } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { hotels } from "@/data/hotels";
import { experiences } from "@/data/experiences";
import { pick } from "@/lib/i18n-utils";
import { cn } from "@/lib/cn";
import { LinkButton } from "@/components/ui/Button";
import { Wordmark } from "@/components/ui/Wordmark";
import { LanguageSwitcher } from "./LanguageSwitcher";

type Href = ComponentProps<typeof Link>["href"];
type NavItem = { label: string; href: Href; children?: { label: string; href: Href }[] };

function useNav(): NavItem[] {
  const t = useTranslations("nav");
  const locale = useLocale();
  return [
    {
      label: t("hotels"),
      href: "/hotels",
      children: [
        ...hotels.map((h) => ({
          label: `${h.name} · ${pick(h.place, locale).split(",")[0]}`,
          href: { pathname: "/hotels/[slug]", params: { slug: h.slug } } as Href,
        })),
        { label: t("allHotels"), href: "/hotels" },
      ],
    },
    { label: t("about"), href: "/about" },
    {
      label: t("experiences"),
      href: "/experiences",
      children: [
        ...experiences.map((e) => ({
          label: pick(e.title, locale),
          href: { pathname: "/experiences/[slug]", params: { slug: e.slug } } as Href,
        })),
        { label: t("allExperiences"), href: "/experiences" },
      ],
    },
    { label: t("conferences"), href: "/conferences" },
    {
      label: t("celebrate"),
      href: "/celebrate",
      children: [
        { label: t("weddings"), href: { pathname: "/celebrate", hash: "weddings" } },
        { label: t("private"), href: { pathname: "/celebrate", hash: "private" } },
        { label: t("birthdays"), href: { pathname: "/celebrate", hash: "birthdays" } },
      ],
    },
    { label: t("dining"), href: "/dining" },
    { label: t("shop"), href: "/shop" },
    { label: t("contact"), href: "/contact" },
  ];
}

function Dropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="flex items-center gap-1">
        <Link href={item.href} className="nav-link py-2" onClick={() => setOpen(false)}>
          {item.label}
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          aria-label={item.label}
          onClick={() => setOpen((o) => !o)}
          className="grid size-5 place-items-center text-ink/70 hover:text-ink"
        >
          <ChevronDown
            aria-hidden
            className={cn("size-3.5 transition-transform", open && "rotate-180")}
            strokeWidth={1.75}
          />
        </button>
      </div>
      <div
        id={id}
        className={cn(
          "absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4 transition-all duration-200",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <ul className="min-w-60 border border-line bg-white p-2 shadow-[0_18px_40px_-18px_rgba(22,22,22,0.25)]">
          {item.children!.map((child, i) => (
            <li key={i}>
              <Link
                href={child.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "block px-4 py-2.5 text-[13px] text-ink/80 transition-colors hover:bg-cream hover:text-ink",
                  i === item.children!.length - 1 && "mt-1 border-t border-line pt-3 text-lime-ink",
                )}
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function Header() {
  const t = useTranslations();
  const nav = useNav();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the drawer whenever the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 bg-white transition-shadow duration-300",
        scrolled && "shadow-[0_1px_0_0_var(--color-line)]",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-lime focus:px-4 focus:py-2"
      >
        {t("common.skip")}
      </a>
      <div className="container-site flex h-[72px] items-center justify-between gap-5">
        <Link href="/" aria-label="Adria Verde" className="shrink-0">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-[18px] 2xl:gap-7">
            {nav.map((item) =>
              item.children ? (
                <Dropdown key={item.label} item={item} />
              ) : (
                <li key={item.label}>
                  <Link href={item.href} className="nav-link py-2">
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <LanguageSwitcher className="hidden sm:flex" />
          <LinkButton href="/booking" className="hidden md:inline-flex">
            {t("common.makeBooking")}
          </LinkButton>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label={t("common.menu")}
            aria-expanded={mobileOpen}
            className="grid size-10 place-items-center xl:hidden"
          >
            <Menu aria-hidden className="size-6" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 xl:hidden",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!mobileOpen}
      >
        <div
          className={cn(
            "absolute inset-0 bg-ink/40 transition-opacity duration-300",
            mobileOpen ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setMobileOpen(false)}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t("common.menu")}
          className={cn(
            "absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto bg-cream transition-transform duration-500 ease-[var(--ease-out-soft)]",
            mobileOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex h-[72px] items-center justify-between px-6">
            <Wordmark />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={t("common.close")}
              className="grid size-10 place-items-center"
              tabIndex={mobileOpen ? 0 : -1}
            >
              <X aria-hidden className="size-6" strokeWidth={1.5} />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 px-6 pb-8">
            <ul className="divide-y divide-line border-y border-line">
              {nav.map((item) => (
                <li key={item.label}>
                  {item.children ? (
                    <details className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[15px] uppercase tracking-[0.08em]">
                        {item.label}
                        <ChevronDown
                          aria-hidden
                          className="size-4 transition-transform group-open:rotate-180"
                        />
                      </summary>
                      <ul className="pb-4 pl-3">
                        {item.children.map((c, i) => (
                          <li key={i}>
                            <Link
                              href={c.href}
                              className="block py-2 text-[14px] text-muted hover:text-ink"
                              tabIndex={mobileOpen ? 0 : -1}
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link
                      href={item.href}
                      className="block py-4 text-[15px] uppercase tracking-[0.08em]"
                      tabIndex={mobileOpen ? 0 : -1}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-6">
              <LinkButton href="/booking" className="w-full" tabIndex={mobileOpen ? 0 : -1}>
                {t("common.makeBooking")}
              </LinkButton>
              <LanguageSwitcher />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
