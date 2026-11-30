"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Check, Minus, Plus } from "lucide-react";
import { getHotel, hotels } from "@/data/hotels";
import { formatPrice, pick } from "@/lib/i18n-utils";
import { EMAIL_RE, useInquiry } from "@/lib/inquiry";
import { Button } from "@/components/ui/Button";
import { TextArea, TextField } from "@/components/ui/Field";
import { cn } from "@/lib/cn";

const DAY = 86_400_000;
const isIsoDate = (v: string | null) => !!v && /^\d{4}-\d{2}-\d{2}$/.test(v);

function Counter({ label, value, onChange, min, max }: { label: string; value: number; onChange: (n: number) => void; min: number; max: number }) {
  return (
    <div className="flex items-center justify-between border-b border-line py-4">
      <span className="text-[15px]">{label}</span>
      <div className="flex items-center gap-1" role="group" aria-label={label}>
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`${label} −`} className="grid size-9 place-items-center bg-cream disabled:opacity-40">
          <Minus aria-hidden className="size-3.5" />
        </button>
        <output aria-live="polite" className="w-9 text-center tabular-nums">{value}</output>
        <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`${label} +`} className="grid size-9 place-items-center bg-cream disabled:opacity-40">
          <Plus aria-hidden className="size-3.5" />
        </button>
      </div>
    </div>
  );
}

export function BookingWizard() {
  const t = useTranslations();
  const locale = useLocale();
  const params = useSearchParams();
  const { status, submit, reset } = useInquiry("booking");

  const [step, setStep] = useState(0);
  const [hotelSlug, setHotelSlug] = useState(getHotel(params.get("hotel") ?? "")?.slug ?? "");
  const [checkIn, setCheckIn] = useState(isIsoDate(params.get("in")) ? params.get("in")! : "");
  const [checkOut, setCheckOut] = useState(isIsoDate(params.get("out")) ? params.get("out")! : "");
  const [room, setRoom] = useState(params.get("room") ?? "");
  const [adults, setAdults] = useState(Math.min(6, Math.max(1, Number(params.get("adults")) || 2)));
  const [children, setChildren] = useState(0);
  const [contact, setContact] = useState({ name: "", email: "", phone: "", requests: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const hotel = getHotel(hotelSlug);
  const selectedRoom = hotel && room !== "" ? hotel.rooms[Number(room)] : undefined;
  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    return Math.max(0, Math.round((Date.parse(checkOut) - Date.parse(checkIn)) / DAY));
  }, [checkIn, checkOut]);
  const nightly = selectedRoom?.price ?? hotel?.fromPrice ?? 0;
  const estimate = nightly * nights;
  const steps = t.raw("booking.steps") as string[];

  function validate(s: number) {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!hotelSlug) e.hotel = t("common.required");
      if (!checkIn) e.checkIn = t("common.required");
      if (!checkOut) e.checkOut = t("common.required");
      else if (checkIn && checkOut <= checkIn) e.checkOut = t("booking.dateError");
    }
    if (s === 2) {
      if (!contact.name.trim()) e.name = t("common.required");
      if (!EMAIL_RE.test(contact.email)) e.email = t("common.invalidEmail");
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (step < 2) {
      if (validate(step)) setStep(step + 1);
      return;
    }
    if (!validate(2)) return;
    await submit({ hotel: hotelSlug, checkIn, checkOut, room, adults, children, ...contact });
  }

  if (status === "success") {
    return (
      <div role="status" className="mx-auto flex max-w-xl flex-col items-center gap-6 py-10 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-lime">
          <Check aria-hidden className="size-7" />
        </span>
        <p className="text-[22px] leading-[1.4] tracking-[-0.01em]">
          {t("booking.success", { name: contact.name.split(" ")[0], email: contact.email })}
        </p>
        <Button
          variant="outline"
          onClick={() => {
            reset();
            setStep(0);
          }}
        >
          {t("booking.again")}
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-14">
      <form onSubmit={onSubmit} noValidate>
        {/* Stepper */}
        <ol className="mb-10 grid grid-cols-3 gap-2">
          {steps.map((label, i) => (
            <li key={label}>
              <button
                type="button"
                disabled={i > step}
                onClick={() => i < step && setStep(i)}
                aria-current={i === step ? "step" : undefined}
                className="w-full text-left disabled:cursor-default"
              >
                <span className={cn("block h-[3px] transition-colors", i <= step ? "bg-lime" : "bg-line")} />
                <span className={cn("mt-3 block text-[12px] uppercase tracking-[0.08em]", i === step ? "text-ink" : "text-muted")}>
                  <span className="mr-2 text-lime-ink">0{i + 1}</span>
                  <span className="hidden sm:inline">{label}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <p className="sr-only" aria-live="polite">
          {t("booking.step", { n: step + 1 })}: {steps[step]}
        </p>

        {step === 0 && (
          <fieldset>
            <legend className="text-[24px] tracking-[-0.02em]">{steps[0]}</legend>
            <div role="radiogroup" aria-label={t("bookingBar.property")} className="mt-6 grid gap-2 sm:grid-cols-2">
              {hotels.map((h) => (
                <label
                  key={h.slug}
                  className={cn(
                    "flex cursor-pointer items-center gap-4 border p-3 transition-colors",
                    hotelSlug === h.slug ? "border-lime bg-lime/10" : "border-line hover:border-ink/40",
                  )}
                >
                  <input
                    type="radio"
                    name="hotel"
                    value={h.slug}
                    checked={hotelSlug === h.slug}
                    onChange={() => {
                      setHotelSlug(h.slug);
                      setRoom("");
                    }}
                    className="sr-only"
                  />
                  <span className="relative size-16 shrink-0 overflow-hidden">
                    <Image src={h.image} alt="" fill sizes="64px" quality={70} className="object-cover" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px]">{h.name}</span>
                    <span className="block text-[12px] text-muted">{pick(h.place, locale)}</span>
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "ml-auto grid size-5 shrink-0 place-items-center rounded-full border",
                      hotelSlug === h.slug ? "border-lime bg-lime" : "border-line",
                    )}
                  >
                    {hotelSlug === h.slug && <Check className="size-3" />}
                  </span>
                </label>
              ))}
            </div>
            {errors.hotel && <p className="mt-2 text-[12px] font-medium text-[#8a1c1c]">{errors.hotel}</p>}
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <TextField id="b-in" type="date" hideLabel={false} label={t("bookingBar.checkIn")} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} error={errors.checkIn} />
              <TextField id="b-out" type="date" hideLabel={false} label={t("bookingBar.checkOut")} min={checkIn || undefined} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} error={errors.checkOut} />
            </div>
          </fieldset>
        )}

        {step === 1 && (
          <fieldset>
            <legend className="text-[24px] tracking-[-0.02em]">{steps[1]}</legend>
            <div role="radiogroup" aria-label={t("booking.room")} className="mt-6 flex flex-col gap-2">
              {[{ key: "", name: t("booking.anyRoom"), price: hotel?.fromPrice ?? 0, meta: "" }, ...(hotel?.rooms ?? []).map((r, i) => ({
                key: String(i),
                name: pick(r.name, locale),
                price: r.price,
                meta: `${r.size} ${t("common.sqm")} · ${t("common.guests", { count: r.guests })}`,
              }))].map((r) => (
                <label
                  key={r.key || "any"}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-4 border px-5 py-4 transition-colors",
                    room === r.key ? "border-lime bg-lime/10" : "border-line hover:border-ink/40",
                  )}
                >
                  <input type="radio" name="room" value={r.key} checked={room === r.key} onChange={() => setRoom(r.key)} className="sr-only" />
                  <span>
                    <span className="block text-[15px]">{r.name}</span>
                    {r.meta && <span className="block text-[12px] text-muted">{r.meta}</span>}
                  </span>
                  <span className="text-[14px] text-lime-ink">
                    {r.key === "" && <span className="mr-1 text-[12px]">{t("common.from")}</span>}
                    {formatPrice(r.price, locale)}
                  </span>
                </label>
              ))}
            </div>
            <div className="mt-8">
              <Counter label={t("booking.adults")} value={adults} onChange={setAdults} min={1} max={6} />
              <Counter label={t("booking.children")} value={children} onChange={setChildren} min={0} max={4} />
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            <legend className="mb-6 text-[24px] tracking-[-0.02em]">{steps[2]}</legend>
            <TextField id="b-name" hideLabel={false} label={t("contactBlock.name")} autoComplete="name" value={contact.name} onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))} error={errors.name} />
            <TextField id="b-email" type="email" hideLabel={false} label={t("contactBlock.email")} autoComplete="email" value={contact.email} onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))} error={errors.email} />
            <TextField id="b-phone" type="tel" hideLabel={false} label={t("contactBlock.phone")} autoComplete="tel" value={contact.phone} onChange={(e) => setContact((c) => ({ ...c, phone: e.target.value }))} className="sm:col-span-2" />
            <TextArea id="b-req" hideLabel={false} label={t("booking.requests")} placeholder={t("booking.requestsPlaceholder")} value={contact.requests} onChange={(e) => setContact((c) => ({ ...c, requests: e.target.value }))} className="sm:col-span-2" />
          </fieldset>
        )}

        <div className="mt-10 flex flex-wrap items-center gap-4">
          {step > 0 && (
            <Button variant="outline" arrow={false} onClick={() => setStep(step - 1)}>
              {t("common.back")}
            </Button>
          )}
          <Button type="submit" disabled={status === "sending"}>
            {step < 2 ? t("booking.continue") : status === "sending" ? t("common.sending") : t("booking.submit")}
          </Button>
          {status === "error" && <p className="text-[13px] text-[#8a1c1c]">{t("common.formError")}</p>}
        </div>
      </form>

      {/* Summary */}
      <aside className="lg:sticky lg:top-24 lg:self-start" aria-label={t("booking.summary")}>
        <div className="bg-cream">
          {hotel && (
            <div className="relative aspect-[16/9]">
              <Image src={hotel.image} alt="" fill sizes="360px" quality={70} className="object-cover" />
            </div>
          )}
          <div className="p-7">
            <p className="eyebrow text-ink/60">{t("booking.summary")}</p>
            <dl className="mt-5 flex flex-col gap-3 text-[14px]">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">{t("bookingBar.property")}</dt>
                <dd className="text-right">{hotel?.name ?? t("booking.notSelected")}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">{t("booking.room")}</dt>
                <dd className="text-right">{selectedRoom ? pick(selectedRoom.name, locale) : t("booking.anyRoom")}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">{t("bookingBar.checkIn")} – {t("bookingBar.checkOut")}</dt>
                <dd className="text-right tabular-nums">{checkIn && checkOut ? `${checkIn} – ${checkOut}` : "—"}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">{t("bookingBar.guests")}</dt>
                <dd className="text-right">{t("common.guests", { count: adults + children })}</dd>
              </div>
            </dl>
            <div className="mt-6 border-t border-line pt-5">
              <p className="flex items-baseline justify-between">
                <span className="text-[14px]">{t("booking.estimate")}</span>
                <span className="text-[26px] tracking-[-0.02em] text-lime-ink">{nights > 0 && hotel ? formatPrice(estimate, locale) : "—"}</span>
              </p>
              {nights > 0 && (
                <p className="mt-1 text-right text-[12px] text-muted">
                  {t("booking.nights", { count: nights })} × {formatPrice(nightly, locale)}
                </p>
              )}
              <p className="mt-4 text-[12px] text-muted">{t("booking.estimateNote")}</p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
