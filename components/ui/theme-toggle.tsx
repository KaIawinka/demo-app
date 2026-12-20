"use client";

import { Moon, Sun } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { useT } from "@/components/ui/text";

export function ThemeToggle() {
  const t = useT();
  function toggle() {
    const root = document.documentElement;
    const dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {}
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t.theme}
      className={buttonClass({ variant: "quiet", size: "icon" })}
    >
      <Moon className="size-5 dark:hidden" />
      <Sun className="hidden size-5 dark:block" />
    </button>
  );
}
