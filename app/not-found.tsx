import { Button } from "@/components/ui/button";
import { t } from "@/lib/ui-text";

export default function NotFound() {
  return (
    <main id="main" className="wrap grid flex-1 content-center justify-items-start gap-5 py-24">
      <h1 className="display text-hero">{t.notFound}</h1>
      <p className="text-lg text-muted">{t.notFoundText}</p>
      <Button href="/">{t.home}</Button>
    </main>
  );
}
