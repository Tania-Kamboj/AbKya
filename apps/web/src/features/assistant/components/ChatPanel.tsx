import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useLocation } from "react-router";
import type { CollegeList, ItemByType, ItemType, SwitchRule } from "@app/shared";
import { BRAND } from "../../../config/brand";
import { getData } from "../../../services/content.service";
import { useIndex } from "../../content/useContent";
import { guide, startChoice } from "../engine/guide";
import { createAssistant } from "../engine/respond";
import type { Choice, Knowledge } from "../engine/types";
import { useAssistant } from "../store";
import { ReplyView } from "./ReplyView";

const STARTERS = ["Options after 12th PCB", "Can I switch from commerce to design?", "BCA vs B.Tech CSE", "What is lateral entry?"];

export default function ChatPanel() {
  const { messages, add, clear, setOpen } = useAssistant();
  const index = useIndex();
  const qc = useQueryClient();
  const { pathname } = useLocation();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const brain = useMemo(() => {
    if (!index.data) return null;
    const load = <T,>(path: string) => qc.fetchQuery({ queryKey: ["assistant", path], queryFn: () => getData<T>(path), staleTime: 60 * 60 * 1000 });
    const knowledge: Knowledge = {
      cards: index.data.cards,
      categories: index.data.categories,
      switchRules: () => load<SwitchRule[]>("switch.json"),
      colleges: () => load<CollegeList[]>("colleges.json"),
      item: <T extends ItemType>(type: T, slug: string) => load<ItemByType[T]>(`${type}/${slug}.json`),
    };
    return { knowledge, respond: createAssistant(knowledge) };
  }, [index.data, qc]);

  useEffect(() => {
    input.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const asked = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (messages.at(-1)?.from === "student") end.current?.scrollIntoView({ block: "end" });
  }, [messages]);

  // The option on the page the student is reading, if any.
  const [, section, slug] = pathname.match(/^\/(degrees|diplomas|exams)\/([^/]+)$/) ?? [];
  const current = index.data?.cards.find((c) => c.type === section?.slice(0, -1) && c.slug === slug);

  const lastQuestion = [...messages].reverse().find((m) => m.from === "student")?.id;

  const send = async (message: string) => {
    if (!brain || busy || !message.trim()) return;
    add({ from: "student", text: message.trim() });
    setText("");
    setBusy(true);
    try {
      // A short pause, so the answer reads like a conversation.
      const [reply] = await Promise.all([brain.respond(message), new Promise((done) => setTimeout(done, 500))]);
      add({ from: "helper", reply });
      // Start reading from the student's question, not from the bottom of a long answer.
      requestAnimationFrame(() => asked.current?.scrollIntoView({ block: "start" }));
    } catch {
      add({ from: "helper", reply: { text: ["I could not load that information. Check your internet and try again."] } });
    } finally {
      setBusy(false);
    }
  };
  const choose = (choice: Choice) => {
    if (choice.send) return void send(choice.send);
    if (!brain || !choice.step) return;
    add({ from: "student", text: choice.label });
    add({ from: "helper", reply: guide(choice.step, brain.knowledge) });
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    void send(text);
  };
  // On phones the panel covers the page, so close it when a link is followed.
  const onNavigate = () => window.innerWidth < 768 && setOpen(false);

  return (
    <section aria-label={`Ask ${BRAND.plain}`} className="page-in fixed inset-x-2 bottom-2 z-40 flex h-[min(80dvh,40rem)] flex-col rounded-3xl border border-line bg-surface shadow-2xl sm:inset-x-auto sm:right-4 sm:bottom-4 sm:w-[24rem]">
      <header className="flex items-center gap-3 border-b border-line p-3">
        <img src="/favicon.svg" alt="" width="34" height="34" />
        <div className="min-w-0 flex-1">
          <h2 className="!text-lg">Ask {BRAND.plain}</h2>
          <p className="text-xs text-muted">Automatic helper, not a person or AI</p>
        </div>
        {messages.length > 0 && <button type="button" className="btn btn-ghost !min-h-9 !px-2 text-sm" onClick={clear}>Clear</button>}
        <button type="button" className="btn btn-ghost !min-h-9 !px-3" onClick={() => setOpen(false)} aria-label="Close helper">✕</button>
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto p-3 text-[0.95rem]" role="log" aria-live="polite">
        <ReplyView
          reply={{
            text: ["Hey! 👋 Confused about what to do next? That is completely okay.", "Ask me in your own words, and I will explain your options. I only use what is written on this site."],
            choices: [startChoice, ...(current ? [{ label: `Colleges for ${current.shortName}`, send: `${current.shortName} colleges` }].filter(() => current.type === "degree") : []), ...STARTERS.map((s) => ({ label: s, send: s }))],
          }}
          onChoice={choose}
          onNavigate={onNavigate}
        />
        {messages.map((m) =>
          m.from === "student" ? (
            <p key={m.id} ref={m.id === lastQuestion ? asked : undefined} className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-signal px-3.5 py-2 font-semibold text-[#0d0f0c]">{m.text}</p>
          ) : (
            <ReplyView key={m.id} reply={m.reply} onChoice={choose} onNavigate={onNavigate} />
          ),
        )}
        {busy && <p className="w-fit animate-pulse rounded-2xl rounded-bl-md border border-line bg-surface-2 px-3.5 py-2 text-muted">Thinking…</p>}
        {index.isError && <p className="text-danger">The information could not be loaded. Check your internet.</p>}
        <div ref={end} />
      </div>

      <form onSubmit={submit} className="flex gap-2 border-t border-line p-3">
        <input ref={input} className="field" value={text} onChange={(e) => setText(e.target.value)} maxLength={300} placeholder="Type your question" aria-label="Your question" />
        <button className="btn btn-primary shrink-0" disabled={!brain || busy || !text.trim()}>Send</button>
      </form>
    </section>
  );
}
