import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate } from "react-router";
import { type Crumb } from "../../types/navigation";

export function Breadcrumbs({ items, width }: { items: Crumb[]; width: string }) {
  const navigate = useNavigate();
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  const trail = useRef<HTMLElement>(null);
  useEffect(() => setSlot(document.getElementById("crumb-slot")), []);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // On narrow phones, keep the current page visible at the end of a long trail.
  useEffect(() => {
    if (trail.current) trail.current.scrollLeft = trail.current.scrollWidth;
  });
  const parent = [...items].slice(0, -1).reverse().find((c) => c.to)?.to ?? "/";
  const back = () => ((window.history.state?.idx ?? 0) > 0 ? navigate(-1) : navigate(parent));
  if (!slot) return null;
  return createPortal(
    <div className={`mx-auto px-4 pt-2 ${width}`}>
    <div className={`flex items-center gap-3 py-1 ${scrolled ? "crumbs-fade" : ""}`}>
      <nav ref={trail} aria-label="Breadcrumb" className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap [scrollbar-width:none]">
        <ol className="flex items-center gap-2 text-sm text-muted">
          {items.map((c, i) => (
            <li key={`${c.label}-${i}`} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden>/</span>}
              {c.to && i < items.length - 1 ? <Link to={c.to} className="inline-flex min-h-9 items-center hover:text-accent">{c.label}</Link> : <span aria-current="page" className="font-bold text-ink">{c.label}</span>}
            </li>
          ))}
        </ol>
      </nav>
      <button onClick={back} className="btn shrink-0 border border-line bg-surface-2 !px-4">← Back</button>
    </div>
    </div>,
    slot,
  );
}
