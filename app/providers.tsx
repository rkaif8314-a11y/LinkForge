"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

type VisualStyle = "modern" | "classic";
type ColorMode = "dark" | "light";
type ThemePreferences = { style: VisualStyle; mode: ColorMode };
type ThemeContextValue = ThemePreferences & {
  setStyle: (style: VisualStyle) => void;
  setMode: (mode: ColorMode) => void;
};

const STORAGE_KEY = "linkforge:theme:v1";
const CHANGE_EVENT = "linkforge:theme-change";
const DEFAULT_THEME: ThemePreferences = { style: "modern", mode: "dark" };
const ThemeContext = createContext<ThemeContextValue | null>(null);

let cachedSerialized: string | null | undefined;
let cachedTheme: ThemePreferences = DEFAULT_THEME;

function isThemePreferences(value: unknown): value is ThemePreferences {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return (
    (candidate.style === "modern" || candidate.style === "classic") &&
    (candidate.mode === "dark" || candidate.mode === "light")
  );
}

function getClientSnapshot(): ThemePreferences {
  if (typeof window === "undefined") return DEFAULT_THEME;

  let serialized: string | null;
  try {
    serialized = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return cachedTheme;
  }

  if (serialized === cachedSerialized) return cachedTheme;
  cachedSerialized = serialized;

  try {
    const parsed: unknown = serialized ? JSON.parse(serialized) : null;
    cachedTheme = isThemePreferences(parsed) ? parsed : DEFAULT_THEME;
  } catch {
    cachedTheme = DEFAULT_THEME;
  }

  return cachedTheme;
}

function getServerSnapshot(): ThemePreferences {
  return DEFAULT_THEME;
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function saveTheme(nextTheme: ThemePreferences) {
  cachedTheme = nextTheme;
  const serialized = JSON.stringify(nextTheme);

  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedSerialized = serialized;
  } catch {
    // Keep the preference for this page session if storage is unavailable.
    cachedSerialized = undefined;
  }

  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.dataset.themeStyle = theme.style;
    document.documentElement.dataset.colorMode = theme.mode;
  }, [theme]);

  const setStyle = useCallback((style: VisualStyle) => {
    saveTheme({ ...getClientSnapshot(), style });
  }, []);

  const setMode = useCallback((mode: ColorMode) => {
    saveTheme({ ...getClientSnapshot(), mode });
  }, []);

  const value = useMemo(() => ({ ...theme, setStyle, setMode }), [theme, setStyle, setMode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
