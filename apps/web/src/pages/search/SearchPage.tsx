import { ITEM_TYPES, STREAMS, type Card } from "@app/shared";
import { Link, useSearchParams } from "react-router";
import { Page } from "../../components/layout/Page";
import { SelectField } from "../../components/ui/SelectField";
import { useIndex } from "../../features/content/useContent";
import { withIndex } from "../../features/content/withIndex";
import { CardGrid } from "../../features/explore/components/CardGrid";
import { useSearch } from "../../features/search/hooks/useSearch";

export function SearchPage() {
  const q = useIndex();
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const type = params.get("type") ?? "all";
  const level = params.get("level") ?? "all";
  const stream = params.get("stream") ?? "all";
  const found = useSearch(q.data?.cards, query);
  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value && value !== "all") next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };
  const results = (query.trim() ? found : q.data?.cards ?? []).filter(
    (c) => (type === "all" || c.type === type) && (level === "all" || c.levels.includes(level as Card["levels"][number])) && (stream === "all" || c.streams.includes(stream)),
  );
  return (
    <Page title="Search" crumbs={[{ label: "Search" }]}>
      <h1 className="mb-5">Search <em>everything</em></h1>
      <input type="search" className="field" value={query} onChange={(e) => set("q", e.target.value)} placeholder="A job, a subject or an exam" aria-label="Search" />
      <div className="my-4 grid gap-3 sm:grid-cols-3">
        <SelectField label="Type" value={type} onChange={(v) => set("type", v)} options={[["all", "All types"], ...ITEM_TYPES.map((t): [string, string] => [t, t[0]!.toUpperCase() + t.slice(1)])]} />
        <SelectField label="Level" value={level} onChange={(v) => set("level", v)} options={[["all", "Any level"], ["after-10th", "After 10th"], ["after-12th", "After 12th"]]} />
        <SelectField label="Stream" value={stream} onChange={(v) => set("stream", v)} options={[["all", "Any stream"], ...STREAMS.map((s): [string, string] => [s.slug, s.short])]} />
      </div>
      <p className="mb-4 text-muted" role="status">{q.data ? `${results.length} results` : ""}</p>
      {withIndex(() => <CardGrid cards={results} empty={<>Nothing found. Try another word, or <Link className="link" to="/contact">tell us what you were looking for</Link>.</>} />, q)}
    </Page>
  );
}
