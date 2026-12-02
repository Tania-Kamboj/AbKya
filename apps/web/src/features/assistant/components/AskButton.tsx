import { Suspense, lazy } from "react";
import { BRAND } from "../../../config/brand";
import { useAssistant } from "../store";

// The helper is downloaded only when a student opens it.
const ChatPanel = lazy(() => import("./ChatPanel"));

export function Assistant() {
  const { open, setOpen } = useAssistant();
  if (open) {
    return (
      <Suspense fallback={null}>
        <ChatPanel />
      </Suspense>
    );
  }
  return (
    <button type="button" onClick={() => setOpen(true)} aria-label={`Ask ${BRAND.plain}`} className="btn btn-primary fixed right-3 bottom-20 z-30 size-14 !p-0 shadow-xl sm:size-auto sm:!px-5 lg:right-5 lg:bottom-5">
      <span aria-hidden className="font-logo text-2xl font-bold sm:text-lg">?</span>
      <span className="hidden sm:inline">Ask {BRAND.plain}</span>
    </button>
  );
}
