export type Link = { label: string; href: string };

/** The main address of the project, set by Vercel itself. */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Верстак",
  description: "Учёт заказов столярной мастерской",
  lang: "ru" as "ru" | "ky" | "en",
  url: process.env.SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000"),
  nav: [] as Link[],
  action: undefined as Link | undefined,
};
