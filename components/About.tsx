"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { countriesVlogged, portrait, site } from "@/lib/content";
import { formatStat } from "@/lib/formatStat";
import { RollingNumber, useStats } from "./LiveStats";
import { Parallax, Reveal, WordReveal, useCountInView } from "./motion";
import { Star } from "./icons";

export function About() {
  const { subscribers, followers, videos } = useStats();
  const stats = [
    { ...subscribers, label: "YouTube subscribers" },
    { ...followers, label: "Instagram followers" },
    { ...videos, label: "Videos and counting" },
    { value: countriesVlogged.length, live: true, label: "Countries vlogged" },
  ];
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="shell grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* Portrait */}
        <Reveal className="relative mx-auto w-full max-w-md lg:mx-0">
          <div className="relative">
            <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-blush/40 blur-xl" />
            <div className="overflow-hidden rounded-[1.75rem] border-4 border-paper shadow-[0_40px_80px_-40px_rgba(33,29,23,0.55)]">
              <Parallax speed={30} className="relative aspect-[4/5]">
                <Image
                  src={portrait}
                  alt="Baanipreet Kaur"
                  fill
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="scale-110 object-cover"
                />
              </Parallax>
            </div>

            {/* rotating badge */}
            <div className="absolute -right-5 -top-5 grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-ink text-paper shadow-lg sm:-right-8 sm:h-28 sm:w-28">
              <RotatingBadge />
              <Star className="absolute h-6 w-6 text-ochre" />
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <div>
          <Reveal>
            <span className="eyebrow">
              <span className="h-px w-8 bg-terracotta" /> Hi, I’m Baani
            </span>
          </Reveal>

          <h2 className="mt-6 display-heading text-4xl text-ink sm:text-5xl lg:text-6xl">
            <WordReveal text="A life lived between" />{" "}
            <span className="italic text-terracotta">
              <WordReveal text="two homes." delay={0.15} />
            </span>
          </h2>

          <Reveal delay={0.1}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-2">
              {site.intro}
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              However you found your way here, I’m so glad you did. Expect
              outfits and hauls, every festival done properly, kitty parties with
              my friends, trips with the family, and a lot of food. I believe in
              being ambitious about the things you love, and doing the hard work
              to get there.
            </p>
          </Reveal>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s, i) => (
              <StatItem key={s.label} {...s} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatItem({
  value,
  live,
  label,
  delay,
}: {
  value: number;
  live: boolean;
  label: string;
  delay: number;
}) {
  const { ref, inView } = useCountInView();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="font-display text-4xl font-light text-ink sm:text-5xl">
        <RollingNumber
          value={value}
          start={inView}
          format={(n) => formatStat({ value: n, live })}
        />
      </div>
      <div className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-muted">
        {label}
      </div>
    </motion.div>
  );
}

function RotatingBadge() {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 100 100" className={`absolute h-full w-full ${reduce ? "" : "animate-spin-slow"}`} aria-hidden>
      <defs>
        <path id="circlePath" d="M50,50 m-34,0 a34,34 0 1,1 68,0 a34,34 0 1,1 -68,0" />
      </defs>
      <text className="fill-paper" style={{ fontSize: "8.4px", fontWeight: 600 }}>
        {/* 212 = just under the circle's circumference, so the words always fill the ring */}
        <textPath href="#circlePath" startOffset="0%" textLength={212} lengthAdjust="spacing">
          · FASHION · TRAVEL · FAMILY · FOOD
        </textPath>
      </text>
    </svg>
  );
}
