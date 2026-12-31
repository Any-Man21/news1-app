"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LuChevronLeft, LuChevronRight, LuPause, LuPlay } from "react-icons/lu";

export default function BreakingNews({ items }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const reduce = useReducedMotion();
  const count = items.length;

  useEffect(() => {
    if (paused || hovered || reduce || count < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), 5000);
    return () => clearInterval(timer);
  }, [paused, hovered, reduce, count]);

  if (!count) return null;
  const item = items[index];
  const step = (by) => setIndex((i) => (i + by + count) % count);

  return (
    <section
      aria-label="Breaking news"
      className="bg-dragon text-white"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <div className="wrap flex h-11 items-center gap-3 text-[0.9375rem]">
        <strong className="shrink-0">Breaking</strong>
        <div className="relative h-full min-w-0 flex-1 overflow-hidden">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={item.slug}
              initial={reduce ? false : { y: "100%" }}
              animate={{ y: 0 }}
              exit={reduce ? { opacity: 0 } : { y: "-100%" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full items-center"
            >
              <Link href={`/news/${item.slug}`} prefetch={false} className="truncate underline-offset-4 hover:underline">{item.title}</Link>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="-mr-2 flex shrink-0">
          <button type="button" aria-label="Previous headline" onClick={() => step(-1)} className="hidden size-11 place-items-center hover:bg-black/20 sm:grid"><LuChevronLeft aria-hidden /></button>
          <button type="button" aria-label={paused ? "Play headlines" : "Pause headlines"} onClick={() => setPaused(!paused)} className="grid size-11 place-items-center hover:bg-black/20 motion-reduce:hidden">
            {paused ? <LuPlay aria-hidden /> : <LuPause aria-hidden />}
          </button>
          <button type="button" aria-label="Next headline" onClick={() => step(1)} className="grid size-11 place-items-center hover:bg-black/20"><LuChevronRight aria-hidden /></button>
        </div>
      </div>
    </section>
  );
}
