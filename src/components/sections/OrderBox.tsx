"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Minus, Plus } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";

export function OrderBox({ slug }: { slug: string }) {
  const t = useTranslations("shop");
  const [qty, setQty] = useState(1);

  return (
    <div className="mt-8 flex flex-wrap items-center gap-4">
      <div className="flex items-center border border-line" role="group" aria-label={t("qty")}>
        <button
          type="button"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          aria-label="−"
          className="grid size-12 place-items-center hover:bg-cream"
        >
          <Minus aria-hidden className="size-4" />
        </button>
        <output aria-live="polite" className="w-10 text-center text-[15px] tabular-nums">
          {qty}
        </output>
        <button
          type="button"
          onClick={() => setQty((q) => Math.min(99, q + 1))}
          aria-label="+"
          className="grid size-12 place-items-center hover:bg-cream"
        >
          <Plus aria-hidden className="size-4" />
        </button>
      </div>
      <LinkButton href={{ pathname: "/contact", query: { product: slug, qty: String(qty) } }} className="h-12">
        {t("addToInquiry")}
      </LinkButton>
    </div>
  );
}
