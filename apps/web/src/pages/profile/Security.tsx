import { changePasswordSchema, deleteAccountSchema } from "@app/shared";
import { useState } from "react";
import { PasswordField } from "../../components/ui/PasswordField";
import { useForm } from "../../hooks/useForm";
import { useUi } from "../../store/ui.store";
import { userService } from "../../services/user.service";

export function Security() {
  const notify = useUi((s) => s.notify);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const change = useForm({ currentPassword: "", newPassword: "" }, changePasswordSchema, async (data) => {
    await userService.changePassword(data);
    change.reset();
    notify("Password changed. Other devices are logged out.");
  });
  const remove = useForm({ password: "" }, deleteAccountSchema, async (data) => {
    await userService.deleteAccount(data);
    window.location.replace("/"); // a fresh load also clears private data from memory
  });
  const logoutAll = async () => {
    try {
      await userService.logoutAll();
      window.location.replace("/login");
    } catch (e) {
      notify((e as Error).message);
    }
  };
  return (
    <div className="max-w-xl space-y-5">
      <form onSubmit={change.submit} noValidate className="glass space-y-4 p-6">
        <h2 className="!text-2xl">Change password</h2>
        <PasswordField label="Current password" autoComplete="current-password" {...change.bind("currentPassword")} />
        <PasswordField label="New password" autoComplete="new-password" strength {...change.bind("newPassword")} />
        {change.message && <p role="alert" className="text-danger">{change.message}</p>}
        <button className="btn btn-primary" disabled={change.busy}>Change password</button>
      </form>
      <section className="glass space-y-3 p-6">
        <h2 className="!text-2xl">Your devices and data</h2>
        <div className="flex flex-wrap gap-3">
          <button className="btn btn-secondary" onClick={logoutAll}>Log out of all devices</button>
          <a className="btn btn-secondary" href={userService.exportUrl} download>Download my data</a>
        </div>
      </section>
      <section className="glass space-y-4 p-6">
        <h2 className="!text-2xl text-danger">Delete account</h2>
        <p className="text-muted">This permanently removes your profile, Wishlist and feedback. It cannot be undone.</p>
        {!confirmDelete ? (
          <button className="btn btn-danger" onClick={() => setConfirmDelete(true)}>Delete my account</button>
        ) : (
          <form onSubmit={remove.submit} noValidate className="space-y-3">
            <PasswordField label="Type your password to confirm" autoComplete="current-password" {...remove.bind("password")} />
            {remove.message && <p role="alert" className="text-danger">{remove.message}</p>}
            <div className="flex gap-3">
              <button className="btn btn-danger" disabled={remove.busy}>Delete permanently</button>
              <button type="button" className="btn btn-ghost" onClick={() => setConfirmDelete(false)}>Cancel</button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
