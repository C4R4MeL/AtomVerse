"use client";

import { useState } from "react";

type ThemeMode = "system" | "light" | "dark";

const THEME_LABELS: Record<ThemeMode, string> = {
  system: "Tema: Otomatis",
  light: "Tema: Terang",
  dark: "Tema: Gelap",
};

const NEXT_MODE: Record<ThemeMode, ThemeMode> = {
  system: "light",
  light: "dark",
  dark: "system",
};

export function ThemeToggle() {
  const [mode, setMode] = useState<ThemeMode>("system");

  function handleToggle() {
    const next = NEXT_MODE[mode];
    setMode(next);

    if (next === "system") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", next);
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={`Ubah tema tampilan, saat ini ${THEME_LABELS[mode]}`}
      className="min-h-[44px] rounded-control border border-garis bg-panel px-3 py-2 text-sm font-medium text-tinta hover:border-aksen"
    >
      {THEME_LABELS[mode]}
    </button>
  );
}
