import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { img } from "@/data/images";
import { LinkButton } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";

export default async function NotFound() {
  const t = await getTranslations();

  return (
    <section className="relative isolate overflow-hidden bg-olive text-white">
      <Image src={img.beachSunrise} alt="" fill sizes="100vw" quality={70} className="-z-10 object-cover opacity-30" />
      <div className="container-site flex min-h-[70vh] flex-col justify-center py-24">
        <SectionLabel tone="light">404</SectionLabel>
        <h1 className="h-display mt-6 max-w-[16ch]">{t("notFound.title")}</h1>
        <p className="mt-6 max-w-md text-[15px] leading-[1.7] text-white/80">{t("notFound.text")}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <LinkButton href="/">{t("notFound.home")}</LinkButton>
          <LinkButton href="/hotels" variant="white">{t("nav.hotels")}</LinkButton>
          <LinkButton href="/booking" variant="white">{t("nav.booking")}</LinkButton>
        </div>
      </div>
    </section>
  );
}
