import Link from "next/link";

export default function MostRead({ stories }) {
  return (
    <aside aria-labelledby="most-read" className="md:sticky md:top-20 md:self-start">
      <div className="rule mb-3 h-0.5 bg-ink" />
      <h2 id="most-read" className="section-title mb-2">Most read</h2>
      <ol className="divide-y divide-line">
        {stories.map((s, i) => (
          <li key={s.slug}>
            <Link href={`/news/${s.slug}`} prefetch={false} className="group flex gap-4 py-4">
              <span aria-hidden className="w-7 shrink-0 font-serif text-3xl font-semibold leading-none text-brand">{i + 1}</span>
              <span className="headline text-lg"><span className="link-underline">{s.title}</span></span>
            </Link>
          </li>
        ))}
      </ol>
    </aside>
  );
}
