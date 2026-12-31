import { STORIES } from "@/data/stories";
import { SECTIONS, getSection } from "@/data/sections";
import { getNewsById, getNewsByCategoryId } from "./data";

const HOUR = 3_600_000;

export function timeAgo(date, now = Date.now()) {
  const hours = Math.floor((now - new Date(date).getTime()) / HOUR);
  if (hours < 1) return "Just now";
  if (hours === 1) return "1 hour ago";
  if (hours < 24) return `${hours} hours ago`;
  if (hours < 48) return "Yesterday";
  return new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

const photo = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1800&q=80`;

function hydrate(story) {
  const { hoursAgo, img, ...rest } = story;
  const published = new Date(Math.floor(Date.now() / HOUR) * HOUR - hoursAgo * HOUR).toISOString();
  const words = story.body.join(" ").split(/\s+/).length;
  return {
    ...rest,
    image: photo(img),
    sectionName: getSection(story.section).name,
    published,
    ago: timeAgo(published),
    minutes: Math.max(1, Math.round(words / 200)),
  };
}

/** Everything a card needs, without the article body. */
export function toCard(story) {
  const { slug, section, sectionName, title, dek, image, alt, author, place, lat, lon, published, ago, minutes } = story;
  return { slug, section, sectionName, title, dek, image, alt, author, place, lat, lon, published, ago, minutes };
}

/** Newest first, optionally narrowed by section, search words or a list of slugs. */
export function getStories({ section, q, slugs } = {}) {
  let list = STORIES.map(hydrate);
  if (section) list = list.filter((s) => s.section === section);
  if (slugs) {
    const wanted = new Set(slugs);
    list = list.filter((s) => wanted.has(s.slug));
  }
  if (q) {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    list = list.filter((s) => {
      const text = [s.title, s.dek, s.alt, s.place, s.author, s.sectionName, ...s.body].join(" ").toLowerCase();
      return words.every((w) => text.includes(w));
    });
  }
  return list.sort((a, b) => (b.lead ? 1 : 0) - (a.lead ? 1 : 0) || b.published.localeCompare(a.published));
}

export const getStory = (slug) => getStories({ slugs: [slug] })[0];

export function getRelated(story, count = 4) {
  const others = getStories().filter((s) => s.slug !== story.slug);
  return [
    ...others.filter((s) => s.section === story.section),
    ...others.filter((s) => s.section !== story.section),
  ].slice(0, count);
}

// ---- Links from the first version of the site (Programming Hero API) ----

const LEGACY_STORY = /^[0-9a-f]{32}$/;
export const LEGACY_CATEGORY = /^\d{1,2}$/;

function fromLegacy(item) {
  const published = item.author?.published_date;
  return {
    slug: item._id,
    section: null,
    sectionName: "Archive",
    title: item.title,
    dek: "",
    image: item.image_url,
    alt: "",
    author: item.author?.name || "Dragon News staff",
    place: "Archive",
    published,
    ago: published ? timeAgo(published.replace(" ", "T") + "Z") : "",
    minutes: Math.max(1, Math.round((item.details || "").split(/\s+/).length / 200)),
    points: [],
    body: [item.details || "The text of this story is not available."],
  };
}

export async function findStory(id) {
  const story = getStory(id);
  if (story) return story;
  if (!LEGACY_STORY.test(id)) return null;
  try {
    const item = await getNewsById(id);
    return item ? fromLegacy(item) : null;
  } catch {
    return null;
  }
}

export async function getLegacyCategory(id) {
  try {
    return (await getNewsByCategoryId(id.padStart(2, "0"))).map(fromLegacy);
  } catch {
    return [];
  }
}

export { SECTIONS, getSection };
