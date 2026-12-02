export type Theme = "night" | "day";

/** Applies the theme to the page, the browser tab icon and the phone's top bar. */
export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('link[rel="icon"][type="image/svg+xml"]')?.setAttribute("href", theme === "day" ? "/favicon-light.svg" : "/favicon.svg");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "day" ? "#EEEBE3" : "#0D0F0C");
}
