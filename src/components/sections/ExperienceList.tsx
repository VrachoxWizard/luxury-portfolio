"use client";

import { useState } from "react";
import Image from "next/image";
import { LinkButton } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { Experience } from "@/data/experiences";

export type ExperienceItem = {
  slug: Experience["slug"];
  number: string;
  title: string;
  text: string;
  image: string;
  cta: string;
};

export function ExperienceList({ items }: { items: ExperienceItem[] }) {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-cream py-20 sm:py-24">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_0.92fr] lg:gap-20">
        <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-cream-deep">
          {items.map((item, i) => (
            <Image
              key={item.slug}
              src={item.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              quality={70}
              className={cn(
                "object-cover transition-opacity duration-700",
                i === active ? "opacity-100" : "opacity-0",
              )}
            />
          ))}
        </div>

        <ol className="relative flex flex-col border-l border-ink/15">
          {items.map((item, i) => {
            const isActive = i === active;
            return (
              <li key={item.slug} className="relative py-6 pl-5 first:pt-2 last:pb-2 sm:pl-7">
                <span
                  aria-hidden
                  className={cn(
                    "absolute -left-px top-0 h-full w-[2px] origin-top bg-lime transition-transform duration-500",
                    isActive ? "scale-y-100" : "scale-y-0",
                  )}
                />
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  aria-expanded={isActive}
                  aria-controls={"exp-" + item.slug}
                  className="block w-full text-left"
                >
                  <span className="flex items-center gap-2 text-[14px] text-lime-ink">
                    <span aria-hidden className="size-2 rounded-full bg-lime" />
                    {item.number}
                  </span>
                  <span
                    className={cn(
                      "mt-3 block text-[30px] leading-[1.1] tracking-[-0.02em] transition-colors sm:text-[36px]",
                      isActive ? "text-ink" : "text-ink/80 hover:text-ink",
                    )}
                  >
                    {item.title}
                  </span>
                </button>
                <div
                  id={"exp-" + item.slug}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-soft)]",
                    isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden" inert={!isActive}>
                    <p className="body-copy mt-5 max-w-md">{item.text}</p>
                    <LinkButton
                      href={{ pathname: "/experiences/[slug]", params: { slug: item.slug } }}
                      className="mt-6"
                    >
                      {item.cta}
                    </LinkButton>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
