import { type ItemType } from "@app/shared";
import { useToggleBookmark } from "../hooks/useToggleBookmark";

export function BookmarkButton({ type, slug, name, withLabel = false }: { type: ItemType; slug: string; name: string; withLabel?: boolean }) {
  const { saved, toggle, busy } = useToggleBookmark(type, slug);
  return (
    <button
      type="button"
      onClick={toggle}
      disabled={busy}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from Wishlist` : `Save ${name} to Wishlist`}
      className={`btn ${saved ? "btn-primary" : "border border-line bg-surface-2"} ${withLabel ? "" : "size-11 !p-0"}`}
    >
      <svg key={String(saved)} className={saved ? "pin-drop" : ""} viewBox="0 0 24 24" width="20" height="20" aria-hidden>
        <path d="M12 22s7-6.4 7-12a7 7 0 1 0-14 0c0 5.600 7 12 7 12Z" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="10" r="2.5" fill={saved ? "#c8f560" : "currentColor"} />
      </svg>
      {withLabel && <span>{saved ? "Saved" : "Save"}</span>}
    </button>
  );
}
