import { STREAMS, type Degree, type Diploma, type Exam, type ItemType, type Stream } from "@app/shared";
import { Link, useLocation, useParams } from "react-router";
import { Page } from "../../components/layout/Page";
import { LoadError, Loading } from "../../components/ui/states";
import { BookmarkButton } from "../../features/bookmarks/components/BookmarkButton";
import { useIndex, useItem } from "../../features/content/useContent";
import { RouteMap } from "../../features/details/components/RouteMap";
import { Bullets, Chips, Links, Section, SourceLinks } from "../../features/details/components/sections";
import { routeSteps } from "../../features/details/routeSteps";
import { CardGrid } from "../../features/explore/components/CardGrid";
import { ApiRequestError } from "../../services/http";
import { useUi } from "../../store/ui.store";
import { Item } from "../../types/content";
import { type Crumb } from "../../types/navigation";
import { categoryName, itemPath } from "../../utils/content";
import { NotFound } from "../errors/NotFound";

export function Detail({ type }: { type: ItemType }) {
  const { slug = "" } = useParams();
  const q = useItem(type, slug);
  const index = useIndex();
  const location = useLocation();
  const lite = useUi((s) => s.lite);
  if (q.isError && q.error instanceof ApiRequestError && q.error.status === 404) return <NotFound />;
  if (q.isPending || index.isPending) return <Page title="Loading"><Loading /></Page>;
  if (q.isError || index.isError) return <Page title="Error"><LoadError error={q.error ?? index.error} retry={() => { q.refetch(); index.refetch(); }} /></Page>;

  const item = q.data as Item;
  const { cards, categories } = index.data;
  const degree = type === "degree" ? (item as Degree) : null;
  const diploma = type === "diploma" ? (item as Diploma) : null;
  const exam = type === "exam" ? (item as Exam) : null;
  const stream = type === "stream" ? (item as Stream) : null;

  // How the student got here, or the item's usual place when they arrive from search or a link.
  const fallback: Crumb[] =
    type === "stream" ? [{ label: "After 10th", to: "/after-10th" }]
    : degree ? [{ label: "After 12th", to: "/after-12th" }, { label: categoryName(categories, degree.category), to: `/after-12th/${degree.eligibleStreams[0]}/graduation/${degree.category}` }]
    : diploma ? [diploma.level === "after-10th" ? { label: "After 10th", to: "/after-10th?tab=diploma" } : { label: "After 12th", to: "/after-12th" }]
    : [{ label: "Exams", to: "/search?type=exam" }];
  const trail: Crumb[] = (location.state as { crumbs?: Crumb[] } | null)?.crumbs ?? fallback;
  const here = [...trail, { label: item.shortName, to: itemPath(type, slug) }];

  const color = STREAMS.find((s) => s.slug === slug)?.color ?? { degree: "#A9DCE3", diploma: "#A7B0B8", exam: "#F2B8C6", stream: "#8FD3B6" }[type];
  const facts: [string, string][] = degree ? [["Duration", degree.duration], ["Streams", degree.eligibleStreams.map((s) => STREAMS.find((x) => x.slug === s)!.short).join(", ")]]
    : diploma ? [["Duration", diploma.duration], ["Join after", diploma.level === "after-10th" ? "Class 10" : "Class 12"]]
    : exam ? [["Conducted by", exam.conductingBody], ["How often", exam.frequency], ["Mode", exam.mode]]
    : [["Duration", "2 years (Class 11 and 12)"], ["Join after", "Class 10"]];
  const related = cards.filter((c) => c.type === type && c.slug !== slug && (degree ? c.category === degree.category : c.interests.some((i) => item.interests.includes(i)))).slice(0, 3);

  const courses = exam ? cards.filter((c) => c.exams?.includes(slug)) : [];

  const share = async () => {
    const data = { title: item.name, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(data.url);
        useUi.getState().notify("Link copied");
      }
    } catch { /* share cancelled */ }
  };

  return (
    <Page title={item.shortName} crumbs={here} narrow>
      <article className="space-y-5">
        <header className="glass relative overflow-hidden p-6">
          {!lite && <span aria-hidden className="drift absolute -top-6 -right-6 size-28 rotate-45 rounded-3xl opacity-25" style={{ background: color }} />}
          <span className="chip capitalize" style={{ borderColor: color }}>{type}</span>
          <h1 className="mt-3 !text-4xl sm:!text-5xl">{item.name}</h1>
          <p className="mt-3 text-lg text-muted">{item.summary}</p>
          <dl className="mt-5 grid gap-3 sm:grid-cols-2">
            {facts.map(([k, v]) => <div key={k} className="rounded-2xl bg-surface-2 p-3"><dt className="text-sm text-muted">{k}</dt><dd className="font-bold">{v}</dd></div>)}
          </dl>
          <div className="mt-5 flex flex-wrap gap-3">
            <BookmarkButton type={type} slug={slug} name={item.shortName} withLabel />
            <button className="btn btn-secondary" onClick={share}>Share</button>
            {exam && <a className="btn btn-ghost" href={exam.officialWebsite} target="_blank" rel="noopener noreferrer">Official website ↗</a>}
          </div>
        </header>

        {item.status !== "published" && (
          <p role="note" className="rounded-2xl border border-caution p-4 text-caution">
            We are still checking this page against official sources. Please confirm dates, eligibility and rules on the official website before you act.
          </p>
        )}

        <Section title={exam ? "Best if" : "Best if your interest lies in"}>
          <Bullets items={item.bestIf} />
          {item.notForYouIf.length > 0 && (<><h3 className="mt-5 mb-2">This may not suit you if</h3><Bullets items={item.notForYouIf} /></>)}
        </Section>

        {(degree || diploma || exam) && <Section title="Who can apply"><p>{(degree ?? diploma ?? exam)!.eligibility}</p></Section>}
        {diploma && <Section title="How admission works"><p className="mb-3">{diploma.admissionRoute}</p><Links type="exam" slugs={diploma.entranceExams} cards={cards} /></Section>}
        {degree && (degree.entranceExams.length > 0 || degree.otherEntrance.length > 0) && (
          <Section title="Entrance exams">
            <Links type="exam" slugs={degree.entranceExams} cards={cards} />
            {degree.otherEntrance.length > 0 && <div className="mt-3"><Bullets items={degree.otherEntrance} /></div>}
          </Section>
        )}

        {stream && (
          <>
            <Section title="Subjects">
              <h3 className="mb-2">Compulsory</h3><Chips items={stream.subjects.compulsory} />
              {stream.subjects.optional.length > 0 && (<><h3 className="mt-4 mb-2">Optional (varies by school and board)</h3><Chips items={stream.subjects.optional} /></>)}
            </Section>
            <Section title="What you will study">
              <div className="grid gap-4 sm:grid-cols-2">{stream.coreTopics.map((t) => <div key={t.subject}><h3 className="mb-2">{t.subject}</h3><Bullets items={t.topics} /></div>)}</div>
            </Section>
          </>
        )}
        {(degree || diploma) && <Section title="Core subjects"><Chips items={(degree ?? diploma)!.coreSubjects} /></Section>}

        {exam && exam.subjects.length > 0 && <Section title="Subjects tested"><Chips items={exam.subjects} /></Section>}
        {exam?.pattern && (
          <Section title="Exam pattern">
            <p className="mb-3">{exam.pattern.duration}. {exam.pattern.marking}.</p>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead><tr className="text-muted"><th className="py-2 pr-3">Section</th><th className="pr-3">Questions</th><th>Marks</th></tr></thead>
                <tbody>{exam.pattern.sections.map((s) => <tr key={s.subject} className="border-t border-line"><td className="py-2 pr-3">{s.subject}</td><td className="pr-3 tabular-nums">{s.questions}</td><td className="tabular-nums">{s.marks}</td></tr>)}</tbody>
              </table>
            </div>
            {exam.pattern.notes && <p className="mt-3 text-muted">{exam.pattern.notes}</p>}
          </Section>
        )}
        {exam && (
          <>
            <Section title="When it happens"><p>{exam.usualMonths}</p></Section>
            <Section title="How to prepare"><Bullets items={exam.prepStrategy} /></Section>
            {exam.freeResources.length > 0 && <Section title="Free study material"><SourceLinks sources={exam.freeResources} /></Section>}
          </>
        )}

        {(degree || diploma) && (degree ?? diploma)!.specialisations.length > 0 && (
          <Section title="Specialisations you can move into">
            <p className="mb-4 text-muted">Different directions this course can take you. Many need further study, training or experience.</p>
            <ul className="grid gap-3 sm:grid-cols-2">{(degree ?? diploma)!.specialisations.map((s) => <li key={s.name} className="rounded-2xl bg-surface-2 p-4"><h3 className="!text-lg">{s.name}</h3><p className="text-muted">{s.description}</p></li>)}</ul>
          </Section>
        )}

        <RouteMap steps={routeSteps(type, item, cards)} />

        {item.careers.length > 0 && (
          <Section title="Career options">
            <ul className="grid gap-3 sm:grid-cols-2">{item.careers.map((c) => <li key={c.title} className="rounded-2xl bg-surface-2 p-4"><h3 className="!text-lg">{c.title}</h3>{c.description && <p className="text-muted">{c.description}</p>}</li>)}</ul>
          </Section>
        )}

        {(degree || diploma) && (degree ?? diploma)!.governmentExamsAfter.length > 0 && <Section title="Government exams and jobs you can aim for later"><Bullets items={(degree ?? diploma)!.governmentExamsAfter} /></Section>}
        {degree && degree.higherStudies.length > 0 && <Section title="Higher studies"><Bullets items={degree.higherStudies} /></Section>}
        {diploma && diploma.level === "after-12th" && (
          <Section title="Lateral entry into a degree">
            {diploma.lateralEntry.length > 0 ? (
              <>
                <p className="mb-4 text-muted">After this diploma you may be able to continue straight into a degree.</p>
                <Link to={`/diplomas/${slug}/lateral-entry`} state={{ crumbs: here }} className="btn btn-primary">See lateral entry options →</Link>
              </>
            ) : (
              <p className="text-muted">We do not know of a common lateral entry route for this diploma. You can still apply to degrees that accept Class 12 students.</p>
            )}
          </Section>
        )}
        {diploma && diploma.level === "after-10th" && diploma.lateralEntry.length > 0 && <Link to={`/diplomas/${slug}/lateral-entry`} state={{ crumbs: here }} className="btn btn-primary">See lateral entry options →</Link>}
        {degree && (
          <Section title="Top colleges">
            {degree.collegeList ? (
              <>
                <p className="mb-4 text-muted">Government and private colleges from the national ranking for this field.</p>
                <Link to={`/degrees/${slug}/colleges`} state={{ crumbs: here }} className="btn btn-primary">See top colleges →</Link>
              </>
            ) : (
              <p className="text-muted">We have not added a ranked college list for this course yet. Check that a college is recognised before you apply.</p>
            )}
          </Section>
        )}
        {stream && stream.examsToPrepare.length > 0 && <Section title="National exams you can prepare for in Class 11 and 12"><Links type="exam" slugs={stream.examsToPrepare} cards={cards} /></Section>}
        {stream && <Link to={`/after-12th/${slug}`} className="btn btn-primary">See what comes after {stream.shortName} →</Link>}
        {exam && courses.length > 0 && (
          <Section title="Courses that admit through this exam">
            <ul className="flex flex-wrap gap-2">
              {courses.map((c) => <li key={c.id}><Link className="chip !min-h-11 hover:text-accent" to={itemPath(c.type, c.slug)}>{c.shortName} →</Link></li>)}
            </ul>
          </Section>
        )}

        <Section title="Sources">
          <SourceLinks sources={item.sources} />
          <p className="mt-3 text-sm text-muted">{item.lastVerified ? `Last checked on ${new Date(item.lastVerified).toLocaleDateString("en-IN", { dateStyle: "medium" })}.` : "Verification pending."} Rules change, so confirm on the official website before applying.</p>
        </Section>

        {related.length > 0 && <section><h2 className="mb-4">You may also look at</h2><CardGrid cards={related} /></section>}
      </article>
    </Page>
  );
}
