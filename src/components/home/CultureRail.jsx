"use client";

import { useRef } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import StoryCard from "../news/StoryCard";
import SectionHead from "../news/SectionHead";

export default function CultureRail({ title, stories }) {
  const rail = useRef(null);
  const slide = (by) => rail.current.scrollBy({ left: by * rail.current.clientWidth * 0.75, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return (
    <section aria-label={title} className="wrap mt-16 md:mt-24">
      <SectionHead title={title}>
        <div className="hidden md:block">
          <button type="button" className="icon-btn" aria-label="Previous stories" onClick={() => slide(-1)}><LuChevronLeft aria-hidden /></button>
          <button type="button" className="icon-btn" aria-label="More stories" onClick={() => slide(1)}><LuChevronRight aria-hidden /></button>
        </div>
      </SectionHead>
      <ul ref={rail} className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 md:mx-0 md:scroll-px-0 md:gap-8 md:px-0">
        {stories.map((s) => (
          <li key={s.slug} className="w-[74vw] max-w-80 shrink-0 snap-start"><StoryCard story={s} ratio="aspect-[4/5]" sizes="320px" /></li>
        ))}
      </ul>
    </section>
  );
}
