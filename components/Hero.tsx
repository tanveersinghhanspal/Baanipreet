"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { heroImages, site } from "@/lib/content";
import { ArrowRight, Compass, Star } from "./icons";
import { Magnetic, WordReveal } from "./motion";

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yUp = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const yDown = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // floating photo cards positioned around the wordmark
  const cards = [
    { src: heroImages[0], cls: "left-[3%] top-[20%] w-[15vw] max-w-[190px] rotate-[-7deg]", depth: -40, delay: 0.5 },
    { src: heroImages[1], cls: "right-[5%] top-[14%] w-[13vw] max-w-[170px] rotate-[6deg]", depth: 50, delay: 0.65 },
    { src: heroImages[2], cls: "left-[8%] bottom-[16%] w-[12vw] max-w-[150px] rotate-[5deg]", depth: 30, delay: 0.8 },
    { src: heroImages[3], cls: "right-[4%] bottom-[12%] w-[14vw] max-w-[180px] rotate-[-6deg]", depth: -30, delay: 0.95 },
  ];

  return (
    <section ref={ref} id="top" className="relative min-h-[100svh] overflow-hidden">
      {/* Animated ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          className="absolute -left-[10%] top-[8%] h-[46vw] w-[46vw] rounded-full bg-blush/50 blur-[90px]"
          animate={reduce ? {} : { x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-8%] top-[30%] h-[40vw] w-[40vw] rounded-full bg-ochre/25 blur-[100px]"
          animate={reduce ? {} : { x: [0, -50, 0], y: [0, 40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-10%] left-[30%] h-[42vw] w-[42vw] rounded-full bg-terracotta/20 blur-[110px]"
          animate={reduce ? {} : { x: [0, 30, 0], y: [0, -30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Floating photo cards */}
      <div className="absolute inset-0 hidden md:block">
        {cards.map((c, i) => (
          <motion.div
            key={i}
            className={`absolute ${c.cls}`}
            style={{ y: reduce ? 0 : c.depth > 0 ? yDown : yUp }}
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: c.delay, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="animate-floaty" style={{ animationDelay: `${i * 0.7}s` }}>
              <div className="overflow-hidden rounded-2xl border-4 border-paper shadow-[0_30px_60px_-30px_rgba(33,29,23,0.6)]">
                <div className="relative aspect-[3/4]">
                  <Image src={c.src} alt="" fill sizes="20vw" className="object-cover" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Center content */}
      <motion.div
        style={{ opacity: fade, scale: reduce ? 1 : scale }}
        className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-6 pt-24 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="eyebrow max-sm:text-[0.65rem] max-sm:tracking-[0.1em]">
            <Star className="hidden h-3 w-3 sm:block" /> {site.role}
          </span>
        </motion.div>

        <h1 className="display-hero text-[19vw] leading-[0.82] text-ink sm:text-[16vw] lg:text-[13vw]">
          <span className="block overflow-hidden">
            <WordReveal text="Baani" delay={0.4} />
          </span>
          <span className="-mt-[1vw] block overflow-hidden text-terracotta">
            <span className="italic">
              <WordReveal text="preet Kaur" delay={0.55} />
            </span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.9 }}
          className="mt-7 max-w-xl text-balance text-lg text-ink-2 sm:text-xl"
        >
          {site.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.9 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Magnetic strength={0.5}>
            <a
              href="#travel"
              className="group inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold text-paper shadow-[0_18px_40px_-18px_rgba(193,91,52,0.9)] transition-colors hover:bg-terracotta-2"
              data-cursor="hover"
            >
              Explore my world
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Magnetic>
          <a
            href="#watch"
            className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
            data-cursor="hover"
          >
            Watch my vlogs
          </a>
        </motion.div>

        {/* location badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-10 inline-flex items-center gap-2 rounded-full border border-line bg-paper/60 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-ink-2 backdrop-blur"
        >
          <Compass className="h-4 w-4 text-sage" />
          {site.location}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        style={{ opacity: fade }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-ink-2">
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em]">
            Scroll
          </span>
          <div className="flex h-9 w-5 justify-center rounded-full border border-ink/30 pt-1.5">
            <motion.span
              className="h-1.5 w-1 rounded-full bg-terracotta"
              animate={reduce ? {} : { y: [0, 8, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
