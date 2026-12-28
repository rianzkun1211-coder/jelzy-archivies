"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getIsDark() {
  return document.documentElement.classList.contains("dark");
}

export function ThemeControls() {
  const isDark = useSyncExternalStore(subscribe, getIsDark, () => false);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextDark = !root.classList.contains("dark");
    root.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("jelzy-theme", nextDark ? "dark" : "light");
    } catch {}
  };

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={toggleTheme}
        aria-pressed={isDark}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-300/85 bg-white/85 text-stone-800 backdrop-blur-sm transition-colors hover:bg-white active:scale-[0.97] dark:border-[#B1BEF3]/25 dark:bg-[#0E1230]/80 dark:text-[#F3E6B1] dark:hover:bg-white/10"
      >
        {isDark ? (
          <Sun className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
