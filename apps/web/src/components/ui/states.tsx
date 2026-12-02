import { type ReactNode } from "react";

export function Empty({ children }: { children: ReactNode }) {
  return <div className="glass p-8 text-center text-muted">{children}</div>;
}

export function Loading() {
  return (
    <div className="grid gap-4 sm:grid-cols-2" role="status" aria-label="Loading">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="glass h-40 animate-pulse" />
      ))}
    </div>
  );
}

export function LoadError({ error, retry }: { error: unknown; retry?: () => void }) {
  return (
    <Empty>
      <p className="mb-4">{error instanceof Error ? error.message : "This page could not load."}</p>
      {retry && (
        <button className="btn btn-secondary" onClick={retry}>
          Try again
        </button>
      )}
    </Empty>
  );
}
