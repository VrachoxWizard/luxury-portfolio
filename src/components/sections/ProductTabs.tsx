"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import type { Product, ProductCategory } from "@/data/products";
import { cn } from "@/lib/cn";
import { ProductCard } from "./ProductCard";

type Props = {
  products: Product[];
  categories: ProductCategory[];
  /** Show an "All" tab first (shop page) */
  withAll?: boolean;
  /** Limit the number of cards per tab (home page) */
  limit?: number;
  header?: React.ReactNode;
  action?: React.ReactNode;
};

export function ProductTabs({ products, categories, withAll, limit, header, action }: Props) {
  const t = useTranslations();
  const id = useId();
  const tabs: (ProductCategory | "all")[] = withAll ? ["all", ...categories] : categories;
  const [active, setActive] = useState(tabs[0]);

  const visible = products
    .filter((p) => active === "all" || p.category === active)
    .slice(0, limit ?? Infinity);

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    setActive(tabs[next]);
    document.getElementById(`${id}-tab-${tabs[next]}`)?.focus();
  }

  return (
    <div>
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        {header}
        <div className="flex flex-wrap items-center gap-3">
          <div role="tablist" className="flex flex-wrap border border-line bg-white p-1">
            {tabs.map((tab, i) => (
              <button
                key={tab}
                id={`${id}-tab-${tab}`}
                role="tab"
                type="button"
                aria-selected={active === tab}
                aria-controls={`${id}-panel`}
                tabIndex={active === tab ? 0 : -1}
                onClick={() => setActive(tab)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.1em] transition-colors",
                  active === tab ? "bg-lime text-ink" : "text-lime-ink hover:bg-cream",
                )}
              >
                {tab === "all" ? t("shop.all") : t(`categories.${tab}`)}
              </button>
            ))}
          </div>
          {action}
        </div>
      </div>
      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        className="grid grid-cols-1 gap-x-2 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
      >
        {visible.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </div>
  );
}
