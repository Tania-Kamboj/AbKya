import { resetSchema } from "@app/shared";
import { Link, useNavigate, useParams } from "react-router";
import { PasswordField } from "../../components/ui/PasswordField";
import { Shell } from "../../features/auth/components/AuthShell";
import { useSignOut } from "../../features/auth/hooks/useAuth";
import { useForm } from "../../hooks/useForm";
import { authService } from "../../services/auth.service";

export function ResetPassword() {
  const { token = "" } = useParams();
  const navigate = useNavigate();
  const signOut = useSignOut();
  const form = useForm({ password: "", again: "" }, resetSchema, async (data) => {
    await authService.resetPassword(data);
    signOut();
    navigate("/login", { replace: true });
  }, (v) => (v.password !== v.again ? { error: "The two passwords do not match" } : { token, password: v.password }));
  return (
    <Shell title="New password" heading="Set a new password">
      <form onSubmit={form.submit} noValidate className="space-y-4">
        <PasswordField label="New password" autoComplete="new-password" strength {...form.bind("password")} />
        <PasswordField label="Type it again" autoComplete="new-password" {...form.bind("again")} />
        {form.message && <p role="alert" className="text-danger">{form.message}</p>}
        <button className="btn btn-primary w-full" disabled={form.busy}>Save password</button>
        <Link to="/forgot-password" className="link inline-block">Ask for a new link</Link>
      </form>
    </Shell>
  );
}
