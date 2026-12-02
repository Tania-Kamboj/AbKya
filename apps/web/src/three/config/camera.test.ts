import { describe, expect, it } from "vitest";
import { poseFor } from "./camera";

describe("camera poses", () => {
  it("returns finite positions for every route and scroll position", () => {
    const paths = ["/", "/after-10th", "/after-10th/streams/pcm", "/after-12th", "/after-12th/arts", "/after-12th/arts/graduation/law", "/degrees/mbbs", "/switch-streams", "/profile/wishlist", "/login", "/nope"];
    for (const path of paths) for (const progress of [0, 0.5, 1]) {
      const pose = poseFor(path, progress, null);
      for (const n of [...pose.eye, ...pose.look]) expect(Number.isFinite(n)).toBe(true);
    }
  });
  it("focuses the chosen stream and dims reading pages", () => {
    expect(poseFor("/after-12th/pcb", 0, null).focus).toBe("pcb");
    expect(poseFor("/degrees/mbbs", 0, null).dim).toBeGreaterThan(0.5);
  });
});
