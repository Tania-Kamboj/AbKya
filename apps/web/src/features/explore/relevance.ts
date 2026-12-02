// What a student of each stream most likely wants to see comes first.
// To change the order on the site, reorder these lists.
import { type Card, type Category } from "@app/shared";

const CATEGORIES: Record<string, string> = {
  pcm: "engineering-technology architecture-planning computer-applications pure-sciences professional hospitality-travel design agriculture commerce-management law vocational media education-social arts-humanities fine-performing-arts",
  pcb: "medical nursing-allied pure-sciences agriculture education-social vocational hospitality-travel design law commerce-management computer-applications arts-humanities media professional fine-performing-arts",
  pcmb: "engineering-technology medical nursing-allied pure-sciences agriculture architecture-planning computer-applications professional design hospitality-travel law commerce-management education-social vocational media arts-humanities fine-performing-arts",
  "commerce-maths": "commerce-management professional computer-applications law hospitality-travel media design vocational education-social arts-humanities pure-sciences fine-performing-arts",
  commerce: "commerce-management professional law hospitality-travel media design computer-applications vocational education-social arts-humanities fine-performing-arts",
  arts: "arts-humanities law media design fine-performing-arts education-social hospitality-travel commerce-management vocational computer-applications professional",
};

const business = "Business, Finance & Office";
const computers = "Computers & IT";
const design = "Design & Fashion";
const health = "Health & Paramedical";
const engineering = "Engineering & Technical";
const farming = "Agriculture & Food";
const social = "Languages, Education & Social";
const media = "Media & Performing Arts";
const hotel = "Hotel, Travel & Aviation";
const skills = "Beauty, Safety & Skills";

const FIELDS: Record<string, string[]> = {
  pcm: [engineering, computers, design, hotel, farming, media, business, social, skills, health],
  pcb: [health, farming, social, hotel, skills, design, business, media, computers, engineering],
  pcmb: [health, engineering, farming, computers, design, hotel, social, business, media, skills],
  "commerce-maths": [business, computers, hotel, media, design, social, skills, health],
  commerce: [business, hotel, computers, media, design, social, skills, health],
  arts: [social, media, design, hotel, business, skills, computers, health],
};

const commerceFirst = "bcom bcom-hons ca bba cs cma bfia bms ipm bba-finance bba-banking ba-economics bsc-actuarial bca ba-llb bba-llb bcom-llb dip-accounting-tally dip-banking-finance dip-taxation dip-stock-market dip-business-admin dip-digital-marketing ca-foundation cuet-ug ipmat clat nchm-jee nid-dat nift";
const scienceHealth = "mbbs bds bams bhms bvsc-ah bsc-nursing bpharm bpt bsc-mlt bsc-radiology d-pharm gnm dmlt bsc-biotechnology bsc-microbiology bsc-zoology bsc-botany bsc-genetics bsc-biochemistry bsc-forensic bsc-agriculture neet-ug";
const scienceTech = "btech-cse btech-ai-ds btech-it btech-ece btech-electrical btech-mechanical btech-civil barch bca bsc-computer-science bsc-data-science bsc-mathematics bsc-physics bsc-chemistry dip-software-dev dip-computer-applications jee-main jee-advanced";

/** Items that lead their group, most wanted first. Anything not listed follows. */
const FIRST: Record<string, string> = {
  pcm: `${scienceTech} nda nata cuet-ug uceed nid-dat nift nchm-jee clat ipmat ca-foundation`,
  pcb: `${scienceHealth} cuet-ug nchm-jee nid-dat nift clat ipmat ca-foundation`,
  pcmb: `btech-cse mbbs jee-main neet-ug jee-advanced ${scienceTech} ${scienceHealth} nda cuet-ug nata uceed nid-dat nift nchm-jee clat ipmat ca-foundation`,
  "commerce-maths": commerceFirst,
  commerce: commerceFirst,
  arts: "ba-political-science ba-history ba-english ba-psychology ba-geography ba-sociology ba-hindi ba-public-administration ba-llb bjmc bdes bfa-painting bsw itep deled cuet-ug clat nid-dat nift nda",
  "after-10th": "pcm pcb commerce-maths commerce arts pcmb polytechnic-computer polytechnic-mechanical polytechnic-civil polytechnic-electronics iti-electrician iti-copa polytechnic-entrance",
};

const STREAM_WIDE = 6;

const at = (list: readonly string[], value: string) => {
  const i = list.indexOf(value);
  return i < 0 ? list.length : i;
};

const categoriesOf = (stream: string) => CATEGORIES[stream]?.split(" ") ?? [];

const groupRank = (c: Card, stream: string) =>
  c.type === "degree" ? at(categoriesOf(stream), c.category ?? "") : c.type === "diploma" ? at(FIELDS[stream] ?? [], c.field ?? "") : 0;

/** Order: field closest to the stream, then best-known options, then courses meant for fewer streams, then name. */
export function rankCards(cards: Card[], stream: string): Card[] {
  const first = FIRST[stream]?.split(" ") ?? [];
  const width = (c: Card) => c.streams.length || STREAM_WIDE;
  return [...cards].sort((a, b) => groupRank(a, stream) - groupRank(b, stream) || at(first, a.slug) - at(first, b.slug) || width(a) - width(b) || a.name.localeCompare(b.name));
}

export function rankCategories<T extends Pick<Category, "slug">>(categories: T[], stream: string): T[] {
  const order = categoriesOf(stream);
  return [...categories].sort((a, b) => at(order, a.slug) - at(order, b.slug));
}

export function rankFields(fields: string[], stream: string): string[] {
  const order = FIELDS[stream] ?? [];
  return [...fields].sort((a, b) => at(order, a) - at(order, b) || a.localeCompare(b));
}
