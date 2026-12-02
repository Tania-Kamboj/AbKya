import { type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { useUi } from "../../store/ui.store";

/** Tilts toward the pointer; layers marked "lift" float above the surface. */
export function Depth({ children, color, className = "" }: { children: ReactNode; color: string; className?: string }) {
  const lite = useUi((s) => s.lite);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (lite || e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 9}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 11}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const leave = (e: PointerEvent<HTMLDivElement>) => {
    for (const p of ["--rx", "--ry", "--mx", "--my"]) e.currentTarget.style.removeProperty(p);
  };
  return (
    <div className={`depth h-full ${className}`} onPointerMove={move} onPointerLeave={leave}>
      <div
        className="depth-face glass relative h-full"
        style={{ "--c": color, backgroundImage: "radial-gradient(circle at var(--mx, 85%) var(--my, 0%), color-mix(in srgb, var(--c) 22%, transparent), transparent 55%)" } as CSSProperties}
      >
        <span aria-hidden className="absolute inset-x-6 top-0 h-px" style={{ background: color }} />
        {children}
      </div>
    </div>
  );
}
