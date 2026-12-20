import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { MobileMenu } from "@/components/blocks/mobile-menu";
import { cn } from "@/lib/cn";
import { site, type Link as NavLink } from "@/lib/site";
import { tidy } from "@/lib/typography";

type HeaderProps = {
  /** Replaces the name. */
  logo?: React.ReactNode;
  nav?: NavLink[];
  action?: NavLink;
  home?: string;
  /** Extra controls before the theme switch, such as a language menu. */
  children?: React.ReactNode;
};

/** Sticky header. Name, links and the button come from lib/site.ts unless given. */
export function Header({ logo, nav = site.nav, action = site.action, home = "/", children }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg">
      <div className="wrap flex h-16 items-center gap-2">
        <Link href={home} className="mr-auto flex h-11 items-center text-lg font-semibold tracking-tight">
          {logo ?? site.name}
        </Link>
        <nav className="hidden items-center md:flex">
          {nav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex h-11 items-center px-3.5 text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        {children}
        <ThemeToggle />
        {action && (
          <Button href={action.href} className="hidden md:inline-flex">
            {action.label}
          </Button>
        )}
        {nav.length > 0 && <MobileMenu nav={nav} action={action} />}
      </div>
    </header>
  );
}

/** note: address, legal line. links: defaults to the header links. */
export function Footer({ note, links = site.nav }: { note?: React.ReactNode; links?: NavLink[] }) {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="wrap flex flex-col gap-x-10 gap-y-4 py-10 md:flex-row md:items-center">
        <p className="mr-auto text-muted">{note ?? site.name}</p>
        <nav className="-mx-3 flex flex-wrap md:mx-0">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="flex h-11 items-center px-3 hover:underline">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

type SectionProps = {
  id?: string;
  title?: string;
  lead?: string;
  /** surface: quiet panel colour. invert: the opposite palette, at most once per page. */
  tone?: "plain" | "surface" | "invert";
  /** side: heading in the left column, content in the right one. */
  layout?: "stack" | "side";
  className?: string;
  children?: React.ReactNode;
};

/** Every block below the hero sits in a Section. */
export function Section({ id, title, lead, tone = "plain", layout = "stack", className, children }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-[clamp(4rem,9vw,7.5rem)]",
        tone === "surface" && "bg-surface [--line:color-mix(in_oklab,var(--edge)_45%,var(--surface))]",
        tone === "invert" && "invert-palette",
        className,
      )}
    >
      <div className={cn("wrap grid gap-10 md:gap-14", layout === "side" && "lg:grid-cols-[1fr_1.7fr] lg:gap-20")}>
        {title && (
          <div className="grid content-start gap-4">
            <h2 className="display max-w-[22ch] text-title">{tidy(title)}</h2>
            {lead && <p className="max-w-[56ch] text-lg text-muted">{tidy(lead)}</p>}
          </div>
        )}
        {children && <div className="min-w-0">{children}</div>}
      </div>
    </section>
  );
}
