"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export default function WorldGlobe({ stories }) {
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState(false);
  const canvas = useRef(null);
  const globe = useRef(null);
  const activeRef = useRef(0);
  const reduce = useReducedMotion();

  // Three.js is only downloaded once the reader gets close to this section.
  useEffect(() => {
    let cancelled = false;
    const near = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      try {
        const { createGlobe } = await import("./globe-scene");
        if (cancelled) return;
        globe.current = createGlobe(canvas.current, stories, { onSelect: setActive, reduceMotion: Boolean(reduce) });
        globe.current.select(activeRef.current);
      } catch {
        if (!cancelled) setFailed(true);
      }
    }, { rootMargin: "500px" });
    near.observe(canvas.current);
    return () => {
      cancelled = true;
      near.disconnect();
      globe.current?.destroy();
      globe.current = null;
    };
  }, [stories, reduce]);

  useEffect(() => {
    activeRef.current = active;
    globe.current?.select(active);
  }, [active]);

  const story = stories[active];

  return (
    <section aria-labelledby="globe-title" className="mt-16 overflow-hidden bg-band text-white md:mt-24">
      <div className="wrap grid items-center gap-x-10 pt-12 md:grid-cols-12 md:py-14">
        <div className="min-w-0 md:col-span-5">
          <h2 id="globe-title" className="headline text-4xl lg:text-5xl">Around the world today</h2>
          <p className="mt-3 max-w-md text-white/75">Choose a city to read the story from there.{!failed && " The bright side of the globe is in daylight right now."}</p>

          <div className="mt-6 min-h-52 border-t border-white/25 pt-5 md:min-h-60" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={story.slug} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.12 } }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                <p className="text-sm font-semibold text-[#ff9187]">{story.place}</p>
                <h3 className="headline mt-1 text-[1.625rem] lg:text-3xl">
                  <Link href={`/news/${story.slug}`} prefetch={false} className="link-underline">{story.title}</Link>
                </h3>
                <p className="mt-2 max-w-md leading-relaxed text-white/75">{story.dek}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <ul className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">
            {stories.map((s, i) => (
              <li key={s.slug} className="shrink-0">
                <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} className={`min-h-11 rounded-[2px] border px-4 text-[0.9375rem] font-semibold transition-colors ${i === active ? "border-white bg-white text-black" : "border-white/35 hover:border-white"}`}>
                  {s.place}
                </button>
              </li>
            ))}
          </ul>
        </div>
        {!failed && (
          <div className="relative -mx-4 h-[92vw] min-w-0 max-h-[30rem] md:col-span-7 md:mx-0 md:h-[36rem] md:max-h-none">
            <canvas ref={canvas} role="img" aria-label={`Globe showing where today’s stories come from. ${story.place} is selected.`} className="size-full cursor-grab touch-pan-y active:cursor-grabbing" />
          </div>
        )}
      </div>
    </section>
  );
}
