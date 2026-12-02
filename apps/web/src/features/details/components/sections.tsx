import { type Card, type ItemType, type Source } from "@app/shared";
import { type ReactNode } from "react";
import { Link } from "react-router";
import { itemPath } from "../../../utils/content";

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="glass p-6">
      <h2 className="mb-3 !text-2xl">{title}</h2>
      {children}
    </section>
  );
}

export const Bullets = ({ items }: { items: string[] }) => <ul className="list-disc space-y-1.5 pl-5">{items.map((i) => <li key={i}>{i}</li>)}</ul>;

export const Chips = ({ items }: { items: string[] }) => <ul className="flex flex-wrap gap-2">{items.map((i) => <li key={i} className="chip">{i}</li>)}</ul>;

export const Links = ({ type, slugs, cards }: { type: ItemType; slugs: string[]; cards: Card[] }) => (
  <ul className="flex flex-wrap gap-2">
    {slugs.map((slug) => {
      const card = cards.find((c) => c.type === type && c.slug === slug);
      return card && <li key={slug}><Link className="chip !min-h-11 hover:text-accent" to={itemPath(type, slug)}>{card.shortName} →</Link></li>;
    })}
  </ul>
);

export const SourceLinks = ({ sources }: { sources: Source[] }) => (
  <ul className="space-y-1.5">{sources.map((s) => <li key={s.url + s.label}><a className="link" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>
);
