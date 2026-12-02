import { type StreamSlug } from "@app/shared";
import { create } from "zustand";

export type BridgeState = "open" | "extra-step" | "closed" | null;

/** Pages tell the 3D world what to show through this small store. */
export const useWorld = create<{
  progress: number;
  hover: StreamSlug | null;
  bridge: BridgeState;
  setProgress: (progress: number) => void;
  setHover: (hover: StreamSlug | null) => void;
  setBridge: (bridge: BridgeState) => void;
}>((set) => ({
  progress: 0,
  hover: null,
  bridge: null,
  setProgress: (progress) => set({ progress }),
  setHover: (hover) => set({ hover }),
  setBridge: (bridge) => set({ bridge }),
}));
