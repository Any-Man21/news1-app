"use client";

import { LuBookmark } from "react-icons/lu";
import { useSaved } from "@/hooks/useSaved";

export default function SaveButton({ slug, title, label = false, className = "" }) {
  const { saved, toggle } = useSaved();
  const on = saved.includes(slug);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={label ? undefined : `Save story: ${title}`}
      onClick={() => toggle(slug)}
      className={`${label ? "btn-quiet" : "icon-btn"} ${className}`}
    >
      <LuBookmark aria-hidden className={`transition-transform duration-300 ${on ? "scale-110 fill-brand text-brand" : ""}`} />
      {label && (on ? "Saved" : "Save")}
    </button>
  );
}
