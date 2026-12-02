import { Link } from "react-router";
import { Page } from "../../components/layout/Page";
import { useUi } from "../../store/ui.store";

export function NotFound() {
  const setSearch = useUi((s) => s.setSearch);
  return (
    <Page title="Page not found" narrow>
      <div className="glass p-8 text-center">
        <p className="drift font-display text-8xl text-accent" aria-hidden>?</p>
        <h1 className="!text-3xl">This place is not on the map</h1>
        <p className="mt-3 text-muted">The page may have moved, or the address has a typo.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button className="btn btn-primary" onClick={() => setSearch(true)}>Search instead</button>
          <Link className="btn btn-secondary" to="/after-10th">After 10th</Link>
          <Link className="btn btn-secondary" to="/after-12th">After 12th</Link>
        </div>
      </div>
    </Page>
  );
}
