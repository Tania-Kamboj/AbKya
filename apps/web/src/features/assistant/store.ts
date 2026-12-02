// The conversation lives only in memory: it is gone when the tab is closed and is never sent anywhere.
import { create } from "zustand";
import type { Reply } from "./engine/types";

export type Message = { id: number } & ({ from: "student"; text: string } | { from: "helper"; reply: Reply });

interface AssistantState {
  open: boolean;
  messages: Message[];
  setOpen: (open: boolean) => void;
  add: (message: { from: "student"; text: string } | { from: "helper"; reply: Reply }) => void;
  clear: () => void;
}

let nextId = 1;

export const useAssistant = create<AssistantState>((set) => ({
  open: false,
  messages: [],
  setOpen: (open) => set({ open }),
  add: (message) => set((s) => ({ messages: [...s.messages.slice(-40), { ...message, id: nextId++ }] })),
  clear: () => set({ messages: [] }),
}));
