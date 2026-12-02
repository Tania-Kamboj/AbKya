import { Link } from "react-router";
import { Doc } from "../../features/info/components/Doc";

export const Sources = () => (
  <Doc title="How we check data" heading={<>How we <em>check</em> data</>} intro="One wrong rule can cost a student a year. This is our process." sections={[
    ["Official sources", <p key="1">Eligibility, exam patterns, fees and dates must come from the regulator, the body that conducts the exam, or the university's own notice.</p>],
    ["Two people", <p key="2">The person who writes a page cannot approve it. A second person compares each fact with the source.</p>],
    ["Dates and money", <p key="3">We describe the usual months and link the official site instead of promising exact dates. Fee figures are shown only with the year and source.</p>],
    ["Pages still being checked", <p key="4">A notice appears on any page that has not finished review. Verified pages show the date they were last checked, and are re-checked within 12 months.</p>],
    ["Found a mistake?", <p key="5">Please <Link className="link" to="/contact">tell us</Link>. We aim to fix it within 7 days.</p>],
  ]} />
);
