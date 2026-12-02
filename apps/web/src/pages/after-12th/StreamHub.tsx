import { DoorCard } from "../../components/cards/DoorCard";
import { Page } from "../../components/layout/Page";
import { useIndex } from "../../features/content/useContent";
import { withIndex } from "../../features/content/withIndex";
import { degreesFor, diplomasFor, examsFor } from "../../features/explore/filters";
import { useStream } from "../../features/explore/hooks/useStream";
import { NotFound } from "../errors/NotFound";

export function StreamHub() {
  const stream = useStream();
  const q = useIndex();
  if (!stream) return <NotFound />;
  const base = `/after-12th/${stream.slug}`;
  return (
    <Page title={`After 12th ${stream.short}`} crumbs={[{ label: "After 12th", to: "/after-12th" }, { label: stream.short }]}>
      <h1>You studied <em>{stream.short}</em></h1>
      <p className="mt-3 text-muted">Three ways forward. You can look at all of them before deciding.</p>
      <div className="mt-8">
        {withIndex((data) => (
          <ul className="grid gap-5 md:grid-cols-3">
            <li><DoorCard to={`${base}/exams`} title="National Exams" text="Entrance and recruitment exams you can write." count={examsFor(data.cards, stream.slug).length} color="#F2B8C6" /></li>
            <li><DoorCard to={`${base}/diplomas`} title="Diplomas" text="Shorter, job-focused courses." count={diplomasFor(data.cards, stream.slug).length} color="#A7B0B8" /></li>
            <li><DoorCard to={`${base}/graduation`} title="Graduation" text="Degree courses grouped by field." count={degreesFor(data.cards, stream.slug).length} color={stream.color} /></li>
          </ul>
        ), q)}
      </div>
    </Page>
  );
}
