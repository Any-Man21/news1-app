"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

const KEY = "dragon-theme";
const listeners = new Set();
const system = () => window.matchMedia("(prefers-color-scheme: dark)");

function preference() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === "dark" || saved === "light" ? saved : "system";
  } catch {
    return "system";
  }
}

const isDark = () => document.documentElement.classList.contains("dark");

/** Bring the page in line with the saved choice, or the device when there is none. */
function sync() {
  const choice = preference();
  document.documentElement.classList.toggle("dark", choice === "system" ? system().matches : choice === "dark");
  listeners.forEach((l) => l());
}

function subscribe(listener) {
  if (!listeners.size) {
    window.addEventListener("storage", sync);
    system().addEventListener("change", sync);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) {
      window.removeEventListener("storage", sync);
      system().removeEventListener("change", sync);
    }
  };
}

/** Save a choice and reveal the new theme in a circle growing from `origin`. */
export function setTheme(choice, origin) {
  const apply = () => {
    try {
      if (choice === "system") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, choice);
    } catch {}
    flushSync(sync);
  };
  const nextDark = choice === "system" ? system().matches : choice === "dark";
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Modal menus sit above the page snapshot, so they change without the reveal.
  if (!document.startViewTransition || still || nextDark === isDark() || origin?.closest("dialog")) return apply();

  const box = origin.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.documentElement.classList.add("theme-reveal");
  const transition = document.startViewTransition(apply);
  transition.ready
    .then(() => document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 550, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
    ))
    .catch(() => {});
  transition.finished.finally(() => document.documentElement.classList.remove("theme-reveal"));
}

export function useTheme() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  const choice = useSyncExternalStore(subscribe, preference, () => "system");
  return { dark, choice };
}
