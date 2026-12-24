"use client";

import { motion, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { account } from "@/lib/journey";
import { InstagramIcon, ArrowUpRight } from "@/components/icons";

/**
 * A LIVE Instagram card that fades in during the "Outfits & reels" moment on the
 * street (the insta shop sign sits at scroll 0.3). It embeds Instagram's own
 * profile widget, so it always shows her real, current posts — no API keys.
 */
export function InstagramLive({ progress }: { progress: MotionValue<number> }) {
  const reduce = useReducedMotion();

  // visible window around the "Outfits & reels" sign (at 0.3)
  const opacity = useTransform(progress, [0.16, 0.25, 0.46, 0.55], [0, 1, 1, 0]);
  const y = useTransform(progress, [0.16, 0.55], reduce ? [0, 0] : [60, -60]);
  const pointerEvents = useTransform(opacity, (o) => (o > 0.5 ? "auto" : "none"));

  return (
    <motion.div
      style={{ opacity, y, pointerEvents }}
      className="absolute right-[4%] top-1/2 z-20 hidden w-[330px] -translate-y-1/2 sm:right-[7%] lg:block"
    >
      <div className="rounded-2xl border border-white/60 bg-paper p-3 shadow-[0_30px_60px_-20px_rgba(33,29,23,0.75)] ring-1 ring-terracotta/30">
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-terracotta">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-terracotta/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-terracotta" />
            </span>
            Latest on Instagram
          </span>
          <span className="text-[0.7rem] font-medium text-muted">{account.instagram.handle}</span>
        </div>

        <div className="overflow-hidden rounded-xl bg-white">
          <iframe
            src="https://www.instagram.com/baanipreetkaur/embed/"
            title="Baani on Instagram"
            className="block h-[440px] w-full"
            loading="lazy"
            scrolling="no"
            style={{ border: 0 }}
          />
        </div>

        <a
          href={account.instagram.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-4 py-2 text-sm font-semibold text-paper transition-transform hover:scale-[1.02]"
        >
          <InstagramIcon className="h-4 w-4" /> Follow {account.instagram.handle}
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </motion.div>
  );
}
