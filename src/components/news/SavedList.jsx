"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useMounted, useSaved } from "@/hooks/useSaved";
import StoryCard from "./StoryCard";

export default function SavedList() {
  const { saved } = useSaved();
  const mounted = useMounted();
  const [stories, setStories] = useState(null);
  const [failed, setFailed] = useState(false);
  const key = saved.join(",");

  useEffect(() => {
    if (!key) return;
    const controller = new AbortController();
    fetch(`/api/news?limit=50&slugs=${encodeURIComponent(key)}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error())))
      .then((data) => { setStories(data.stories); setFailed(false); })
      .catch((e) => e.name !== "AbortError" && setFailed(true));
    return () => controller.abort();
  }, [key]);

  if (!mounted) return null;
  if (!saved.length) {
    return (
      <div className="mt-8 border-t border-line pt-8">
        <p className="text-lg">You have not saved anything yet. Use the bookmark on any story to keep it here.</p>
        <Link href="/" className="btn mt-5">Browse today’s news</Link>
      </div>
    );
  }
  if (failed) return <p role="alert" className="mt-8 text-lg">Your saved stories did not load. Please refresh the page.</p>;
  if (!stories) return <div className="skeleton mt-8 h-40" role="status" aria-label="Loading" />;

  const shown = saved.map((slug) => stories.find((s) => s.slug === slug)).filter(Boolean);
  return (
    <ul className="mt-8 divide-y divide-line border-t border-line">
      <AnimatePresence initial={false}>
        {shown.map((s) => (
          <motion.li key={s.slug} exit={{ opacity: 0, height: 0 }} className="overflow-hidden"><div className="py-5"><StoryCard story={s} layout="row" dek as="h2" /></div></motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
