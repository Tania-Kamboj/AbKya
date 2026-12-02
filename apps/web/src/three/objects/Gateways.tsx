import { type StreamSlug } from "@app/shared";
import * as THREE from "three";
import { heightAt, regionOf } from "../config/terrain";

/** Three stone gateways: exams, diplomas, graduation. */
export function Gateways({ slug }: { slug: StreamSlug }) {
  const r = regionOf(slug);
  const facing = Math.atan2(r.x, r.z);
  return (
    <group position={[r.x * 0.86, heightAt(r.x * 0.86, r.z * 0.86), r.z * 0.86]} rotation={[0, facing, 0]}>
      {["#f2b8c6", "#a7b0b8", r.color].map((color, i) => (
        <group key={i} position={[(i - 1) * 4.2, 0, i === 1 ? -1 : 0]}>
          <mesh>
            <torusGeometry args={[1.5, 0.22, 10, 28, Math.PI]} />
            <meshBasicMaterial color={color} />
          </mesh>
          <mesh position={[0, 0.1, 0]}>
            <circleGeometry args={[1.3, 28, 0, Math.PI]} />
            <meshBasicMaterial color={color} transparent opacity={0.14} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
