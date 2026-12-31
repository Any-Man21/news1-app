import Image from "next/image";
import Link from "next/link";
import StoryCard from "../news/StoryCard";

export default function LeadStory({ lead, others }) {
  // Split the headline into short lines so each can rise into place.
  const words = lead.title.split(" ");
  const lines = [];
  for (let i = 0; i < words.length; i += 3) lines.push(words.slice(i, i + 3).join(" "));

  return (
    <section aria-label="Top stories" className="wrap pt-5 md:pt-8">
      <article className="group relative grid gap-5 md:grid-cols-12 md:gap-8">
        <div className="lead-image relative -mx-4 aspect-[4/3] overflow-hidden bg-wash md:order-2 md:col-span-7 md:mx-0 md:aspect-auto md:min-h-[27rem] lg:min-h-[31rem]">
          <Image src={lead.image} alt={lead.alt} fill loading="eager" fetchPriority="high" sizes="(min-width: 1280px) 720px, (min-width: 768px) 58vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col md:order-1 md:col-span-5 md:justify-center">
          <h1 className="headline text-[2.375rem] leading-[1.04] lg:text-[3.5rem]" aria-label={lead.title}>
            <Link href={`/news/${lead.slug}`} prefetch={false} className="after:absolute after:inset-0 after:content-['']">
              {lines.map((line, i) => (
                <span key={line} className="lead-line md:block" style={{ "--i": i }}><span>{line} </span></span>
              ))}
            </Link>
          </h1>
          <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">{lead.dek}</p>
          <p className="mt-4 text-sm"><span className="font-semibold">{lead.author}</span><span className="text-muted"> in {lead.place}, {lead.ago.toLowerCase()}</span></p>
        </div>
      </article>
      <div className="mt-8 grid gap-x-8 gap-y-4 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
        {others.map((s) => (
          <div key={s.slug} className="max-sm:border-b max-sm:border-line max-sm:pb-2 max-sm:last:border-0">
            <div className="sm:hidden"><StoryCard story={s} layout="row" size="sm" as="h2" /></div>
            <div className="hidden sm:block"><StoryCard story={s} size="sm" as="h2" sizes="(min-width: 1024px) 290px, 45vw" /></div>
          </div>
        ))}
      </div>
    </section>
  );
}
