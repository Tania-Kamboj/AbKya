import { NavLink } from "react-router";
import { useBookmarks } from "../../features/bookmarks/hooks/useBookmarks";

export function TabBar() {
  const { data: bookmarks } = useBookmarks();
  const tabs = [["/", "Home"], ["/after-10th", "10th"], ["/after-12th", "12th"], ["/search", "Search"], ["/profile/wishlist", `Saved${bookmarks?.length ? ` (${bookmarks.length})` : ""}`]] as const;
  return (
    <nav aria-label="Bottom" className="glass fixed inset-x-2 bottom-2 z-30 flex justify-around !rounded-full lg:hidden">
      {tabs.map(([to, label]) => (
        <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => `flex min-h-13 flex-1 items-center justify-center text-sm font-bold ${isActive ? "text-accent" : "text-muted"}`}>{label}</NavLink>
      ))}
    </nav>
  );
}
