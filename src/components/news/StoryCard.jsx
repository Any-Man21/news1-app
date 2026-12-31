import Image from "next/image";
import Link from "next/link";
import SaveButton from "./SaveButton";

const HEADLINE = { sm: "text-lg", md: "text-[1.375rem]", lg: "text-[1.75rem] md:text-4xl" };

/**
 * The one story card used across the site.
 * layout: "stack" (image on top), "row" (thumbnail on the right) or "text".
 */
export default function StoryCard({ story, layout = "stack", size = "md", dek = false, sizes = "(min-width: 768px) 25vw, 100vw", ratio = "aspect-[3/2]", as: Heading = "h3" }) {
  const image = layout !== "text" && (
    <div className={`relative overflow-hidden bg-wash ${layout === "row" ? "aspect-square w-24 shrink-0 sm:aspect-[3/2] sm:w-36" : `w-full ${ratio}`}`}>
      <Image src={story.image} alt={layout === "row" ? "" : story.alt} fill sizes={layout === "row" ? "144px" : sizes} className="object-cover transition-transform duration-700 ease-out-quint group-hover:scale-[1.04]" />
    </div>
  );
  return (
    <article className={`group relative ${layout === "row" ? "flex flex-row-reverse items-start justify-between gap-4" : ""}`}>
      {image}
      <div className={`min-w-0 ${layout === "stack" ? "pt-3" : "flex-1"}`}>
        <Heading className={`headline ${HEADLINE[size]}`}>
          <Link href={`/news/${story.slug}`} prefetch={false} className="after:absolute after:inset-0 after:content-['']">
            <span className="link-underline">{story.title}</span>
          </Link>
        </Heading>
        {dek && <p className={`mt-2 text-muted ${size === "lg" ? "max-w-prose text-lg leading-relaxed" : "text-[0.9375rem] leading-relaxed"}`}>{story.dek}</p>}
        <div className="flex min-h-11 items-center justify-between gap-2 text-sm text-muted">
          <span>{story.sectionName}, {story.ago}</span>
          <SaveButton slug={story.slug} title={story.title} className="relative z-10 -mr-2 shrink-0 text-lg" />
        </div>
      </div>
    </article>
  );
}
