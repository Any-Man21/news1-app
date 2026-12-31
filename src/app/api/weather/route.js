import { getWeather } from "@/lib/live-data";

export async function GET(request) {
  const weather = await getWeather(request.nextUrl.searchParams.get("city") || undefined);
  return weather ? Response.json(weather) : Response.json({ error: "Weather is unavailable right now." }, { status: 503 });
}
