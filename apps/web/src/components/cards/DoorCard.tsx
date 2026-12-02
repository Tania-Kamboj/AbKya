import { Link } from "react-router";
import { Depth } from "./Depth";

export function DoorCard({ to, title, text, count, color, onHover }: { to: string; title: string; text: string; count?: number; color: string; onHover?: (on: boolean) => void }) {
  return (
    <Depth color={color}>
      <Link to={to} className="flex h-full min-h-44 flex-col gap-3 p-6" onMouseEnter={() => onHover?.(true)} onMouseLeave={() => onHover?.(false)} onFocus={() => onHover?.(true)} onBlur={() => onHover?.(false)}>
        <span className="lift flex items-center justify-between">
          <span className="size-4 rotate-45 rounded-sm" style={{ background: color }} aria-hidden />
          {count !== undefined && <span className="chip tabular-nums">{count} options</span>}
        </span>
        <h3>{title}</h3>
        <p className="text-muted">{text}</p>
        <span className="mt-auto font-bold text-accent">Explore →</span>
      </Link>
    </Depth>
  );
}
