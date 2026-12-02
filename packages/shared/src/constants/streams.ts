export const STREAM_SLUGS = ["pcm", "pcb", "pcmb", "commerce-maths", "commerce", "arts"] as const;

export type StreamSlug = (typeof STREAM_SLUGS)[number];

export const STREAMS: readonly { slug: StreamSlug; label: string; short: string; color: string; blurb: string }[] = [
  { slug: "pcm", label: "Science (PCM)", short: "PCM", color: "#A9DCE3", blurb: "Physics, Chemistry, Mathematics" },
  { slug: "pcb", label: "Science (PCB)", short: "PCB", color: "#9BC88B", blurb: "Physics, Chemistry, Biology" },
  { slug: "pcmb", label: "Science (PCMB)", short: "PCMB", color: "#8FD3B6", blurb: "Physics, Chemistry, Maths and Biology" },
  { slug: "commerce-maths", label: "Commerce with Maths", short: "Commerce + Maths", color: "#D6C48A", blurb: "Accounts, Business, Economics and Maths" },
  { slug: "commerce", label: "Commerce without Maths", short: "Commerce", color: "#BFA46A", blurb: "Accounts, Business Studies, Economics" },
  { slug: "arts", label: "Arts / Humanities", short: "Arts", color: "#F2B8C6", blurb: "History, Political Science, Psychology and more" },
];
