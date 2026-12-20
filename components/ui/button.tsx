import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-accent text-on-accent hover:opacity-88",
  secondary: "border border-edge hover:bg-surface",
  quiet: "hover:bg-surface",
  danger: "border border-danger text-danger hover:bg-surface",
};

const sizes = {
  md: "h-11 px-5",
  lg: "h-13 px-7 text-lg",
  icon: "size-11",
};

type Look = { variant?: keyof typeof variants; size?: keyof typeof sizes };

export function buttonClass({ variant = "primary", size = "md" }: Look = {}, className?: string) {
  return cn(
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-control font-medium whitespace-nowrap transition duration-150 active:translate-y-px disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
}

type AsLink = Look & { href: string } & Omit<ComponentProps<typeof Link>, "href">;
type AsButton = Look & { href?: undefined } & ComponentProps<"button">;

/** With `href` it is a link, otherwise a button. */
export function Button({ variant, size, className, ...props }: AsLink | AsButton) {
  const look = buttonClass({ variant, size }, className);
  if (props.href !== undefined) return <Link {...props} className={look} />;
  return <button type="button" {...props} className={look} />;
}
