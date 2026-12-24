"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/lib/content";
import { Marquee } from "./Marquee";
import { InstagramIcon, YoutubeIcon, ArrowUpRight } from "./icons";
import { Magnetic, Reveal } from "./motion";
import { useStats } from "./LiveStats";
import { formatAudience } from "@/lib/formatStat";

export function Connect() {
  const reduce = useReducedMotion();
  const { subscribers, followers } = useStats();
  return (
    <footer id="connect" className="relative scroll-mt-24 overflow-hidden bg-ink text-paper">
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0 -z-0 opacity-70">
        <motion.div
          className="absolute left-[15%] top-[10%] h-[30vw] w-[30vw] rounded-full bg-terracotta/30 blur-[100px]"
          animate={reduce ? {} : { x: [0, 30, 0], y: [0, 20, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[10%] bottom-[10%] h-[26vw] w-[26vw] rounded-full bg-ochre/20 blur-[100px]"
          animate={reduce ? {} : { x: [0, -30, 0], y: [0, -20, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative">
        {/* Big CTA */}
        <div className="shell py-24 text-center sm:py-32">
          <Reveal>
            <span className="eyebrow text-ochre">Let’s work together</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mx-auto mt-6 max-w-4xl display-heading text-5xl leading-[0.95] sm:text-7xl lg:text-8xl">
              Have a story <span className="italic text-ochre">worth</span> telling?
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-7 max-w-xl text-paper/70">
              Fashion, beauty, food, travel or a hotel stay: if it belongs in my
              everyday life, I’d love to share it with the{" "}
              {formatAudience(subscribers.value + followers.value)} people who
              follow along on YouTube and Instagram.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Magnetic strength={0.5}>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-paper px-8 py-4 text-sm font-semibold text-ink transition-colors hover:bg-ochre"
                  data-cursor="hover"
                >
                  {site.email}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>

        {/* Marquee band */}
        <div className="border-y border-white/10 py-6">
          <Marquee duration={30}>
            <div className="flex items-center">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-center">
                  <span className="whitespace-nowrap px-6 font-display text-4xl font-light text-paper/90 sm:text-5xl">
                    Let’s create something beautiful
                  </span>
                  <span className="px-3 text-terracotta">✦</span>
                </div>
              ))}
            </div>
          </Marquee>
        </div>

        {/* Footer bar */}
        <div className="shell flex flex-col items-center justify-between gap-6 pb-24 pt-10 sm:flex-row">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl">Baani</span>
            <span className="font-script text-xl text-ochre">preet</span>
          </div>

          <div className="flex items-center gap-3">
            <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-paper hover:text-ink" data-cursor="hover">
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a href={site.socials.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-paper hover:text-ink" data-cursor="hover">
              <YoutubeIcon className="h-4 w-4" />
            </a>
          </div>

          <p className="text-center text-xs text-paper/50 sm:text-right">
            © {new Date().getFullYear()} {site.name}. <br className="sm:hidden" />
            Made with warmth · {site.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
