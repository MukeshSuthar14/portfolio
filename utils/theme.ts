import { Theme } from "./types";

export const DEFAULT_THEME: Theme = "Dark";

// Browser UI colour (address bar / PWA title bar). Must match --bg in globals.css.
export const THEME_COLOR: Record<Theme, string> = {
    Dark: "#090A0F",
    Light: "#F0F2F7",
};

export function parseTheme(value?: string): Theme {
    return value === "Light" || value === "Dark" ? value : DEFAULT_THEME;
}
