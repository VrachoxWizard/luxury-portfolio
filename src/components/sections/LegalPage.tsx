import { getTranslations } from "next-intl/server";
import { SectionLabel } from "@/components/ui/SectionLabel";

export async function LegalPage({ doc }: { doc: "terms" | "privacy" }) {
  const t = await getTranslations("legal");
  const sections = t.raw(`${doc}.sections`) as { id: string; title: string; text: string }[];

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-site grid gap-12 lg:grid-cols-[260px_1fr] lg:gap-20">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav aria-label={t("contents")}>
            <p className="eyebrow text-ink/60">{t("contents")}</p>
            <ol className="mt-5 flex flex-col gap-2.5 border-l border-line">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="-ml-px block border-l border-transparent py-0.5 pl-4 text-[14px] text-ink/70 hover:border-lime hover:text-ink">
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
        <div className="max-w-2xl">
          <SectionLabel>{t("updated")}</SectionLabel>
          <h1 className="h-display mt-5">{t(`${doc}.title`)}</h1>
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="mt-12 scroll-mt-24 border-t border-line pt-8">
              <h2 className="text-[22px] tracking-[-0.015em]">
                <span className="mr-3 text-lime-ink">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.8] text-ink/80">{s.text}</p>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
