import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/cn";

type Props = {
  label: string;
  title: string;
  intro?: string;
  image?: string;
  variant?: "image" | "split" | "dark" | "minimal";
  children?: React.ReactNode;
};

/**
 * Page header used across inner pages. Four variants keep the shared visual language
 * (lime label, grotesk headline, cream/olive surfaces) while giving each page its own feel.
 */
export function PageHero({ label, title, intro, image, variant = "image", children }: Props) {
  if (variant === "image" && image) {
    return (
      <section className="relative sm:px-2.5">
        <div className="relative flex min-h-[460px] items-end overflow-hidden bg-olive sm:min-h-[540px] lg:h-[min(70vh,640px)]">
          <Image src={image} alt="" fill priority sizes="100vw" quality={80} className="object-cover" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
          <div className="container-site relative pb-12 text-white sm:pb-16">
            <SectionLabel tone="light">{label}</SectionLabel>
            <h1 className="h-display mt-5 max-w-[18ch]">{title}</h1>
            {intro && <p className="mt-5 max-w-xl text-[15px] leading-[1.7] text-white/85">{intro}</p>}
            {children}
          </div>
        </div>
      </section>
    );
  }

  if (variant === "split" && image) {
    return (
      <section className="bg-cream">
        <div className="container-site grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <SectionLabel>{label}</SectionLabel>
            <h1 className="h-display mt-6 max-w-[16ch]">{title}</h1>
            {intro && <p className="body-copy mt-6 max-w-lg text-[15px]">{intro}</p>}
            {children}
          </div>
          <div className="relative aspect-[5/4] w-full overflow-hidden">
            <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 50vw, 100vw" quality={80} className="object-cover" />
          </div>
        </div>
      </section>
    );
  }

  const dark = variant === "dark";
  return (
    <section className={cn(dark ? "bg-olive text-white" : "bg-cream")}>
      <div className="container-site py-16 sm:py-24">
        <SectionLabel tone={dark ? "light" : "default"}>{label}</SectionLabel>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <h1 className="h-display max-w-[18ch]">{title}</h1>
          {intro && (
            <p className={cn("max-w-md text-[15px] leading-[1.7]", dark ? "text-white/75" : "text-muted")}>{intro}</p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
