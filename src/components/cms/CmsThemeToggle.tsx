"use client";

import { Moon, Sun } from "lucide-react";
import { useCmsTheme } from "./CmsThemeProvider";

export function CmsThemeToggle() {
  const { theme, toggleTheme } = useCmsTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch CMS to light mode" : "Switch CMS to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className="neu-inset relative inline-flex h-[34px] w-[62px] shrink-0 cursor-pointer items-center rounded-full p-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--neu-accent)]"
    >
      <span
        className={`neu-surface-sm inline-flex h-[26px] w-[26px] items-center justify-center rounded-full transition-transform duration-200 ${
          isDark ? "translate-x-[28px]" : "translate-x-0"
        }`}
      >
        {isDark ? (
          <Moon className="h-3.5 w-3.5 text-[var(--neu-accent)]" />
        ) : (
          <Sun className="h-3.5 w-3.5 text-[var(--neu-accent)]" />
        )}
      </span>
    </button>
  );
}
