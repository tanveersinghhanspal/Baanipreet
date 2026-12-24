"use client";

import { animate, useReducedMotion } from "framer-motion";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { StatKey, Stats } from "@/lib/stats";

const StatsContext = createContext<Stats | null>(null);

export function useStats(): Stats {
  const stats = useContext(StatsContext);
  if (!stats) throw new Error("useStats must be used inside <StatsProvider>");
  return stats;
}

/** Holds the current numbers and keeps them fresh while the page is open. */
export function StatsProvider({ initial, children }: { initial: Stats; children: ReactNode }) {
  const [stats, setStats] = useState(initial);

  useEffect(() => {
    let stopped = false;
    async function refresh() {
      if (document.hidden) return;
      try {
        const res = await fetch("/api/stats", { cache: "no-store" });
        if (!res.ok) return;
        const next: Stats = await res.json();
        if (stopped) return;
        setStats((now) => {
          const merged = { ...now };
          for (const key of Object.keys(now) as StatKey[]) {
            // never swap a live number for a saved one if a service hiccups
            if (next[key].live || !now[key].live) merged[key] = next[key];
          }
          return merged;
        });
      } catch {
        // offline: keep showing the last numbers
      }
    }
    refresh();
    const soon = setTimeout(refresh, 8_000); // the first call may wake a stale copy
    const timer = setInterval(refresh, 60_000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      stopped = true;
      clearTimeout(soon);
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return <StatsContext.Provider value={stats}>{children}</StatsContext.Provider>;
}

/** Counts up to `value` when it first appears, then rolls to each new value. */
export function RollingNumber({
  value,
  start,
  format,
}: {
  value: number;
  start: boolean;
  format: (n: number) => string;
}) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);
  const from = useRef(0);

  useEffect(() => {
    if (!start) return;
    if (reduce) {
      setShown(value);
      return;
    }
    const controls = animate(from.current, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        from.current = v;
        setShown(v);
      },
    });
    return () => controls.stop();
  }, [value, start, reduce]);

  return (
    <>
      <span aria-hidden>{format(shown)}</span>
      <span className="sr-only">{format(value)}</span>
    </>
  );
}
