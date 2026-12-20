"use client";

import { useActionState } from "react";
import { sendContact } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/field";
import { useT } from "@/components/ui/text";

/** Delivers to CONTACT_WEBHOOK_URL (see .env.example and app/actions.ts). */
export function ContactForm({ submit, messageLabel }: { submit?: string; messageLabel?: string }) {
  const t = useT();
  const [state, action, pending] = useActionState(sendContact, { status: "idle" });

  if (state.status === "sent")
    return (
      <p role="status" className="rounded-panel border border-line p-7 text-lg">
        {t.sent}
      </p>
    );

  return (
    <form action={action} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Input label={t.name} name="name" autoComplete="name" defaultValue={state.values?.name} error={state.errors?.name} />
        <Input
          label={t.email}
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={state.values?.email}
          error={state.errors?.email}
        />
      </div>
      <Textarea label={messageLabel ?? t.message} name="message" defaultValue={state.values?.message} error={state.errors?.message} />
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? t.sending : (submit ?? t.send)}
        </Button>
        {state.status === "failed" && (
          <p role="alert" className="text-danger">
            {t.sendFailed}
          </p>
        )}
      </div>
    </form>
  );
}
