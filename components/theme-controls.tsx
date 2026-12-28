"use client";

import { useSyncExternalStore } from "react";
import { Moon, Pause, Play, Sun } from "lucide-react";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "data-aurora-motion"],
  });
  return () => observer.disconnect();
}

function getIsDark() {
  return document.documentElement.classList.contains("dark");
}

function getIsPaused() {
  return document.documentElement.dataset.auroraMotion === "paused";
}

export function ThemeControls() {
  const isDark = useSyncExternalStore(subscribe, getIsDark, () => false);
  const isPaused = useSyncExternalStore(subscribe, getIsPaused, () => false);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextDark = !root.classList.contains("dark");
    root.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("jelzy-theme", nextDark ? "dark" : "light");
    } catch {}
  };

  const toggleMotion = () => {
    const root = document.documentElement;
    if (root.dataset.auroraMotion === "paused") {
      delete root.dataset.auroraMotion;
    } else {
      root.dataset.auroraMotion = "paused";
    }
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

      <button
        type="button"
        onClick={toggleMotion}
        aria-pressed={isPaused}
        aria-label={
          isPaused ? "Resume aurora animation" : "Pause aurora animation"
        }
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-300/85 bg-white/85 text-stone-800 backdrop-blur-sm transition-colors hover:bg-white active:scale-[0.97] dark:border-[#B1BEF3]/25 dark:bg-[#0E1230]/80 dark:text-zinc-100 dark:hover:bg-white/10"
      >
        {isPaused ? (
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
