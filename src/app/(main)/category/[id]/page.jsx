import { notFound } from "next/navigation";
import StoryCard from "@/components/news/StoryCard";
import { getLegacyCategory, getSection, getStories, LEGACY_CATEGORY, SECTIONS, toCard } from "@/lib/news";

export const revalidate = 900;

export const generateStaticParams = () => SECTIONS.map(({ slug }) => ({ id: slug }));

const ARCHIVE = { name: "Archive", blurb: "Older stories from the first edition of this site." };
const sectionFor = (id) => getSection(id) ?? (LEGACY_CATEGORY.test(id) ? ARCHIVE : null);

export async function generateMetadata({ params }) {
  const section = sectionFor((await params).id);
  return section ? { title: section.name, description: section.blurb } : { title: "Section not found" };
}

export default async function CategoryPage({ params }) {
  const { id } = await params;
  const section = sectionFor(id);
  if (!section) notFound();
  const stories = (section === ARCHIVE ? await getLegacyCategory(id) : getStories({ section: id })).map(toCard);
  const [first, ...rest] = stories;
  const elsewhere = getStories().filter((s) => s.section !== id).slice(0, 5).map(toCard);

  return (
    <div className="wrap pt-8 md:pt-12">
      <header className="mb-8 border-b-2 border-ink pb-5">
        <h1 className="headline text-5xl md:text-7xl">{section.name}</h1>
        <p className="mt-3 text-lg text-muted">{section.blurb}</p>
      </header>
      {first ? (
        <>
          <StoryCard story={first} size="lg" dek as="h2" ratio="aspect-[4/3] md:aspect-[21/10]" sizes="(min-width: 1280px) 1216px, 100vw" />
          <div className="mt-10 grid gap-x-8 gap-y-10 border-t border-line pt-8 sm:grid-cols-2">
            {rest.map((s) => <div key={s.slug} className="reveal"><StoryCard story={s} dek as="h2" sizes="(min-width: 640px) 45vw, 100vw" /></div>)}
          </div>
        </>
      ) : (
        <p className="py-10 text-lg text-muted">There is nothing to show in this section at the moment.</p>
      )}
      <section aria-label="Elsewhere today" className="mt-16">
        <div className="rule mb-3 h-0.5 bg-ink" />
        <h2 className="section-title">Elsewhere today</h2>
        <ul className="grid gap-x-10 divide-y divide-line md:grid-cols-2">
          {elsewhere.slice(0, 4).map((s) => <li key={s.slug} className="py-5"><StoryCard story={s} layout="row" size="sm" /></li>)}
        </ul>
      </section>
    </div>
  );
}
