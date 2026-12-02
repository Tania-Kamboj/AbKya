import type { CollegeList } from "@app/shared";

export function RankingNotice({ list }: { list: CollegeList }) {
  return (
    <div role="note" className="rounded-2xl border border-caution p-4 text-caution">
      <p>Ranks are from the NIRF {list.year} ranking as reprinted by a third-party website. We have not checked them against the official list, and government or private labels are still being verified.</p>
      <p className="mt-2">{list.note}</p>
      <ul className="mt-2">{list.sources.map((s) => <li key={s.url}><a className="link" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>
    </div>
  );
}
