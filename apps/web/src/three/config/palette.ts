export const PALETTE = {
  night: { bg: "#0d0f0c", land: "#131710", line: "#ede8dc", signal: "#c8f560" },
  day: { bg: "#eeebe3", land: "#e4e0d4", line: "#3c4232", signal: "#5b8200" },
};

export type Colors = (typeof PALETTE)["night"];
