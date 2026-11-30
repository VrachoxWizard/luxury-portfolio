"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { LinkButton } from "@/components/ui/Button";

type Tab = { key: string; title: string; text: string; points: string[]; image: string };

export function CelebrateTabs({ tabs, cta }: { tabs: Tab[]; cta: string }) {
  const id = useId();
  const [active, setActive] = useState(tabs[0].key);

  // Sync with #weddings / #private / #birthdays links from the header dropdown.
  useEffect(() => {
    const fromHash = () => {
      const key = window.location.hash.slice(1);
      if (tabs.some((t) => t.key === key)) {
        setActive(key);
        document.getElementById("celebrate-tabs")?.scrollIntoView({ block: "start" });
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [tabs]);

  const current = tabs.find((t) => t.key === active) ?? tabs[0];

  return (
    <section id="celebrate-tabs" className="scroll-mt-20 bg-white py-20 sm:py-24">
      {/* anchors so /celebrate#weddings etc. resolve even before hydration */}
      {tabs.map((t) => (
        <span key={t.key} id={t.key} className="block scroll-mt-24" aria-hidden />
      ))}
      <div className="container-site">
        <div role="tablist" className="flex flex-wrap gap-x-10 gap-y-3 border-b border-line">
          {tabs.map((t) => (
            <button
              key={t.key}
              id={`${id}-${t.key}`}
              role="tab"
              type="button"
              aria-selected={active === t.key}
              aria-controls={`${id}-panel`}
              onClick={() => {
                setActive(t.key);
                history.replaceState(null, "", `#${t.key}`);
              }}
              className={cn(
                "-mb-px border-b-2 pb-4 text-[22px] tracking-[-0.015em] transition-colors sm:text-[28px]",
                active === t.key ? "border-lime text-ink" : "border-transparent text-ink/40 hover:text-ink/70",
              )}
            >
              {t.title}
            </button>
          ))}
        </div>

        <div
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-${current.key}`}
          className="mt-12 grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-cream">
            {tabs.map((t) => (
              <Image
                key={t.key}
                src={t.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                quality={70}
                className={cn("object-cover transition-opacity duration-700", t.key === current.key ? "opacity-100" : "opacity-0")}
              />
            ))}
          </div>
          <div>
            <p className="text-[20px] leading-[1.5] tracking-[-0.01em]">{current.text}</p>
            <ul className="mt-8 flex flex-col gap-3">
              {current.points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-[14.5px]">
                  <span className="grid size-6 place-items-center bg-lime">
                    <Check aria-hidden className="size-3" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <LinkButton href={{ pathname: "/contact", query: { department: "events" } }} className="mt-10">
              {cta}
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
