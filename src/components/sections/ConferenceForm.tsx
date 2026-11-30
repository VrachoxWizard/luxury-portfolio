"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { hotels } from "@/data/hotels";
import { Button } from "@/components/ui/Button";
import { SelectField, TextArea, TextField } from "@/components/ui/Field";
import { EMAIL_RE, useInquiry } from "@/lib/inquiry";

export function ConferenceForm() {
  const t = useTranslations();
  const { status, submit, reset } = useInquiry("conference");
  const [v, setV] = useState({ name: "", company: "", email: "", attendees: "", dates: "", hotel: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setV((s) => ({ ...s, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!v.name.trim()) next.name = t("common.required");
    if (!EMAIL_RE.test(v.email)) next.email = t("common.invalidEmail");
    if (!v.attendees) next.attendees = t("common.required");
    setErrors(next);
    if (Object.keys(next).length) return;
    await submit(v);
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-6 bg-white p-8 text-[18px]">
        <p>{t("contactBlock.success", { name: v.name.split(" ")[0] })}</p>
        <Button variant="outline" onClick={reset}>
          {t("common.back")}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-4 bg-white p-6 sm:grid-cols-2 sm:p-10">
      <TextField id="c-name" label={t("contactBlock.name")} autoComplete="name" value={v.name} onChange={set("name")} error={errors.name} />
      <TextField id="c-company" label={t("conferences.company")} autoComplete="organization" value={v.company} onChange={set("company")} />
      <TextField id="c-email" type="email" label={t("contactBlock.email")} autoComplete="email" value={v.email} onChange={set("email")} error={errors.email} />
      <TextField id="c-attendees" type="number" min={1} max={500} label={t("conferences.attendees")} value={v.attendees} onChange={set("attendees")} error={errors.attendees} />
      <TextField id="c-dates" label={t("conferences.dates")} value={v.dates} onChange={set("dates")} />
      <SelectField
        id="c-hotel"
        label={t("contactBlock.hotel")}
        placeholder={t("contactBlock.hotel")}
        value={v.hotel}
        onChange={set("hotel")}
        options={hotels.map((h) => ({ value: h.slug, label: h.name }))}
      />
      <TextArea id="c-message" label={t("contactBlock.message")} className="sm:col-span-2" value={v.message} onChange={set("message")} />
      <div className="mt-4 flex flex-wrap items-center gap-4 sm:col-span-2">
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? t("common.sending") : t("conferences.submit")}
        </Button>
        {status === "error" && <p className="text-[13px] text-[#8a1c1c]">{t("common.formError")}</p>}
      </div>
    </form>
  );
}
