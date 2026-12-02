import { type ReactNode } from "react";
import { Page } from "../../../components/layout/Page";

export function Shell({ title, heading, intro, children }: { title: string; heading: ReactNode; intro?: string; children: ReactNode }) {
  return (
    <Page title={title} narrow="small">
      <div className="glass p-6 sm:p-8">
        <h1 className="!text-3xl">{heading}</h1>
        {intro && <p className="mt-2 text-muted">{intro}</p>}
        <div className="mt-6">{children}</div>
      </div>
    </Page>
  );
}
