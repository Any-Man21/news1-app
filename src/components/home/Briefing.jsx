"use client";

import Link from "next/link";
import ListenButton from "../article/ListenButton";
import { SITE } from "@/lib/site";

export default function Briefing({ stories }) {
  const script = `${SITE.name} briefing. ${stories.map((s) => `${s.title}. ${s.dek}`).join(" ")}`;
  return (
    <section aria-labelledby="briefing-title">
      <div className="rule mb-3 h-0.5 bg-ink" />
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 id="briefing-title" className="section-title">Your two-minute briefing</h2>
        <ListenButton text={script} label="Listen to the briefing" />
      </div>
      <ul className="divide-y divide-line">
        {stories.map((s) => (
          <li key={s.slug}>
            <Link href={`/news/${s.slug}`} prefetch={false} className="group grid gap-x-6 py-4 sm:grid-cols-[8rem_1fr]">
              <span className="pt-0.5 text-sm font-semibold text-brand">{s.sectionName}</span>
              <span>
                <span className="headline link-underline text-xl">{s.title}</span>
                <span className="mt-1 block text-[0.9375rem] leading-relaxed text-muted">{s.dek}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
