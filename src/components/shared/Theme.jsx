"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("dragon-theme");
    const shouldBeDark = savedTheme === null ? true : savedTheme === "dark";
    setIsDark(shouldBeDark);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("dragon-theme", isDark ? "dark" : "light");
  }, [isDark, mounted]);

  const handleToggle = () => {
    setIsDark(!isDark);
  };

  if (!mounted) return null;

  return (
    <div className="fixed top-4 right-4 md:top-8 md:right-8 z-[200] flex flex-col items-center gap-2 md:gap-3 group">
      <span className="text-[8px] md:text-[9px] font-mono uppercase tracking-[0.2em] md:tracking-[0.4em] opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-black dark:text-white">
        {isDark ? "Obsidian Vision" : "Parchment Vision"}
      </span>

      <button
        onClick={handleToggle}
        className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center transition-all duration-700"
      >
        <div className="absolute inset-0 border-2 border-dashed border-black/30 dark:border-white/30 rounded-full animate-[spin_10s_linear_infinity] group-hover:animate-[spin_3s_linear_infinity]" />

        <div className="absolute inset-1.5 md:inset-2 border border-red-700/50 rounded-full animate-ping opacity-20" />

        <div
          className={`
          relative w-10 h-10 md:w-12 md:h-12 rounded-full border-2 flex items-center justify-center text-lg md:text-xl
          transition-all duration-500 shadow-xl
          ${
            isDark
              ? "bg-slate-800 border-white text-white shadow-[0_0_15px_rgba(255,255,255,0.2)]"
              : "bg-[#f4f1ea] border-black text-black shadow-[0_0_15px_rgba(0,0,0,0.1)]"
          }
          group-hover:scale-110 active:scale-95
          `}
        >
          <span
            className={`transition-transform duration-700 ${isDark ? "rotate-0" : "rotate-[360deg]"}`}
          >
            {isDark ? "👁️" : "🕯️"}
          </span>
        </div>

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1.5 md:h-2 bg-red-700" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1.5 md:h-2 bg-red-700" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 w-1.5 md:w-2 bg-red-700" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 h-1 w-1.5 md:w-2 bg-red-700" />
      </button>
    </div>
  );
}
