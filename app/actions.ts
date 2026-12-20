"use server";

import { t } from "@/lib/ui-text";

export type ContactState = {
  status: "idle" | "sent" | "failed" | "invalid";
  errors?: { name?: string; email?: string; message?: string };
  values?: { name: string; email: string; message: string };
};

export async function sendContact(_: ContactState, form: FormData): Promise<ContactState> {
  // Hidden field: people leave it empty, bots fill it in.
  if (form.get("company")) return { status: "sent" };

  const read = (key: string) => String(form.get(key) ?? "").trim().slice(0, 5000);
  const values = { name: read("name"), email: read("email"), message: read("message") };
  const errors = {
    name: values.name ? undefined : t.needName,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) ? undefined : t.needEmail,
    message: values.message ? undefined : t.needMessage,
  };
  if (Object.values(errors).some(Boolean)) return { status: "invalid", errors, values };

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) {
    console.error("Contact form: CONTACT_WEBHOOK_URL is not set, the message was not delivered.");
    return { status: "failed", values };
  }
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(values),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`webhook answered ${response.status}`);
    return { status: "sent" };
  } catch (error) {
    console.error("Contact form:", error);
    return { status: "failed", values };
  }
}
