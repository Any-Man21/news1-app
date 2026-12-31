"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** One big photograph that opens up to full width as the reader scrolls. */
export default function FeatureScroll({ story }) {
  const root = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: "+=110%", pin: true, scrub: 0.6 } })
        .fromTo(".feature-image", { clipPath: "inset(16% 24% 16% 24%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, 0)
        .fromTo(".feature-image img", { scale: 1.25 }, { scale: 1, duration: 1 }, 0)
        .fromTo(".feature-shade", { opacity: 0 }, { opacity: 1, duration: 0.45 }, 0.55)
        .fromTo(".feature-copy", { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 0.65)
        .to({}, { duration: 0.25 });
    });
    media.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".feature-image img", { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.16, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <div className="mt-16 md:mt-24">
      <section ref={root} aria-label="Feature story" className="relative h-[85svh] overflow-hidden bg-paper md:h-svh">
        <div className="feature-image absolute inset-0 overflow-hidden">
          <Image src={story.image} alt={story.alt} fill sizes="100vw" className="object-cover" />
          <div className="feature-shade absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-transparent" />
        </div>
        <div className="feature-copy wrap absolute inset-x-0 bottom-0 pb-10 text-white md:pb-16">
          <h2 className="headline max-w-3xl text-4xl md:text-6xl">{story.title}</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/90">{story.dek}</p>
          <Link href={`/news/${story.slug}`} prefetch={false} className="btn mt-6">Read the story</Link>
        </div>
      </section>
    </div>
  );
}
