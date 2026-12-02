import { useUi } from "../../store/ui.store";

export function Toast() {
  const toast = useUi((s) => s.toast);
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-4 lg:bottom-6">
      {toast && <span className="page-in rounded-full bg-signal px-5 py-3 font-bold text-[#0d0f0c] shadow-xl">{toast}</span>}
    </div>
  );
}
