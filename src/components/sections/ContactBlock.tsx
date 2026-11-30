"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { hotels } from "@/data/hotels";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SelectField, TextArea, TextField } from "@/components/ui/Field";
import { EMAIL_RE, useInquiry } from "@/lib/inquiry";
import { cn } from "@/lib/cn";

const departments = ["reservations", "events", "spa", "shop", "press", "other"] as const;

type Props = {
  id?: string;
  defaultHotel?: string;
  defaultDepartment?: (typeof departments)[number] | "";
  defaultMessage?: string;
  className?: string;
  title?: string;
  text?: string;
};

export function ContactBlock({
  id = "contact",
  defaultHotel = "",
  defaultDepartment = "",
  defaultMessage = "",
  className,
  title,
  text,
}: Props) {
  const t = useTranslations();
  const { status, submit, reset } = useInquiry("contact");
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    department: defaultDepartment as string,
    hotel: defaultHotel,
    message: defaultMessage,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!values.name.trim()) next.name = t("common.required");
    if (!EMAIL_RE.test(values.email)) next.email = t("common.invalidEmail");
    if (!values.message.trim()) next.message = t("common.required");
    setErrors(next);
    if (Object.keys(next).length) return;
    await submit(values);
  }

  const fid = (k: string) => `${id}-${k}`;

  return (
    <section id={id} className={cn("scroll-mt-24 bg-white py-20 sm:py-24", className)}>
      <div className="container-site">
        <div className="grain relative grid gap-12 bg-lime px-6 py-12 text-olive sm:px-11 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionLabel tone="dark">{t("contactBlock.label")}</SectionLabel>
            <h2 className="mt-7 text-[34px] leading-[1.08] tracking-[-0.025em] sm:text-[42px]">
              {title ?? t("contactBlock.title")}
            </h2>
            <p className="mt-6 max-w-sm text-[14px] leading-[1.7] text-olive/85">{text ?? t("contactBlock.text")}</p>
          </div>

          {status === "success" ? (
            <div role="status" className="flex flex-col items-start justify-center gap-6 text-[18px] leading-[1.5]">
              <p>{t("contactBlock.success", { name: values.name.split(" ")[0] })}</p>
              <Button variant="white" onClick={reset}>
                {t("common.back")}
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-3">
              <TextField id={fid("name")} label={t("contactBlock.name")} autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
              <TextField id={fid("email")} type="email" label={t("contactBlock.email")} autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} />
              <TextField id={fid("phone")} type="tel" label={t("contactBlock.phone")} autoComplete="tel" value={values.phone} onChange={set("phone")} />
              <TextField
                id={fid("date")}
                type="date"
                label={t("contactBlock.date")}
                hideLabel={false}
                value={values.date}
                onChange={set("date")}
              />
              <SelectField
                id={fid("department")}
                label={t("contactBlock.department")}
                hideLabel={false}
                placeholder={t("contactBlock.department")}
                value={values.department}
                onChange={set("department")}
                options={departments.map((d) => ({ value: d, label: t(`contactBlock.departments.${d}`) }))}
              />
              <SelectField
                id={fid("hotel")}
                label={t("contactBlock.hotel")}
                hideLabel={false}
                placeholder={t("contactBlock.hotel")}
                value={values.hotel}
                onChange={set("hotel")}
                options={hotels.map((h) => ({ value: h.slug, label: h.name }))}
              />
              <TextArea
                id={fid("message")}
                label={t("contactBlock.message")}
                className="sm:col-span-3"
                value={values.message}
                onChange={set("message")}
                error={errors.message}
              />
              <div className="mt-4 flex flex-wrap items-center gap-4 sm:col-span-3">
                <Button type="submit" variant="white" disabled={status === "sending"}>
                  {status === "sending" ? t("common.sending") : t("contactBlock.submit")}
                </Button>
                {status === "error" && <p className="text-[13px] font-medium">{t("common.formError")}</p>}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
