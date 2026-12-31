import { getStories, toCard } from "@/lib/news";

// GET /api/news?section=sport&q=cricket&limit=8&offset=0  or  ?slugs=a,b
export function GET(request) {
  const params = request.nextUrl.searchParams;
  const limit = Math.min(Math.max(Number.parseInt(params.get("limit"), 10) || 12, 1), 50);
  const offset = Math.max(Number.parseInt(params.get("offset"), 10) || 0, 0);
  const list = getStories({
    section: params.get("section") || undefined,
    q: params.get("q")?.slice(0, 100) || undefined,
    slugs: params.has("slugs") ? params.get("slugs").split(",").slice(0, 100) : undefined,
  });
  return Response.json({ total: list.length, stories: list.slice(offset, offset + limit).map(toCard) });
}
