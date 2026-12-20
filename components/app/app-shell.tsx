"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

export type AppLink = { label: string; href: string; icon: React.ReactNode };

type ShellProps = { links: AppLink[]; home?: string; /** Below the links: sign out. */ footer?: React.ReactNode; children: React.ReactNode };

/** Frame of a web app: side navigation on a desktop, bottom bar on a phone (it scrolls when there are many links). */
export function AppShell({ links, home = "/", footer, children }: ShellProps) {
  const path = usePathname();
  const active = (href: string) => path === href || (href !== home && path.startsWith(`${href}/`));

  return (
    <div data-app className="flex flex-1 flex-col md:grid md:grid-cols-[15rem_1fr]">
      <aside className="flex items-center gap-1 border-b border-line px-5 py-2 md:sticky md:top-0 md:h-dvh md:flex-col md:items-stretch md:border-r md:border-b-0 md:bg-surface md:p-4">
        <Link href={home} className="mr-auto flex h-11 items-center text-lg font-semibold tracking-tight md:mr-0 md:px-3">
          {site.name}
        </Link>
        <nav className="fixed inset-x-0 bottom-0 z-30 flex overflow-x-auto border-t border-line bg-bg pb-[env(safe-area-inset-bottom)] md:static md:mt-4 md:grid md:gap-1 md:border-0 md:bg-transparent md:pb-0">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active(link.href) ? "page" : undefined}
              className={cn(
                "flex min-w-19 flex-1 flex-col items-center justify-center gap-1 py-2.5 text-sm text-muted transition-colors hover:text-ink md:h-11 md:flex-none md:flex-row md:justify-start md:gap-3 md:rounded-control md:px-3 md:text-base [&_svg]:size-5",
                active(link.href) && "text-ink md:bg-bg md:font-medium",
              )}
            >
              {link.icon}
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex md:mt-auto">
          <ThemeToggle />
          {footer}
        </div>
      </aside>
      <main id="main" className="min-w-0 px-5 pt-7 pb-28 md:px-10 md:py-10">
        <div className="mx-auto grid max-w-5xl gap-8">{children}</div>
      </main>
    </div>
  );
}

export function PageHeader({ title, text, children }: { title: string; text?: string; children?: React.ReactNode }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="grid gap-1">
        <h1 className="display text-3xl">{title}</h1>
        {text && <p className="text-muted">{text}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </header>
  );
}

/** What a list shows when there is nothing in it: say what belongs here and offer the next step. */
export function Empty({ title, text, children }: { title: string; text?: string; children?: React.ReactNode }) {
  return (
    <div className="grid justify-items-center gap-3 rounded-panel border border-line px-6 py-16 text-center">
      <h2 className="text-lg font-semibold">{title}</h2>
      {text && <p className="max-w-[44ch] text-muted">{text}</p>}
      {children && <div className="mt-2">{children}</div>}
    </div>
  );
}
