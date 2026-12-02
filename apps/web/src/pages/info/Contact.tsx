import { contactSchema } from "@app/shared";
import { useState } from "react";
import { Page } from "../../components/layout/Page";
import { Field } from "../../components/ui/Field";
import { Turnstile } from "../../components/ui/Turnstile";
import { useForm } from "../../hooks/useForm";
import { contactService } from "../../services/contact.service";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [token, setToken] = useState("");
  const form = useForm({ name: "", email: "", subject: "", message: "", website: "" }, contactSchema, async (data) => {
    await contactService.send(data);
    setSent(true);
  }, (v) => ({ ...v, turnstileToken: token || undefined }));
  return (
    <Page title="Contact" narrow>
      <h1>Talk to <em>us</em></h1>
      <p className="mt-3 text-muted">Questions, mistakes or ideas. We usually reply within a week.</p>
      {sent ? (
        <p role="status" className="glass mt-6 p-6">Thank you. Your message has reached us.</p>
      ) : (
        <form onSubmit={form.submit} noValidate className="glass mt-6 space-y-4 p-6">
          <Field label="Your name" autoComplete="name" {...form.bind("name")} />
          <Field label="Email" type="email" autoComplete="email" {...form.bind("email")} />
          <Field label="Subject" {...form.bind("subject")} />
          <label className="block space-y-1.5"><span className="font-semibold">Message</span><textarea className="field min-h-36" maxLength={3000} {...form.plain("message")} /></label>
          <div className="absolute -left-[9999px]" aria-hidden><input tabIndex={-1} autoComplete="off" {...form.plain("website")} /></div>
          <Turnstile onToken={setToken} />
          {form.message && <p role="alert" className="text-danger">{form.message}</p>}
          <button className="btn btn-primary" disabled={form.busy}>{form.busy ? "Sending…" : "Send message"}</button>
        </form>
      )}
    </Page>
  );
}
