"use client";

import { Moon, Sun } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function ThemeToggle() {
  const { theme, toggleTheme, hydrated } = useApp();
  const dark = hydrated && theme === "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Açıq rejimə keç" : "Qaranlıq rejimə keç"}
      aria-pressed={dark}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      {dark ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
    </button>
  );
}