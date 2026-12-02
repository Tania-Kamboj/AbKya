import { useParams } from "react-router";
import { Page } from "../../components/layout/Page";
import { useIndex } from "../../features/content/useContent";
import { withIndex } from "../../features/content/withIndex";
import { CardGrid } from "../../features/explore/components/CardGrid";
import { degreesFor } from "../../features/explore/filters";
import { useStream } from "../../features/explore/hooks/useStream";
import { categoryName } from "../../utils/content";
import { NotFound } from "../errors/NotFound";

export function CategoryPage() {
  const stream = useStream();
  const { category = "" } = useParams();
  const q = useIndex();
  if (!stream) return <NotFound />;
  const base = `/after-12th/${stream.slug}`;
  const name = categoryName(q.data?.categories, category);
  const trail = [{ label: "After 12th", to: "/after-12th" }, { label: stream.short, to: base }, { label: "Graduation", to: `${base}/graduation` }, { label: name, to: `${base}/graduation/${category}` }];
  return (
    <Page title={name} crumbs={trail}>
      <h1>{name}</h1>
      <p className="mt-3 mb-6 text-muted">{q.data?.categories.find((c) => c.slug === category)?.summary}</p>
      {withIndex((data) => <CardGrid cards={degreesFor(data.cards, stream.slug).filter((c) => c.category === category)} crumbs={trail} />, q)}
    </Page>
  );
}
