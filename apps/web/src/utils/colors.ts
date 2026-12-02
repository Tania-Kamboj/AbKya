import { STREAMS, type Card, type ItemType } from "@app/shared";

export const TYPE_LABEL: Record<ItemType, string> = { stream: "Stream", degree: "Degree", diploma: "Diploma", exam: "Exam" };

const TYPE_COLOR: Record<ItemType, string> = { stream: "#8FD3B6", degree: "#A9DCE3", diploma: "#A7B0B8", exam: "#F2B8C6" };

export const colorFor = (card: Pick<Card, "type" | "slug">) =>
  (card.type === "stream" && STREAMS.find((s) => s.slug === card.slug)?.color) || TYPE_COLOR[card.type];
