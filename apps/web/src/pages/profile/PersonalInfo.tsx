import { CLASS_LEVELS, STREAMS, profileSchema, type PublicUser } from "@app/shared";
import { useQueryClient } from "@tanstack/react-query";
import { Field } from "../../components/ui/Field";
import { SelectField } from "../../components/ui/SelectField";
import { useUser } from "../../features/profile/useUser";
import { useForm } from "../../hooks/useForm";
import { useUi } from "../../store/ui.store";
import { userService } from "../../services/user.service";

export function PersonalInfo() {
  const user = useUser();
  const qc = useQueryClient();
  const notify = useUi((s) => s.notify);
  const form = useForm(
    { name: user.name, classLevel: user.classLevel ?? "", stream: user.stream ?? "", state: user.state, city: user.city },
    profileSchema,
    async (data) => {
      const res = await userService.updateProfile(data);
      qc.setQueryData(["me"], res.user);
      notify("Profile saved");
    },
    (v) => ({ ...v, classLevel: v.classLevel || null, stream: v.stream || null }),
  );
  const pick = (name: "classLevel" | "stream") => ({ value: form.values[name] as string, onChange: (value: string) => form.setValues((v) => ({ ...v, [name]: value })) });
  const classLabels = { "class-10": "Class 10", "class-11": "Class 11", "class-12": "Class 12", "passed-12": "Passed Class 12", other: "Other" };
  return (
    <form onSubmit={form.submit} noValidate className="glass grid max-w-2xl gap-4 p-6 sm:grid-cols-2">
      <Field label="Name" {...form.bind("name")} />
      <Field label="Email" value={user.email} readOnly hint="Email cannot be changed." />
      <SelectField label="Class (optional)" {...pick("classLevel")} options={[["", "Prefer not to say"], ...CLASS_LEVELS.map((c): [string, string] => [c, classLabels[c]])]} />
      <SelectField label="Stream (optional)" {...pick("stream")} options={[["", "Not chosen"], ...STREAMS.map((s): [string, string] => [s.slug, s.label])]} />
      <Field label="State (optional)" autoComplete="address-level1" {...form.bind("state")} />
      <Field label="City or village (optional)" autoComplete="address-level2" {...form.bind("city")} />
      {form.message && <p role="alert" className="text-danger sm:col-span-2">{form.message}</p>}
      <button className="btn btn-primary sm:col-span-2" disabled={form.busy}>Save changes</button>
    </form>
  );
}
