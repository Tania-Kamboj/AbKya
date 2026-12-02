import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import { useUi } from "../../../store/ui.store";

export function LoginSheet() {
  const { askLogin, setAskLogin } = useUi();
  const { pathname, search } = useLocation();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (askLogin && !d.open) d.showModal();
    if (!askLogin && d.open) d.close();
  }, [askLogin]);
  const next = encodeURIComponent(pathname + search);
  return (
    <dialog ref={ref} onClose={() => setAskLogin(false)} className="m-auto mb-3 w-[min(94vw,28rem)] rounded-3xl border border-line bg-surface p-6 text-ink backdrop:bg-black/60 sm:mb-auto" aria-labelledby="login-sheet-title">
      <h2 id="login-sheet-title">Log in to save this</h2>
      <p className="mt-2 text-muted">Saved options stay in your Wishlist on any phone. It is free.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link to={`/login?next=${next}`} onClick={() => setAskLogin(false)} className="btn btn-primary">Log in</Link>
        <Link to={`/register?next=${next}`} onClick={() => setAskLogin(false)} className="btn btn-secondary">Create account</Link>
        <button className="btn btn-ghost" onClick={() => setAskLogin(false)}>Not now</button>
      </div>
    </dialog>
  );
}
