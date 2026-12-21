"use client";

import { useTheme } from "@/app/providers";

export function ThemeControls() {
  const { style, mode, setStyle, setMode } = useTheme();

  return (
    <div className="theme-controls" aria-label="Appearance settings">
      <div className="segmented-control" role="group" aria-label="Visual style">
        <button
          type="button"
          className={style === "modern" ? "segment active" : "segment"}
          aria-pressed={style === "modern"}
          onClick={() => setStyle("modern")}
        >
          3D Modern
        </button>
        <button
          type="button"
          className={style === "classic" ? "segment active" : "segment"}
          aria-pressed={style === "classic"}
          onClick={() => setStyle("classic")}
        >
          Classic
        </button>
      </div>
      <button
        type="button"
        className="mode-toggle"
        onClick={() => setMode(mode === "dark" ? "light" : "dark")}
        aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
        title={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
      >
        <span aria-hidden="true">{mode === "dark" ? "☼" : "◐"}</span>
        <span className="mode-label">{mode === "dark" ? "Dark" : "Light"}</span>
      </button>
    </div>
  );
}
