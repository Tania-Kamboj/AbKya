import { DoorCard } from "../../components/cards/DoorCard";
import { Page } from "../../components/layout/Page";
import { Empty } from "../../components/ui/states";
import { useIndex } from "../../features/content/useContent";
import { withIndex } from "../../features/content/withIndex";
import { degreesFor } from "../../features/explore/filters";
import { useStream } from "../../features/explore/hooks/useStream";
import { rankCategories } from "../../features/explore/relevance";
import { NotFound } from "../errors/NotFound";

export function Graduation() {
  const stream = useStream();
  const q = useIndex();
  if (!stream) return <NotFound />;
  const base = `/after-12th/${stream.slug}`;
  return (
    <Page title={`Degrees after ${stream.short}`} crumbs={[{ label: "After 12th", to: "/after-12th" }, { label: stream.short, to: base }, { label: "Graduation" }]}>
      <h1 className="mb-6">Pick a <em>field</em></h1>
      {withIndex((data) => {
        const degrees = degreesFor(data.cards, stream.slug);
        const categories = rankCategories(data.categories, stream.slug).map((c) => ({ ...c, count: degrees.filter((d) => d.category === c.slug).length })).filter((c) => c.count);
        if (!categories.length) return <Empty>We have not added degrees for this stream yet.</Empty>;
        return (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <li key={c.slug}><DoorCard to={`${base}/graduation/${c.slug}`} title={c.name} text={`Best if: ${c.bestIf} Focus: ${c.focus.join(", ")}.`} count={c.count} color={stream.color} /></li>
            ))}
          </ul>
        );
      }, q)}
    </Page>
  );
}
