import { useState } from "react";
import { Page } from "../../components/layout/Page";
import { Field } from "../../components/ui/Field";
import { SelectField } from "../../components/ui/SelectField";
import { useIndex } from "../../features/content/useContent";
import { withIndex } from "../../features/content/withIndex";
import { CardGrid } from "../../features/explore/components/CardGrid";
import { diplomasFor, examsFor } from "../../features/explore/filters";
import { useStream } from "../../features/explore/hooks/useStream";
import { rankFields } from "../../features/explore/relevance";
import { NotFound } from "../errors/NotFound";

const capital = (s: string) => s[0]!.toUpperCase() + s.slice(1);

export function StreamList({ kind }: { kind: "exams" | "diplomas" }) {
  const stream = useStream();
  const q = useIndex();
  const [group, setGroup] = useState("all");
  const [name, setName] = useState("");
  if (!stream) return <NotFound />;
  const exams = kind === "exams";
  const label = exams ? "National Exams" : "Diplomas";
  const trail = [{ label: "After 12th", to: "/after-12th" }, { label: stream.short, to: `/after-12th/${stream.slug}` }, { label, to: `/after-12th/${stream.slug}/${kind}` }];
  return (
    <Page title={`${label} after ${stream.short}`} crumbs={trail}>
      <h1 className="mb-6">{label} after <em>{stream.short}</em></h1>
      {withIndex((data) => {
        const all = (exams ? examsFor : diplomasFor)(data.cards, stream.slug);
        const groupOf = (c: (typeof all)[number]) => (exams ? c.scope : c.field) ?? "";
        const found = [...new Set(all.map(groupOf).filter(Boolean))];
        const groups = exams ? found.sort() : rankFields(found, stream.slug);
        const shown = all.filter((c) => (group === "all" || groupOf(c) === group) && `${c.name} ${c.shortName} ${c.interests.join(" ")}`.toLowerCase().includes(name.trim().toLowerCase()));
        return (
          <>
            <div className="mb-4 grid max-w-2xl gap-3 sm:grid-cols-2">
              <SelectField label={exams ? "Type of exam" : "Field"} value={group} onChange={setGroup} options={[["all", "All"], ...groups.map((g): [string, string] => [g, capital(g)])]} />
              <Field label="Find by name or interest" type="search" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <p className="mb-4 text-muted" role="status">{shown.length} options</p>
            <CardGrid cards={shown} crumbs={trail} empty="Nothing matches. Try another word or field." />
          </>
        );
      }, q)}
    </Page>
  );
}
