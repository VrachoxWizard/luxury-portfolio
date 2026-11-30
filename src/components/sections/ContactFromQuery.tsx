"use client";

import { useSearchParams } from "next/navigation";
import { useLocale } from "next-intl";
import { getProduct } from "@/data/products";
import { getHotel } from "@/data/hotels";
import { pick } from "@/lib/i18n-utils";
import { ContactBlock } from "./ContactBlock";

const departments = ["reservations", "events", "spa", "shop", "press", "other"] as const;
type Department = (typeof departments)[number];

/** Contact form pre-filled from ?hotel=, ?department= and ?product=&qty= links elsewhere on the site. */
export function ContactFromQuery() {
  const params = useSearchParams();
  const locale = useLocale();

  const hotel = getHotel(params.get("hotel") ?? "")?.slug ?? "";
  const product = getProduct(params.get("product") ?? "");
  const qty = Math.max(1, Math.min(99, Number(params.get("qty")) || 1));
  const depParam = params.get("department") ?? "";
  const department: Department | "" = product
    ? "shop"
    : (departments as readonly string[]).includes(depParam)
      ? (depParam as Department)
      : "";
  const message = product ? `${qty} × ${pick(product.name, locale)}\n` : "";

  return (
    <ContactBlock
      key={params.toString()}
      defaultHotel={hotel}
      defaultDepartment={department}
      defaultMessage={message}
    />
  );
}
