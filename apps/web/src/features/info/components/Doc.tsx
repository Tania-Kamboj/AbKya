import { type ReactNode } from "react";
import { Page } from "../../../components/layout/Page";
import { BRAND } from "../../../config/brand";

export function Doc({ title, heading, intro, sections }: { title: string; heading: ReactNode; intro?: string; sections: [string, ReactNode][] }) {
  return (
    <Page title={title} narrow>
      <h1>{heading}</h1>
      {intro && <p className="mt-3 text-lg text-muted">{intro}</p>}
      <div className="mt-6 space-y-4">
        {sections.map(([h, body]) => (
          <section key={h} className="glass p-6">
            <h2 className="mb-2 !text-2xl">{h}</h2>
            <div className="space-y-3">{body}</div>
          </section>
        ))}
      </div>
    </Page>
  );
}

export const List = ({ items }: { items: ReactNode[] }) => <ul className="list-disc space-y-1.5 pl-5">{items.map((i, n) => <li key={n}>{i}</li>)}</ul>;

export const n = BRAND.plain;
