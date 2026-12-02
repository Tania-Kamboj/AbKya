import { type Card, type StreamSlug } from "@app/shared";
import { heightAt, regionOf } from "../config/terrain";

/** Wishlist pins: one for each saved option, placed on its stream's region. */
export function Pins({ cards, color }: { cards: Card[]; color: string }) {
  return (
    <>
      {cards.slice(0, 40).map((card, i) => {
        const slug = (card.streams[i % Math.max(1, card.streams.length)] ?? "pcm") as StreamSlug;
        const r = regionOf(slug);
        const x = r.x + Math.cos(i * 2.4) * (1.5 + (i % 4));
        const z = r.z + Math.sin(i * 2.4) * (1.5 + (i % 4));
        return (
          <group key={card.id} position={[x, heightAt(x, z), z]}>
            <mesh position={[0, 1.9, 0]}>
              <sphereGeometry args={[0.55, 14, 14]} />
              <meshBasicMaterial color={color} />
            </mesh>
            <mesh position={[0, 0.8, 0]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[0.32, 1.6, 10]} />
              <meshBasicMaterial color={color} />
            </mesh>
          </group>
        );
      })}
    </>
  );
}
