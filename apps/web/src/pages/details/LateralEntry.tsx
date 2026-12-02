import { Link, useParams } from "react-router";
import { Page } from "../../components/layout/Page";
import { Empty, Loading } from "../../components/ui/states";
import { BookmarkButton } from "../../features/bookmarks/components/BookmarkButton";
import { useIndex, useItem } from "../../features/content/useContent";
import { itemPath } from "../../utils/content";
import { NotFound } from "../errors/NotFound";

export function LateralEntry() {
  const { slug = "" } = useParams();
  const q = useItem("diploma", slug);
  const index = useIndex();
  if (q.isError) return <NotFound />;
  if (!q.data || !index.data) return <Page title="Lateral entry"><Loading /></Page>;
  const base = `/diplomas/${slug}/lateral-entry`;
  const trail = [{ label: q.data.shortName, to: itemPath("diploma", slug) }, { label: "Lateral entry", to: base }];
  return (
    <Page title="Lateral entry" crumbs={trail}>
      <h1>Lateral entry after <em>{q.data.shortName}</em></h1>
      <p className="mt-3 mb-6 max-w-2xl text-muted">Lateral entry means continuing into a degree without starting from the first year. Seats and rules differ by state and university.</p>
      {q.data.lateralEntry.length === 0 ? (
        <Empty>No common lateral entry route is listed for this diploma.</Empty>
      ) : (
        <ul className="grid gap-5 md:grid-cols-2">
          {q.data.lateralEntry.map((option) => {
            const degree = index.data.cards.find((c) => c.type === "degree" && c.slug === option.degree);
            if (!degree) return null;
            return (
              <li key={option.degree} className="glass flex flex-col gap-3 p-6">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="!text-2xl">{degree.shortName}</h2>
                  <BookmarkButton type="degree" slug={degree.slug} name={degree.shortName} />
                </div>
                <p className="text-muted">{degree.summary}</p>
                <p className="flex flex-wrap gap-2"><span className="chip">Join: {option.joinYear}</span><span className="chip">Time left: {option.yearsLeft}</span></p>
                <h3 className="!text-lg">What you need</h3>
                <ul className="list-disc space-y-1 pl-5">{option.requirements.map((r) => <li key={r}>{r}</li>)}</ul>
                <Link to={`${base}/${degree.slug}`} state={{ crumbs: trail }} className="btn btn-primary mt-auto">View details →</Link>
              </li>
            );
          })}
        </ul>
      )}
    </Page>
  );
}
