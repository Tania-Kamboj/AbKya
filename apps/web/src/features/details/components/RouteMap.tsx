import { Section } from "./sections";

/** The path from the student to the jobs, drawn as a road. */
export function RouteMap({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <Section title="Your route">
      <ol className="relative">
        {steps.map((s, i) => (
          <li key={s.title} className="relative pb-6 pl-10 last:pb-0">
            {i < steps.length - 1 && (
              <svg aria-hidden className="absolute top-4 left-[7px] h-full w-1"><line x1="2" y1="0" x2="2" y2="100%" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" className="route-draw" /></svg>
            )}
            <span aria-hidden className={`absolute top-1 left-0 size-[18px] rounded-full border-[3px] border-accent ${i === 0 ? "bg-accent" : "bg-surface"}`} />
            <p className="font-bold">{s.title}</p>
            <p className="text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
