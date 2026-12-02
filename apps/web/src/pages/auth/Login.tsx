import { loginSchema, type PublicUser } from "@app/shared";
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { Field } from "../../components/ui/Field";
import { PasswordField } from "../../components/ui/PasswordField";
import { Shell } from "../../features/auth/components/AuthShell";
import { useMe, useSignedIn } from "../../features/auth/hooks/useAuth";
import { useNext } from "../../features/auth/hooks/useNext";
import { useForm } from "../../hooks/useForm";
import { authService } from "../../services/auth.service";

export function Login() {
  const next = useNext();
  const navigate = useNavigate();
  const signedIn = useSignedIn();
  const { data: user } = useMe();
  const [done, setDone] = useState(false);
  const form = useForm({ email: "", password: "" }, loginSchema, async (data) => {
    const res = await authService.login(data);
    setDone(true);
    await signedIn(res.user);
    navigate(next, { replace: true });
  });
  if (user && !done) return <Navigate to={next} replace />;
  return (
    <Shell title="Log in" heading={<>Welcome <em>back</em></>} intro="Log in to save options and see your Wishlist.">
      <form onSubmit={form.submit} noValidate className="space-y-4">
        <Field label="Email" type="email" autoComplete="email" {...form.bind("email")} />
        <PasswordField label="Password" autoComplete="current-password" {...form.bind("password")} />
        <Link to="/forgot-password" className="link inline-flex min-h-9 items-center">Forgot password?</Link>
        {form.message && <p role="alert" className="text-danger">{form.message}</p>}
        <button className="btn btn-primary w-full" disabled={form.busy}>{form.busy ? "Logging in…" : "Log in"}</button>
        <p className="text-center text-muted">New here? <Link className="link" to={`/register?next=${encodeURIComponent(next)}`}>Create a free account</Link></p>
      </form>
    </Shell>
  );
}
