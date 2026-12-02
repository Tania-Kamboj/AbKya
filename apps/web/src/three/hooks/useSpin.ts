import { useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";

/** Gentle turning for objects, at a low frame rate to save battery. */
export function useSpin(speed = 0.5) {
  const ref = useRef<THREE.Group>(null);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.hidden || !ref.current) return;
      ref.current.rotation.y += speed / 24;
      invalidate();
    }, 1000 / 24);
    return () => window.clearInterval(id);
  }, [speed, invalidate]);
  return ref;
}
