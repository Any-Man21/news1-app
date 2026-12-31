// Real, key-free public data. Every caller must cope with null: the page simply
// leaves the widget out if a provider is down.

export const CITIES = [
  { id: "dhaka", name: "Dhaka", lat: 23.81, lon: 90.41 },
  { id: "chattogram", name: "Chattogram", lat: 22.36, lon: 91.78 },
  { id: "london", name: "London", lat: 51.51, lon: -0.13 },
  { id: "new-york", name: "New York", lat: 40.71, lon: -74.01 },
  { id: "dubai", name: "Dubai", lat: 25.2, lon: 55.27 },
  { id: "tokyo", name: "Tokyo", lat: 35.68, lon: 139.69 },
];

const describe = (code) => {
  if (code === 0) return "Clear sky";
  if (code <= 2) return "Partly cloudy";
  if (code === 3) return "Overcast";
  if (code <= 48) return "Fog";
  if (code <= 57) return "Drizzle";
  if (code <= 67) return "Rain";
  if (code <= 77) return "Snow";
  if (code <= 82) return "Showers";
  if (code <= 86) return "Snow showers";
  return "Thunderstorm";
};

async function getJson(url, revalidate) {
  try {
    const res = await fetch(url, { next: { revalidate }, signal: AbortSignal.timeout(5000) });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

export async function getWeather(cityId = "dhaka") {
  const city = CITIES.find((c) => c.id === cityId) ?? CITIES[0];
  const data = await getJson(
    `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&forecast_days=4&timezone=auto`,
    900,
  );
  if (!data?.current || !data?.daily) return null;
  return {
    city: city.id,
    name: city.name,
    temp: Math.round(data.current.temperature_2m),
    text: describe(data.current.weather_code),
    humidity: data.current.relative_humidity_2m,
    wind: Math.round(data.current.wind_speed_10m),
    days: data.daily.time.slice(1).map((day, i) => ({
      day: new Date(`${day}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" }),
      max: Math.round(data.daily.temperature_2m_max[i + 1]),
      min: Math.round(data.daily.temperature_2m_min[i + 1]),
      text: describe(data.daily.weather_code[i + 1]),
    })),
  };
}

export async function getRates() {
  const data = await getJson("https://open.er-api.com/v6/latest/USD", 3600);
  if (!data?.rates) return null;
  const { rates } = data;
  return {
    updated: new Date(data.time_last_update_unix * 1000).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }),
    rows: [
      ["US dollar", 1], ["Euro", rates.EUR], ["Pound", rates.GBP], ["Indian rupee", rates.INR], ["Saudi riyal", rates.SAR],
    ].map(([name, perUsd]) => ({ name, taka: (rates.BDT / perUsd).toFixed(2) })),
  };
}
