import { type Card } from "@app/shared";
import { type ReactNode } from "react";
import { Empty } from "../../../components/ui/states";
import { Crumb } from "../../../types/navigation";
import { OptionCard } from "./OptionCard";

export function CardGrid({ cards, crumbs, empty }: { cards: Card[]; crumbs?: Crumb[]; empty?: ReactNode }) {
  if (!cards.length) return <Empty>{empty ?? "We have not added options here yet."}</Empty>;
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => (
        <li key={c.id}>
          <OptionCard card={c} crumbs={crumbs} />
        </li>
      ))}
    </ul>
  );
}
