"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { shops, smallThumb } from "@/lib/journey";
import { formatStat } from "@/lib/formatStat";
import { useStats } from "@/components/LiveStats";
import type { YtVideo } from "@/lib/youtube";
import { ShopSign } from "./ShopSign";
import { InstagramLive } from "./InstagramLive";
import { YouTubeLive } from "./YouTubeLive";

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/**
 * The heart of the experience: a pinned "walking" video that YOU scrub with the
 * scroll — walk the video forward by scrolling down — while the boutique signs
 * (the accounts) swing in from the margins and the live Instagram feed fades in.
 */
export function Street({ latest }: { latest: YtVideo[] }) {
  const { subscribers, videos, followers, posts } = useStats();
  const meta: Record<string, string> = {
    insta: `${formatStat(followers)} followers · ${formatStat(posts)} posts`,
    youtube: `${formatStat(subscribers)} subscribers · ${formatStat(videos)} videos`,
  };
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const introOpacity = useTransform(scrollYProgress, [0, 0.09], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.09], ["0%", "-40%"]);

  // Drive the video's currentTime from scroll position. rAF poll (reads a live
  // getBoundingClientRect each frame) so it's smooth and robust.
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const update = () => {
      const sec = ref.current;
      const vid = videoRef.current;
      if (!sec || !vid) return;
      const vh = window.innerHeight;
      const rect = sec.getBoundingClientRect();
      const p = clamp(-rect.top / (rect.height - vh), 0, 1);
      const d = vid.duration && !Number.isNaN(vid.duration) ? vid.duration : 0;
      if (d) {
        const t = clamp(p * d, 0, d - 0.05);
        if (Math.abs(vid.currentTime - t) > 0.02) vid.currentTime = t;
      }
    };
    const loop = () => {
      update();
      raf = requestAnimationFrame(loop);
    };
    update();
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  return (
    <section ref={ref} id="street" className="relative h-[300vh] bg-cream">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden bg-cream">
        {/* chapter intro on the warm stage */}
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="absolute inset-x-0 top-[6svh] z-30 px-6 text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-terracotta">
            Chapter one
          </p>
          <h2 className="mt-2 display-heading text-3xl text-ink sm:text-4xl">
            Take a walk <span className="italic text-terracotta">with me</span>
          </h2>
        </motion.div>

        {/* the walking video — scrubbed by scroll */}
        <div
          className="relative h-[74svh] max-w-[92vw] overflow-hidden rounded-[2rem] border-4 border-paper shadow-[0_50px_90px_-45px_rgba(33,29,23,0.6)]"
          style={{ aspectRatio: "9 / 16" }}
        >
          <video
            ref={videoRef}
            src="/baani-walking.mp4"
            poster="/baani-walking-poster.jpg"
            muted
            playsInline
            preload="auto"
            onLoadedMetadata={(e) => {
              e.currentTarget.pause();
              e.currentTarget.currentTime = 0.001;
            }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
        </div>

        {/* boutique signs = accounts (sit in the margins on desktop) */}
        {shops.map((shop) => (
          <ShopSign
            key={shop.key}
            shop={{
              ...shop,
              meta: meta[shop.key],
              thumbs:
                shop.key === "youtube" && latest.length
                  ? latest.map(smallThumb)
                  : shop.thumbs,
            }}
            progress={scrollYProgress}
          />
        ))}

        {/* live Instagram feed — fades in from the right beside "Outfits & reels" */}
        <InstagramLive progress={scrollYProgress} />

        {/* live YouTube feed — fades in from the left beside "The vlogs" */}
        <YouTubeLive progress={scrollYProgress} />

        {/* keep-walking hint */}
        <div className="absolute inset-x-0 bottom-6 z-30 flex justify-center">
          <motion.div
            style={{ opacity: useTransform(scrollYProgress, [0, 0.06, 0.92, 1], [1, 1, 1, 0]) }}
            className="flex items-center gap-2 rounded-full border border-line bg-paper/90 px-4 py-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ink-2 shadow-sm backdrop-blur"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-terracotta" />
            keep walking
          </motion.div>
        </div>
      </div>
    </section>
  );
}
