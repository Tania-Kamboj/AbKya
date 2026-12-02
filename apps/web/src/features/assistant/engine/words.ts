// Words students type, in English and Hinglish.
import type { StreamSlug } from "@app/shared";

export const DISTRESS = /\b(suicid\w*|kill (myself|me)|end my life|self.?harm|want to die|mar(na)? (jana|jaana|chahta|chahti|jau|jaun)|marna hai|jeena nahi|jina nahi|depress\w*|hopeless|bahut (pareshan|tension|dar)|anxiety|panic|fail ho (gaya|gayi))\b/i;
export const GREETING = /^(hi+|hii+|hello+|hey+|namaste|namaskar|good (morning|evening|afternoon)|help)\b[\s!.?]*$/i;
export const THANKS = /^(thanks?|thank you|thankyou|dhanyawad|shukriya|ok+|okay|bye)\b[\s!.]*$/i;
export const UNCHECKED = /\b(fees?|fee structure|cost|kharcha|salary|package|cut.?offs?|last date|exam date|dates?|kab (hai|hoga)|seats?|placement|hostel|scholarship)\b/i;
export const COLLEGE = /\b(colleges?|institutes?|university|universities)\b/i;
export const COMPARE = /\s+(?:vs\.?|versus|v\/s)\s+/i;
export const DIFFERENCE = /\b(?:difference|compare|farak|antar)\b(?:\s+(?:between|of))?\s+(.+?)\s+(?:and|aur|&|or|ya)\s+(.+)/i;
export const SWITCH = /\b(switch|change|badal\w*|shift)\b|\bfrom\b.+\bto\b|\b(commerce|arts|pcm|pcb|science)\b.+\bse\b/i;
export const LATERAL = /\b(lateral|ke baad|after (my )?diploma|after d\.? ?pharm|after polytechnic|after gnm|after dmlt)\b/i;

/** Filler words removed before searching. */
export const STOPWORDS = new Set(
  ("a an the is are am i my me we you to of in on for and or with what which how can do does should want wants become be after about tell show give best good option options course courses " +
    "kya kaise kaun kaunsa kaunse hai hain ho hoon mujhe mera meri main mai karna karni karun kar sakta sakti sakte chahta chahti chahiye banna banne ke ki ka ko se me mein liye aur ya bhi toh to batao bataiye please plz sir madam baad pasand interest interested " +
    "done did completed finished passed study studied studying now then also if that this it its yes yeas yess could would will like wish wanna pursue pursuing get go into field line career from know let some any someone student mein kiya gaya gayi hu hun raha rahi jaana jana join possible kr kru krna kese possible there much more really very hey hello hi have has love loves banana banani seekhna").split(" "),
);

export function findStreams(q: string): StreamSlug[] {
  const found: StreamSlug[] = [];
  if (/\bpcmb\b/.test(q)) found.push("pcmb");
  if (/\bpcm\b|non.?medical/.test(q)) found.push("pcm");
  if (/\bpcb\b|\bbio(logy)? (stream|student)/.test(q)) found.push("pcb");
  if (/\bcommerce\b/.test(q)) {
    const without = /(without|bina|no) maths?/.test(q);
    found.push(!without && /\bmaths?\b/.test(q) ? "commerce-maths" : "commerce");
  }
  if (/\barts\b|\bhumanities\b/.test(q)) found.push("arts");
  return found;
}

export const findLevel = (q: string) =>
  /\b(10|10th|tenth|class 10|dasvi|dasvin|matric)\b/.test(q) ? ("10th" as const) : /\b(12|12th|twelfth|class 12|barvi|barahvi|inter)\b/.test(q) ? ("12th" as const) : undefined;

export const findKind = (q: string) =>
  /\bdiplomas?\b|\bpolytechnic\b|\biti\b/.test(q) ? ("diploma" as const) : /\bexams?\b|\bentrance\b/.test(q) ? ("exam" as const) : /\bdegrees?\b|\bgraduation\b/.test(q) ? ("degree" as const) : undefined;

/** Where a student wants to move to, matched with the targets in our switch rules. */
export const SWITCH_TARGETS: [RegExp, string[]][] = [
  [/\blaw\b|\bllb\b/, ["law"]],
  [/\bdesign\b|\bfashion\b/, ["design"]],
  [/\bmanagement\b|\bbba\b/, ["commerce-management"]],
  [/\bmedia\b|\bjournalism\b/, ["media"]],
  [/\bengineering\b|\bb\.?tech\b/, ["engineering-technology"]],
  [/\bmedical\b|\bmbbs\b|\bdoctor\b|\bneet\b/, ["medical"]],
  [/\bcomputers?\b|\bbca\b|\bcoding\b|\bit\b/, ["computer-applications"]],
  [/\bscience\b/, ["engineering-technology", "medical", "computer-applications"]],
];

export const INTERESTS: { id: string; label: string; categories: string[]; field?: string }[] = [
  { id: "computers", label: "Computers & tech", categories: ["computer-applications", "engineering-technology"], field: "Computers & IT" },
  { id: "health", label: "Health & care", categories: ["medical", "nursing-allied"], field: "Health & Paramedical" },
  { id: "design", label: "Drawing & design", categories: ["design", "architecture-planning", "fine-performing-arts"], field: "Design & Fashion" },
  { id: "business", label: "Business & money", categories: ["commerce-management", "professional"], field: "Business, Finance & Office" },
  { id: "society", label: "Law & society", categories: ["law", "arts-humanities"], field: "Languages, Education & Social" },
  { id: "media", label: "Media & performing", categories: ["media"], field: "Media & Performing Arts" },
  { id: "travel", label: "Hotels & travel", categories: ["hospitality-travel"], field: "Hotel, Travel & Aviation" },
  { id: "nature", label: "Farming & science", categories: ["agriculture", "pure-sciences"], field: "Agriculture & Food" },
  { id: "teaching", label: "Teaching & sports", categories: ["education-social"] },
];
