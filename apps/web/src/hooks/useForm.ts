import { type ChangeEvent, type FormEvent, useState } from "react";
import { type z } from "zod";
import { ApiRequestError } from "../services/http";

/** Small form helper: validates with the same Zod schema the server uses. */
export function useForm<V extends Record<string, string>, T>(
  initial: V,
  schema: z.ZodType<T>,
  onValid: (data: T) => Promise<void>,
  prepare: (values: V) => unknown = (v) => v,
) {
  const [values, setValues] = useState<V>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setErrors({});
    setMessage("");
    const input = prepare(values) as { error?: string };
    if (input?.error) return setMessage(input.error);
    const parsed = schema.safeParse(input);
    if (!parsed.success) {
      const fields: Record<string, string> = {};
      for (const issue of parsed.error.issues) fields[issue.path.join(".") || "form"] ??= issue.message;
      setErrors(fields);
      setMessage(Object.values(fields)[0]!);
      return;
    }
    setBusy(true);
    try {
      await onValid(parsed.data);
    } catch (err) {
      if (err instanceof ApiRequestError) setErrors(err.fields);
      setMessage(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  const bind = (name: keyof V & string) => ({
    name,
    value: values[name] ?? "",
    error: errors[name],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValues((v) => ({ ...v, [name]: e.target.value })),
  });

  /** Same as bind, for textarea and plain inputs that take no error prop. */
  const plain = (name: keyof V & string) => {
    const { error: _error, ...rest } = bind(name);
    return rest;
  };

  return { values, setValues, bind, plain, submit, errors, message, busy, reset: () => setValues(initial) };
}
