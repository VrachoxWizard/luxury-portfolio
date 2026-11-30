import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Product } from "@/data/products";
import { formatPrice, pick } from "@/lib/i18n-utils";

export function ProductCard({ product }: { product: Product }) {
  const locale = useLocale();
  const t = useTranslations();
  const href = { pathname: "/shop/[slug]" as const, params: { slug: product.slug } };

  return (
    <article className="group">
      <Link href={href} className="block">
        <div className="relative aspect-[4/4.2] overflow-hidden bg-cream">
          <Image
            src={product.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
            quality={70}
            className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.05]"
          />
          <span className="absolute left-3.5 top-3.5 bg-white px-2.5 py-1 text-[11px] text-lime-ink">
            {t(`categories.${product.category}`)}
          </span>
        </div>
        <div className="flex items-start justify-between gap-4 px-3.5 pt-4">
          <h3 className="max-w-[70%] text-[15px] leading-[1.35] tracking-[-0.01em] group-hover:text-lime-ink">
            {pick(product.name, locale)}
          </h3>
          <p className="shrink-0 text-[15px] text-lime-ink">
            {product.priceFrom && <span className="mr-1 text-[12px]">{t("common.from")}</span>}
            {formatPrice(product.price, locale)}
          </p>
        </div>
      </Link>
    </article>
  );
}
