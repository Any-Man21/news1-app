"use client";

import { useState } from "react";
import { CITIES } from "@/lib/live-data";

export default function Weather({ initial }) {
  const [weather, setWeather] = useState(initial);
  const [city, setCity] = useState(initial?.city ?? "dhaka");
  const [status, setStatus] = useState(initial ? "ready" : "error");

  const choose = async (id) => {
    setCity(id);
    setStatus("loading");
    try {
      const res = await fetch(`/api/weather?city=${id}`);
      if (!res.ok) throw new Error();
      setWeather(await res.json());
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section aria-labelledby="weather-title">
      <div className="flex items-center justify-between gap-4">
        <h2 id="weather-title" className="font-serif text-xl font-bold">Weather</h2>
        <select aria-label="City" value={city} onChange={(e) => choose(e.target.value)} className="min-h-11 rounded-[2px] border border-line bg-paper px-3 text-[0.9375rem] font-semibold hover:border-ink">
          {CITIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      {status === "error" ? (
        <p role="status" className="py-6 text-muted">The forecast is unavailable right now. <button type="button" className="font-semibold text-ink underline" onClick={() => choose(city)}>Try again</button></p>
      ) : (
        <div aria-live="polite" className={`transition-opacity ${status === "loading" ? "opacity-40" : ""}`}>
          <div className="flex items-end gap-4 py-3">
            <span className="font-serif text-6xl font-semibold leading-none">{weather.temp}°</span>
            <span className="text-[0.9375rem] leading-snug"><strong className="block">{weather.text}</strong><span className="text-muted">Wind {weather.wind} km/h, humidity {weather.humidity}%</span></span>
          </div>
          <ul className="grid grid-cols-3 gap-3 border-t border-line pt-3 text-sm">
            {weather.days.map((d) => (
              <li key={d.day}><strong className="block">{d.day}</strong><span className="block">{d.max}° <span className="text-muted">/ {d.min}°</span></span><span className="text-muted">{d.text}</span></li>
            ))}
          </ul>
        </div>
      )}
      <p className="mt-3 text-xs text-muted">Data by <a className="underline" href="https://open-meteo.com/">Open-Meteo</a></p>
    </section>
  );
}
