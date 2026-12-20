import Image, { type StaticImageData } from "next/image";
import NextLink from "next/link";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import type { Link } from "@/lib/site";
import { tidy } from "@/lib/typography";

/* Content of a Section. Each takes plain data, so a page is written as a list of facts. */

const columns = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" };

/** Short facts in columns. `icon` is a lucide element: <Truck />. */
export function Features({
  items,
  cols = 3,
}: {
  items: { title: string; text: string; icon?: React.ReactNode }[];
  cols?: 2 | 3 | 4;
}) {
  return (
    <ul className={cn("grid gap-x-10 gap-y-10", columns[cols])}>
      {items.map((item) => (
        <li key={item.title} className="grid content-start gap-2">
          {item.icon && <span className="mb-2 text-accent [&_svg]:size-6">{item.icon}</span>}
          <h3 className="text-lg font-semibold">{item.title}</h3>
          <p className="text-muted">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** A ruled list: services, schedule, specifications, price list, vacancies. With `href` the row is a link. */
export function Rows({ items }: { items: { title: string; text?: string; value?: string; href?: string }[] }) {
  return (
    <ul className="border-t border-line">
      {items.map((item) => {
        const body = (
          <>
            <h3 className="min-w-0 text-lg font-semibold md:text-xl">{item.title}</h3>
            {item.text && <p className="col-span-full row-start-2 max-w-[60ch] text-muted">{item.text}</p>}
            <span className="flex items-center gap-3 text-lg tabular-nums">
              {item.value}
              {item.href && <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
            </span>
          </>
        );
        const look = "grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1.5 py-6";
        return (
          <li key={item.title} className="border-b border-line">
            {item.href ? (
              <NextLink href={item.href} className={cn(look, "group transition-colors hover:text-accent")}>
                {body}
              </NextLink>
            ) : (
              <div className={look}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Only for a real sequence, the numbers mean order. */
export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-x-10 gap-y-10 md:auto-cols-fr md:grid-flow-col">
      {items.map((item, index) => (
        <li key={item.title} className="grid content-start gap-2 border-t border-ink pt-5">
          <span className="display text-title tabular-nums">{index + 1}</span>
          <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
          <p className="text-muted">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Real figures only: never invent them. */
export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-8 gap-y-10 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col-reverse justify-end gap-2">
          <dt className="text-muted">{item.label}</dt>
          <dd className="display text-hero tabular-nums">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Real people only: never invent a quote. */
export function Quote({ text, author, role }: { text: string; author: string; role?: string }) {
  return (
    <figure className="grid max-w-4xl gap-8">
      <blockquote className="display text-title leading-tight">{tidy(text)}</blockquote>
      <figcaption>
        <span className="font-semibold">{author}</span>
        {role && <span className="text-muted">, {role}</span>}
      </figcaption>
    </figure>
  );
}

type Plan = { name: string; price: string; per?: string; text?: string; points: string[]; action: Link; main?: boolean };

export function Pricing({ plans }: { plans: Plan[] }) {
  return (
    <ul className="grid gap-5 lg:auto-cols-fr lg:grid-flow-col">
      {plans.map((plan) => (
        <li
          key={plan.name}
          className={cn("flex flex-col gap-6 rounded-panel border p-7", plan.main ? "border-accent" : "border-line")}
        >
          <div className="grid gap-2">
            <h3 className="text-lg font-semibold">{plan.name}</h3>
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="display text-title tabular-nums">{plan.price}</span>
              {plan.per && <span className="text-muted">{plan.per}</span>}
            </p>
            {plan.text && <p className="text-muted">{plan.text}</p>}
          </div>
          <ul className="mb-auto grid gap-2.5">
            {plan.points.map((point) => (
              <li key={point} className="flex gap-3">
                <Check className="mt-0.5 size-5 shrink-0 text-accent" />
                {point}
              </li>
            ))}
          </ul>
          <Button href={plan.action.href} variant={plan.main ? "primary" : "secondary"}>
            {plan.action.label}
          </Button>
        </li>
      ))}
    </ul>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.q} className="group border-b border-line">
          <summary className="flex list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {item.q}
            <Plus className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-45" />
          </summary>
          <p className="max-w-[65ch] pb-6 text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

type Card = { title: string; text?: string; href: string; image?: StaticImageData | string; alt?: string; meta?: string };

/** Works, articles, products. Images: import them from the project, so the size is known. */
export function Cards({ items, cols = 3, ratio = "4 / 3" }: { items: Card[]; cols?: 2 | 3 | 4; ratio?: string }) {
  return (
    <ul className={cn("grid gap-x-6 gap-y-12", columns[cols])}>
      {items.map((item) => (
        <li key={item.href} className="group relative grid content-start gap-4">
          {item.image && (
            <div className="relative overflow-hidden rounded-panel bg-surface" style={{ aspectRatio: ratio }}>
              <Image
                src={item.image}
                alt={item.alt ?? ""}
                fill
                sizes={`(min-width: 1024px) ${Math.round(100 / cols)}vw, (min-width: 640px) 50vw, 100vw`}
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-102"
              />
            </div>
          )}
          <div className={cn("grid gap-1.5", !item.image && "border-t border-ink pt-5")}>
            <h3 className="text-lg font-semibold">
              <NextLink href={item.href} className="after:absolute after:inset-0 group-hover:underline">
                {item.title}
              </NextLink>
            </h3>
            {item.text && <p className="text-muted">{item.text}</p>}
            {item.meta && <p className="text-muted tabular-nums">{item.meta}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Closing call to action: the last Section of a page, usually with tone="invert". */
export function Cta({ title, text, actions }: { title: string; text?: string; actions: Link[] }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
      <div className="grid gap-4">
        <h2 className="display max-w-[18ch] text-hero">{tidy(title)}</h2>
        {text && <p className="max-w-[50ch] text-lg text-muted">{text}</p>}
      </div>
      <div className="flex flex-wrap gap-3 max-sm:*:flex-1 lg:justify-end">
        {actions.map((action, index) => (
          <Button key={action.href} href={action.href} size="lg" variant={index ? "secondary" : "primary"}>
            {action.label}
          </Button>
        ))}
      </div>
    </div>
  );
}

/** Long text: articles, legal pages, case descriptions. Put plain h2, p, ul, a inside. */
export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid max-w-[68ch] gap-5 text-lg [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-semibold [&_h3]:mt-4 [&_h3]:text-xl [&_h3]:font-semibold [&_img]:rounded-panel [&_li]:ml-5 [&_ol]:grid [&_ol]:list-decimal [&_ol]:gap-2 [&_ul]:grid [&_ul]:list-disc [&_ul]:gap-2">
      {children}
    </div>
  );
}
