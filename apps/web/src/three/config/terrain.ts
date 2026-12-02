import { STREAMS, type StreamSlug } from "@app/shared";

export const RADIUS = 17;

/** Where each stream's region sits on the map. */
export const REGIONS = STREAMS.map((s, i) => {
  const angle = (i / STREAMS.length) * Math.PI * 2 - Math.PI / 2;
  return { ...s, x: Math.cos(angle) * RADIUS, z: Math.sin(angle) * RADIUS };
});

export const regionOf = (slug: StreamSlug) => REGIONS.find((r) => r.slug === slug)!;

const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

function noise(x: number, y: number) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash(ix, iy);
  const b = hash(ix + 1, iy);
  const c = hash(ix, iy + 1);
  const d = hash(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

/** Height of the land at a point. Regions and the centre are kept flatter so objects can stand on them. */
export function heightAt(x: number, z: number) {
  let h = noise(x * 0.075, z * 0.075) * 6 + noise(x * 0.17, z * 0.17) * 2 + noise(x * 0.4, z * 0.4) * 0.5 - 3.5;
  for (const p of [{ x: 0, z: 0 }, ...REGIONS]) {
    const d = Math.hypot(x - p.x, z - p.z);
    const flat = Math.max(0, 1 - d / 7);
    h = h * (1 - flat * 0.8) + 0.4 * flat * 0.8;
  }
  return h;
}
