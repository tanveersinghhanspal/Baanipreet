"use client";

import { motion, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { account } from "@/lib/journey";
import { YoutubeIcon, ArrowUpRight } from "@/components/icons";

// Baani's uploads playlist (UC… channel id with UC → UU). Embedding this plays
// her most-recent uploads and auto-updates as she posts — a live YouTube card.
const UPLOADS_PLAYLIST = "UUq7HTXqfB7MGkaT0cnk9dQA";

/**
 * A LIVE YouTube card that mirrors the Instagram one: it pops in from the LEFT
 * during the "The vlogs" moment on the street (the YouTube sign sits at 0.66).
 */
export function YouTubeLive({ progress }: { progress: MotionValue<number> }) {
  const reduce = useReducedMotion();

  // visible window around the "The vlogs" sign (at 0.66)
  const opacity = useTransform(progress, [0.5, 0.6, 0.8, 0.9], [0, 1, 1, 0]);
  const y = useTransform(progress, [0.5, 0.9], reduce ? [0, 0] : [60, -60]);
  const pointerEvents = useTransform(opacity, (o) => (o > 0.5 ? "auto" : "none"));

  return (
    <motion.div
      style={{ opacity, y, pointerEvents }}
      className="absolute left-[4%] top-1/2 z-20 hidden w-[330px] -translate-y-1/2 sm:left-[7%] lg:block"
    >
      <div className="rounded-2xl border border-white/60 bg-paper p-3 shadow-[0_30px_60px_-20px_rgba(33,29,23,0.75)] ring-1 ring-ochre/30">
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-ochre-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ochre/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ochre" />
            </span>
            Latest on YouTube
          </span>
          <span className="text-[0.7rem] font-medium text-muted">{account.youtube.handle}</span>
        </div>

        <div className="overflow-hidden rounded-xl bg-black">
          <iframe
            src={`https://www.youtube.com/embed/videoseries?list=${UPLOADS_PLAYLIST}&rel=0`}
            title="Baani on YouTube"
            className="block aspect-video w-full"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            style={{ border: 0 }}
          />
        </div>

        <a
          href={account.youtube.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ochre px-4 py-2 text-sm font-semibold text-ink transition-transform hover:scale-[1.02]"
        >
          <YoutubeIcon className="h-4 w-4" /> Subscribe {account.youtube.handle}
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </motion.div>
  );
}
