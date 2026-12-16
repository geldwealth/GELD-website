"use client";

import React, { useEffect, useState } from "react";
import styles from "./Landing.module.css";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    mins: Math.floor((s % 3600) / 60),
    secs: s % 60,
  };
}

export default function Countdown({ to }: { to?: string }) {
  const target = to ? Date.parse(to) : NaN;
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!Number.isFinite(target)) return null;
  const p = parts(now === null ? 0 : target - now);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className={styles.countdown} aria-label="Time until the webinar starts">
      {([
        ["Days", p.days],
        ["Hours", p.hours],
        ["Mins", p.mins],
        ["Secs", p.secs],
      ] as const).map(([label, value]) => (
        <div key={label} className={styles.cdBox}>
          <span className={styles.cdNum} suppressHydrationWarning>
            {now === null ? "--" : pad(value)}
          </span>
          <span className={styles.cdLabel}>{label}</span>
        </div>
      ))}
    </div>
  );
}
