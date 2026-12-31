import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleTools from "@/components/article/ArticleTools";
import Comments from "@/components/article/Comments";
import SectionHead from "@/components/news/SectionHead";
import StoryCard from "@/components/news/StoryCard";
import { findStory, getRelated, getStories, toCard } from "@/lib/news";

export const revalidate = 900;

export const generateStaticParams = () => getStories().map(({ slug }) => ({ id: slug }));

export async function generateMetadata({ params }) {
  const { id } = await params;
  const story = await findStory(id);
  if (!story) return { title: "Story not found" };
  return {
    title: story.title,
    description: story.dek,
    openGraph: { type: "article", title: story.title, description: story.dek, images: [story.image], publishedTime: story.published },
  };
}

export default async function NewsDetails({ params }) {
  const { id } = await params;
  const story = await findStory(id);
  if (!story) notFound();
  const related = getRelated(story).map(toCard);
  const date = story.published && new Date(story.published.replace(" ", "T")).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <>
      <div aria-hidden className="read-progress fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-brand" />
      <article>
        <header className="wrap pt-8 md:pt-12">
          <div className="mx-auto max-w-4xl">
            {story.section ? <Link href={`/category/${story.section}`} className="inline-block py-2 font-semibold text-brand hover:underline">{story.sectionName}</Link> : <p className="py-2 font-semibold text-brand">{story.sectionName}</p>}
            <h1 className="headline mt-1 text-[2.25rem] leading-[1.06] md:text-6xl">{story.title}</h1>
            {story.dek && <p className="mt-4 max-w-2xl font-serif text-xl leading-snug text-muted md:text-2xl">{story.dek}</p>}
            <div className="mt-6 flex flex-col gap-5 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[0.9375rem] leading-relaxed">
                <strong>{story.author}</strong>{story.section && <span className="text-muted"> in {story.place}</span>}
                <span className="block text-muted">{date}, {story.minutes} minute read</span>
              </p>
              <ArticleTools slug={story.slug} title={story.title} text={[story.title, story.dek, ...story.body].join(". ")} />
            </div>
          </div>
        </header>

        <figure className="wrap mt-8 max-md:px-0">
          <div className="lead-image relative aspect-[4/3] overflow-hidden bg-wash md:aspect-[2/1]">
            <Image src={story.image} alt={story.alt} fill loading="eager" fetchPriority="high" sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover" />
          </div>
          {story.alt && <figcaption className="mt-2 text-sm text-muted max-md:px-4">{story.alt}. Photo: Unsplash</figcaption>}
        </figure>

        <div className="wrap mt-10 md:mt-12">
          <div className="mx-auto max-w-[42rem]">
            {story.points.length > 0 && (
              <section aria-labelledby="points" className="mb-9 bg-wash p-5 md:p-6">
                <h2 id="points" className="font-serif text-xl font-bold">In brief</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-brand">
                  {story.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </section>
            )}
            <div id="story-text" className="prose-news">{story.body.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}</div>
            {story.section && <p className="mt-8 border-t border-line pt-4 text-sm text-muted">This is a sample story written for a demonstration edition. The people and events in it are fictional.</p>}
            {story.section && <Comments slug={story.slug} />}
          </div>
        </div>
      </article>

      <section className="wrap mt-16 md:mt-20" aria-label="More stories">
        <SectionHead title={story.section ? `More from ${story.sectionName}` : "Today’s stories"} href={story.section ? `/category/${story.section}` : undefined} />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((s) => <StoryCard key={s.slug} story={s} size="sm" sizes="(min-width: 1024px) 290px, 50vw" />)}
        </div>
      </section>
    </>
  );
}
