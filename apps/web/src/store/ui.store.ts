import { create } from "zustand";
import { autoLite } from "../utils/device";
import { read, save } from "../utils/storage";
import { applyTheme } from "../utils/theme";

interface UiState {
  lite: boolean;
  theme: "night" | "day";
  searchOpen: boolean;
  askLogin: boolean;
  toast: string;
  setLite: (lite: boolean, remember?: boolean) => void;
  toggleTheme: () => void;
  setSearch: (open: boolean) => void;
  setAskLogin: (open: boolean) => void;
  notify: (message: string) => void;
}

const storedLite = read("lite");

const storedTheme = read("theme") === "day" ? "day" : "night";

applyTheme(storedTheme);

let toastTimer: number | undefined;

export const useUi = create<UiState>((set, get) => ({
  lite: storedLite ? storedLite === "1" : autoLite(),
  theme: storedTheme,
  searchOpen: false,
  askLogin: false,
  toast: "",
  setLite: (lite, remember = true) => {
    if (remember) save("lite", lite ? "1" : "0");
    set({ lite });
  },
  toggleTheme: () => {
    const theme = get().theme === "night" ? "day" : "night";
    applyTheme(theme);
    save("theme", theme);
    set({ theme });
  },
  setSearch: (searchOpen) => set({ searchOpen }),
  setAskLogin: (askLogin) => set({ askLogin }),
  notify: (toast) => {
    window.clearTimeout(toastTimer);
    set({ toast });
    toastTimer = window.setTimeout(() => set({ toast: "" }), 3200);
  },
}));
