import { type BridgeState } from "../../store/world.store";

/** Switch Streams: solid when open, half built when a step is needed, broken when closed. */
export function Bridge({ state, color }: { state: Exclude<BridgeState, null>; color: string }) {
  const planks = Array.from({ length: 19 }, (_, i) => i).filter((i) =>
    state === "open" ? true : state === "extra-step" ? i < 11 || i % 2 === 0 : i < 6 || i > 12,
  );
  return (
    <group position={[0, 3, 0]}>
      {planks.map((i) => (
        <mesh key={i} position={[(i - 9) * 0.95, Math.sin((i / 18) * Math.PI) * 2.2, 0]} rotation={[0, 0, Math.cos((i / 18) * Math.PI) * 0.38]}>
          <boxGeometry args={[0.7, 0.18, 2.4]} />
          <meshBasicMaterial color={state === "closed" ? "#ff6b6b" : state === "extra-step" && i >= 11 ? "#d6c48a" : color} />
        </mesh>
      ))}
    </group>
  );
}
