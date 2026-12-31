"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { SITE } from "@/lib/site";

const TIMELINE = [
  ["1826", "Founded by Alaric Vane", "The paper begins as a weekly ledger of public affairs, built on the idea that every claim should be checked before it is printed."],
  ["1852", "Obsidian Award for Brave Journalism", "Reporters are recognised for a forty-day investigation that uncovers corruption at City Hall."],
  ["1904", "The archive fire", "Arson destroys part of the building. Staff save most of the files, which are still kept with their scorched edges."],
  ["1988", "Golden Quill", "The paper wins its highest honour for tracing billions in hidden public money."],
  ["2026", "A digital newsroom", "In its two hundredth year, the paper relaunches online for readers everywhere."],
];
const DESKS = [
  ["Investigations", "Long-running inquiries into power, money and public safety."],
  ["Data and technology", "Records, code and the systems that shape daily life."],
  ["Field reporting", "Correspondents who report from the place, not about it."],
  ["Analysis", "Clear explanations of what may happen next, and why."],
];

export default function AboutPage() {
  const list = useRef(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 70%", "end 60%"] });

  return (
    <div className="wrap pt-10 md:pt-16">
      <header className="max-w-4xl">
        <h1 className="headline text-5xl md:text-7xl">We report what we can prove</h1>
        <p className="mt-6 max-w-2xl font-serif text-xl leading-relaxed text-muted md:text-2xl">{SITE.name} has been independent since 1826. Our job is to find out what happened, check it, and tell you plainly.</p>
      </header>

      <section className="mt-16 md:mt-24" aria-labelledby="desks">
        <div className="rule mb-3 h-0.5 bg-ink" />
        <h2 id="desks" className="section-title">Our desks</h2>
        <dl className="mt-4 divide-y divide-line">
          {DESKS.map(([name, text]) => <div key={name} className="grid gap-x-8 gap-y-1 py-5 md:grid-cols-[1fr_2fr]"><dt className="font-serif text-2xl font-semibold">{name}</dt><dd className="text-lg text-muted">{text}</dd></div>)}
        </dl>
      </section>

      <section className="mt-16 md:mt-24" aria-labelledby="history">
        <div className="rule mb-3 h-0.5 bg-ink" />
        <h2 id="history" className="section-title">Two hundred years</h2>
        <ol ref={list} className="relative mt-8 space-y-12 pl-8 md:pl-12">
          <li aria-hidden className="absolute inset-y-0 left-0 w-0.5 bg-line"><motion.span style={{ scaleY: scrollYProgress }} className="block size-full origin-top bg-brand motion-reduce:transform-none!" /></li>
          {TIMELINE.map(([year, title, text]) => (
            <li key={year} className="grid gap-x-8 md:grid-cols-[9rem_1fr]">
              <span className="font-serif text-4xl font-semibold leading-none text-brand">{year}</span>
              <div className="max-md:mt-2"><h3 className="headline text-2xl">{title}</h3><p className="mt-2 max-w-xl text-lg leading-relaxed text-muted">{text}</p></div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
