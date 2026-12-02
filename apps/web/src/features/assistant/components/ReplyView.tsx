import { Link } from "react-router";
import { BookmarkButton } from "../../bookmarks/components/BookmarkButton";
import { colorFor } from "../../../utils/colors";
import { itemPath } from "../../../utils/content";
import type { Choice, Reply } from "../engine/types";

export function ReplyView({ reply, onChoice, onNavigate }: { reply: Reply; onChoice: (choice: Choice) => void; onNavigate: () => void }) {
  return (
    <div className="space-y-2">
      <div className="max-w-[92%] space-y-1.5 rounded-2xl rounded-bl-md border border-line bg-surface-2 px-3.5 py-2.5">
        {reply.text.map((line) => <p key={line}>{line}</p>)}
      </div>
      {reply.table && (
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full text-left text-sm">
            <thead><tr className="bg-surface-2"><th className="p-2" /><th className="p-2">{reply.table.heads[0]}</th><th className="p-2">{reply.table.heads[1]}</th></tr></thead>
            <tbody>{reply.table.rows.map(([key, a, b]) => <tr key={key} className="border-t border-line align-top"><th className="p-2 font-bold text-muted">{key}</th><td className="p-2">{a}</td><td className="p-2">{b}</td></tr>)}</tbody>
          </table>
        </div>
      )}
      {reply.cardsTitle && <p className="px-1 pt-1 font-bold">{reply.cardsTitle}</p>}
      {reply.cards && (
        <ul className="space-y-1.5">
          {reply.cards.map((card) => (
            <li key={card.id} className="flex items-center gap-2 rounded-2xl border border-line bg-surface p-2" style={{ borderLeftColor: colorFor(card), borderLeftWidth: 4 }}>
              <Link to={itemPath(card.type, card.slug)} onClick={onNavigate} className="min-w-0 flex-1 px-1">
                <strong className="block">{card.shortName}</strong>
                <span className="block text-xs text-muted">{card.type[0]!.toUpperCase() + card.type.slice(1)}{card.duration ? ` · ${card.duration.split(" (")[0]}` : ""}{card.draft ? " · still being checked" : ""}</span>
              </Link>
              <BookmarkButton type={card.type} slug={card.slug} name={card.shortName} />
            </li>
          ))}
        </ul>
      )}
      {(reply.links || reply.external) && (
        <ul className="flex flex-col items-start gap-1">
          {reply.links?.map((l) => <li key={l.to}><Link to={l.to} onClick={onNavigate} className="link inline-flex min-h-9 items-center font-bold">{l.label} →</Link></li>)}
          {reply.external?.map((l) => <li key={l.href}><a href={l.href} className="btn btn-primary">{l.label}</a></li>)}
        </ul>
      )}
      {reply.choices && reply.choices.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {reply.choices.map((c) => <li key={c.label}><button type="button" className="chip !min-h-10 cursor-pointer hover:text-accent" onClick={() => onChoice(c)}>{c.label}</button></li>)}
        </ul>
      )}
    </div>
  );
}
