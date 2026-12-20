import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// The custom sizes must be declared, otherwise text-hero and text-muted are taken for the same property.
const merge = extendTailwindMerge({
  extend: { classGroups: { "font-size": [{ text: ["title", "hero", "statement"] }] } },
});

export const cn = (...inputs: ClassValue[]) => merge(clsx(inputs));
