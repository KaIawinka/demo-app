import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import type { Link } from "@/lib/site";
import { tidy } from "@/lib/typography";

type Props = {
  title: string;
  lead?: string;
  /** First one is the main button. */
  actions?: Link[];
  /** One plain line under the buttons: price, place, opening hours. */
  note?: string;
  /** split: text and media side by side. statement: huge heading, media below. center: short, for tools. */
  variant?: "split" | "statement" | "center";
  media?: React.ReactNode;
};

export function Hero({ title, lead, actions = [], note, variant = "split", media }: Props) {
  const text = (
    <>
      {lead && <p className="max-w-[48ch] text-lg text-muted md:text-xl">{tidy(lead)}</p>}
      {actions.length > 0 && (
        <div className={cn("flex w-full flex-wrap gap-3 max-sm:*:flex-1", variant === "center" && "justify-center")}>
          {actions.map((action, index) => (
            <Button key={action.href} href={action.href} size="lg" variant={index ? "secondary" : "primary"}>
              {action.label}
            </Button>
          ))}
        </div>
      )}
      {note && <p className="text-muted">{note}</p>}
    </>
  );

  if (variant === "statement")
    return (
      <section className="wrap grid gap-10 pt-[clamp(3.5rem,9vw,8rem)] pb-[clamp(3rem,6vw,5rem)]">
        <h1 className="display text-statement">{tidy(title)}</h1>
        <div className="grid justify-items-start gap-7 md:ml-auto md:w-1/2">{text}</div>
        {media && <div className="mt-4">{media}</div>}
      </section>
    );

  if (variant === "center")
    return (
      <section className="wrap grid justify-items-center gap-7 pt-[clamp(4rem,10vw,8rem)] pb-[clamp(3rem,6vw,5rem)] text-center">
        <h1 className="display max-w-[16ch] text-hero">{tidy(title)}</h1>
        {text}
        {media && <div className="mt-8 w-full text-left">{media}</div>}
      </section>
    );

  return (
    <section
      className={cn(
        "wrap grid items-center gap-12 py-[clamp(3.5rem,8vw,7rem)]",
        media && "lg:grid-cols-[1.1fr_1fr] lg:gap-16",
      )}
    >
      <div className="grid justify-items-start gap-7">
        <h1 className="display max-w-[15ch] text-hero">{tidy(title)}</h1>
        {text}
      </div>
      {media && <div className="min-w-0">{media}</div>}
    </section>
  );
}
