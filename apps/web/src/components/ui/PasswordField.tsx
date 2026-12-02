import { type InputHTMLAttributes, useState } from "react";
import { Field } from "./Field";

export function PasswordField(props: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; strength?: boolean }) {
  const [show, setShow] = useState(false);
  const { strength, ...rest } = props;
  const v = String(props.value ?? "");
  const score = [v.length >= 8, v.length >= 12, /[A-Z]/.test(v) && /[a-z]/.test(v), /\d/.test(v) && /[^A-Za-z0-9]/.test(v)].filter(Boolean).length;
  return (
    <div>
      <Field {...rest} type={show ? "text" : "password"} />
      <div className="mt-1 flex items-center justify-between text-sm">
        <span className="text-muted">{strength && v ? `Strength: ${["Weak", "Weak", "Okay", "Good", "Strong"][score]}` : ""}</span>
        <button type="button" className="link min-h-9" onClick={() => setShow(!show)}>{show ? "Hide password" : "Show password"}</button>
      </div>
    </div>
  );
}
