import Form from "next/form";
import StoryCard from "@/components/news/StoryCard";
import { getStories, toCard } from "@/lib/news";

export const metadata = { title: "Search" };

export default async function SearchPage({ searchParams }) {
  const { q } = await searchParams;
  const term = (Array.isArray(q) ? q[0] : q ?? "").trim().slice(0, 100);
  const results = term ? getStories({ q: term }).map(toCard) : [];

  return (
    <div className="wrap max-w-4xl pt-8 md:pt-12">
      <h1 className="headline text-4xl md:text-5xl">Search</h1>
      <Form action="/search" role="search" className="mt-6 flex gap-2">
        <input key={term} type="search" name="q" defaultValue={term} aria-label="Search stories" placeholder="Search by topic, place or writer" className="field" />
        <button className="btn">Search</button>
      </Form>
      {term && <p role="status" className="mt-6 text-muted">{results.length === 1 ? "1 story" : `${results.length} stories`} for “{term}”</p>}
      {results.length > 0 && <ul className="mt-2 divide-y divide-line">{results.map((s) => <li key={s.slug} className="py-5"><StoryCard story={s} layout="row" dek as="h2" /></li>)}</ul>}
      {term && !results.length && <p className="mt-4 text-lg">Try fewer words, a city such as Dhaka, or a section such as Sport.</p>}
    </div>
  );
}
