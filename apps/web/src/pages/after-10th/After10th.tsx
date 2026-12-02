import { useSearchParams } from "react-router";
import { Page } from "../../components/layout/Page";
import { useIndex } from "../../features/content/useContent";
import { withIndex } from "../../features/content/withIndex";
import { CardGrid } from "../../features/explore/components/CardGrid";
import { rankCards } from "../../features/explore/relevance";

export function After10th() {
  const q = useIndex();
  const [params, setParams] = useSearchParams();
  const tab = (["stream", "diploma", "exam"] as const).find((t) => t === params.get("tab")) ?? "stream";
  return (
    <Page title="After 10th" crumbs={[{ label: "After 10th" }]}>
      <h1>After Class 10, <em>choose</em> your base</h1>
      <p className="mt-3 max-w-2xl text-muted">Pick a stream for Class 11 and 12, or start technical study now with a diploma. Think about the subjects you enjoy, not what others picked.</p>
      <div role="tablist" aria-label="Options after Class 10" className="my-6 flex flex-wrap gap-2">
        {([["stream", "Streams"], ["diploma", "Diplomas & ITI"], ["exam", "Exams"]] as const).map(([key, label]) => (
          <button key={key} role="tab" aria-selected={tab === key} className={`btn ${tab === key ? "btn-primary" : "glass"}`} onClick={() => setParams({ tab: key }, { replace: true })}>{label}</button>
        ))}
      </div>
      {withIndex((data) => <CardGrid cards={rankCards(data.cards.filter((c) => c.type === tab && c.levels.includes("after-10th")), "after-10th")} crumbs={[{ label: "After 10th", to: `/after-10th?tab=${tab}` }]} />, q)}
    </Page>
  );
}
