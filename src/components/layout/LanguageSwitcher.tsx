"use client";

import { useTransition } from "react";
import { useParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";

export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const params = useParams();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchTo(next: Locale) {
    if (next === locale) return;
    startTransition(() => {
      router.replace(
        // @ts-expect-error -- params always match the current pathname
        { pathname, params },
        { locale: next, scroll: false },
      );
    });
  }

  return (
    <div
      role="group"
      aria-label={t("language")}
      className={cn("flex items-center text-[11px] font-medium tracking-[0.12em]", isPending && "opacity-60", className)}
    >
      {routing.locales.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span aria-hidden className="mx-1.5 text-ink/30">/</span>}
          <button
            type="button"
            lang={l}
            onClick={() => switchTo(l)}
            aria-current={l === locale ? "true" : undefined}
            className={cn(
              "uppercase transition-colors",
              l === locale ? "text-ink" : "text-ink/45 hover:text-ink",
            )}
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  );
}
