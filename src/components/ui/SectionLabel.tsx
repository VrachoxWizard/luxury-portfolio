import { cn } from "@/lib/cn";

type Props = {
  children: React.ReactNode;
  tone?: "default" | "light" | "dark";
  className?: string;
};

export function SectionLabel({ children, tone = "default", className }: Props) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-[14px] leading-none",
        tone === "default" && "text-lime-ink",
        tone === "light" && "text-white",
        tone === "dark" && "text-olive",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "size-2 rounded-full",
          tone === "light" ? "bg-white" : tone === "dark" ? "bg-olive" : "bg-lime",
        )}
      />
      {children}
    </p>
  );
}
