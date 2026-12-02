// Adds a blank course or exam to the right data file.
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { parse, stringify } from "yaml";
import { DATA_DIR } from "./lib/paths";

const USAGE = `Usage:
  npm run content:new -- degree <category> <slug>             e.g. degree law bcom-llb-hons
  npm run content:new -- diploma <level> <field-file> <slug>  e.g. diploma after-12th design-fashion dip-print
  npm run content:new -- exam <field> <slug>                  e.g. exam law ailet`;

const [type, ...rest] = process.argv.slice(2);
const kebab = /^[a-z0-9-]+$/;
const parts = type === "diploma" ? 3 : 2;
if (!["degree", "diploma", "exam"].includes(type ?? "") || rest.length !== parts || !rest.every((p) => kebab.test(p))) {
  console.error(USAGE);
  process.exit(1);
}
const slug = rest.at(-1)!;
const file =
  type === "degree" ? join(DATA_DIR, "degrees", `${rest[0]}.yaml`)
  : type === "diploma" ? join(DATA_DIR, "diplomas", rest[0]!, `${rest[1]}.yaml`)
  : join(DATA_DIR, "exams", rest[0]!, `${slug}.yaml`);

const common = {
  slug, name: "", shortName: "", aliases: [], summary: "", status: "draft", bestIf: [""], notForYouIf: [], interests: [],
  careers: [{ title: "" }], sources: [{ label: "", url: "https://", type: "official" }], lastVerified: null, verifiedBy: null,
};
const existing: Record<string, unknown>[] = type !== "exam" && existsSync(file) ? parse(readFileSync(file, "utf8")) : [];
if (existing.some((i) => i.slug === slug) || (type === "exam" && existsSync(file))) {
  console.error(`"${slug}" already exists in ${file}`);
  process.exit(1);
}
const item =
  type === "degree"
    ? { ...common, category: rest[0], eligibleStreams: ["pcm"], duration: "", eligibility: "", entranceExams: [], coreSubjects: [""], governmentExamsAfter: [], higherStudies: [], specialisations: [] }
    : type === "diploma"
      ? { ...common, level: rest[0], field: existing[0]?.field ?? "", eligibleStreams: [], duration: "", eligibility: "", admissionRoute: "", entranceExams: [], coreSubjects: [""], governmentExamsAfter: [], lateralEntry: [], specialisations: [] }
      : { ...common, fullName: "", conductingBody: "", officialWebsite: "https://", scope: "national", levels: ["after-12th"], eligibleStreams: [], frequency: "", usualMonths: "", mode: "", eligibility: "", subjects: [], prepStrategy: [""] };

mkdirSync(dirname(file), { recursive: true });
if (type === "exam") writeFileSync(file, stringify(item));
else appendFileSync(file, `\n${stringify([item])}`);
console.log(`Added "${slug}" to ${file}. Fill in the blank fields, then run: npm run content:check`);
