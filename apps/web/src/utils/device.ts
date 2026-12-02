/** Turn Lite mode on automatically for weak phones, data saver and reduced motion. */
export function autoLite() {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  if (nav.connection?.saveData || /2g/.test(nav.connection?.effectiveType ?? "")) return true;
  if ((nav.deviceMemory ?? 8) <= 2) return true;
  return !document.createElement("canvas").getContext("webgl2");
}
