import { Link } from "react-router";
import { useIndex } from "../../features/content/useContent";
import { useUi } from "../../store/ui.store";
import { Logo } from "../brand/Logo";

export function Footer() {
  const { data } = useIndex();
  const { lite, setLite } = useUi();
  const column = (title: string, links: [string, string][]) => (
    <div>
      <h2 className="!font-sans !text-sm font-bold uppercase tracking-widest text-muted">{title}</h2>
      <ul className="mt-2">
        {links.map(([to, label]) => (
          <li key={to}><Link to={to} className="inline-flex min-h-9 items-center hover:text-accent">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
  return (
    <footer className="mt-24 border-t border-line bg-surface px-5 pt-12 pb-28 lg:pb-12">
      <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <Logo tagline />
          <button className="btn btn-secondary" onClick={() => setLite(!lite)}>{lite ? "Turn 3D on" : "Use Lite mode"}</button>
        </div>
        {column("Explore", [["/after-10th", "After 10th"], ["/after-12th", "After 12th"], ["/switch-streams", "Switch Streams"], ["/search", "Search"]])}
        {column("Help", [["/about", "About"], ["/faq", "FAQ"], ["/contact", "Contact"], ["/sources", "How we check data"]])}
        {column("Legal", [["/privacy", "Privacy Policy"], ["/terms", "Terms of Service"], ["/disclaimer", "Disclaimer"]])}
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-sm text-muted">
        Made for Indian students. Free to use.{data && ` Data last built on ${new Date(data.builtAt).toLocaleDateString("en-IN", { dateStyle: "medium" })}.`}
      </p>
    </footer>
  );
}
