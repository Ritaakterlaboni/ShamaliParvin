"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle({ className = "" }) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted ? theme === "dark" : false;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`button-icon group relative inline-flex h-10 w-10 items-center justify-center rounded-full shadow-xs backdrop-blur-md ${className}`}
    >
      {isDark ? (
        <Sun className="h-[18px] w-[18px] transition-transform duration-300 group-hover:rotate-45" />
      ) : (
        <Moon className="h-[18px] w-[18px] transition-transform duration-300 group-hover:-rotate-12" />
      )}
    </button>
  );
}
