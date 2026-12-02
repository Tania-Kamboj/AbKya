import { NavLink, Navigate, Outlet, useLocation } from "react-router";
import { Page } from "../../components/layout/Page";
import { LoadError, Loading } from "../../components/ui/states";
import { useMe } from "../../features/auth/hooks/useAuth";
import { useUi } from "../../store/ui.store";
import { authService } from "../../services/auth.service";

const TABS = [["/profile", "Personal info"], ["/profile/wishlist", "My Wishlist"], ["/profile/support", "Feedback & support"], ["/profile/security", "Account security"]] as const;

export function ProfileLayout() {
  const me = useMe();
  const { pathname, search } = useLocation();
  if (me.isPending) return <Page title="Profile"><Loading /></Page>;
  if (me.isError) return <Page title="Profile"><LoadError error={me.error} retry={() => me.refetch()} /></Page>;
  if (!me.data) return <Navigate to={`/login?next=${encodeURIComponent(pathname + search)}`} replace />;
  const current = TABS.find(([to]) => to === pathname)?.[1] ?? "Profile";
  const logout = async () => {
    try {
      await authService.logout();
      window.location.replace("/"); // a fresh load also clears private data from memory
    } catch (e) {
      useUi.getState().notify((e as Error).message);
    }
  };
  return (
    <Page title={current} crumbs={pathname === "/profile" ? [{ label: "Profile" }] : [{ label: "Profile", to: "/profile" }, { label: current }]}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="!text-4xl">Hi, <em>{me.data.name.split(" ")[0]}</em></h1>
        <button className="btn btn-secondary" onClick={logout}>Log out</button>
      </div>
      <nav aria-label="Profile sections" className="my-6 flex gap-2 overflow-x-auto pb-2">
        {TABS.map(([to, label]) => <NavLink key={to} to={to} end className={({ isActive }) => `btn shrink-0 ${isActive ? "btn-primary" : "glass"}`}>{label}</NavLink>)}
      </nav>
      <Outlet context={me.data} />
    </Page>
  );
}
