"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { hotels } from "@/data/hotels";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

function isoDay(offset: number) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

const fieldClass =
  "w-full appearance-none border-0 border-b border-ink/20 bg-transparent py-2 text-[12px] uppercase tracking-[0.04em] text-ink outline-none transition-colors focus:border-ink";

export function BookingBar({ className, defaultHotel = "" }: { className?: string; defaultHotel?: string }) {
  const t = useTranslations("bookingBar");
  const router = useRouter();
  const [hotel, setHotel] = useState(defaultHotel);
  // Dates are filled in on the client only, so the prerendered HTML never goes stale.
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState("2");
  // "today" is only read in event handlers, so prerendering never depends on the clock.
  const [today, setToday] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const query: Record<string, string> = { adults };
    if (hotel) query.hotel = hotel;
    if (checkIn) query.in = checkIn;
    if (checkOut) query.out = checkOut;
    router.push({ pathname: "/booking", query });
  }

  return (
    <form
      onSubmit={onSubmit}
      aria-label={t("label")}
      className={cn(
        "grid grid-cols-1 gap-x-8 text-left gap-y-5 bg-white px-6 py-6 shadow-[0_24px_60px_-30px_rgba(22,22,22,0.35)] sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr_1fr_auto] lg:items-end lg:px-11 lg:py-8",
        className,
      )}
    >
      <label className="block">
        <span className="eyebrow mb-2 block text-ink/70">{t("property")}</span>
        <span className="relative block">
          <select value={hotel} onChange={(e) => setHotel(e.target.value)} className={fieldClass}>
            <option value="">{t("selectHotel")}</option>
            {hotels.map((h) => (
              <option key={h.slug} value={h.slug}>
                {h.name}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute right-0 top-1/2 size-3.5 -translate-y-1/2" />
        </span>
      </label>
      <label className="block">
        <span className="eyebrow mb-2 block text-ink/70">{t("checkIn")}</span>
        <input
          type="date"
          value={checkIn}
          min={today || undefined}
          onFocus={() => {
            setToday(isoDay(0));
            if (!checkIn) setCheckIn(isoDay(14));
          }}
          onChange={(e) => {
            setCheckIn(e.target.value);
            if (checkOut && e.target.value >= checkOut) setCheckOut("");
          }}
          className={fieldClass}
        />
      </label>
      <label className="block">
        <span className="eyebrow mb-2 block text-ink/70">{t("checkOut")}</span>
        <input
          type="date"
          value={checkOut}
          min={checkIn || today || undefined}
          onFocus={() => setToday(isoDay(0))}
          onChange={(e) => setCheckOut(e.target.value)}
          className={fieldClass}
        />
      </label>
      <label className="block">
        <span className="eyebrow mb-2 block text-ink/70">{t("guests")}</span>
        <span className="relative block">
          <select value={adults} onChange={(e) => setAdults(e.target.value)} className={fieldClass}>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {t("adults", { count: n })}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute right-0 top-1/2 size-3.5 -translate-y-1/2" />
        </span>
      </label>
      <Button type="submit" className="w-full sm:col-span-2 lg:col-span-1 lg:w-auto">
        {t("submit")}
      </Button>
    </form>
  );
}
