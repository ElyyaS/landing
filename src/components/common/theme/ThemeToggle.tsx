"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

type ThemeToggleProps = {
  className?: string;
};

export function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const actionLabel = isDark
    ? "فعال‌سازی حالت روشن"
    : "فعال‌سازی حالت تاریک";

  return (
    <button
      type="button"
      className={`theme-toggle inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-[14px] border border-[var(--control-border)] bg-[var(--control-background)] text-foreground shadow-[0_5px_18px_var(--shadow-color)] transition-[background-color,border-color,color,transform] duration-200 hover:-translate-y-px hover:border-border-hover hover:bg-surface-hover hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus ${className}`}
      onClick={toggleTheme}
      aria-label={actionLabel}
      aria-pressed={isDark}
      title={actionLabel}
    >
      <Sun className="block transition-[transform,opacity] duration-200 dark:hidden" size={17} aria-hidden="true" />
      <Moon className="hidden transition-[transform,opacity] duration-200 dark:block" size={17} aria-hidden="true" />
      <span className="sr-only">{actionLabel}</span>
    </button>
  );
}
