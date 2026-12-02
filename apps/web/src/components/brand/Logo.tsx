import { Link } from "react-router";
import { BRAND } from "../../config/brand";
import { useUi } from "../../store/ui.store";

/** The AbKya logo: the road-shaped question mark, with the name beside it. Follows the theme. */
export function Logo({ tagline = false }: { tagline?: boolean }) {
  const theme = useUi((s) => s.theme);
  return (
    <Link to="/" className="flex min-h-11 items-center gap-2.5" aria-label={`${BRAND.plain} home`}>
      <img src={`/brand/submark-${theme === "day" ? "light" : "dark"}.svg`} alt="" width={tagline ? 52 : 40} height={tagline ? 52 : 40} />
      <span className="flex flex-col">
        <span className="font-logo text-[1.65rem] leading-none tracking-tight">
          <span className="font-medium italic text-accent">Ab</span>
          <span className="font-bold">Kya</span>
        </span>
        {tagline && <span className="mt-1.5 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-muted">{BRAND.logoTagline}</span>}
      </span>
    </Link>
  );
}
