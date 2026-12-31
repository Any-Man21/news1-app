import Link from "next/link";

export default function SectionHead({ title, href, children }) {
  return (
    <div className="mb-6">
      <div className="rule mb-3 h-0.5 bg-ink" />
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 className="section-title">{href ? <Link href={href} className="hover:text-brand">{title}</Link> : title}</h2>
        {href ? <Link href={href} className="py-2 text-sm font-semibold underline-offset-4 hover:underline" aria-label={`All ${title} stories`}>See all</Link> : children}
      </div>
    </div>
  );
}
