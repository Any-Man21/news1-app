"use client";

import { LuMonitor, LuMoon, LuSun } from "react-icons/lu";
import { setTheme, useTheme } from "@/hooks/useTheme";

/** Light and dark switch. The knob is placed by CSS, so it is right from the first paint. */
export default function ThemeToggle() {
  const { dark } = useTheme();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={(e) => setTheme(dark ? "light" : "dark", e.currentTarget)}
      className="group/theme grid h-11 w-14 shrink-0 place-items-center"
    >
      <span className="relative flex h-7 w-[3.25rem] items-center justify-between rounded-full border border-muted/60 bg-wash px-1.5 text-xs text-muted transition-colors group-hover/theme:border-ink">
        <LuSun aria-hidden />
        <LuMoon aria-hidden />
        <span className="absolute left-0.5 top-1/2 grid size-[1.375rem] -translate-y-1/2 place-items-center rounded-full bg-ink text-paper transition-transform duration-500 ease-out-quint dark:translate-x-6">
          <LuSun aria-hidden className="dark:hidden" />
          <LuMoon aria-hidden className="hidden dark:block" />
        </span>
      </span>
    </button>
  );
}

const CHOICES = [["light", "Light", LuSun], ["dark", "Dark", LuMoon], ["system", "Device", LuMonitor]];

/** Full choice, including following the device. Used in the menu. */
export function ThemeChoice() {
  const { choice } = useTheme();
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">Appearance</legend>
      <div className="grid grid-cols-3 gap-1 rounded-[2px] bg-wash p-1">
        {CHOICES.map(([value, label, Icon]) => (
          <label key={value} className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-[2px] text-sm font-semibold text-muted transition-colors hover:text-ink has-checked:bg-paper has-checked:text-ink has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-brand">
            <input type="radio" name="theme" value={value} checked={choice === value} onChange={() => setTheme(value)} className="sr-only" />
            <Icon aria-hidden /> {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
