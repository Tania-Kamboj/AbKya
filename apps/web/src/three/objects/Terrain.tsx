import { type StreamSlug } from "@app/shared";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Colors } from "../config/palette";
import { REGIONS, heightAt } from "../config/terrain";
import { fragment, vertex } from "../shaders/terrain.shader";

export function Terrain({ colors, focus, detail }: { colors: Colors; focus: StreamSlug | null; detail: number }) {
  const invalidate = useThree((s) => s.invalidate);
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(130, 130, detail, detail);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position!;
    for (let i = 0; i < p.count; i++) p.setY(i, heightAt(p.getX(i), p.getZ(i)));
    return g;
  }, [detail]);
  const material = useMemo(() => {
    const uniforms = {
      uBg: { value: new THREE.Color() },
      uLand: { value: new THREE.Color() },
      uLine: { value: new THREE.Color() },
      uCenters: { value: REGIONS.map((r) => new THREE.Vector3(r.x, 0, r.z)) },
      uColors: { value: REGIONS.map((r) => new THREE.Color(r.color)) },
      uFocus: { value: -1 },
      uReveal: { value: 0 },
    };
    return new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms });
  }, []);
  const uniforms = material.uniforms as Record<"uBg" | "uLand" | "uLine", { value: THREE.Color }> & Record<"uFocus" | "uReveal", { value: number }>;
  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => {
    uniforms.uBg.value.set(colors.bg);
    uniforms.uLand.value.set(colors.land);
    uniforms.uLine.value.set(colors.line);
    uniforms.uFocus.value = REGIONS.findIndex((r) => r.slug === focus);
    invalidate();
  }, [colors, focus, uniforms, invalidate]);
  // The land rises out of the dark on first load.
  useFrame((_, delta) => {
    if (uniforms.uReveal.value < 110) {
      uniforms.uReveal.value += Math.min(delta, 0.05) * 55;
      invalidate();
    }
  });
  return (
    <mesh geometry={geometry} material={material} />
  );
}
