import { type StreamSlug } from "@app/shared";
import { heightAt, regionOf } from "../config/terrain";
import { useSpin } from "../hooks/useSpin";

export function Beacon({ slug, active }: { slug: StreamSlug; active: boolean }) {
  const r = regionOf(slug);
  const ref = useSpin(active ? 1.2 : 0.35);
  const y = heightAt(r.x, r.z);
  return (
    <group position={[r.x, y, r.z]}>
      <group ref={ref} position={[0, active ? 4.6 : 3.4, 0]} scale={active ? 1.5 : 1}>
        <mesh>
          <octahedronGeometry args={[0.9]} />
          <meshBasicMaterial color={r.color} transparent opacity={active ? 0.5 : 0.22} depthWrite={false} />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.92]} />
          <meshBasicMaterial color={r.color} wireframe />
        </mesh>
      </group>
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 2.8]} />
        <meshBasicMaterial color={r.color} transparent opacity={0.6} />
      </mesh>
    </group>
  );
}
