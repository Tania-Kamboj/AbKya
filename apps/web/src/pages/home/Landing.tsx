import { STREAMS } from "@app/shared";
import { useEffect } from "react";
import { Link } from "react-router";
import { BRAND } from "../../config/brand";
import { Beat } from "../../features/landing/Beat";
import { useWorld } from "../../store/world.store";

const NOISE = ["“Take science, it is safe”", "“Engineering only”", "“Commerce has no scope”", "“Do what your cousin did”", "“Arts is for weak students”", "“Decide by tonight”"];

export function Landing() {
  const setProgress = useWorld((s) => s.setProgress);
  useEffect(() => {
    document.title = `${BRAND.plain} — What next after 10th & 12th?`;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [setProgress]);

  return (
    <>
      <Beat>
        <p className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-muted">Parents, relatives, neighbours…</p>
        <h1 className="!text-[clamp(2.5rem,8.5vw,6rem)]"><span className="whitespace-nowrap">Everyone’s asking</span><br /><em>“What next?”</em></h1>
        <p className="mx-auto mt-6 max-w-xl text-balance text-[clamp(1.1rem,2.4vw,1.35rem)] font-semibold">
          Find your own path after 10th &amp; 12th with <span className="text-accent">{BRAND.name}</span>
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/after-10th" className="btn btn-primary">Start after 10th</Link>
          <Link to="/after-12th" className="btn glass">Start after 12th</Link>
        </div>
        <Link to="/about" className="link mt-5 inline-flex min-h-11 items-center font-bold">Why we built {BRAND.name} →</Link>
        <p className="drift mt-8 text-sm text-muted">Scroll to see the map ↓</p>
      </Beat>

      <Beat>
        <h2>Everyone has an opinion. <em>Very few</em> have facts.</h2>
        <ul className="mt-10 flex flex-wrap justify-center gap-4">
          {NOISE.map((line, i) => <li key={line} className="drift glass px-5 py-3 text-muted" style={{ animationDelay: `${i * -1.3}s`, rotate: `${(i % 2 ? 1 : -1) * (2 + i % 3)}deg` }}>{line}</li>)}
        </ul>
      </Beat>

      <Beat>
        <h2>Start from where you are <em>today</em></h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {([["/after-10th", "After 10th", "Choose a stream, a polytechnic diploma or an ITI trade."], ["/after-12th", "After 12th", "Exams, diplomas and degrees open to your stream."]] as const).map(([to, title, text]) => (
            <Link key={to} to={to} className="glass block p-8 text-left transition hover:-translate-y-1">
              <h3>{title}</h3><p className="mt-2 text-muted">{text}</p><p className="mt-5 font-bold text-accent">Open this road →</p>
            </Link>
          ))}
        </div>
      </Beat>

      <Beat>
        <h2>Six streams, <em>one map</em></h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">See what you study, the exams you need and the work each road leads to.</p>
        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {STREAMS.map((s) => <li key={s.slug}><Link to={`/after-10th/streams/${s.slug}`} className="chip glass !min-h-12 !px-5 !text-base" style={{ borderColor: s.color }}><span aria-hidden className="size-3 rotate-45" style={{ background: s.color }} />{s.label}</Link></li>)}
        </ul>
      </Beat>

      <Beat>
        <h2>What we <em>promise</em></h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {([["Clear paths", "Streams, degrees, diplomas and exams, sorted. No endless lists."], ["Real details", "Subjects, eligibility, exams and careers, with official sources linked."], ["Honest guidance", "No college ads. No coaching sales. You choose."]] as const).map(([t, d]) => (
            <div key={t} className="glass p-7"><span aria-hidden className="mx-auto block size-4 rotate-45 bg-signal" /><h3 className="mt-4">{t}</h3><p className="mt-2 text-muted">{d}</p></div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/after-10th" className="btn btn-primary">Start after 10th</Link>
          <Link to="/after-12th" className="btn glass">Start after 12th</Link>
          <Link to="/sources" className="btn btn-ghost">How we check data</Link>
        </div>
      </Beat>
    </>
  );
}
