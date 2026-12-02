import { useState } from "react";
import { Link, useParams } from "react-router";
import { Page } from "../../components/layout/Page";
import { Loading } from "../../components/ui/states";
import { RankingNotice } from "../../features/colleges/RankingNotice";
import { useDegreeColleges } from "../../features/colleges/useDegreeColleges";
import { NotFound } from "../errors/NotFound";

const TABS = [["government", "Government"], ["private", "Private"]] as const;

export function DegreeColleges() {
  const { slug = "" } = useParams();
  const { degree, list, trail, loading, failed } = useDegreeColleges(slug);
  const [tab, setTab] = useState<"government" | "private">("government");
  if (failed) return <NotFound />;
  if (loading) return <Page title="Top colleges"><Loading /></Page>;
  if (!list) return <NotFound />;
  const colleges = list.colleges.filter((c) => c.ownership === tab).sort((a, b) => a.rank - b.rank).slice(0, 10);
  return (
    <Page title={`Top colleges for ${degree.data!.shortName}`} crumbs={trail}>
      <h1>Top colleges for <em>{degree.data!.shortName}</em></h1>
      <div className="mt-5"><RankingNotice list={list} /></div>
      <div role="tablist" aria-label="College type" className="my-6 flex gap-2">
        {TABS.map(([key, label]) => (
          <button key={key} role="tab" aria-selected={tab === key} className={`btn ${tab === key ? "btn-primary" : "glass"}`} onClick={() => setTab(key)}>
            {label} ({Math.min(10, list.colleges.filter((c) => c.ownership === key).length)})
          </button>
        ))}
      </div>
      <ol className="grid gap-4 md:grid-cols-2">
        {colleges.map((c) => (
          <li key={c.slug}>
            <Link to={`/degrees/${slug}/colleges/${c.slug}`} className="glass flex h-full gap-4 p-5 transition hover:-translate-y-0.5">
              <span className="font-display text-3xl text-accent tabular-nums" title="National rank">#{c.rank}</span>
              <span>
                <strong className="block text-lg">{c.name}</strong>
                <span className="block text-muted">{c.city === c.state ? c.city : `${c.city}, ${c.state}`}</span>
                <span className="mt-2 inline-block font-bold text-accent">View details →</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </Page>
  );
}
