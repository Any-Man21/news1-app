"use client";

import { useState } from "react";
import { LuAArrowDown, LuAArrowUp, LuCheck, LuShare2 } from "react-icons/lu";
import SaveButton from "../news/SaveButton";
import ListenButton from "./ListenButton";

const SCALES = [0.9, 1, 1.15, 1.3];

export default function ArticleTools({ slug, title, text }) {
  const [scale, setScale] = useState(1);
  const [note, setNote] = useState("");

  const resize = (by) => {
    const next = Math.min(SCALES.length - 1, Math.max(0, scale + by));
    setScale(next);
    document.getElementById("story-text")?.style.setProperty("--text-scale", SCALES[next]);
  };
  const share = async () => {
    try {
      if (navigator.share) return await navigator.share({ title, url: location.href });
      await navigator.clipboard.writeText(location.href);
      setNote("Link copied");
    } catch (error) {
      if (error.name === "AbortError") return;
      setNote("Could not copy the link");
    }
    setTimeout(() => setNote(""), 2500);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <SaveButton slug={slug} title={title} label />
      <button type="button" className="btn-quiet" onClick={share}>{note === "Link copied" ? <LuCheck aria-hidden /> : <LuShare2 aria-hidden />}<span aria-live="polite">{note || "Share"}</span></button>
      <ListenButton text={text} />
      <div className="flex" role="group" aria-label="Text size">
        <button type="button" className="icon-btn" aria-label="Smaller text" disabled={scale === 0} onClick={() => resize(-1)}><LuAArrowDown aria-hidden className={scale === 0 ? "opacity-35" : ""} /></button>
        <button type="button" className="icon-btn" aria-label="Larger text" disabled={scale === SCALES.length - 1} onClick={() => resize(1)}><LuAArrowUp aria-hidden className={scale === SCALES.length - 1 ? "opacity-35" : ""} /></button>
      </div>
    </div>
  );
}
