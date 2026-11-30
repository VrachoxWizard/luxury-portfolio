"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { cn } from "@/lib/cn";

export type GalleryImage = { src: string; tag: string; caption: string };

export function GalleryGrid({ images, filters }: { images: GalleryImage[]; filters: { key: string; label: string }[] }) {
  const t = useTranslations();
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = images.filter((i) => filter === "all" || i.tag === filter);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : (o + d + visible.length) % visible.length)),
    [visible.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open !== null && !dialog.open) dialog.showModal();
    if (open === null && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const current = open !== null ? visible[open] : null;

  return (
    <>
      <div role="group" aria-label={t("gallery.label")} className="mb-10 flex flex-wrap gap-1.5">
        {[{ key: "all", label: t("gallery.all") }, ...filters].map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={filter === f.key}
            onClick={() => setFilter(f.key)}
            className={cn(
              "border px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.1em] transition-colors",
              filter === f.key ? "border-lime bg-lime text-ink" : "border-line text-ink/75 hover:border-ink/40",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ul className="columns-1 gap-2 sm:columns-2 lg:columns-3">
        {visible.map((img, i) => (
          <li key={img.src + i} className="mb-2 break-inside-avoid">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={t("common.openImage", { n: i + 1 }) + ": " + img.caption}
              className="group relative block w-full overflow-hidden"
            >
              <Image
                src={img.src}
                alt=""
                width={800}
                height={i % 3 === 0 ? 1000 : i % 3 === 1 ? 600 : 800}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                quality={70}
                className={cn(
                  "w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.04]",
                  i % 3 === 0 ? "aspect-[4/5]" : i % 3 === 1 ? "aspect-[4/3]" : "aspect-square",
                )}
              />
              <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/60 to-transparent p-4 text-left text-[13px] text-white transition-transform duration-300 group-hover:translate-y-0">
                {img.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-auto h-dvh max-h-none w-dvw max-w-none bg-ink/95 p-0 text-white backdrop:bg-black/80"
        aria-label={current?.caption}
      >
        {current && (
          <div className="relative flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-14">
            <div className="relative h-full w-full">
              <Image src={current.src} alt={current.caption} fill sizes="100vw" quality={80} className="object-contain" />
            </div>
            <p className="text-[14px] text-white/80">
              {current.caption} · {(open ?? 0) + 1}/{visible.length}
            </p>
            <button type="button" onClick={close} aria-label={t("common.close")} className="absolute right-4 top-4 grid size-11 place-items-center bg-white/10 hover:bg-lime hover:text-ink">
              <X aria-hidden className="size-5" />
            </button>
            <button type="button" onClick={() => step(-1)} aria-label={t("common.previous")} className="absolute left-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center bg-white/10 hover:bg-lime hover:text-ink">
              <ArrowLeft aria-hidden className="size-5" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label={t("common.next")} className="absolute right-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center bg-white/10 hover:bg-lime hover:text-ink">
              <ArrowRight aria-hidden className="size-5" />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
