"use client";

import { LuMoon, LuSun } from "react-icons/lu";

export default function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("dragon-theme", dark ? "dark" : "light");
    } catch {}
  };
  return (
    <button type="button" onClick={toggle} className="icon-btn" aria-label="Switch between light and dark theme">
      <LuMoon className="dark:hidden" aria-hidden />
      <LuSun className="hidden dark:block" aria-hidden />
    </button>
  );
}
