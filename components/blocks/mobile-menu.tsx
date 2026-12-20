"use client";

import Link from "next/link";
import { useRef } from "react";
import { Menu as MenuIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/components/ui/text";
import type { Link as NavLink } from "@/lib/site";

/** The browser's own <dialog>: it keeps focus inside and closes on Escape without a library on every page. */
export function MobileMenu({ nav, action }: { nav: NavLink[]; action?: NavLink }) {
  const t = useT();
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();
  return (
    <>
      <Button
        variant="quiet"
        size="icon"
        aria-label={t.menu}
        aria-haspopup="dialog"
        className="-mr-2.5 md:hidden"
        onClick={() => dialog.current?.showModal()}
      >
        <MenuIcon className="size-5" />
      </Button>
      <dialog
        ref={dialog}
        aria-label={t.menu}
        onClick={(event) => event.target === event.currentTarget && close()}
        className="m-0 ml-auto h-dvh max-h-none w-[min(22rem,88vw)] max-w-none translate-x-full bg-bg text-ink transition-[translate,display,overlay] transition-discrete duration-200 ease-out backdrop:bg-[rgb(0_0_0/0.5)] open:translate-x-0 starting:open:translate-x-full"
      >
        <div className="grid gap-4 p-6 pt-2.5">
          <Button variant="quiet" size="icon" aria-label={t.close} onClick={close} className="-mr-3.5 justify-self-end">
            <X className="size-5" />
          </Button>
          <nav className="grid">
            {nav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className="flex h-13 items-center border-b border-line text-lg"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          {action && (
            <Button href={action.href} onClick={close}>
              {action.label}
            </Button>
          )}
        </div>
      </dialog>
    </>
  );
}
