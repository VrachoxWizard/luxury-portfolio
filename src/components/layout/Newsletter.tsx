"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { EMAIL_RE, useInquiry } from "@/lib/inquiry";

export function Newsletter() {
  const t = useTranslations();
  const { status, submit } = useInquiry("newsletter");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      setError(t("common.invalidEmail"));
      return;
    }
    setError(null);
    await submit({ email });
  }

  if (status === "success") {
    return <p className="max-w-56 text-[13px] text-lime-ink" role="status">{t("footer.newsletterThanks")}</p>;
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex w-full max-w-64 flex-col gap-3">
      <label htmlFor="newsletter-email" className="sr-only">
        {t("footer.newsletterLabel")}
      </label>
      <input
        id="newsletter-email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t("footer.newsletterPlaceholder")}
        aria-invalid={!!error}
        aria-describedby={error ? "newsletter-error" : undefined}
        className="field text-ink"
      />
      {error && (
        <p id="newsletter-error" className="text-[12px] text-red-700">
          {error}
        </p>
      )}
      {status === "error" && <p className="text-[12px] text-red-700">{t("common.formError")}</p>}
      <Button type="submit" disabled={status === "sending"} className="self-start">
        {status === "sending" ? t("common.sending") : t("footer.subscribe")}
      </Button>
    </form>
  );
}
