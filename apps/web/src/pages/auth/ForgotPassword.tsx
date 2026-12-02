import { forgotSchema } from "@app/shared";
import { useState } from "react";
import { Field } from "../../components/ui/Field";
import { Shell } from "../../features/auth/components/AuthShell";
import { useForm } from "../../hooks/useForm";
import { authService } from "../../services/auth.service";

export function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const form = useForm({ email: "" }, forgotSchema, async (data) => {
    await authService.forgotPassword(data);
    setSent(true);
  });
  return (
    <Shell title="Forgot password" heading="Forgot your password?" intro={sent ? undefined : "Enter your email and we will send a reset link."}>
      {sent ? (
        <p role="status">If this email is registered, we have sent a reset link. It works once and expires in 30 minutes. Check your spam folder too.</p>
      ) : (
        <form onSubmit={form.submit} noValidate className="space-y-4">
          <Field label="Email" type="email" autoComplete="email" {...form.bind("email")} />
          {form.message && <p role="alert" className="text-danger">{form.message}</p>}
          <button className="btn btn-primary w-full" disabled={form.busy}>Send reset link</button>
        </form>
      )}
    </Shell>
  );
}
