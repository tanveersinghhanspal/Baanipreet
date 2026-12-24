"use client";

import Image from "next/image";
import { food } from "@/lib/content";
import { Marquee } from "./Marquee";
import { Reveal } from "./motion";
import { Star } from "./icons";

export function Food() {
  const row = (items: typeof food) =>
    items.map((f) => (
      <div key={f.name} className="group relative mx-3 w-[240px] shrink-0 sm:w-[300px]">
        <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-line">
          <Image
            src={f.img}
            alt={f.name}
            fill
            sizes="300px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
          <span className="absolute bottom-3 left-4 font-display text-lg font-medium text-paper">
            {f.name}
          </span>
        </div>
      </div>
    ));

  return (
    <section id="food" className="scroll-mt-24 overflow-hidden bg-ink py-24 text-paper sm:py-32">
      <div className="shell text-center">
        <Reveal>
          <span className="eyebrow text-ochre">
            <Star className="h-3.5 w-3.5" /> Food & cravings
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mx-auto mt-5 max-w-3xl display-heading text-4xl text-paper sm:text-5xl lg:text-6xl">
            Meals worth <span className="italic text-ochre">crossing a city</span> for.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-xl text-paper/70">
            From street-side chaat to slow Sunday brunches — the flavours of
            India and Canada, plated with a little too much love.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 space-y-5">
        <Marquee duration={40}>
          <div className="flex">{row(food)}</div>
        </Marquee>
        <Marquee duration={46} reverse>
          <div className="flex">{row([...food].reverse())}</div>
        </Marquee>
      </div>
    </section>
  );
}
