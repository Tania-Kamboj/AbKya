import { registerSchema, type PublicUser } from "@app/shared";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Field } from "../../components/ui/Field";
import { PasswordField } from "../../components/ui/PasswordField";
import { Turnstile } from "../../components/ui/Turnstile";
import { Shell } from "../../features/auth/components/AuthShell";
import { useSignedIn } from "../../features/auth/hooks/useAuth";
import { useNext } from "../../features/auth/hooks/useNext";
import { useForm } from "../../hooks/useForm";
import { authService } from "../../services/auth.service";

export function Register() {
  const next = useNext();
  const navigate = useNavigate();
  const signedIn = useSignedIn();
  const [terms, setTerms] = useState(false);
  const [token, setToken] = useState("");
  const form = useForm(
    { name: "", email: "", password: "" },
    registerSchema,
    async (data) => {
      const res = await authService.register(data);
      await signedIn(res.user);
      navigate(next, { replace: true });
    },
    (v) => ({ ...v, acceptTerms: terms, turnstileToken: token || undefined }),
  );
  return (
    <Shell title="Create account" heading={<>Save your <em>options</em></>} intro="An account keeps your Wishlist safe. It is free, and we ask for very little.">
      <form onSubmit={form.submit} noValidate className="space-y-4">
        <Field label="Your name" autoComplete="name" {...form.bind("name")} />
        <Field label="Email" type="email" autoComplete="email" {...form.bind("email")} />
        <PasswordField label="Password" autoComplete="new-password" strength {...form.bind("password")} />
        <label className="flex gap-3">
          <input type="checkbox" className="mt-1.5 size-5" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
          <span>I accept the <Link className="link" to="/terms" target="_blank">Terms</Link> and <Link className="link" to="/privacy" target="_blank">Privacy Policy</Link>.</span>
        </label>
        <Turnstile onToken={setToken} />
        {form.message && <p role="alert" className="text-danger">{form.message}</p>}
        <button className="btn btn-primary w-full" disabled={form.busy}>{form.busy ? "Creating…" : "Create account"}</button>
        <p className="text-center text-muted">Already registered? <Link className="link" to={`/login?next=${encodeURIComponent(next)}`}>Log in</Link></p>
      </form>
    </Shell>
  );
}
