import Briefing from "@/components/home/Briefing";
import CultureRail from "@/components/home/CultureRail";
import FeatureScroll from "@/components/home/FeatureScroll";
import LatestFeed from "@/components/home/LatestFeed";
import LeadStory from "@/components/home/LeadStory";
import MostRead from "@/components/home/MostRead";
import Rates from "@/components/home/Rates";
import Weather from "@/components/home/Weather";
import WorldGlobe from "@/components/home/WorldGlobe";
import SectionHead from "@/components/news/SectionHead";
import StoryCard from "@/components/news/StoryCard";
import { getRates, getWeather } from "@/lib/live-data";
import { getStories, toCard } from "@/lib/news";

export const revalidate = 900;

const BRIEFING = ["parliament-open-data-vote", "shipping-rates-cool", "blood-test-early-signs", "wind-record-winter"];
const GLOBE = ["cricket-final-last-over", "tokyo-crossing-redesign", "clinic-in-your-pocket", "restaurant-one-table", "markets-steady-rate-hold", "clay-court-qualifier", "solar-farm-sheep"];
const MOST_READ = ["swimmer-comeback", "phones-out-of-class", "warehouse-four-day-week", "library-open-all-night", "loneliness-prescription"];

export default async function Home() {
  const [weather, rates] = await Promise.all([getWeather(), getRates()]);
  const all = getStories().map(toCard);
  const pick = (slugs) => slugs.map((slug) => all.find((s) => s.slug === slug)).filter(Boolean);
  const inSection = (section) => all.filter((s) => s.section === section);

  const [lead] = all;
  const top = pick(["river-floods-warning", "chip-plant-water-recycling", "night-trains-return-europe", "museum-returns-gallery"]);
  const [businessLead, ...business] = inSection("business");
  const [sportLead, ...sport] = inSection("sport");

  return (
    <>
      <LeadStory lead={lead} others={top} />

      <div className="wrap mt-14 grid gap-12 md:mt-20 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8"><Briefing stories={pick(BRIEFING)} /></div>
        <div className="border-line lg:col-span-4 lg:border-l lg:pl-8">
          <Weather initial={weather} />
          <Rates rates={rates} />
        </div>
      </div>

      <WorldGlobe stories={pick(GLOBE)} />

      <div className="wrap mt-16 grid gap-12 md:mt-24 lg:grid-cols-12">
        <section className="min-w-0 lg:col-span-8" aria-label="Latest news">
          <SectionHead title="Latest" />
          <LatestFeed initial={all.slice(0, 6)} total={all.length} />
        </section>
        <div className="lg:col-span-4 lg:pl-8"><MostRead stories={pick(MOST_READ)} /></div>
      </div>

      <FeatureScroll story={all.find((s) => s.slug === "reef-nursery-first-spawn")} />

      <section className="wrap mt-16 md:mt-24" aria-label="Business">
        <SectionHead title="Business" href="/category/business" />
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="reveal lg:col-span-7"><StoryCard story={businessLead} size="lg" dek ratio="aspect-[16/10]" sizes="(min-width: 1024px) 700px, 100vw" /></div>
          <ul className="divide-y divide-line lg:col-span-5">
            {business.map((s) => <li key={s.slug} className="py-5 first:pt-0"><StoryCard story={s} layout="row" size="sm" /></li>)}
          </ul>
        </div>
      </section>

      <section className="mt-16 bg-wash py-12 md:mt-24 md:py-16" aria-label="Sport">
        <div className="wrap">
          <SectionHead title="Sport" href="/category/sport" />
          <StoryCard story={sportLead} size="lg" dek ratio="aspect-[4/3] md:aspect-[21/9]" sizes="(min-width: 1280px) 1216px, 100vw" />
          <div className="mt-8 grid gap-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {sport.map((s) => <div key={s.slug} className="reveal"><StoryCard story={s} size="sm" sizes="(min-width: 1024px) 290px, 50vw" /></div>)}
          </div>
        </div>
      </section>

      <CultureRail title="Culture" stories={inSection("culture")} />

      <div className="wrap mt-16 grid gap-x-10 gap-y-14 md:mt-24 md:grid-cols-3">
        {[["Politics", "politics"], ["Technology", "technology"], ["Science & Health", "health"]].map(([name, slug]) => {
          const [first, ...rest] = inSection(slug);
          return (
            <section key={slug} aria-label={name}>
              <SectionHead title={name} href={`/category/${slug}`} />
              <StoryCard story={first} sizes="(min-width: 768px) 30vw, 100vw" />
              <ul className="mt-2 divide-y divide-line border-t border-line">
                {rest.slice(0, 3).map((s) => <li key={s.slug} className="pt-4"><StoryCard story={s} layout="text" size="sm" /></li>)}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
