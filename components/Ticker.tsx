"use client";

import { tickerWords } from "@/lib/content";
import { Marquee } from "./Marquee";
import { Star } from "./icons";

export function Ticker() {
  return (
    <div className="border-y border-line bg-ink py-5 text-paper">
      <Marquee duration={28}>
        <div className="flex items-center">
          {tickerWords.map((w) => (
            <div key={w} className="flex items-center">
              <span className="whitespace-nowrap px-6 font-display text-3xl font-light sm:text-4xl">
                {w}
              </span>
              <Star className="h-4 w-4 shrink-0 text-terracotta" />
            </div>
          ))}
        </div>
      </Marquee>
    </div>
  );
}
