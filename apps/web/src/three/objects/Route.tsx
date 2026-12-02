import { type StreamSlug } from "@app/shared";
import { useMemo } from "react";
import { heightAt, regionOf } from "../config/terrain";

/** A glowing dotted road from the centre of the map to a region. */
export function Route({ slug, color }: { slug: StreamSlug; color: string }) {
  const points = useMemo(() => {
    const r = regionOf(slug);
    return Array.from({ length: 28 }, (_, i) => {
      const t = (i + 1) / 30;
      const bend = Math.sin(t * Math.PI) * 2.2;
      const x = r.x * t + (-r.z / 17) * bend;
      const z = r.z * t + (r.x / 17) * bend;
      return [x, heightAt(x, z) + 0.35, z] as const;
    });
  }, [slug]);
  return (
    <>
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.14, 8, 8]} />
          <meshBasicMaterial color={color} />
        </mesh>
      ))}
    </>
  );
}
