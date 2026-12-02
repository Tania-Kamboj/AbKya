import { categorySchema, collegeListSchema, degreeSchema, diplomaSchema, examSchema, streamSchema, switchRuleSchema, type Category, type CollegeList, type Degree, type Diploma, type Exam, type Stream, type SwitchRule } from "@app/shared";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { basename, join, sep } from "node:path";
import { parse } from "yaml";
import { z } from "zod";
import { BANNED } from "./banned-words";
import { DATA_DIR } from "./paths";
import { Content, Report } from "./types";

export const fileName = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Reads every .yaml file in a folder and its sub-folders.
 * A file holds either one item (named after its slug) or a list of items grouped together.
 * For grouped folders, `expectedFile` says which file each item belongs in.
 */
function readDir<T extends { slug: string }>(folder: string, schema: z.ZodType<T>, errors: string[], expectedFile?: (item: T) => string): T[] {
  const dir = join(DATA_DIR, folder);
  if (!existsSync(dir)) return [];
  const out: T[] = [];
  const seen = new Set<string>();
  const files = (readdirSync(dir, { recursive: true }) as string[]).map((f) => f.split(sep).join("/")).filter((f) => f.endsWith(".yaml")).sort();
  for (const file of files) {
    const where = `${folder}/${file}`;
    const source = readFileSync(join(dir, file), "utf8");
    let raw: unknown;
    try {
      raw = parse(source);
    } catch (e) {
      errors.push(`${where}: invalid YAML: ${(e as Error).message}`);
      continue;
    }
    const lower = source.toLowerCase();
    for (const word of BANNED) {
      if (new RegExp(`\\b${word}\\b`).test(lower)) errors.push(`${where}: banned word "${word}"`);
    }
    for (const [index, entry] of (Array.isArray(raw) ? raw : [raw]).entries()) {
      const label = Array.isArray(raw) ? `${where} (${(entry as { slug?: string })?.slug ?? `item ${index + 1}`})` : where;
      const result = schema.safeParse(entry);
      if (!result.success) {
        for (const issue of result.error.issues) errors.push(`${label}: ${issue.path.join(".")} ${issue.message}`);
        continue;
      }
      const item = result.data;
      if (expectedFile) {
        if (file !== expectedFile(item)) errors.push(`${label}: this belongs in ${folder}/${expectedFile(item)}`);
      } else if (item.slug !== basename(file, ".yaml")) errors.push(`${label}: slug must match the file name`);
      if (seen.has(item.slug)) errors.push(`${label}: the slug "${item.slug}" is used twice`);
      seen.add(item.slug);
      out.push(item);
    }
  }
  // Keep a stable order no matter which file an item sits in.
  return out.sort((x, y) => x.slug.localeCompare(y.slug));
}

export function loadContent(today = new Date()): Report {
  const errors: string[] = [];
  const warnings: string[] = [];
  const content: Content = {
    streams: readDir<Stream>("streams", streamSchema, errors),
    categories: readDir<Category>("categories", categorySchema, errors),
    degrees: readDir<Degree>("degrees", degreeSchema, errors, (d) => `${d.category}.yaml`),
    diplomas: readDir<Diploma>("diplomas", diplomaSchema, errors, (d) => `${d.level}/${fileName(d.field)}.yaml`),
    exams: readDir<Exam>("exams", examSchema, errors),
    switchRules: readDir<SwitchRule>("switch-rules", switchRuleSchema, errors),
    colleges: readDir<CollegeList>("colleges", collegeListSchema, errors),
  };

  const has = (list: { slug: string }[]) => new Set(list.map((i) => i.slug));
  const exams = has(content.exams);
  const degrees = has(content.degrees);
  const categories = has(content.categories);
  const need = (set: Set<string>, refs: string[], where: string, kind: string) => {
    for (const ref of refs) if (!set.has(ref)) errors.push(`${where}: unknown ${kind} "${ref}"`);
  };

  for (const s of content.streams) {
    need(exams, s.examsToPrepare, `stream ${s.slug}`, "exam");
    need(categories, s.degreeCategories, `stream ${s.slug}`, "category");
  }
  for (const d of content.degrees) {
    need(exams, d.entranceExams, `degree ${d.slug}`, "exam");
    need(categories, [d.category], `degree ${d.slug}`, "category");
    if (d.collegeList) need(has(content.colleges), [d.collegeList], `degree ${d.slug}`, "college list");
  }
  for (const d of content.diplomas) {
    need(exams, d.entranceExams, `diploma ${d.slug}`, "exam");
    need(degrees, d.lateralEntry.map((o) => o.degree), `diploma ${d.slug}`, "degree");
  }
  const collegeSlugs = content.colleges.flatMap((l) => l.colleges.map((c) => c.slug));
  for (const s of new Set(collegeSlugs.filter((s, i) => collegeSlugs.indexOf(s) !== i))) errors.push(`colleges: "${s}" is listed twice`);

  const verifiable = [...content.streams, ...content.degrees, ...content.diplomas, ...content.exams, ...content.switchRules, ...content.colleges];
  for (const item of verifiable) {
    if (item.status !== "published") continue;
    if (!item.lastVerified || !item.verifiedBy) {
      errors.push(`${item.slug}: published items need lastVerified and verifiedBy`);
      continue;
    }
    if (!item.sources.some((s) => s.type !== "secondary")) errors.push(`${item.slug}: published items need an official source`);
    const days = (today.getTime() - new Date(item.lastVerified).getTime()) / 86_400_000;
    if (days > 365) errors.push(`${item.slug}: verification is older than 12 months`);
    else if (days > 182) warnings.push(`${item.slug}: verification is older than 6 months`);
  }
  const drafts = verifiable.filter((i) => i.status !== "published").length;
  if (drafts) warnings.push(`${drafts} items are not yet verified (status is not "published")`);

  return { content, errors, warnings };
}
