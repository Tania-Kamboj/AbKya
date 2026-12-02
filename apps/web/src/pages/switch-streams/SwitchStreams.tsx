import { STREAMS } from "@app/shared";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Page } from "../../components/layout/Page";
import { SelectField } from "../../components/ui/SelectField";
import { LoadError, Loading } from "../../components/ui/states";
import { useSwitchRules } from "../../features/content/useContent";
import { useWorld } from "../../store/world.store";

const VERDICT = {
  open: { icon: "✓", label: "Open to you", cls: "text-accent" },
  "extra-step": { icon: "!", label: "Needs an extra step", cls: "text-caution" },
  closed: { icon: "✕", label: "Not open", cls: "text-danger" },
} as const;

export function SwitchStreams() {
  const rules = useSwitchRules();
  const [from, setFrom] = useState("commerce");
  const [to, setTo] = useState("design");
  const setBridge = useWorld((s) => s.setBridge);
  const targets = [...new Map((rules.data ?? []).map((r) => [r.to, r.toLabel])).entries()];
  const rule = rules.data?.find((r) => r.to === to && (r.from as string[]).includes(from));
  useEffect(() => {
    setBridge(rule ? rule.verdict : null);
    return () => setBridge(null);
  }, [rule, setBridge]);
  return (
    <Page title="Switch streams" crumbs={[{ label: "Switch Streams" }]} narrow>
      <h1>Want to <em>change</em> direction?</h1>
      <p className="mt-3 text-muted">Choose what you studied and where you want to go.</p>
      {rules.isPending ? <Loading /> : rules.isError ? <LoadError error={rules.error} retry={() => rules.refetch()} /> : (
        <>
          <div className="glass mt-6 grid gap-4 p-5 sm:grid-cols-2">
            <SelectField label="I studied" value={from} onChange={setFrom} options={STREAMS.map((s) => [s.slug, s.label])} />
            <SelectField label="I want to move towards" value={to} onChange={setTo} options={targets} />
          </div>
          <div className="glass mt-5 p-6" aria-live="polite">
            {rule ? (
              <>
                <p className={`text-lg font-bold ${VERDICT[rule.verdict].cls}`}>{VERDICT[rule.verdict].icon} {VERDICT[rule.verdict].label}</p>
                <p className="mt-2">{rule.explanation}</p>
                {rule.steps.length > 0 && <ol className="mt-4 list-decimal space-y-1 pl-5">{rule.steps.map((s) => <li key={s}>{s}</li>)}</ol>}
                {rule.status !== "published" && <p className="mt-4 text-sm text-caution">This rule is still being verified. Confirm it at the sources below.</p>}
                <ul className="mt-3 text-sm">{rule.sources.map((s) => <li key={s.url}><a className="link" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>
              </>
            ) : (
              <p className="text-muted">We have not written a rule for this pair. It may simply be your usual route: <Link className="link" to={`/after-12th/${from}/graduation`}>see degrees for your stream</Link>.</p>
            )}
          </div>
        </>
      )}
    </Page>
  );
}
