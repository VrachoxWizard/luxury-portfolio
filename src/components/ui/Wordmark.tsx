import { cn } from "@/lib/cn";

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-display text-[22px] font-medium tracking-[-0.01em]", className)}>
      Adria Verde
    </span>
  );
}
