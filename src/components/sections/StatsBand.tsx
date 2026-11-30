import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

type Props = { stats: { value: string; label: string }[]; tone?: "olive" | "lime" | "cream" };

export function StatsBand({ stats, tone = "olive" }: Props) {
  return (
    <section
      className={cn(
        tone === "olive" && "bg-olive text-white",
        tone === "lime" && "grain bg-lime text-olive",
        tone === "cream" && "bg-cream text-ink",
      )}
    >
      <dl
        className={cn(
          "container-site grid grid-cols-2 gap-y-10 py-14 sm:py-16",
          stats.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4",
        )}
      >
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 90}
            className={cn("flex flex-col gap-3 px-4 lg:px-8", i > 0 && "lg:border-l", tone === "olive" ? "border-white/15" : "border-current/20")}
          >
            <dt className="order-2 max-w-[22ch] text-[13px] leading-[1.5] opacity-75">{s.label}</dt>
            <dd className="order-1 text-[44px] leading-none tracking-[-0.03em] sm:text-[56px]">{s.value}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
