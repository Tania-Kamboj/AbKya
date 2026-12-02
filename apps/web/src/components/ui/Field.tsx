import { type InputHTMLAttributes, useId } from "react";

export function Field({ label, error, hint, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; hint?: string }) {
  const id = useId();
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block font-semibold">{label}</label>
      <input id={id} className="field" aria-invalid={!!error} aria-describedby={error || hint ? `${id}-note` : undefined} {...props} />
      {(error || hint) && <p id={`${id}-note`} className={`text-sm ${error ? "text-danger" : "text-muted"}`}>{error || hint}</p>}
    </div>
  );
}
