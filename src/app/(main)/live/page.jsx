import Image from "next/image";
import LiveTimeline from "@/components/news/LiveTimeline";
import { LIVE } from "@/data/live";
import { getStory } from "@/lib/news";

export const metadata = { title: "Live", description: LIVE.dek };
export const revalidate = 60;

export default function LivePage() {
  const story = getStory("river-floods-warning");
  const now = new Date().getTime();
  const updates = LIVE.updates.map((u) => ({ ...u, at: new Date(now - u.minutesAgo * 60_000).toISOString() }));
  return (
    <div className="wrap pt-8 md:pt-12">
      <header className="grid gap-8 md:grid-cols-12 md:items-center">
        <div className="md:col-span-6">
          <p className="flex items-center gap-2 font-semibold text-brand"><span className="live-dot size-2.5 rounded-full bg-current" /> Live</p>
          <h1 className="headline mt-2 text-4xl md:text-5xl">{LIVE.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{LIVE.dek}</p>
          <p className="mt-4 text-sm text-muted">Sample coverage for demonstration.</p>
        </div>
        <div className="relative aspect-[3/2] overflow-hidden bg-wash md:col-span-6">
          <Image src={story.image} alt={story.alt} fill loading="eager" sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      </header>
      <LiveTimeline updates={updates} />
    </div>
  );
}
