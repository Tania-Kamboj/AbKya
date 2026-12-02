import { type Card } from "@app/shared";
import { useMemo } from "react";
import { buildSearch } from "../buildSearch";

export function useSearch(cards: Card[] | undefined, query: string) {
  const run = useMemo(() => (cards ? buildSearch(cards) : null), [cards]);
  return useMemo(() => run?.(query) ?? [], [run, query]);
}
