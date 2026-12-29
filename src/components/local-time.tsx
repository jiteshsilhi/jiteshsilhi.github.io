"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

/** Live local time in Bengaluru. Rendered after mount to avoid hydration drift. */
export function LocalTime({ className }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: site.timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={className}>
      <span className="tabular">{time ?? "––:––"}</span> {site.timeZoneLabel}
    </span>
  );
}
