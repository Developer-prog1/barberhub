export const THEME_STORAGE_KEY = "barberhub-theme";

export const THEMES = ["dark", "light"] as const;

export type Theme = (typeof THEMES)[number];

export const DEFAULT_THEME: Theme = "light";

export function isTheme(value: string | null | undefined): value is Theme {
  return value === "dark" || value === "light";
}

export function getOppositeTheme(theme: Theme): Theme {
  return theme === "dark" ? "light" : "dark";
}
