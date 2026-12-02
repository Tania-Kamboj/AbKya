import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useUi } from "../../../store/ui.store";
import { itemPath } from "../../../utils/content";
import { useIndex } from "../../content/useContent";
import { useSearch } from "../hooks/useSearch";

export function SearchOverlay() {
  const { searchOpen, setSearch } = useUi();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const ref = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState("");
  const { data } = useIndex();
  const results = useSearch(data?.cards, q).slice(0, 8);

  useEffect(() => {
    setSearch(false);
  }, [pathname, setSearch]);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (searchOpen && !d.open) d.showModal();
    if (!searchOpen && d.open) d.close();
  }, [searchOpen]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest?.("input, textarea, select");
      if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") || (e.key === "/" && !typing)) {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearch]);

  return (
    <dialog ref={ref} onClose={() => setSearch(false)} onClick={(e) => e.target === ref.current && setSearch(false)} className="mx-auto mt-16 w-[min(94vw,40rem)] rounded-3xl border border-line bg-surface p-4 text-ink backdrop:bg-black/60 backdrop:backdrop-blur-sm" aria-label="Search">
      <form onSubmit={(e) => { e.preventDefault(); setSearch(false); navigate(`/search?q=${encodeURIComponent(q)}`); }} className="flex gap-2">
        <input autoFocus type="search" className="field" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “doctor”, “drawing” or “NDA”" aria-label="Search streams, degrees, diplomas and exams" />
        <button type="button" className="btn btn-ghost" onClick={() => setSearch(false)}>Close</button>
      </form>
      <ul className="mt-3 max-h-[55dvh] overflow-y-auto">
        {results.map((c) => (
          <li key={c.id}>
            <Link to={itemPath(c.type, c.slug)} onClick={() => setSearch(false)} className="flex items-center justify-between gap-3 rounded-2xl p-3 hover:bg-surface-2">
              <span><strong>{c.shortName}</strong><span className="block text-sm text-muted">{c.summary}</span></span>
              <span className="chip capitalize">{c.type}</span>
            </Link>
          </li>
        ))}
        {q.trim() && !results.length && <li className="p-4 text-muted">No match. Try a job, a subject or an exam name.</li>}
      </ul>
    </dialog>
  );
}
