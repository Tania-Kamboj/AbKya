import { Canvas } from "@react-three/fiber";
import { useMemo } from "react";
import { useBookmarks } from "../features/bookmarks/hooks/useBookmarks";
import { useIndex } from "../features/content/useContent";
import { useUi } from "../store/ui.store";
import { useWorld } from "../store/world.store";
import { poseFor } from "./config/camera";
import { PALETTE } from "./config/palette";
import { REGIONS } from "./config/terrain";
import { Beacon } from "./objects/Beacon";
import { Bridge } from "./objects/Bridge";
import { Gateways } from "./objects/Gateways";
import { Pins } from "./objects/Pins";
import { Rig } from "./objects/Rig";
import { Route } from "./objects/Route";
import { Terrain } from "./objects/Terrain";

export default function World({ path }: { path: string }) {
  const theme = useUi((s) => s.theme);
  const { progress, hover, bridge } = useWorld();
  const { data: bookmarks } = useBookmarks();
  const { data: index } = useIndex();
  const colors = PALETTE[theme];
  const pose = poseFor(path, progress, hover);
  const detail = useMemo(() => (window.innerWidth < 768 ? 110 : 200), []);
  const [section, stream, sub] = path.split("/").filter(Boolean);
  const hubStream = section === "after-12th" && stream && !sub ? REGIONS.find((r) => r.slug === stream)?.slug : undefined;
  const showRoutes = (!section && progress > 0.32) || section === "after-12th" || section === "after-10th";
  const pins = path === "/profile/wishlist" && index ? (bookmarks ?? []).flatMap((b) => index.cards.find((c) => c.id === `${b.itemType}:${b.itemSlug}`) ?? []) : [];

  return (
    <div aria-hidden className="fixed inset-0 -z-10" style={{ opacity: 1 - pose.dim, transition: "opacity 0.6s" }}>
      <Canvas
        frameloop="demand"
        dpr={[1, 1.5]}
        camera={{ position: [0, 30, 55], fov: 48, near: 0.5, far: 200 }}
        gl={{ antialias: true, powerPreference: "low-power" }}
        onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", () => useUi.getState().setLite(true, false))}
      >
        <color attach="background" args={[colors.bg]} />
        <Rig pose={pose} />
        <Terrain colors={colors} focus={pose.focus} detail={detail} />
        {REGIONS.map((r) => <Beacon key={r.slug} slug={r.slug} active={pose.focus === r.slug} />)}
        {showRoutes && REGIONS.filter((r) => !pose.focus || r.slug === pose.focus).map((r) => <Route key={r.slug} slug={r.slug} color={colors.signal} />)}
        {hubStream && <Gateways slug={hubStream} />}
        {bridge && <Bridge state={bridge} color={colors.signal} />}
        {pins.length > 0 && <Pins cards={pins} color={colors.signal} />}
      </Canvas>
    </div>
  );
}
