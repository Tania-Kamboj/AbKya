import { useParams } from "react-router";
import { Page } from "../../components/layout/Page";
import { Loading } from "../../components/ui/states";
import { RankingNotice } from "../../features/colleges/RankingNotice";
import { useDegreeColleges } from "../../features/colleges/useDegreeColleges";
import { Chips, Links, Section } from "../../features/details/components/sections";
import { useIndex } from "../../features/content/useContent";
import { NotFound } from "../errors/NotFound";

export function CollegeDetail() {
  const { slug = "", college: collegeSlug = "" } = useParams();
  const { degree, list, trail, loading, failed } = useDegreeColleges(slug);
  const index = useIndex();
  if (failed) return <NotFound />;
  if (loading || !index.data) return <Page title="College"><Loading /></Page>;
  const college = list?.colleges.find((c) => c.slug === collegeSlug);
  if (!list || !college) return <NotFound />;
  const d = degree.data!;
  const search = (what: string) => `https://www.google.com/search?q=${encodeURIComponent(`${college.name} ${college.city} ${what} official`)}`;
  // A fact is shown only when it has been added to the data file; otherwise the student is sent to look it up.
  const Fact = ({ value, lookup }: { value?: string; lookup: string }) =>
    value ? <p>{value}</p> : (
      <p className="text-muted">Not verified yet. <a className="link" href={search(lookup)} target="_blank" rel="noopener noreferrer">Find it on the college's official website</a></p>
    );
  return (
    <Page title={college.name} crumbs={[...trail, { label: college.name }]} narrow>
      <article className="space-y-5">
        <header className="glass p-6">
          <p className="flex flex-wrap gap-2"><span className="chip capitalize">{college.ownership}</span><span className="chip">NIRF {list.year} {list.title} rank #{college.rank}</span></p>
          <h1 className="mt-3 !text-4xl">{college.name}</h1>
          <p className="mt-2 text-lg text-muted">{college.city === college.state ? college.city : `${college.city}, ${college.state}`}</p>
          {college.website && <a className="btn btn-secondary mt-4" href={college.website} target="_blank" rel="noopener noreferrer">Official website ↗</a>}
        </header>
        <RankingNotice list={list} />
        <Section title="Eligibility">
          {college.eligibility ? <p>{college.eligibility}</p> : <><p><strong>General rule for {d.shortName}:</strong> {d.eligibility}</p><p className="mt-2 text-muted">This college may set higher marks. Check its admission notice.</p></>}
        </Section>
        <Section title="Entrance exam and admission"><p className="mb-3">{college.admission}</p><Links type="exam" slugs={d.entranceExams} cards={index.data.cards} /></Section>
        <Section title="Fee structure"><Fact value={college.fees} lookup={`${d.shortName} fee structure`} /></Section>
        <Section title="Core subjects"><Chips items={d.coreSubjects} /><p className="mt-3 text-muted">Typical subjects for {d.shortName}. The college syllabus may differ.</p></Section>
        <Section title="Placement record"><Fact value={college.placement} lookup="placement report NIRF data" /></Section>
        <Section title="Hostel"><Fact value={college.hostel} lookup="hostel accommodation" /></Section>
        <Section title="Attendance rule"><Fact value={college.attendance} lookup="minimum attendance rule" /></Section>
      </article>
    </Page>
  );
}
