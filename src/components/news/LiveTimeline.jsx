"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMounted } from "@/hooks/useSaved";

export default function LiveTimeline({ updates }) {
  const [keyOnly, setKeyOnly] = useState(false);
  const mounted = useMounted(); // times appear in the reader's own time zone
  const reduce = useReducedMotion();
  const shown = updates.filter((u) => !keyOnly || u.key);

  return (
    <div className="mx-auto mt-12 max-w-3xl">
      <label className="flex min-h-11 w-fit cursor-pointer items-center gap-3 font-semibold">
        <input type="checkbox" className="size-5 accent-dragon" checked={keyOnly} onChange={(e) => setKeyOnly(e.target.checked)} />
        Key moments only
      </label>
      <ol className="mt-4">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((u) => (
            <motion.li key={u.title} layout={reduce ? false : "position"} exit={{ opacity: 0 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid gap-x-8 border-t border-line py-6 sm:grid-cols-[6rem_1fr]">
              <time dateTime={u.at} className={`min-h-6 font-semibold tabular-nums ${u.key ? "text-brand" : "text-muted"}`}>
                {mounted && new Date(u.at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
              </time>
              <div>
                <h2 className="headline text-2xl">{u.title}</h2>
                <p className="mt-2 font-serif text-lg leading-relaxed">{u.text}</p>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
    </div>
  );
}
