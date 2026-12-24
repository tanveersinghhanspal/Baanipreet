"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { travel } from "@/lib/content";
import { ArrowUpRight, Compass, PlayIcon } from "./icons";
import { Reveal } from "./motion";

export function Travel() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref });

  // Slide the row by exactly the part that overflows the screen, so the last
  // tile is always reached however many places are listed. On reduced motion we
  // fall back to a normal wrapping grid (see below).
  const track = useRef<HTMLDivElement>(null);
  const overflow = useMotionValue(0);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => overflow.set(Math.max(0, el.scrollWidth - el.clientWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [overflow, reduce]);
  const x = useTransform(
    [scrollYProgress, overflow],
    ([progress, distance]: number[]) => -progress * distance
  );

  if (reduce) {
    return (
      <section id="travel" className="scroll-mt-24 bg-cream-2/40 py-24">
        <div className="shell">
          <Header />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {travel.map((t) => (
              <Card key={t.place} {...t} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="travel" className="scroll-mt-24 bg-cream-2/40">
      <div ref={ref} className="relative h-[560vh]">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="shell shrink-0 pt-16">
            <Header />
          </div>

          <motion.div ref={track} style={{ x }} className="mt-10 flex gap-6 pl-6 sm:pl-8 lg:pl-12">
            {travel.map((t, i) => (
              <div
                key={t.place}
                className="w-[78vw] shrink-0 sm:w-[52vw] lg:w-[30vw]"
              >
                <Card {...t} index={i} />
              </div>
            ))}
            <div className="flex w-[78vw] shrink-0 items-center sm:w-[36vw] lg:w-[24vw]">
              <a
                href="#lifestyle"
                className="group inline-flex items-center gap-2 whitespace-nowrap font-display text-2xl font-light text-ink sm:gap-3 sm:text-3xl"
                data-cursor="hover"
              >
                More of my
                <span className="italic text-terracotta">world</span>
                <ArrowUpRight className="h-7 w-7 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Header() {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <Reveal>
          <span className="eyebrow">
            <Compass className="h-4 w-4" /> Travel diaries
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 display-heading text-4xl text-ink sm:text-5xl lg:text-6xl">
            Travel <span className="italic text-terracotta">with me.</span>
          </h2>
        </Reveal>
      </div>
      <Reveal delay={0.1}>
        <p className="max-w-xs text-sm text-muted">
          From the Rockies to the backwaters. Every photo opens the vlog I
          filmed there.
        </p>
      </Reveal>
    </div>
  );
}

function Card({
  place,
  caption,
  tag,
  img,
  href,
  index = 0,
}: {
  place: string;
  caption: string;
  tag: string;
  img: string;
  href?: string;
  index?: number;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${place}: watch the vlog on YouTube`}
      data-cursor="hover"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.05 }}
      className="group relative block overflow-hidden rounded-[1.5rem] border border-line bg-paper"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={img}
          alt={place}
          fill
          sizes="(max-width: 640px) 78vw, (max-width: 1024px) 52vw, 30vw"
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wider text-ink backdrop-blur">
          {tag}
        </span>

        {/* play affordance — signals the tile opens her YouTube */}
        <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-ink/45 text-paper opacity-0 backdrop-blur transition-all duration-300 group-hover:scale-110 group-hover:bg-terracotta group-hover:opacity-100">
          <PlayIcon className="ml-0.5 h-4 w-4" />
        </span>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6 text-paper">
          <div>
            <h3 className="font-display text-2xl font-medium sm:text-3xl">{place}</h3>
            <p className="mt-1 text-sm text-paper/85">{caption}</p>
          </div>
          <ArrowUpRight className="h-5 w-5 shrink-0 translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100" />
        </div>
      </div>
    </motion.a>
  );
}
