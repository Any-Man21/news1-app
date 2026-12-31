"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LuSearch, LuX } from "react-icons/lu";

const IDEAS = ["Flood", "Cricket", "Hospital", "Night trains", "Dhaka"];

export default function SearchDialog({ ref }) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const router = useRouter();
  const term = query.trim();

  useEffect(() => {
    if (term.length < 2) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/news?limit=5&q=${encodeURIComponent(term)}`, { signal: controller.signal });
        if (!res.ok) throw new Error();
        setResult({ term, ...(await res.json()) });
      } catch (error) {
        if (error.name !== "AbortError") setResult({ term, failed: true, total: 0, stories: [] });
      }
    }, 180);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [term]);

  const shown = term.length >= 2 ? result : null;

  return (
    <dialog
      ref={ref}
      aria-label="Search"
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="sheet from-top m-0 mx-auto w-full max-w-3xl bg-paper md:mt-20"
    >
      <div className="max-h-[calc(100dvh-1rem)] overflow-y-auto p-4 md:max-h-[75vh] md:p-6">
        <form
          role="search"
          className="flex items-center gap-2 border-b-2 border-ink"
          onSubmit={(e) => {
            e.preventDefault();
            if (!term) return;
            ref.current.close();
            router.push(`/search?q=${encodeURIComponent(term)}`);
          }}
        >
          <LuSearch className="shrink-0 text-xl" aria-hidden />
          <input
            autoFocus
            type="search"
            enterKeyHint="search"
            aria-label="Search stories"
            placeholder="Search by topic, place or writer"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="min-w-0 flex-1 bg-transparent py-3 font-serif text-xl outline-none placeholder:text-muted md:text-2xl"
          />
          <button type="button" className="icon-btn" aria-label="Close search" onClick={() => ref.current.close()}>
            <LuX aria-hidden />
          </button>
        </form>

        <div aria-live="polite" className="pt-4">
          {!shown && (
            <div className="flex flex-wrap gap-2">
              {IDEAS.map((idea) => (
                <button key={idea} type="button" className="btn-quiet" onClick={() => setQuery(idea)}>{idea}</button>
              ))}
            </div>
          )}
          {shown && !shown.total && (
            <p className="py-4 text-muted">
              {shown.failed ? "Search is not responding. Please try again." : `Nothing found for “${shown.term}”. Try a broader word.`}
            </p>
          )}
          {shown?.stories.map((s) => (
            <Link key={s.slug} href={`/news/${s.slug}`} prefetch={false} className="group flex items-center gap-4 border-b border-line py-3 last:border-0">
              <Image src={s.image} alt="" width={96} height={64} className="h-16 w-24 shrink-0 object-cover" />
              <span>
                <span className="headline link-underline text-lg">{s.title}</span>
                <span className="mt-1 block text-sm text-muted">{s.sectionName}, {s.ago}</span>
              </span>
            </Link>
          ))}
          {shown?.total > 5 && (
            <Link href={`/search?q=${encodeURIComponent(shown.term)}`} className="btn-quiet mt-4 w-full">See all {shown.total} results</Link>
          )}
        </div>
      </div>
    </dialog>
  );
}
