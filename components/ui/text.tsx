"use client";

import { createContext, useContext } from "react";
import { site } from "@/lib/site";
import { texts } from "@/lib/ui-text";

type Lang = keyof typeof texts;
const Context = createContext<Lang>(site.lang);

/** Sites in several languages wrap their pages in it. Without it the language is site.lang. */
export function TextProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <Context value={lang}>{children}</Context>;
}

/** Interface words (close, undo, menu) in the language of the page. */
export const useT = () => texts[useContext(Context)];
