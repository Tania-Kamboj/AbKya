import { ITEM_TYPES } from "@app/shared";
import { Link, useSearchParams } from "react-router";
import { LoadError, Loading } from "../../components/ui/states";
import { useBookmarks } from "../../features/bookmarks/hooks/useBookmarks";
import { useIndex } from "../../features/content/useContent";
import { CardGrid } from "../../features/explore/components/CardGrid";

export function Wishlist() {
  const bookmarks = useBookmarks();
  const index = useIndex();
  const [params, setParams] = useSearchParams();
  const tab = ITEM_TYPES.find((t) => t === params.get("tab")) ?? "stream";
  if (bookmarks.isError || index.isError) return <LoadError error={bookmarks.error ?? index.error} retry={() => { bookmarks.refetch(); index.refetch(); }} />;
  if (!bookmarks.data || !index.data) return <Loading />;
  const names = { stream: "Streams", degree: "Degrees", diploma: "Diplomas", exam: "Exams" };
  const saved = bookmarks.data;
  const cards = saved
    .filter((b) => b.itemType === tab)
    .flatMap((b) => index.data.cards.find((c) => c.type === tab && c.slug === b.itemSlug) ?? []);
  return (
    <>
      <div role="tablist" aria-label="Wishlist sections" className="mb-5 flex flex-wrap gap-2">
        {ITEM_TYPES.map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} className={`btn ${tab === t ? "btn-primary" : "glass"}`} onClick={() => setParams({ tab: t }, { replace: true })}>
            {names[t]} <span className="tabular-nums">({saved.filter((b) => b.itemType === t).length})</span>
          </button>
        ))}
      </div>
      <CardGrid cards={cards} crumbs={[{ label: "Wishlist", to: `/profile/wishlist?tab=${tab}` }]} empty={<>No {names[tab].toLowerCase()} saved yet. Tap the pin on any option to keep it here. <Link className="link" to="/search">Browse options</Link></>} />
    </>
  );
}
