import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Common = { label: string; error?: string | null; className?: string; hideLabel?: boolean };

function ErrorText({ id, error }: { id: string; error?: string | null }) {
  if (!error) return null;
  return (
    <p id={id} className="mt-1.5 text-[12px] font-medium text-[#8a1c1c]">
      {error}
    </p>
  );
}

export function TextField({ label, error, className, hideLabel = true, id, ...props }: Common & ComponentProps<"input">) {
  const errId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className={hideLabel ? "sr-only" : "eyebrow mb-1 block opacity-70"}>
        {label}
      </label>
      <input
        id={id}
        placeholder={hideLabel ? label : undefined}
        aria-invalid={!!error}
        aria-describedby={error ? errId : undefined}
        {...props}
        className="field"
      />
      <ErrorText id={errId} error={error} />
    </div>
  );
}

export function TextArea({ label, error, className, hideLabel = true, id, ...props }: Common & ComponentProps<"textarea">) {
  const errId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className={hideLabel ? "sr-only" : "eyebrow mb-1 block opacity-70"}>
        {label}
      </label>
      <textarea
        id={id}
        rows={3}
        placeholder={hideLabel ? label : undefined}
        aria-invalid={!!error}
        aria-describedby={error ? errId : undefined}
        {...props}
        className="field resize-none"
      />
      <ErrorText id={errId} error={error} />
    </div>
  );
}

export function SelectField({
  label,
  error,
  className,
  hideLabel = true,
  id,
  options,
  placeholder,
  ...props
}: Common &
  ComponentProps<"select"> & { options: { value: string; label: string }[]; placeholder?: string }) {
  const errId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className={hideLabel ? "sr-only" : "eyebrow mb-1 block opacity-70"}>
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          aria-invalid={!!error}
          aria-describedby={error ? errId : undefined}
          {...props}
          className={cn("field cursor-pointer appearance-none pr-6 [&>option]:text-ink")}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-0 top-1/2 size-3.5 -translate-y-1/2 opacity-70" />
      </div>
      <ErrorText id={errId} error={error} />
    </div>
  );
}
