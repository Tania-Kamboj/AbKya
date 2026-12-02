import { STREAM_SLUGS, type StreamSlug } from "@app/shared";
import { regionOf } from "./terrain";

export type Vec = [number, number, number];

export interface Pose {
  eye: Vec;
  look: Vec;
  focus: StreamSlug | null;
  dim: number; // 0 = full strength, 1 = hidden. Reading pages are dimmed.
}

const LANDING: [Vec, Vec][] = [
  [[0, 9, 34], [0, 5, 0]],
  [[16, 6, 22], [0, 1, 0]],
  [[0, 11, 18], [0, 0, -4]],
  [[0, 42, 22], [0, 0, 0]],
  [[-20, 18, 26], [0, 0, 0]],
];

const mix = (a: Vec, b: Vec, t: number): Vec => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

function regionPose(slug: StreamSlug, distance: number, height: number, dim: number): Pose {
  const r = regionOf(slug);
  const len = Math.hypot(r.x, r.z);
  // Stand just beyond the region, looking back across it toward the centre of the map.
  return { eye: [r.x * (1 + distance / len), height, r.z * (1 + distance / len)], look: [r.x * 0.82, 1.5, r.z * 0.82], focus: slug, dim };
}

const asStream = (s: string | undefined) => STREAM_SLUGS.find((x) => x === s);

/** Every route has a camera position, so moving between pages feels like travelling. */
export function poseFor(path: string, progress: number, hover: StreamSlug | null): Pose {
  const [a, b, c, d] = path.split("/").filter(Boolean);
  if (!a) {
    const at = progress * (LANDING.length - 1);
    const i = Math.min(LANDING.length - 2, Math.floor(at));
    const t = at - i;
    const eased = t * t * (3 - 2 * t);
    return { eye: mix(LANDING[i]![0], LANDING[i + 1]![0], eased), look: mix(LANDING[i]![1], LANDING[i + 1]![1], eased), focus: null, dim: 0 };
  }
  if (a === "after-12th") {
    const stream = asStream(b);
    if (!stream) return { eye: [0, 40, 24], look: [0, 0, 0], focus: hover, dim: 0.45 };
    if (!c) return regionPose(stream, 13, 7, 0.4);
    return regionPose(stream, d ? 7 : 10, d ? 5 : 9, 0.55);
  }
  if (a === "after-10th") {
    const stream = b === "streams" ? asStream(c) : undefined;
    return stream ? regionPose(stream, 9, 8, 0.65) : { eye: [22, 24, 28], look: [0, 0, 0], focus: null, dim: 0.5 };
  }
  if (a === "switch-streams") return { eye: [0, 15, 24], look: [0, 1, 0], focus: null, dim: 0.45 };
  if (a === "profile") return { eye: [0, 38, 28], look: [0, 0, 0], focus: null, dim: b === "wishlist" ? 0.25 : 0.65 };
  if (["degrees", "diplomas", "exams"].includes(a)) {
    // A stable spot per item, so each page has its own view.
    const angle = [...(b ?? "")].reduce((n, ch) => n + ch.charCodeAt(0), 0) % 360;
    const rad = (angle * Math.PI) / 180;
    return { eye: [Math.cos(rad) * 24, 11, Math.sin(rad) * 24], look: [0, 1, 0], focus: null, dim: 0.65 };
  }
  if (["login", "register", "forgot-password", "reset-password"].includes(a)) return { eye: [-26, 17, 18], look: [0, 0, 0], focus: null, dim: 0.5 };
  return { eye: [10, 22, 34], look: [0, 0, 0], focus: null, dim: 0.7 };
}
