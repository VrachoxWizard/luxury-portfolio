import type { ComponentProps } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

type Variant = "lime" | "white" | "outline" | "dark" | "ghost";

const base =
  "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap px-5 py-3 text-[11px] font-medium uppercase leading-none tracking-[0.12em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  lime: "bg-lime text-ink hover:bg-lime-dark",
  white: "bg-white text-ink hover:bg-cream",
  outline: "border border-ink/80 text-ink hover:bg-ink hover:text-white",
  dark: "bg-olive text-white hover:bg-ink",
  ghost: "px-0 py-1 text-ink underline-offset-8 hover:underline",
};

export function buttonClass(variant: Variant = "lime", className?: string) {
  return cn(base, variants[variant], className);
}

function Arrow() {
  return (
    <ArrowRight
      aria-hidden
      className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
      strokeWidth={1.75}
    />
  );
}

type LinkButtonProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  arrow?: boolean;
};

export function LinkButton({
  variant = "lime",
  arrow = true,
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link {...props} className={buttonClass(variant, className)}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & {
  variant?: Variant;
  arrow?: boolean;
};

export function Button({
  variant = "lime",
  arrow = true,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button type={type} {...props} className={buttonClass(variant, className)}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
