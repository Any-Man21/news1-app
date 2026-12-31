"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SECTIONS } from "@/data/sections";
import StoryCard from "../news/StoryCard";

const PAGE = 6;

export default function LatestFeed({ initial, total }) {
  const [filter, setFilter] = useState("");
  const [feed, setFeed] = useState({ stories: initial, total });
  const [status, setStatus] = useState("ready");
  const reduce = useReducedMotion();

  const load = async (section, offset) => {
    setStatus("loading");
    try {
      const res = await fetch(`/api/news?limit=${PAGE}&offset=${offset}${section ? `&section=${section}` : ""}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setFeed((f) => ({ total: data.total, stories: offset ? [...f.stories, ...data.stories] : data.stories }));
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  };
  const choose = (section) => {
    if (status === "loading") return;
    setFilter(section);
    load(section, 0);
  };

  return (
    <div>
      <div role="group" aria-label="Filter by section" className="no-scrollbar -mx-4 mb-3 flex overflow-x-auto border-b border-line px-4 md:mx-0 md:px-0">
        {[{ slug: "", name: "All" }, ...SECTIONS].map((s) => (
          <button key={s.slug} type="button" aria-pressed={filter === s.slug} onClick={() => choose(s.slug)} className={`relative min-h-11 shrink-0 px-3 text-[0.9375rem] font-semibold transition-colors first:pl-0 ${filter === s.slug ? "text-ink" : "text-muted hover:text-ink"}`}>
            {s.name}
            {filter === s.slug && <motion.span layoutId="feed-tab" transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }} className={`absolute bottom-0 right-3 h-0.5 bg-brand ${s.slug ? "left-3" : "left-0"}`} />}
          </button>
        ))}
      </div>
      <ul aria-busy={status === "loading"} className={`divide-y divide-line transition-opacity ${status === "loading" ? "opacity-50" : ""}`}>
        <AnimatePresence mode="popLayout" initial={false}>
          {feed.stories.map((s) => (
            <motion.li key={s.slug} layout={reduce ? false : "position"} initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="py-5">
              <StoryCard story={s} layout="row" dek />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {status === "error" && <p role="alert" className="py-4 text-brand">These stories did not load. Check your connection and try again.</p>}
      {(feed.stories.length < feed.total || status === "error") && (
        <button type="button" disabled={status === "loading"} className="btn-quiet w-full" onClick={() => load(filter, status === "error" ? 0 : feed.stories.length)}>
          {status === "error" ? "Try again" : status === "loading" ? "Loading" : "Show more stories"}
        </button>
      )}
    </div>
  );
}
