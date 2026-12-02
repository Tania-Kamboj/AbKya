import { Link, NavLink } from "react-router";
import { useMe } from "../../features/auth/hooks/useAuth";
import { useBookmarks } from "../../features/bookmarks/hooks/useBookmarks";
import { useUi } from "../../store/ui.store";
import { Logo } from "../brand/Logo";

const NAV = [
  ["/after-10th", "After 10th"],
  ["/after-12th", "After 12th"],
  ["/switch-streams", "Switch Streams"],
] as const;

export function Navbar() {
  const { data: user } = useMe();
  const { data: bookmarks } = useBookmarks();
  const { setSearch, lite, setLite, theme, toggleTheme } = useUi();
  return (
    <header className="sticky top-0 z-30 px-3 pt-3">
      <nav aria-label="Main" className="glass mx-auto flex max-w-6xl items-center gap-2 !rounded-full px-4 py-1.5">
        <Logo />
        <div className="ml-2 hidden gap-1 whitespace-nowrap lg:flex">
          {NAV.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `btn !px-3 ${isActive ? "text-accent" : "btn-ghost"}`}>{label}</NavLink>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-1">
          <button className="btn btn-ghost !px-3" onClick={() => setSearch(true)} aria-label="Search (press /)">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <span className="hidden xl:inline">Search</span>
          </button>
          <button className="btn btn-ghost hidden !px-3 sm:inline-flex" onClick={() => setLite(!lite)} aria-pressed={lite} title="Lite mode turns off 3D to save data and battery">
            {lite ? "3D off" : "3D on"}
          </button>
          <button className="btn btn-ghost !px-3" onClick={toggleTheme} aria-label={theme === "night" ? "Switch to day theme" : "Switch to night theme"}>
            {theme === "night" ? "☾" : "☀"}
          </button>
          <Link to="/profile/wishlist" className="btn btn-ghost hidden !px-3 lg:inline-flex">
            Wishlist{bookmarks?.length ? <span className="chip tabular-nums">{bookmarks.length}</span> : null}
          </Link>
          {user ? (
            <Link to="/profile" className="btn btn-primary size-11 !p-0" aria-label="Your profile">{user.name[0]?.toUpperCase()}</Link>
          ) : (
            <Link to="/login" className="btn btn-primary whitespace-nowrap !px-4">Log in</Link>
          )}
        </div>
      </nav>
      {/* Each page places its breadcrumbs here, so they stay on screen while scrolling. */}
      <div id="crumb-slot" className="-mx-3" />
    </header>
  );
}
