import { Link, useParams } from "react-router";
import { Page } from "../../components/layout/Page";
import { Loading } from "../../components/ui/states";
import { BookmarkButton } from "../../features/bookmarks/components/BookmarkButton";
import { useItem } from "../../features/content/useContent";
import { Bullets, Chips, Section, SourceLinks } from "../../features/details/components/sections";
import { itemPath } from "../../utils/content";
import { NotFound } from "../errors/NotFound";

/** One lateral-entry degree: how to get in and what it leads to. */
export function LateralDegree() {
  const { slug = "", degreeSlug = "" } = useParams();
  const diploma = useItem("diploma", slug);
  const degree = useItem("degree", degreeSlug);
  if (diploma.isError || degree.isError) return <NotFound />;
  if (!diploma.data || !degree.data) return <Page title="Lateral entry"><Loading /></Page>;
  const option = diploma.data.lateralEntry.find((o) => o.degree === degreeSlug);
  if (!option) return <NotFound />;
  const d = degree.data;
  const here = [
    { label: diploma.data.shortName, to: itemPath("diploma", slug) },
    { label: "Lateral entry", to: `/diplomas/${slug}/lateral-entry` },
    { label: d.shortName, to: `/diplomas/${slug}/lateral-entry/${degreeSlug}` },
  ];
  return (
    <Page title={`${d.shortName} (lateral entry)`} crumbs={here} narrow>
      <article className="space-y-5">
        <header className="glass p-6">
          <span className="chip">Lateral entry after {diploma.data.shortName}</span>
          <h1 className="mt-3 !text-4xl">{d.name}</h1>
          <p className="mt-3 text-lg text-muted">{d.summary}</p>
          <p className="mt-4 flex flex-wrap gap-2"><span className="chip">Join: {option.joinYear}</span><span className="chip">Time left: {option.yearsLeft}</span></p>
          <div className="mt-5"><BookmarkButton type="degree" slug={d.slug} name={d.shortName} withLabel /></div>
        </header>
        <p role="note" className="rounded-2xl border border-caution p-4 text-caution">We are still checking this page. Confirm lateral entry seats and rules with the university or your state's admission portal.</p>
        <Section title="What you need"><Bullets items={option.requirements} /><p className="mt-3"><strong>How admission works:</strong> {option.admission}</p></Section>
        <Section title="Best if your interest lies in"><Bullets items={d.bestIf} /></Section>
        <Section title="Core subjects"><Chips items={d.coreSubjects} /></Section>
        <Section title="Career options"><Bullets items={d.careers.map((c) => c.title)} /></Section>
        {d.governmentExamsAfter.length > 0 && <Section title="Government exams you can apply for later"><Bullets items={d.governmentExamsAfter} /></Section>}
        <div className="flex flex-wrap gap-3">
          {d.collegeList && <Link to={`/degrees/${d.slug}/colleges`} state={{ crumbs: here }} className="btn btn-primary">See top colleges →</Link>}
          <Link to={itemPath("degree", d.slug)} state={{ crumbs: here }} className="btn btn-secondary">Full degree page</Link>
        </div>
        <Section title="Sources"><SourceLinks sources={[...diploma.data.sources, ...d.sources].filter((s, i, all) => all.findIndex((x) => x.url === s.url) === i)} /></Section>
      </article>
    </Page>
  );
}
