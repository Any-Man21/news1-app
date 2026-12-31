"use client";

import { useMounted } from "@/hooks/useSaved";

export default function TodayDate() {
  const mounted = useMounted();
  return (
    <div className="text-sm">
      <p className="min-h-5 font-semibold">
        {mounted && new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
      </p>
      <p className="text-muted">Independent since 1826</p>
    </div>
  );
}
