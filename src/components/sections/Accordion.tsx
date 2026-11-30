"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

type Item = { title: React.ReactNode; meta?: React.ReactNode; content: React.ReactNode };

export function Accordion({ items, defaultOpen = -1 }: { items: Item[]; defaultOpen?: number }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <ul className="border-t border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={i} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`${id}-h-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-p-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center gap-6 py-6 text-left"
              >
                <span className="flex-1 text-[18px] leading-[1.35] tracking-[-0.01em] sm:text-[20px]">{item.title}</span>
                {item.meta && <span className="hidden text-[12px] text-muted sm:block">{item.meta}</span>}
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center transition-colors duration-300",
                    isOpen ? "bg-lime" : "bg-cream",
                  )}
                >
                  <Plus aria-hidden className={cn("size-4 transition-transform duration-300", isOpen && "rotate-45")} />
                </span>
              </button>
            </h3>
            <div
              id={`${id}-p-${i}`}
              role="region"
              aria-labelledby={`${id}-h-${i}`}
              className={cn(
                "grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-soft)]",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <div className="pb-7 pr-14">{item.content}</div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
