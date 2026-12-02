import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useUi } from "../../store/ui.store";
import { type Pose } from "../config/camera";

/** Flies the camera to the current page's pose, then stops rendering. */
export function Rig({ pose }: { pose: Pose }) {
  const { camera, invalidate, size } = useThree();
  const look = useRef(new THREE.Vector3(0, 0, 0));
  const eye = useMemo(() => new THREE.Vector3(), []);
  const target = useMemo(() => new THREE.Vector3(), []);
  const slow = useRef(0);
  useEffect(() => {
    invalidate();
  }, [pose, size, invalidate]);
  useFrame((_, delta) => {
    // Pull back on tall phone screens so the whole map stays in view.
    const pull = size.width < size.height ? 1.35 : 1;
    target.set(...pose.look);
    eye.set(...pose.eye).sub(target).multiplyScalar(pull).add(target);
    const k = 1 - Math.exp(-Math.min(delta, 0.05) * 3.2);
    camera.position.lerp(eye, k);
    look.current.lerp(target, k);
    camera.lookAt(look.current);
    if (camera.position.distanceTo(eye) > 0.03 || look.current.distanceTo(target) > 0.03) {
      // Switch to Lite mode if the phone cannot keep up while moving.
      slow.current = delta > 1 / 22 && delta < 0.5 ? slow.current + 1 : Math.max(0, slow.current - 1);
      if (slow.current > 60) useUi.getState().setLite(true, false);
      invalidate();
    }
  });
  return null;
}
