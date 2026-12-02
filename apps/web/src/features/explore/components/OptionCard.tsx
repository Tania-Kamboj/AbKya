import { type Card } from "@app/shared";
import { Link, useLocation } from "react-router";
import { Depth } from "../../../components/cards/Depth";
import { Crumb } from "../../../types/navigation";
import { TYPE_LABEL, colorFor } from "../../../utils/colors";
import { itemPath } from "../../../utils/content";
import { BookmarkButton } from "../../bookmarks/components/BookmarkButton";

export function OptionCard({ card, crumbs }: { card: Card; crumbs?: Crumb[] }) {
  const color = colorFor(card);
  const location = useLocation();
  return (
    <Depth color={color}>
      <div className="flex h-full flex-col gap-3 p-5">
        <div className="lift flex items-start justify-between gap-3">
          <span className="chip" style={{ borderColor: color }}>
            {TYPE_LABEL[card.type]}
            {card.duration ? ` · ${card.duration.split(" (")[0]}` : ""}
          </span>
          <BookmarkButton type={card.type} slug={card.slug} name={card.shortName} />
        </div>
        <h3>{card.shortName}</h3>
        <p className="text-muted">{card.summary}</p>
        <Link to={itemPath(card.type, card.slug)} state={crumbs ? { crumbs, from: location.pathname } : undefined} className="link mt-auto inline-flex min-h-11 items-center font-bold">
          View details →<span className="sr-only"> about {card.name}</span>
        </Link>
      </div>
    </Depth>
  );
}
