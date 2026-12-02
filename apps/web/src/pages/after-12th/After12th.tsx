import { STREAMS } from "@app/shared";
import { useEffect } from "react";
import { DoorCard } from "../../components/cards/DoorCard";
import { Page } from "../../components/layout/Page";
import { useWorld } from "../../store/world.store";

export function After12th() {
  const setHover = useWorld((s) => s.setHover);
  useEffect(() => () => setHover(null), [setHover]);
  return (
    <Page title="After 12th" crumbs={[{ label: "After 12th" }]}>
      <h1>Which stream did you <em>study?</em></h1>
      <p className="mt-3 text-muted">Choose yours to see the exams, diplomas and degrees open to you.</p>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {STREAMS.map((s) => (
          <li key={s.slug}><DoorCard to={`/after-12th/${s.slug}`} title={s.label} text={s.blurb} color={s.color} onHover={(on) => setHover(on ? s.slug : null)} /></li>
        ))}
      </ul>
    </Page>
  );
}
