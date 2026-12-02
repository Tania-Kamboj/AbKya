import { Doc } from "../../features/info/components/Doc";

export const Disclaimer = () => (
  <Doc title="Disclaimer" heading="Disclaimer" sections={[
    ["Information only", <p key="1">We try to keep information correct and cite official sources, but mistakes and out-of-date details are possible.</p>],
    ["Not affiliated", <p key="2">We are not connected with, or approved by, any government body, exam authority, university or college. Their names are used only to describe them.</p>],
    ["External links", <p key="3">We are not responsible for the content of other websites.</p>],
  ]} />
);
