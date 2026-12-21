"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type VisualStyle = "modern" | "classic";
type ColorMode = "dark" | "light";

type ThemePreferences = {
  style: VisualStyle;
  mode: ColorMode;
};

type ThemeContextValue = ThemePreferences & {
  setStyle: (style: VisualStyle) => void;
  setMode: (mode: ColorMode) => void;
};

const STORAGE_KEY = "linkforge:theme:v1";
const DEFAULT_THEME: ThemePreferences = { style: "modern", mode: "dark" };

const ThemeContext = createContext<ThemeContextValue | null>(null);

function isThemePreferences(value: unknown): value is ThemePreferences {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return (
    (candidate.style === "modern" || candidate.style === "classic") &&
    (candidate.mode === "dark" || candidate.mode === "light")
  );
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemePreferences>(DEFAULT_THEME);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const parsed: unknown = JSON.parse(saved);
      if (isThemePreferences(parsed)) setTheme(parsed);
    } catch {
      // Ignore unavailable or malformed local preferences; use the safe default.
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.themeStyle = theme.style;
    document.documentElement.dataset.colorMode = theme.mode;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
    } catch {
      // The application remains usable when local storage is unavailable.
    }
  }, [theme]);

  const setStyle = useCallback((style: VisualStyle) => {
    setTheme((current) => ({ ...current, style }));
  }, []);

  const setMode = useCallback((mode: ColorMode) => {
    setTheme((current) => ({ ...current, mode }));
  }, []);

  const value = useMemo(
    () => ({ ...theme, setStyle, setMode }),
    [theme, setStyle, setMode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
