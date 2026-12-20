import { useId, type ComponentProps } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

const control =
  "w-full rounded-control border border-edge bg-bg px-3.5 text-base placeholder:text-muted aria-invalid:border-danger";

type Extra = { label: string; hint?: string; error?: string; hideLabel?: boolean };

function Wrap({ id, label, hint, error, hideLabel, children }: Extra & { id: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className={hideLabel ? "sr-only" : "font-medium"}>
        {label}
      </label>
      {children}
      {(error || hint) && (
        <p id={`${id}-note`} className={cn("text-sm", error ? "text-danger" : "text-muted")}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

const aria = (id: string, { hint, error }: Partial<Extra>) => ({
  id,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error || hint ? `${id}-note` : undefined,
});

export function Input({ label, hint, error, hideLabel, className, ...props }: Extra & ComponentProps<"input">) {
  const id = useId();
  return (
    <Wrap {...{ id, label, hint, error, hideLabel }}>
      <input {...props} {...aria(id, { hint, error })} className={cn(control, "h-11", className)} />
    </Wrap>
  );
}

export function Textarea({ label, hint, error, hideLabel, className, ...props }: Extra & ComponentProps<"textarea">) {
  const id = useId();
  return (
    <Wrap {...{ id, label, hint, error, hideLabel }}>
      <textarea rows={4} {...props} {...aria(id, { hint, error })} className={cn(control, "py-2.5", className)} />
    </Wrap>
  );
}

/** options: { value: "Label" } */
export function Select({
  label,
  hint,
  error,
  hideLabel,
  className,
  options,
  ...props
}: Extra & ComponentProps<"select"> & { options: Record<string, string> }) {
  const id = useId();
  return (
    <Wrap {...{ id, label, hint, error, hideLabel }}>
      <div className="relative">
        <select {...props} {...aria(id, { hint, error })} className={cn(control, "h-11 appearance-none pr-10", className)}>
          {Object.entries(options).map(([value, text]) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute top-3.5 right-3 size-4" />
      </div>
    </Wrap>
  );
}

export function Checkbox({ label, className, ...props }: { label: React.ReactNode } & ComponentProps<"input">) {
  return (
    <label className={cn("flex min-h-11 items-center gap-3", className)}>
      <input type="checkbox" {...props} className="size-5 shrink-0 accent-accent" />
      <span>{label}</span>
    </label>
  );
}
