import { Suspense, lazy } from "react";
import { useLocation } from "react-router";
import { useUi } from "../store/ui.store";
import { LiteMap } from "./lite/LiteMap";
import { Guard } from "./WorldBoundary";

const World = lazy(() => import("./World"));

export function Backdrop() {
  const lite = useUi((s) => s.lite);
  const { pathname } = useLocation();
  return (
    <>
      {lite ? (
        <LiteMap />
      ) : (
        <Guard>
          <Suspense fallback={<LiteMap />}>
            <World path={pathname} />
          </Suspense>
        </Guard>
      )}
      <div aria-hidden className="map-veil" />
    </>
  );
}
