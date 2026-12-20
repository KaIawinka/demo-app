import { cn } from "@/lib/cn";

const tones = {
  neutral: "border-line text-muted",
  accent: "border-accent text-accent",
  danger: "border-danger text-danger",
};

export function Badge({ tone = "neutral", children }: { tone?: keyof typeof tones; children: React.ReactNode }) {
  return (
    <span
      className={cn("inline-flex h-6 items-center rounded-control border px-2 text-sm whitespace-nowrap", tones[tone])}
    >
      {children}
    </span>
  );
}
